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
    // Silently exit if there's no authenticated user.
    // This prevents crashes when called during logout or by unauthenticated users.
    return { ok: false, error: 'Authentication required.' };
  }
  const uid = context.auth.uid;
  const ip = context.rawRequest.ip;
  const userAgent = context.rawRequest.headers['user-agent'] || '';
  const now = admin.firestore.Timestamp.now();
  const sid = uuidv4();
  
  try {
    // Log session details for security auditing
    await db.collection('users').doc(uid).collection('sessions').add({
      sid,
      ip,
      userAgent,
      createdAt: now,
    });
  } catch (error) {
    console.error(`Failed to log session for UID: ${uid}`, error);
    // This is a non-critical error for the client, so we don't throw an HttpsError
  }

  return { ok: true, sid };
});


// ===============================================================
// 2. Payments & Entitlements (Stripe)
// ===============================================================

// Define your Stripe price and product IDs here
// IMPORTANT: Replace the product IDs with the actual ones from your Stripe dashboard.
const priceIdMap = {
    'price_1PgR0GRxS3M3B7F9h9f9f9f9': { // Basic Plan
        planName: 'basic',
        productId: 'prod_REPLACE_ME_BASIC', // e.g., prod_xxxxxxxxxxxxxx
        discountedPrice: 7000, // $70.00 in cents
    },
    'price_1PgR1ARxS3M3B7F9j5R8fQ4Q': { // Standard Plan
        planName: 'standard',
        productId: 'prod_REPLACE_ME_STANDARD', // e.g., prod_xxxxxxxxxxxxxx
        discountedPrice: 20000, // $200.00 in cents
    },
    'price_1PgR2BRxS3M3B7F9k5R8fQ4Q': { // Premium Plan
        planName: 'premium',
        productId: 'prod_REPLACE_ME_PREMIUM', // e.g., prod_xxxxxxxxxxxxxx
        discountedPrice: 50000, // $500.00 in cents
    }
};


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

        if (!stripeCustomerId) {
            const customer = await stripe.customers.create({
                email: user.email,
                metadata: { firebaseUID: uid },
            });
            stripeCustomerId = customer.id;
            const existingClaims = user.customClaims || {};
            await admin.auth().setCustomUserClaims(uid, { ...existingClaims, stripeCustomerId });
        }
        
        // --- Custom Pricing Logic ---
        const userCreationTime = new Date(user.metadata.creationTime);
        const now = new Date();
        const daysSinceCreation = (now.getTime() - userCreationTime.getTime()) / (1000 * 60 * 60 * 24);

        const planDetails = priceIdMap[priceId as keyof typeof priceIdMap];
        if (!planDetails) {
            throw new functions.https.HttpsError('not-found', 'The selected plan does not exist.');
        }

        if (planDetails.productId.includes('REPLACE_ME')) {
            throw new functions.https.HttpsError('internal', 'The product ID is not configured. Please contact support.');
        }

        let lineItem;

        if (daysSinceCreation <= 15) {
            // New user discount
            lineItem = {
                price_data: {
                    currency: 'usd',
                    product: planDetails.productId,
                    unit_amount: planDetails.discountedPrice,
                },
                quantity: 1,
            };
        } else {
            // Standard pricing for existing users
            lineItem = {
                price: priceId,
                quantity: 1,
            };
        }
        // --- End of Custom Pricing Logic ---

        // Create the checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: mode,
            customer: stripeCustomerId,
            line_items: [lineItem],
            success_url: successUrl,
            cancel_url: cancelUrl,
            metadata: {
                firebaseUID: uid,
                priceId: priceId, // Store the original base priceId for entitlement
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

            // Determine the plan/product purchased from the base priceId
             const planDetails_webhook = Object.values(priceIdMap).find(p => Object.keys(priceIdMap).includes(priceId_checkout));
             const plan_nickname = planDetails_webhook?.planName;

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
