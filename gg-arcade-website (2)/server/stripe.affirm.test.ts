import { describe, it, expect } from 'vitest';
import { createPaymentIntent } from './stripe';

describe('Affirm Payment Integration', () => {
  it('should create payment intent with shipping address for Affirm', async () => {
    const result = await createPaymentIntent({
      amount: 580000, // $5,800 in cents
      currency: 'usd',
      metadata: { test: 'affirm_integration' },
      shipping: {
        name: 'John Doe',
        address: {
          line1: '123 Main Street',
          city: 'Richmond',
          state: 'VA',
          postal_code: '23220',
          country: 'US',
        },
      },
    });

    expect(result).toBeDefined();
    expect(result.id).toBeDefined();
    expect(result.client_secret).toBeDefined();
    expect(result.amount).toBe(580000);
    expect(result.currency).toBe('usd');
    expect(result.shipping).toBeDefined();
    expect(result.shipping?.name).toBe('John Doe');
    expect(result.automatic_payment_methods?.enabled).toBe(true);
  });

  it('should create payment intent for high-value cabinet', async () => {
    const result = await createPaymentIntent({
      amount: 710000, // $7,100 in cents
      currency: 'usd',
      metadata: { cabinetType: '4-player' },
      shipping: {
        name: 'Jane Smith',
        address: {
          line1: '456 Oak Avenue',
          city: 'Charlotte',
          state: 'NC',
          postal_code: '28202',
          country: 'US',
        },
      },
    });

    expect(result).toBeDefined();
    expect(result.amount).toBe(710000);
    expect(result.shipping?.name).toBe('Jane Smith');
  });

  it('should handle payment intent without shipping address', async () => {
    const result = await createPaymentIntent({
      amount: 290000, // $2,900 in cents
      currency: 'usd',
      metadata: { test: 'no_shipping' },
    });

    expect(result).toBeDefined();
    expect(result.amount).toBe(290000);
    expect(result.shipping).toBeNull();
  });

  it('should meet Affirm minimum amount requirement', async () => {
    const result = await createPaymentIntent({
      amount: 5000, // $50 minimum
      currency: 'usd',
      metadata: { test: 'affirm_minimum' },
    });

    expect(result).toBeDefined();
    expect(result.amount).toBe(5000);
  });

  it('should support USD currency for Affirm', async () => {
    const result = await createPaymentIntent({
      amount: 100000,
      currency: 'usd',
      metadata: { test: 'usd_currency' },
    });

    expect(result).toBeDefined();
    expect(result.currency).toBe('usd');
  });
});
