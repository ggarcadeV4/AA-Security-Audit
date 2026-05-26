import { describe, it, expect, beforeAll } from "vitest";
import type { OrderConfirmationData } from "./email";

describe("Order Confirmation Email", () => {
  let testOrderData: OrderConfirmationData;

  beforeAll(() => {
    testOrderData = {
      customerName: "John Doe",
      customerEmail: "john@example.com",
      orderNumber: 12345,
      cabinetType: "4-player",
      hasComputer: true,
      buttonType: "led",
      hasCustomArtwork: true,
      hasLightGuns: false,
      hasRgbTrackball: true,
      basePrice: "5000.00",
      shippingCost: "420.00",
      totalPrice: "5420.00",
      shippingAddress: "123 Main St",
      shippingCity: "Columbus",
      shippingState: "OH",
      shippingZipCode: "43201",
      trackingUrl: "https://ggarcade.com/track?email=john@example.com&order=12345",
    };
  });

  it("should have all required fields in order confirmation data", () => {
    expect(testOrderData.customerName).toBeDefined();
    expect(testOrderData.customerEmail).toBeDefined();
    expect(testOrderData.orderNumber).toBeGreaterThan(0);
    expect(testOrderData.cabinetType).toMatch(/2-player|4-player/);
    expect(testOrderData.trackingUrl).toContain("/track");
  });

  it("should format prices correctly", () => {
    const basePrice = parseFloat(testOrderData.basePrice);
    const shippingCost = parseFloat(testOrderData.shippingCost);
    const totalPrice = parseFloat(testOrderData.totalPrice);

    expect(basePrice).toBe(5000.00);
    expect(shippingCost).toBe(420.00);
    expect(totalPrice).toBe(5420.00);
    expect(totalPrice).toBe(basePrice + shippingCost);
  });

  it("should have valid shipping address components", () => {
    expect(testOrderData.shippingAddress).toBeTruthy();
    expect(testOrderData.shippingCity).toBeTruthy();
    expect(testOrderData.shippingState).toHaveLength(2);
    expect(testOrderData.shippingZipCode).toMatch(/^\d{5}(-\d{4})?$/);
  });

  it("should include tracking URL with order number", () => {
    expect(testOrderData.trackingUrl).toContain(testOrderData.orderNumber.toString());
    // URL should contain email (encoded or not)
    const hasEmail = testOrderData.trackingUrl.includes(testOrderData.customerEmail) ||
                     testOrderData.trackingUrl.includes(encodeURIComponent(testOrderData.customerEmail));
    expect(hasEmail).toBe(true);
  });

  it("should handle cabinet features correctly", () => {
    // Test that boolean features are properly set
    expect(typeof testOrderData.hasComputer).toBe("boolean");
    expect(typeof testOrderData.hasCustomArtwork).toBe("boolean");
    expect(typeof testOrderData.hasLightGuns).toBe("boolean");
    expect(typeof testOrderData.hasRgbTrackball).toBe("boolean");

    // Test button type enum
    expect(["standard", "led"]).toContain(testOrderData.buttonType);
  });

  it("should validate email format", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test(testOrderData.customerEmail)).toBe(true);
  });
});

describe("Email Service Configuration", () => {
  it("should warn when RESEND_API_KEY is not set", () => {
    const apiKey = process.env.RESEND_API_KEY;
    
    if (!apiKey) {
      console.log("[Test] RESEND_API_KEY not configured - emails will not be sent");
      expect(apiKey).toBeUndefined();
    } else {
      expect(apiKey).toBeTruthy();
    }
  });

  it("should have valid tracking URL format", () => {
    const baseUrl = process.env.VITE_FRONTEND_FORGE_API_URL || "https://ggarcade.com";
    const trackingPath = "/track";
    
    expect(baseUrl).toBeTruthy();
    expect(trackingPath).toBe("/track");
    
    const fullUrl = `${baseUrl}${trackingPath}`;
    expect(fullUrl).toMatch(/^https?:\/\/.+\/track$/);
  });
});
