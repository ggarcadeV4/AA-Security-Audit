import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";

describe("Quote Request Flow", () => {
  const createCaller = () => {
    return appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });
  };

  describe("submitRequest mutation", () => {
    it("should accept valid quote request with all fields", async () => {
      const caller = createCaller();
      const result = await caller.quotes.submitRequest({
        name: "John Doe",
        email: "john@example.com",
        phone: "(555) 123-4567",
        cabinetType: "2-player",
        message: "I want a custom Street Fighter themed cabinet with LED buttons",
        budget: "3000-5000",
        timeline: "1-2-months",
      });

      expect(result.success).toBe(true);
    });

    it("should accept valid quote request with minimal fields", async () => {
      const caller = createCaller();
      const result = await caller.quotes.submitRequest({
        name: "Jane Smith",
        email: "jane@example.com",
        cabinetType: "unsure",
        message: "I'm interested in learning more about your cabinets",
      });

      expect(result.success).toBe(true);
    });

    it("should reject request with invalid email", async () => {
      const caller = createCaller();
      await expect(
        caller.quotes.submitRequest({
          name: "Invalid Email",
          email: "not-an-email",
          cabinetType: "4-player",
          message: "This should fail",
        })
      ).rejects.toThrow();
    });

    it("should reject request with name too short", async () => {
      const caller = createCaller();
      await expect(
        caller.quotes.submitRequest({
          name: "A",
          email: "valid@example.com",
          cabinetType: "2-player",
          message: "Name is too short",
        })
      ).rejects.toThrow();
    });

    it("should reject request with message too short", async () => {
      const caller = createCaller();
      await expect(
        caller.quotes.submitRequest({
          name: "Valid Name",
          email: "valid@example.com",
          cabinetType: "2-player",
          message: "Short",
        })
      ).rejects.toThrow();
    });

    it("should accept all cabinet type options", async () => {
      const caller = createCaller();
      
      const twoPlayer = await caller.quotes.submitRequest({
        name: "Test User",
        email: "test@example.com",
        cabinetType: "2-player",
        message: "Testing 2-player option",
      });
      expect(twoPlayer.success).toBe(true);

      const fourPlayer = await caller.quotes.submitRequest({
        name: "Test User",
        email: "test@example.com",
        cabinetType: "4-player",
        message: "Testing 4-player option",
      });
      expect(fourPlayer.success).toBe(true);

      const unsure = await caller.quotes.submitRequest({
        name: "Test User",
        email: "test@example.com",
        cabinetType: "unsure",
        message: "Testing unsure option",
      });
      expect(unsure.success).toBe(true);
    });

    it("should store quote request in database", async () => {
      const caller = createCaller();
      const testEmail = `test-${Date.now()}@example.com`;
      
      await caller.quotes.submitRequest({
        name: "Database Test",
        email: testEmail,
        cabinetType: "2-player",
        message: "Testing database storage",
        budget: "5000-7000",
        timeline: "flexible",
      });

      const allQuotes = await db.getAllQuoteRequests();
      const foundQuote = allQuotes.find(q => q.email === testEmail);
      
      expect(foundQuote).toBeDefined();
      expect(foundQuote?.name).toBe("Database Test");
      expect(foundQuote?.cabinetType).toBe("2-player");
      expect(foundQuote?.budget).toBe("5000-7000");
      expect(foundQuote?.timeline).toBe("flexible");
      expect(foundQuote?.status).toBe("new");
    });
  });

  describe("Database operations", () => {
    it("should retrieve all quote requests ordered by creation date", async () => {
      const quotes = await db.getAllQuoteRequests();
      expect(Array.isArray(quotes)).toBe(true);
      
      // If there are multiple quotes, verify they're ordered by createdAt desc
      if (quotes.length > 1) {
        for (let i = 0; i < quotes.length - 1; i++) {
          const current = new Date(quotes[i].createdAt).getTime();
          const next = new Date(quotes[i + 1].createdAt).getTime();
          expect(current).toBeGreaterThanOrEqual(next);
        }
      }
    });

    it("should create quote request with correct default status", async () => {
      const testEmail = `status-test-${Date.now()}@example.com`;
      
      await db.createQuoteRequest({
        name: "Status Test",
        email: testEmail,
        cabinetType: "4-player",
        message: "Testing default status",
      });

      const allQuotes = await db.getAllQuoteRequests();
      const foundQuote = allQuotes.find(q => q.email === testEmail);
      
      expect(foundQuote?.status).toBe("new");
    });
  });
});
