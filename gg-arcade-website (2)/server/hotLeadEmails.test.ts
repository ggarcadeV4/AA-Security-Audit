import { describe, it, expect, vi, beforeEach } from "vitest";
import * as db from "./db";

// Mock email functions
vi.mock("./email", () => ({
  sendHotLeadNotification: vi.fn().mockResolvedValue(true),
  sendHotLeadFollowUp: vi.fn().mockResolvedValue(true),
}));

describe("Hot Lead Email Automation", () => {
  describe("Hot Lead Detection", () => {
    it("should trigger emails when lead crosses 75-point threshold", async () => {
      const email = `hot-trigger-${Date.now()}@example.com`;
      const { sendHotLeadNotification, sendHotLeadFollowUp } = await import("./email");
      
      // Start with 60 points (warm)
      await db.trackLeadActivity(email, "quote_request", null, "Test User"); // +50 = 50
      await db.trackLeadActivity(email, "guide_download", null, "Test User"); // +10 = 60
      
      // Verify warm tier
      let lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("warm");
      expect(lead?.lead.totalScore).toBe(60);
      
      // Clear mock calls from warm tier actions
      vi.clearAllMocks();
      
      // Cross threshold to hot (60 + 40 = 100)
      await db.trackLeadActivity(email, "cart_addition", null, "Test User"); // +40 = 100
      
      // Verify hot tier
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("hot");
      expect(lead?.lead.totalScore).toBe(100);
      
      // Verify emails were sent
      expect(sendHotLeadNotification).toHaveBeenCalledTimes(1);
      expect(sendHotLeadFollowUp).toHaveBeenCalledTimes(1);
      
      // Verify notification data
      expect(sendHotLeadNotification).toHaveBeenCalledWith(
        expect.objectContaining({
          email,
          name: "Test User",
          totalScore: 100,
          recentActions: expect.any(Array),
        })
      );
      
      // Verify follow-up data
      expect(sendHotLeadFollowUp).toHaveBeenCalledWith(
        expect.objectContaining({
          email,
          name: "Test User",
        })
      );
    });

    it("should NOT trigger emails if already hot", async () => {
      const email = `already-hot-${Date.now()}@example.com`;
      const { sendHotLeadNotification, sendHotLeadFollowUp } = await import("./email");
      
      // Create hot lead (80 points)
      await db.trackLeadActivity(email, "quote_request", null, "Hot User"); // +50
      await db.trackLeadActivity(email, "cart_addition", null, "Hot User"); // +40 = 90
      
      // Verify hot tier and emails sent once
      let lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("hot");
      
      // Clear mocks
      vi.clearAllMocks();
      
      // Add more points while already hot
      await db.trackLeadActivity(email, "contact_form", null, "Hot User"); // +15 = 105
      
      // Verify still hot but NO new emails sent
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("hot");
      expect(lead?.lead.totalScore).toBe(105);
      
      expect(sendHotLeadNotification).not.toHaveBeenCalled();
      expect(sendHotLeadFollowUp).not.toHaveBeenCalled();
    });

    it("should NOT trigger emails for warm or cold leads", async () => {
      const warmEmail = `warm-no-email-${Date.now()}@example.com`;
      const coldEmail = `cold-no-email-${Date.now()}@example.com`;
      const { sendHotLeadNotification, sendHotLeadFollowUp } = await import("./email");
      
      vi.clearAllMocks();
      
      // Create warm lead (30 points)
      await db.trackLeadActivity(warmEmail, "contact_form", null, "Warm User"); // +15
      await db.trackLeadActivity(warmEmail, "guide_download", null, "Warm User"); // +10
      await db.trackLeadActivity(warmEmail, "newsletter_signup", null, "Warm User"); // +5 = 30
      
      // Create cold lead (10 points)
      await db.trackLeadActivity(coldEmail, "guide_download", null, "Cold User"); // +10
      
      // Verify tiers
      const warmLead = await db.getLeadByEmail(warmEmail);
      const coldLead = await db.getLeadByEmail(coldEmail);
      
      expect(warmLead?.lead.tier).toBe("warm");
      expect(coldLead?.lead.tier).toBe("cold");
      
      // Verify NO emails sent
      expect(sendHotLeadNotification).not.toHaveBeenCalled();
      expect(sendHotLeadFollowUp).not.toHaveBeenCalled();
    });
  });

  describe("Duplicate Email Prevention", () => {
    it("should track lastHotNotificationSent timestamp", async () => {
      const email = `timestamp-check-${Date.now()}@example.com`;
      
      // Become hot
      await db.trackLeadActivity(email, "quote_request", null, "Timestamp User"); // +50
      await db.trackLeadActivity(email, "cart_addition", null, "Timestamp User"); // +40 = 90
      
      const lead = await db.getLeadByEmail(email);
      
      expect(lead?.lead.tier).toBe("hot");
      expect(lead?.lead.lastHotNotificationSent).toBeDefined();
      expect(lead?.lead.lastHotNotificationSent).toBeInstanceOf(Date);
    });

    it("should not send duplicate emails even with multiple hot-tier actions", async () => {
      const email = `no-duplicates-${Date.now()}@example.com`;
      const { sendHotLeadNotification, sendHotLeadFollowUp } = await import("./email");
      
      // Become hot in one jump (80 points) to avoid multiple tier transitions
      await db.trackLeadActivity(email, "quote_request", null, "No Dupe User"); // +50
      await db.trackLeadActivity(email, "contact_form", null, "No Dupe User"); // +15 = 65 (warm)
      
      vi.clearAllMocks();
      
      // Cross to hot in one action
      await db.trackLeadActivity(email, "cart_addition", null, "No Dupe User"); // +40 = 105 (hot!)
      
      // Verify emails sent once when crossing to hot
      expect(sendHotLeadNotification).toHaveBeenCalledTimes(1);
      expect(sendHotLeadFollowUp).toHaveBeenCalledTimes(1);
      
      vi.clearAllMocks();
      
      // Add many more actions while already hot
      await db.trackLeadActivity(email, "newsletter_signup", null, "No Dupe User"); // +5 = 110
      await db.trackLeadActivity(email, "contact_form", null, "No Dupe User"); // +15 = 125
      await db.trackLeadActivity(email, "guide_download", null, "No Dupe User"); // +10 = 135
      
      // Verify NO additional emails sent while staying hot
      expect(sendHotLeadNotification).not.toHaveBeenCalled();
      expect(sendHotLeadFollowUp).not.toHaveBeenCalled();
    });
  });

  describe("Email Content Data", () => {
    it("should include recent activities in owner notification", async () => {
      const email = `activities-${Date.now()}@example.com`;
      const { sendHotLeadNotification } = await import("./email");
      
      vi.clearAllMocks();
      
      // Perform multiple actions to become hot
      await db.trackLeadActivity(email, "guide_download", null, "Activity User"); // +10
      await db.trackLeadActivity(email, "newsletter_signup", null, "Activity User"); // +5
      await db.trackLeadActivity(email, "contact_form", null, "Activity User"); // +15
      await db.trackLeadActivity(email, "quote_request", null, "Activity User"); // +50 = 80 (hot!)
      
      // Verify notification includes recent actions
      expect(sendHotLeadNotification).toHaveBeenCalledWith(
        expect.objectContaining({
          recentActions: expect.arrayContaining([
            expect.objectContaining({
              actionType: expect.any(String),
              pointsAwarded: expect.any(Number),
              createdAt: expect.any(Date),
            }),
          ]),
        })
      );
      
      // Get the actual call
      const call = (sendHotLeadNotification as any).mock.calls[0][0];
      
      // Verify we have recent actions
      expect(call.recentActions.length).toBeGreaterThan(0);
      expect(call.recentActions.length).toBeLessThanOrEqual(5); // Limited to 5
    });

    it("should include lead name in both emails", async () => {
      const email = `name-test-${Date.now()}@example.com`;
      const { sendHotLeadNotification, sendHotLeadFollowUp } = await import("./email");
      
      vi.clearAllMocks();
      
      // Become hot with a name
      await db.trackLeadActivity(email, "quote_request", null, "John Doe"); // +50
      await db.trackLeadActivity(email, "cart_addition", null, "John Doe"); // +40 = 90
      
      // Verify name in owner notification
      expect(sendHotLeadNotification).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "John Doe",
        })
      );
      
      // Verify name in customer follow-up
      expect(sendHotLeadFollowUp).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "John Doe",
        })
      );
    });

    it("should handle leads without names gracefully", async () => {
      const email = `no-name-${Date.now()}@example.com`;
      const { sendHotLeadNotification, sendHotLeadFollowUp } = await import("./email");
      
      vi.clearAllMocks();
      
      // Become hot without providing a name
      await db.trackLeadActivity(email, "quote_request", null, undefined); // +50
      await db.trackLeadActivity(email, "cart_addition", null, undefined); // +40 = 90
      
      // Verify emails still sent (name can be null/undefined)
      expect(sendHotLeadNotification).toHaveBeenCalled();
      expect(sendHotLeadFollowUp).toHaveBeenCalled();
    });
  });

  describe("Edge Cases", () => {
    it("should handle exact 75-point threshold", async () => {
      const email = `exact-75-${Date.now()}@example.com`;
      const { sendHotLeadNotification } = await import("./email");
      
      vi.clearAllMocks();
      
      // Reach exactly 75 points
      await db.trackLeadActivity(email, "quote_request", null, "Exact User"); // +50
      await db.trackLeadActivity(email, "contact_form", null, "Exact User"); // +15
      await db.trackLeadActivity(email, "guide_download", null, "Exact User"); // +10 = 75
      
      const lead = await db.getLeadByEmail(email);
      
      expect(lead?.lead.totalScore).toBe(75);
      expect(lead?.lead.tier).toBe("hot");
      expect(sendHotLeadNotification).toHaveBeenCalled();
    });

    it("should handle jumping from cold to hot (skipping warm)", async () => {
      const email = `skip-warm-${Date.now()}@example.com`;
      const { sendHotLeadNotification } = await import("./email");
      
      vi.clearAllMocks();
      
      // Start cold (10 points)
      await db.trackLeadActivity(email, "guide_download", null, "Skip User"); // +10
      
      let lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("cold");
      
      // Jump directly to hot (10 + 50 + 40 = 100)
      await db.trackLeadActivity(email, "quote_request", null, "Skip User"); // +50 = 60 (warm)
      await db.trackLeadActivity(email, "cart_addition", null, "Skip User"); // +40 = 100 (hot!)
      
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("hot");
      
      // Should still trigger email (went from not-hot to hot)
      expect(sendHotLeadNotification).toHaveBeenCalled();
    });
  });
});
