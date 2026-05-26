import { describe, it, expect, beforeAll } from "vitest";
import { calculateShippingCost, isValidZipCode } from "./shipping";

describe("Shipping Calculator", () => {
  describe("ZIP Code Validation", () => {
    it("should accept valid 5-digit ZIP codes", () => {
      expect(isValidZipCode("24502")).toBe(true);
      expect(isValidZipCode("90210")).toBe(true);
      expect(isValidZipCode("10001")).toBe(true);
    });

    it("should accept valid ZIP+4 format", () => {
      expect(isValidZipCode("24502-1234")).toBe(true);
      expect(isValidZipCode("90210-5678")).toBe(true);
    });

    it("should reject invalid ZIP codes", () => {
      expect(isValidZipCode("1234")).toBe(false); // Too short
      expect(isValidZipCode("123456")).toBe(false); // Too long
      expect(isValidZipCode("abcde")).toBe(false); // Letters
      expect(isValidZipCode("12-345")).toBe(false); // Wrong format
      expect(isValidZipCode("")).toBe(false); // Empty
    });
  });

  describe("Shipping Cost Calculation", () => {
    it("should calculate local delivery rate for nearby ZIP codes (within 50 miles)", async () => {
      // 24503 is Lynchburg, VA (very close to 24502)
      const result = await calculateShippingCost("24503");
      
      expect(result.cost).toBe(300);
      expect(result.isLocalDelivery).toBe(true);
      expect(result.distance).toBeLessThanOrEqual(50);
    }, 15000);

    it("should calculate distance-based rate for North Carolina (~150 miles, $350)", async () => {
      // 27514 is Chapel Hill, NC
      const result = await calculateShippingCost("27514");
      
      expect(result.cost).toBeGreaterThan(100);
      expect(result.cost).toBeLessThan(500);
      expect(result.isLocalDelivery).toBe(false);
      expect(result.distance).toBeGreaterThan(50);
      
      // Should be roughly $350 for NC (allow wider margin due to route variations)
      expect(Math.abs(result.cost - 350)).toBeLessThan(150);
    }, 15000);

    it("should calculate distance-based rate for Ohio (~350 miles, $420)", async () => {
      // 43201 is Columbus, OH
      const result = await calculateShippingCost("43201");
      
      expect(result.cost).toBeGreaterThan(300);
      expect(result.cost).toBeLessThan(600);
      expect(result.isLocalDelivery).toBe(false);
      
      // Should be roughly $420 for OH
      expect(Math.abs(result.cost - 420)).toBeLessThan(100);
    }, 15000);

    it("should calculate distance-based rate for Georgia (~400 miles, $433)", async () => {
      // 30303 is Atlanta, GA
      const result = await calculateShippingCost("30303");
      
      expect(result.cost).toBeGreaterThan(300);
      expect(result.cost).toBeLessThan(600);
      expect(result.isLocalDelivery).toBe(false);
      
      // Should be roughly $433 for GA
      expect(Math.abs(result.cost - 433)).toBeLessThan(100);
    }, 15000);

    it("should calculate distance-based rate for Florida (~650 miles, $620)", async () => {
      // 33139 is Miami Beach, FL
      const result = await calculateShippingCost("33139");
      
      expect(result.cost).toBeGreaterThan(500);
      expect(result.cost).toBeLessThan(800);
      expect(result.isLocalDelivery).toBe(false);
      
      // Should be roughly $620 for FL
      expect(Math.abs(result.cost - 620)).toBeLessThan(150);
    }, 15000);

    it("should calculate distance-based rate for California (~2400 miles, $847)", async () => {
      // 94102 is San Francisco, CA
      const result = await calculateShippingCost("94102");
      
      expect(result.cost).toBeGreaterThan(700);
      expect(result.cost).toBeLessThan(1000);
      expect(result.isLocalDelivery).toBe(false);
      expect(result.distance).toBeGreaterThan(2000);
      
      // Should be roughly $847 for CA (allow wider margin for cross-country)
      expect(Math.abs(result.cost - 847)).toBeLessThan(200);
    }, 15000);

    it("should throw error for invalid ZIP code", async () => {
      await expect(calculateShippingCost("00000")).rejects.toThrow();
    }, 15000);

    it("should return consistent results for the same ZIP code", async () => {
      const result1 = await calculateShippingCost("27514");
      const result2 = await calculateShippingCost("27514");
      
      expect(result1.cost).toBe(result2.cost);
      expect(result1.distance).toBe(result2.distance);
      expect(result1.isLocalDelivery).toBe(result2.isLocalDelivery);
    }, 15000);
  });
});
