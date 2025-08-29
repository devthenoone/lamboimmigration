
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import Stripe from 'stripe';
import * as cors from 'cors';

admin.initializeApp();
const db = admin.firestore();
const stripe = new Stripe(functions.config().stripe.secret, { apiVersion: '2024-06-20' });
const allowCors = cors({ origin: true });

// Utility: idempotent transaction writer
async function writeTransaction(uid: string, tx: {
  type: 'add'|'deduct', amount: number, feature?: string, opId: string, note?: string
}) {
  const txRef = db.collection('users').doc(uid).collection('creditTransactions').doc(tx.opId);
  const walletRef = db.collection('users').doc(uid).collection('wallet').doc('wallet');

  return db.runTransaction(async (t) => {
    const txSnap = await t.get(txRef);
    if (txSnap.exists) {
      // Already processed
      return;
    }
    const walletSnap = await t.get(walletRef);
    const now = admin.firestore.FieldValue.serverTimestamp();

    let balance = 0;
    let lifetimeSpent = 0;

    if (!walletSnap.exists) {
      // initialize
      t.set(walletRef, { balance: 0, lifetimeSpent: 0, updatedAt: now });
    } else {
      const data = walletSnap.data() || {};
      balance = data.balance || 0;
      lifetimeSpent = data.lifetimeSpent || 0;
    }

    if (tx.type === 'deduct') {
      if (balance < tx.amount) {
        throw new functions.https.HttpsError('failed-precondition', 'Insufficient credits');
      }
      t.update(walletRef, {
        balance: balance - tx.amount,
        lifetimeSpent: lifetimeSpent + tx.amount,
        updatedAt: now,
      });
    } else if (tx.type === 'add') {
      t.update(walletRef, {
        balance: balance + tx.amount,
        updatedAt: now,
      });
    }

    t.set(txRef, {
      ...tx,
      createdAt: now,
    });
  });
}

// 2a) Create Stripe Checkout Session for a credit pack
export const createCheckoutSession = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Sign in required');
  const uid = context.auth.uid;

  const { packId, successUrl, cancelUrl } = data || {};
  if (!packId || !successUrl || !cancelUrl) {
    throw new functions.https.HttpsError('invalid-argument', 'packId, successUrl, cancelUrl required');
  }

  // Read product pack from Firestore to get Stripe priceId & credits
  const packRef = db.collection('products').doc('creditPacks').collection('items').doc(packId);
  const packSnap = await packRef.get();
  if (!packSnap.exists) throw new functions.https.HttpsError('not-found', 'Invalid pack');
  const pack = packSnap.data() as { name: string; priceId: string; credits: number; isActive: boolean };
  if (!pack.isActive) throw new functions.https.HttpsError('failed-precondition', 'Pack inactive');

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: pack.priceId, quantity: 1 }],
    success_url: successUrl + '?session_id={CHECKOUT_SESSION_ID}',
    cancel_url: cancelUrl,
    metadata: { uid, packId },
  });

  return { id: session.id, url: session.url };
});

// 2b) Stripe Webhook: grant credits after successful payment
export const stripeWebhook = functions.https.onRequest((req, res) => {
  allowCors(req, res, async () => {
    const sig = req.headers['stripe-signature'] as string;
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(req.rawBody, sig, functions.config().stripe.webhook_secret);
    } catch (err: any) {
      console.error('Webhook signature verification failed', err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const uid = (session.metadata && (session.metadata as any).uid) as string;
      const packId = (session.metadata && (session.metadata as any).packId) as string;

      if (!uid || !packId) {
        console.warn('Missing uid/packId in session metadata');
        return res.json({ received: true });
      }

      // Load pack for credits amount
      const packRef = db.collection('products').doc('creditPacks').collection('items').doc(packId);
      packRef.get().then(async (snap) => {
        if (!snap.exists) return res.json({ received: true });
        const pack = snap.data() as { credits: number; name: string };
        const opId = `stripe_${session.id}`;
        try {
          await writeTransaction(uid, { type: 'add', amount: pack.credits, opId, note: pack.name });
        } catch (e) {
          console.error('Grant credits failed', e);
        }
        return res.json({ received: true });
      }).catch((e) => {
        console.error(e);
        return res.json({ received: true });
      });
    } else {
      // ignore other events or extend as needed
      return res.json({ received: true });
    }
  });
});

// 2c) Deduct credits and (optionally) call a downstream feature
export const useCredits = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Sign in required');
  const uid = context.auth.uid;
  const { featureKey, opId, payload } = data || {};
  if (!featureKey || !opId) throw new functions.https.HttpsError('invalid-argument', 'featureKey and opId required');

  // Get feature pricing
  const featureRef = db.collection('featurePricing').doc(featureKey);
  const featureSnap = await featureRef.get();
  if (!featureSnap.exists) throw new functions.https.HttpsError('not-found', 'Unknown feature');
  const { creditsPerUse, isActive } = featureSnap.data() as { creditsPerUse: number; isActive: boolean };
  if (!isActive) throw new functions.https.HttpsError('failed-precondition', 'Feature inactive');

  // Atomic deduct
  await writeTransaction(uid, { type: 'deduct', amount: creditsPerUse, feature: featureKey, opId });

  // TODO: call your actual feature/AI task here
  // e.g., const result = await callPathfinderAPI(payload);
  // Return a stub for now
  return { ok: true, featureKey, opId };
});

// 2d) Ensure wallet doc exists on signup (Auth trigger)
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  const walletRef = db.collection('users').doc(user.uid).collection('wallet').doc('wallet');
  await walletRef.set({ balance: 0, lifetimeSpent: 0, updatedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
});

// ----------------------------------------------
// 3) SEED DATA (Admin script or temporary CF)
// ----------------------------------------------
// Run once to seed credit packs and feature pricing.
export const seedCatalog = functions.https.onCall(async (data, context) => {
  // Gate to admin only as needed (e.g., check UID list)
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Sign in required');

  const packs = [
    { id: 'starter10', name: 'Starter 10', credits: 10, priceId: 'price_XXX_STARTER10', isActive: true },
    { id: 'standard50', name: 'Standard 50', credits: 50, priceId: 'price_XXX_STANDARD50', isActive: true },
    { id: 'premium200', name: 'Premium 200', credits: 200, priceId: 'price_XXX_PREMIUM200', isActive: true },
  ];
  const batch = db.batch();
  packs.forEach((p) => {
    const ref = db.collection('products').doc('creditPacks').collection('items').doc(p.id);
    batch.set(ref, p);
  });

  const features = [
    { id: 'pathfinder', creditsPerUse: 3, isActive: true },
    { id: 'caseAnalyzer', creditsPerUse: 7, isActive: true },
    { id: 'resumeBuilder', creditsPerUse: 5, isActive: true },
    { id: 'docIdentifier', creditsPerUse: 2, isActive: true },
    { id: 'lawyerLocator', creditsPerUse: 1, isActive: true },
  ];
  features.forEach((f) => {
    const ref = db.collection('featurePricing').doc(f.id);
    batch.set(ref, f);
  });
  await batch.commit();
  return { ok: true };
});
