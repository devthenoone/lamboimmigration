>// functions/index.ts
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import Stripe from 'stripe';
import { v4 as uuidv4 } from 'uuid';

admin.initializeApp();
const db = admin.firestore();
const stripe = new Stripe(functions.config().stripe.secret, { apiVersion: '2024-06-20' });

// ===============================================================
// 1. Single Session Management
// ===============================================================

export const startSession = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
  }
  const uid = context.auth.uid;
  const ip = context.rawRequest.ip;
  const userAgent = context.rawRequest.headers['user-agent'] || '';
  const now = admin.firestore.Timestamp.now();
  const sid = uuidv4();
  
  // Log session details for security auditing
  await db.collection('users').doc(uid).collection('sessions').add({
    sid,
    ip,
    userAgent,
    createdAt: now,
  });
  
  // NOTE: Single-session logic has been disabled as it was causing token invalidation issues
  // with other cloud functions. The code below is preserved for reference.
  /*
  const user = await admin.auth().getUser(uid);
  const currentClaims = user.customClaims || {};
  // Set the active session ID and revoke other sessions
  await db.collection('users').doc(uid).set({ activeSid: sid }, { merge: true });
  await admin.auth().setCustomUserClaims(uid, { ...currentClaims, sid });
  await admin.auth().revokeRefreshTokens(uid);
  */

  return { ok: true, sid };
});


// ===============================================================
// 2. Payments & Entitlements (Stripe)
// ===============================================================

// 2a) Create Stripe Checkout Session
export const createStripeCheckout = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'You must be logged in to make a purchase.');
    }

    const { priceId, successUrl, cancelUrl, mode = 'payment' } = data;
    if (!priceId || !successUrl || !cancelUrl) {
        throw new functions.https.HttpsError('invalid-argument', 'priceId, successUrl, and cancelUrl are required.');
    }

    const uid = context.auth.uid;

    try {
        const user = await admin.auth().getUser(uid);
        let stripeCustomerId = user.customClaims?.stripeCustomerId;

        // Get or create a Stripe customer
        if (!stripeCustomerId) {
            const customer = await stripe.customers.create({
                email: user.email,
                metadata: { firebaseUID: uid },
            });
            stripeCustomerId = customer.id;
            const existingClaims = user.customClaims || {};
            await admin.auth().setCustomUserClaims(uid, { ...existingClaims, stripeCustomerId });
        }

        // Create the checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: mode,
            customer: stripeCustomerId,
            line_items: [{ price: priceId, quantity: 1 }],
            success_url: successUrl,
            cancel_url: cancelUrl,
            metadata: {
                firebaseUID: uid,
                priceId: priceId,
            },
        });

        return { sessionId: session.id, url: session.url };
    } catch (error: any) {
        console.error(`Error creating Stripe checkout for UID: ${uid}`, error);
        throw new functions.https.HttpsError('internal', 'Could not create Stripe checkout session.', error.message);
    }
});

const planCredits: Record<string, number> = {
    'basic': 10,
    'standard': 50,
    'premium': 200,
};

// 2b) Stripe Webhook to handle subscription changes and grant entitlements
export const stripeWebhook = functions.https.onRequest(async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    const webhookSecret = functions.config().stripe.webhook_secret;
    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(req.rawBody, sig, webhookSecret);
    } catch (err: any) {
        console.error('Webhook signature verification failed.', err.message);
        res.status(400).send(`Webhook Error: ${err.message}`);
        return;
    }
    
    // Handle specific Stripe events
    switch (event.type) {
        case 'customer.subscription.created':
        case 'customer.subscription.updated':
        case 'customer.subscription.deleted':
            const subscription = event.data.object as Stripe.Subscription;
            const uid = subscription.metadata.firebaseUID;
            // Check if items and price exist before accessing them
            if (subscription.items && subscription.items.data.length > 0) {
                const priceId = subscription.items.data[0].price.id;
                const price = await stripe.prices.retrieve(priceId);
                const plan = price.nickname; // e.g., 'pro' or 'basic'

                await db.collection('users').doc(uid).set({
                    stripeCustomerId: subscription.customer,
                    plan: plan,
                    subscriptionStatus: subscription.status,
                }, { merge: true });
            } else {
                 console.log(`Subscription ${subscription.id} has no items.`);
            }
            break;
        case 'checkout.session.completed':
            // This handles both one-time payments and the first payment of a subscription
            const session = event.data.object as Stripe.Checkout.Session;
            const uid_checkout = session.metadata!.firebaseUID;
            const priceId_checkout = session.metadata!.priceId;

            if (!uid_checkout || !priceId_checkout) {
                console.error("Missing firebaseUID or priceId in checkout session metadata.");
                break;
            }

            // Determine the plan/product purchased from the priceId
            const purchased_price = await stripe.prices.retrieve(priceId_checkout);
            const plan_nickname = purchased_price.nickname; // e.g., 'basic', 'standard', 'premium'

            if (session.mode === 'payment' && plan_nickname) {
                const creditsToAdd = planCredits[plan_nickname.toLowerCase()] || 0;
                if (creditsToAdd > 0) {
                    await db.runTransaction(async (transaction) => {
                        const userRef = db.collection('users').doc(uid_checkout);
                        const walletRef = userRef.collection('wallet').doc('wallet');
                        const walletDoc = await transaction.get(walletRef);

                        const currentBalance = walletDoc.exists && walletDoc.data()!.balance ? walletDoc.data()!.balance : 0;
                        const newBalance = currentBalance + creditsToAdd;

                        transaction.set(walletRef, { balance: newBalance }, { merge: true });
                        transaction.set(userRef, {
                            plan: plan_nickname,
                            lastPayment: admin.firestore.FieldValue.serverTimestamp()
                        }, { merge: true });
                    });
                }
            } else if (session.mode === 'subscription') {
                 // This is handled by 'customer.subscription.created' but you can add logic here if needed
            }
            break;
        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
});

// ===============================================================
// 3. Credits & Feature Usage
// ===============================================================

const featureCosts: Record<string, number> = {
    'case-analysis': 10,
    'resume-build': 5,
    'document-identify': 2,
    'lawyer-locate': 1,
    'form-find': 1,
};

export const useCredits = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
  }

  const { featureKey, opId } = data;
  const uid = context.auth.uid;
  const cost = featureCosts[featureKey];

  if (typeof cost === 'undefined') {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid feature key.');
  }
  if (!opId) {
    throw new functions.https.HttpsError('invalid-argument', 'Operation ID is required.');
  }

  const walletRef = db.collection('users').doc(uid).collection('wallet').doc('wallet');
  const logRef = walletRef.collection('logs').doc(opId);

  return db.runTransaction(async (transaction) => {
    const logDoc = await transaction.get(logRef);
    if (logDoc.exists) {
      return { ok: true, message: 'Operation already processed.' };
    }

    const walletDoc = await transaction.get(walletRef);
    // Ensure wallet exists and has a balance, otherwise default to 0
    const currentBalance = walletDoc.exists && walletDoc.data()!.balance ? walletDoc.data()!.balance : 0;

    if (currentBalance < cost) {
      throw new functions.https.HttpsError('failed-precondition', 'Insufficient credits.');
    }

    const newBalance = currentBalance - cost;
    transaction.set(walletRef, { balance: newBalance }, { merge: true });
    transaction.set(logRef, {
      featureKey,
      cost,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    });

    return { ok: true, newBalance };
  });
});



// ===============================================================
// 4. User Management
// ===============================================================

// 4a) Auth trigger to create user doc on signup
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  const { uid, email } = user;
  const userRef = db.collection('users').doc(uid);
  
  // Set default user properties
  await userRef.set({
    email,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    plan: 'free', // Default plan
  }, { merge: true });

  // Initialize wallet with 0 credits
  await userRef.collection('wallet').doc('wallet').set({ balance: 0 }, { merge: true });
});
