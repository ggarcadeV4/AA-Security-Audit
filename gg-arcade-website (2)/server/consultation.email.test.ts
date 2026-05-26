import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import type { Context } from "./_core/context";

describe("Consultation Email Confirmation", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    // Create a mock context for testing
    const mockContext: Context = {
      req: {} as any,
      res: {} as any,
      user: null,
    };
    caller = appRouter.createCaller(mockContext);
  });

  it("should accept consultation request with full cabinet config including shipping", async () => {
    const testConfig = {
      cabinetType: "2-Player",
      hasComputer: true,
      buttonType: "LED Light-Up Buttons",
      hasCustomArtwork: false,
      price: 5200,
      shippingCost: 431,
      zipCode: "10001",
    };

    const result = await caller.consultation.submitRequest({
      name: "Test Customer",
      email: "test@example.com",
      phone: "(555) 123-4567",
      message: "I'm interested in a custom cabinet with LED buttons",
      cabinetConfig: JSON.stringify(testConfig),
      preferredContact: "email",
      bestTime: "afternoon",
    });

    expect(result.success).toBe(true);
  });

  it("should handle consultation request without cabinet config", async () => {
    const result = await caller.consultation.submitRequest({
      name: "Test Customer 2",
      email: "test2@example.com",
      message: "General inquiry about arcade cabinets",
      preferredContact: "either",
      bestTime: "anytime",
    });

    expect(result.success).toBe(true);
  });

  it("should handle consultation request with partial cabinet config", async () => {
    const partialConfig = {
      cabinetType: "4-Player",
      hasComputer: false,
      buttonType: "Standard Buttons",
      hasCustomArtwork: true,
      price: 4800,
      // No shipping cost or ZIP code
    };

    const result = await caller.consultation.submitRequest({
      name: "Test Customer 3",
      email: "test3@example.com",
      cabinetConfig: JSON.stringify(partialConfig),
      preferredContact: "phone",
      bestTime: "morning",
    });

    expect(result.success).toBe(true);
  });
});
