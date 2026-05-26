import { describe, it, expect } from 'vitest';
import { createPaymentIntent } from './stripe';

describe('Stripe Integration', () => {
  it('should create a payment intent with valid API keys', async () => {
    // Create a minimal payment intent to test API key validity
    const result = await createPaymentIntent({
      amount: 100, // $1.00 in cents
      currency: 'usd',
      metadata: {
        test: 'validation',
      },
    });

    // Verify the payment intent was created successfully
    expect(result).toBeDefined();
    expect(result.id).toMatch(/^pi_/); // Payment intent IDs start with "pi_"
    expect(result.amount).toBe(100);
    expect(result.currency).toBe('usd');
    expect(result.status).toBeDefined();
  }, 30000); // 30 second timeout for API call
});
