import Stripe from 'stripe';
import { ENV } from './_core/env';

// Initialize Stripe with secret key from environment
const getStripe = () => {
  const secretKey = ENV.stripeSecretKey;
  if (!secretKey) {
    throw new Error('STRIPE_SECRET_KEY environment variable is not set');
  }
  return new Stripe(secretKey, {
    apiVersion: '2025-12-15.clover',
  });
};

export interface CreatePaymentIntentParams {
  amount: number; // in cents
  currency?: string;
  metadata?: Record<string, string>;
  shipping?: {
    name: string;
    address: {
      line1: string;
      city: string;
      state: string;
      postal_code: string;
      country: string;
    };
  };
}

/**
 * Create a Stripe payment intent for cabinet purchase
 */
export async function createPaymentIntent(params: CreatePaymentIntentParams) {
  const stripe = getStripe();
  
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(params.amount), // Ensure integer
    currency: params.currency || 'usd',
    metadata: params.metadata || {},
    shipping: params.shipping, // Include shipping for Affirm approval rates
    automatic_payment_methods: {
      enabled: true,
      allow_redirects: 'always', // Enable redirect-based payment methods like Affirm
    },
  });
  
  return paymentIntent;
}

/**
 * Retrieve a payment intent by ID
 */
export async function getPaymentIntent(paymentIntentId: string) {
  const stripe = getStripe();
  return await stripe.paymentIntents.retrieve(paymentIntentId);
}

/**
 * Cancel a payment intent
 */
export async function cancelPaymentIntent(paymentIntentId: string) {
  const stripe = getStripe();
  return await stripe.paymentIntents.cancel(paymentIntentId);
}

/**
 * Create a refund for a payment intent
 */
export async function createRefund(paymentIntentId: string, amount?: number) {
  const stripe = getStripe();
  return await stripe.refunds.create({
    payment_intent: paymentIntentId,
    amount: amount ? Math.round(amount) : undefined,
  });
}
