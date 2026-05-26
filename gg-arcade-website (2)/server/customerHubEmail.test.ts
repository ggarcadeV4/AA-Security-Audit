import { describe, it, expect, beforeAll, vi } from "vitest";
import { sendViaCustomerHub, sendHotLeadOwnerNotification, sendHotLeadCustomerFollowUp } from "./customerHubEmail";

describe("Customer Hub Email Integration", () => {
  beforeAll(() => {
    // Ensure environment variables are set
    if (!process.env.CUSTOMER_HUB_EMAIL_API_URL) {
      process.env.CUSTOMER_HUB_EMAIL_API_URL = "http://localhost:4173/api/email";
    }
    if (!process.env.CUSTOMER_HUB_EMAIL_API_KEY) {
      process.env.CUSTOMER_HUB_EMAIL_API_KEY = "gg-email-webhook-2026";
    }
  });

  describe("Configuration", () => {
    it("should have Customer Hub API URL configured", () => {
      expect(process.env.CUSTOMER_HUB_EMAIL_API_URL).toBeDefined();
      expect(process.env.CUSTOMER_HUB_EMAIL_API_URL).toContain("api/email");
    });

    it("should have Customer Hub API key configured", () => {
      expect(process.env.CUSTOMER_HUB_EMAIL_API_KEY).toBeDefined();
      expect(process.env.CUSTOMER_HUB_EMAIL_API_KEY).toBe("gg-email-webhook-2026");
    });
  });

  describe("sendViaCustomerHub", () => {
    it("should construct proper API request format", async () => {
      // Mock fetch to inspect the request
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, messageId: "test-123" }),
      });
      global.fetch = mockFetch as any;

      await sendViaCustomerHub({
        to: "test@example.com",
        toName: "Test User",
        subject: "Test Subject",
        html: "<p>Test HTML</p>",
        tags: {
          triggerType: "test",
          source: "website",
        },
      });

      // Verify fetch was called with correct parameters
      expect(mockFetch).toHaveBeenCalledTimes(1);
      
      const [url, options] = mockFetch.mock.calls[0];
      
      // Verify URL
      expect(url).toContain("/api/email/send");
      
      // Verify headers
      expect(options.headers).toEqual({
        "Content-Type": "application/json",
        "x-api-key": "gg-email-webhook-2026",
      });
      
      // Verify body structure
      const body = JSON.parse(options.body);
      expect(body).toHaveProperty("to", "test@example.com");
      expect(body).toHaveProperty("toName", "Test User");
      expect(body).toHaveProperty("subject", "Test Subject");
      expect(body).toHaveProperty("html");
      expect(body).toHaveProperty("tags");
      expect(body.tags).toHaveProperty("triggerType", "test");
      expect(body.tags).toHaveProperty("source", "website");
    });

    it("should handle API success response", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, messageId: "msg-456" }),
      });
      global.fetch = mockFetch as any;

      const result = await sendViaCustomerHub({
        to: "success@example.com",
        subject: "Success Test",
        html: "<p>Success</p>",
      });

      expect(result).toBe(true);
    });

    it("should handle API error response", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        text: async () => "Bad Request",
      });
      global.fetch = mockFetch as any;

      const result = await sendViaCustomerHub({
        to: "error@example.com",
        subject: "Error Test",
        html: "<p>Error</p>",
      });

      expect(result).toBe(false);
    });

    it("should handle network errors gracefully", async () => {
      const mockFetch = vi.fn().mockRejectedValue(new Error("Network error"));
      global.fetch = mockFetch as any;

      const result = await sendViaCustomerHub({
        to: "network@example.com",
        subject: "Network Test",
        html: "<p>Network</p>",
      });

      expect(result).toBe(false);
    });
  });

  describe("sendHotLeadOwnerNotification", () => {
    it("should send hot lead notification with correct data", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, messageId: "owner-123" }),
      });
      global.fetch = mockFetch as any;

      const result = await sendHotLeadOwnerNotification({
        email: "lead@example.com",
        name: "John Doe",
        totalScore: 100,
        recentActions: [
          { actionType: "quote_request", pointsAwarded: 50, createdAt: new Date() },
          { actionType: "cart_addition", pointsAwarded: 40, createdAt: new Date() },
          { actionType: "guide_download", pointsAwarded: 10, createdAt: new Date() },
        ],
      });

      expect(result).toBe(true);
      expect(mockFetch).toHaveBeenCalledTimes(1);

      const [, options] = mockFetch.mock.calls[0];
      const body = JSON.parse(options.body);

      // Verify recipient is owner
      expect(body.to).toBe("greg@arcadessistant.com");
      
      // Verify subject includes lead info
      expect(body.subject).toContain("HOT LEAD");
      expect(body.subject).toContain("John Doe");
      expect(body.subject).toContain("100");
      
      // Verify HTML contains lead details
      expect(body.html).toContain("John Doe");
      expect(body.html).toContain("lead@example.com");
      expect(body.html).toContain("100");
      // Check for user-friendly labels instead of raw action types
      expect(body.html).toContain("Requested Quote");
      expect(body.html).toContain("Added to Cart");
      
      // Verify tags
      expect(body.tags.triggerType).toBe("hot_lead_notification");
      expect(body.tags.source).toBe("website");
      expect(body.tags.leadScore).toBe("100");
    });

    it("should handle leads without names", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true }),
      });
      global.fetch = mockFetch as any;

      const result = await sendHotLeadOwnerNotification({
        email: "anonymous@example.com",
        name: null,
        totalScore: 85,
        recentActions: [],
      });

      expect(result).toBe(true);

      const [, options] = mockFetch.mock.calls[0];
      const body = JSON.parse(options.body);

      expect(body.html).toContain("Not provided");
      expect(body.subject).toContain("anonymous@example.com");
    });
  });

  describe("sendHotLeadCustomerFollowUp", () => {
    it("should send customer follow-up with personalization", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, messageId: "customer-456" }),
      });
      global.fetch = mockFetch as any;

      const result = await sendHotLeadCustomerFollowUp({
        email: "customer@example.com",
        name: "Jane Smith",
      });

      expect(result).toBe(true);
      expect(mockFetch).toHaveBeenCalledTimes(1);

      const [, options] = mockFetch.mock.calls[0];
      const body = JSON.parse(options.body);

      // Verify recipient is customer
      expect(body.to).toBe("customer@example.com");
      expect(body.toName).toBe("Jane Smith");
      
      // Verify subject is friendly
      expect(body.subject).toContain("Dream Arcade Cabinet");
      
      // Verify HTML contains personalization
      expect(body.html).toContain("Jane Smith");
      expect(body.html).toContain("complimentary");
      expect(body.html).toContain("artwork mockup");
      
      // Verify reply-to
      expect(body.replyTo).toBe("greg@arcadessistant.com");
      
      // Verify tags
      expect(body.tags.triggerType).toBe("hot_lead_followup");
      expect(body.tags.source).toBe("website");
    });

    it("should use generic greeting for leads without names", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true }),
      });
      global.fetch = mockFetch as any;

      const result = await sendHotLeadCustomerFollowUp({
        email: "noname@example.com",
        name: null,
      });

      expect(result).toBe(true);

      const [, options] = mockFetch.mock.calls[0];
      const body = JSON.parse(options.body);

      expect(body.html).toContain("Hi there");
    });
  });

  describe("Integration with Lead Scoring", () => {
    it("should maintain consistent data structure for activity logging", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true }),
      });
      global.fetch = mockFetch as any;

      await sendHotLeadOwnerNotification({
        email: "integration@example.com",
        name: "Integration Test",
        totalScore: 90,
        recentActions: [
          { actionType: "quote_request", pointsAwarded: 50, createdAt: new Date() },
          { actionType: "cart_addition", pointsAwarded: 40, createdAt: new Date() },
        ],
      });

      const [, options] = mockFetch.mock.calls[0];
      const body = JSON.parse(options.body);

      // Verify entityId matches email for tracking
      expect(body.tags.entityId).toBe("integration@example.com");
      
      // Verify all required fields for Customer Hub logging
      expect(body).toHaveProperty("to");
      expect(body).toHaveProperty("subject");
      expect(body).toHaveProperty("html");
      expect(body).toHaveProperty("tags");
      expect(body.tags).toHaveProperty("triggerType");
      expect(body.tags).toHaveProperty("source");
    });
  });
});
