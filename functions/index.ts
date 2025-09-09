// functions/index.ts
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

  const userRef = db.collection('users').doc(uid);

  // Log session details for security auditing
  await userRef.collection('sessions').add({
    sid,
    ip,
    userAgent,
    createdAt: now,
  });

  // Set the active session ID and revoke other sessions
  await userRef.set({ activeSid: sid }, { merge: true });
  await admin.auth().setCustomUserClaims(uid, { sid });
  await admin.auth().revokeRefreshTokens(uid);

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

    const { priceId, successUrl, cancelUrl } = data;
    if (!priceId || !successUrl || !cancelUrl) {
        throw new functions.https.HttpsError('invalid-argument', 'priceId, successUrl, and cancelUrl are required.');
    }

    const uid = context.auth.uid;
    const user = await admin.auth().getUser(uid);
    let stripeCustomerId = user.customClaims?.stripeCustomerId;

    // Create a new Stripe customer if one doesn't exist
    if (!stripeCustomerId) {
        const customer = await stripe.customers.create({
            email: user.email,
            metadata: { firebaseUID: uid },
        });
        stripeCustomerId = customer.id;
        await admin.auth().setCustomUserClaims(uid, { ...user.customClaims, stripeCustomerId });
    }

    const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'subscription', // or 'payment' for one-time purchases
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
});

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
            const priceId = subscription.items.data[0].price.id;
            const plan = (await stripe.prices.retrieve(priceId)).nickname; // e.g., 'pro' or 'basic'

            await db.collection('users').doc(uid).set({
                stripeCustomerId: subscription.customer,
                plan,
                subscriptionStatus: subscription.status,
            }, { merge: true });
            break;
        case 'checkout.session.completed':
            // Handle one-time payments (e.g., credit packs) if applicable
            const session = event.data.object as Stripe.Checkout.Session;
            if (session.mode === 'payment') {
                const uid = session.metadata!.firebaseUID;
                // Example: logic to add credits from a one-time purchase
                // const creditsPurchased = ...;
                // await db.collection('users').doc(uid).update({ credits: admin.firestore.FieldValue.increment(creditsPurchased) });
            }
            break;
        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
});


// ===============================================================
// 3. User Management
// ===============================================================

// 3a) Auth trigger to create user doc on signup
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  const { uid, email } = user;
  await db.collection('users').doc(uid).set({
    email,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    plan: 'free', // Default plan
    credits: 0,
  });
});
