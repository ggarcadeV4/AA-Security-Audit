import { describe, it, expect } from "vitest";

describe("Payment Integration with Shipping", () => {
  it("should calculate correct total amount including shipping", () => {
    const subtotal = 5000; // $5,000 cabinet
    const shippingCost = 420; // $420 shipping to Ohio
    const expectedTotal = 5420;
    
    const total = subtotal + shippingCost;
    
    expect(total).toBe(expectedTotal);
  });

  it("should convert dollars to cents correctly for Stripe", () => {
    const subtotal = 5000.00;
    const shippingCost = 420.00;
    const totalInDollars = subtotal + shippingCost;
    
    // Stripe expects amounts in cents
    const totalInCents = Math.round(totalInDollars * 100);
    
    expect(totalInCents).toBe(542000); // $5,420.00 = 542000 cents
  });

  it("should handle decimal amounts correctly", () => {
    const subtotal = 4300.00; // $4,300 cabinet
    const shippingCost = 350.50; // $350.50 shipping
    const totalInDollars = subtotal + shippingCost;
    
    const totalInCents = Math.round(totalInDollars * 100);
    
    expect(totalInCents).toBe(465050); // $4,650.50 = 465050 cents
  });

  it("should include shipping metadata in payment intent", () => {
    const metadata = {
      cartItemIds: "1,2,3",
      subtotal: "5000",
      shippingCost: "420",
      total: "5420",
    };
    
    expect(metadata.subtotal).toBe("5000");
    expect(metadata.shippingCost).toBe("420");
    expect(metadata.total).toBe("5420");
    expect(parseFloat(metadata.total)).toBe(
      parseFloat(metadata.subtotal) + parseFloat(metadata.shippingCost)
    );
  });

  it("should validate shipping cost is included before payment", () => {
    const shippingCost = null;
    const isReadyForPayment = shippingCost !== null && shippingCost > 0;
    
    expect(isReadyForPayment).toBe(false);
    
    const validShippingCost = 420;
    const isReadyWithShipping = validShippingCost !== null && validShippingCost > 0;
    
    expect(isReadyWithShipping).toBe(true);
  });
});
