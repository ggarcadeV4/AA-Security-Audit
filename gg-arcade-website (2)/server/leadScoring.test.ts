import { describe, it, expect, beforeEach } from "vitest";
import * as db from "./db";

describe("Lead Scoring System", () => {
  const testEmail = `test-lead-${Date.now()}@example.com`;
  const testName = "Test Lead";

  describe("Point Calculations", () => {
    it("should award 10 points for guide download", async () => {
      await db.trackLeadActivity(testEmail, "guide_download", null, testName);
      
      const lead = await db.getLeadByEmail(testEmail);
      expect(lead).toBeDefined();
      expect(lead?.lead.totalScore).toBe(10);
      expect(lead?.lead.tier).toBe("cold");
      expect(lead?.activities.length).toBe(1);
      expect(lead?.activities[0].actionType).toBe("guide_download");
      expect(lead?.activities[0].pointsAwarded).toBe(10);
    });

    it("should award 5 points for newsletter signup", async () => {
      const email = `newsletter-${Date.now()}@example.com`;
      await db.trackLeadActivity(email, "newsletter_signup", null, "Newsletter User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(5);
      expect(lead?.lead.tier).toBe("cold");
    });

    it("should award 15 points for contact form submission", async () => {
      const email = `contact-${Date.now()}@example.com`;
      await db.trackLeadActivity(email, "contact_form", null, "Contact User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(15);
      expect(lead?.lead.tier).toBe("cold");
    });

    it("should award 50 points for quote request", async () => {
      const email = `quote-${Date.now()}@example.com`;
      await db.trackLeadActivity(email, "quote_request", null, "Quote User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(50);
      expect(lead?.lead.tier).toBe("warm");
    });

    it("should award 40 points for cart addition", async () => {
      const email = `cart-${Date.now()}@example.com`;
      await db.trackLeadActivity(email, "cart_addition", null, "Cart User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(40);
      expect(lead?.lead.tier).toBe("warm");
    });
  });

  describe("Score Accumulation", () => {
    it("should accumulate points from multiple actions", async () => {
      const email = `multi-${Date.now()}@example.com`;
      
      // Guide download: +10 (total: 10, tier: cold)
      await db.trackLeadActivity(email, "guide_download", null, "Multi User");
      let lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(10);
      expect(lead?.lead.tier).toBe("cold");
      
      // Newsletter signup: +5 (total: 15, tier: cold)
      await db.trackLeadActivity(email, "newsletter_signup", null, "Multi User");
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(15);
      expect(lead?.lead.tier).toBe("cold");
      
      // Contact form: +15 (total: 30, tier: warm)
      await db.trackLeadActivity(email, "contact_form", null, "Multi User");
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(30);
      expect(lead?.lead.tier).toBe("warm");
      
      // Quote request: +50 (total: 80, tier: hot)
      await db.trackLeadActivity(email, "quote_request", null, "Multi User");
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(80);
      expect(lead?.lead.tier).toBe("hot");
      
      // Verify all activities are tracked
      expect(lead?.activities.length).toBe(4);
    });
  });

  describe("Tier Assignment", () => {
    it("should assign 'cold' tier for scores 1-29", async () => {
      const email = `cold-${Date.now()}@example.com`;
      
      // 10 points = cold
      await db.trackLeadActivity(email, "guide_download", null, "Cold User");
      let lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("cold");
      
      // 15 points = cold
      await db.trackLeadActivity(email, "newsletter_signup", null, "Cold User");
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(15);
      expect(lead?.lead.tier).toBe("cold");
    });

    it("should assign 'warm' tier for scores 30-74", async () => {
      const email = `warm-${Date.now()}@example.com`;
      
      // 30 points exactly = warm
      await db.trackLeadActivity(email, "guide_download", null, "Warm User");
      await db.trackLeadActivity(email, "contact_form", null, "Warm User");
      await db.trackLeadActivity(email, "newsletter_signup", null, "Warm User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(30);
      expect(lead?.lead.tier).toBe("warm");
    });

    it("should assign 'hot' tier for scores 75+", async () => {
      const email = `hot-${Date.now()}@example.com`;
      
      // 75 points exactly = hot
      await db.trackLeadActivity(email, "quote_request", null, "Hot User");
      await db.trackLeadActivity(email, "contact_form", null, "Hot User");
      await db.trackLeadActivity(email, "guide_download", null, "Hot User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(75);
      expect(lead?.lead.tier).toBe("hot");
    });

    it("should upgrade tier as score increases", async () => {
      const email = `upgrade-${Date.now()}@example.com`;
      
      // Start cold (10 points)
      await db.trackLeadActivity(email, "guide_download", null, "Upgrade User");
      let lead = await db.getLeadByEmail(email);
      expect(lead?.lead.tier).toBe("cold");
      
      // Upgrade to warm (30 points)
      await db.trackLeadActivity(email, "contact_form", null, "Upgrade User");
      await db.trackLeadActivity(email, "newsletter_signup", null, "Upgrade User");
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(30);
      expect(lead?.lead.tier).toBe("warm");
      
      // Upgrade to hot (80 points)
      await db.trackLeadActivity(email, "quote_request", null, "Upgrade User");
      lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(80);
      expect(lead?.lead.tier).toBe("hot");
    });
  });

  describe("Activity Tracking", () => {
    it("should track activity metadata", async () => {
      const email = `metadata-${Date.now()}@example.com`;
      const metadata = {
        cabinetType: "4-player",
        budget: "$5000",
        source: "quote_form"
      };
      
      await db.trackLeadActivity(email, "quote_request", null, "Metadata User", metadata);
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.activities[0].metadata).toBeDefined();
      const parsedMetadata = JSON.parse(lead?.activities[0].metadata as string);
      expect(parsedMetadata.cabinetType).toBe("4-player");
      expect(parsedMetadata.budget).toBe("$5000");
    });

    it("should track all activities for a lead", async () => {
      const email = `chrono-${Date.now()}@example.com`;
      
      await db.trackLeadActivity(email, "guide_download", null, "Chrono User");
      await db.trackLeadActivity(email, "newsletter_signup", null, "Chrono User");
      await db.trackLeadActivity(email, "contact_form", null, "Chrono User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.activities.length).toBe(3);
      
      // Verify all three activity types are present
      const actionTypes = lead?.activities.map(a => a.actionType);
      expect(actionTypes).toContain("guide_download");
      expect(actionTypes).toContain("newsletter_signup");
      expect(actionTypes).toContain("contact_form");
    });
  });

  describe("Lead Retrieval", () => {
    it("should get all leads sorted by score", async () => {
      // Create leads with different scores
      const email1 = `score1-${Date.now()}@example.com`;
      const email2 = `score2-${Date.now()}@example.com`;
      const email3 = `score3-${Date.now()}@example.com`;
      
      await db.trackLeadActivity(email1, "guide_download", null, "User 1"); // 10 points
      await db.trackLeadActivity(email2, "quote_request", null, "User 2"); // 50 points
      await db.trackLeadActivity(email3, "cart_addition", null, "User 3"); // 40 points
      
      const allLeads = await db.getAllLeads();
      
      // Should be sorted by score (highest first)
      const testLeads = allLeads.filter(l => 
        l.email === email1 || l.email === email2 || l.email === email3
      );
      
      expect(testLeads.length).toBe(3);
      expect(testLeads[0].email).toBe(email2); // 50 points
      expect(testLeads[1].email).toBe(email3); // 40 points
      expect(testLeads[2].email).toBe(email1); // 10 points
    });

    it("should filter leads by tier", async () => {
      const hotEmail = `hot-filter-${Date.now()}@example.com`;
      const warmEmail = `warm-filter-${Date.now()}@example.com`;
      const coldEmail = `cold-filter-${Date.now()}@example.com`;
      
      // Create hot lead (80 points)
      await db.trackLeadActivity(hotEmail, "quote_request", null, "Hot");
      await db.trackLeadActivity(hotEmail, "cart_addition", null, "Hot");
      
      // Create warm lead (30 points)
      await db.trackLeadActivity(warmEmail, "contact_form", null, "Warm");
      await db.trackLeadActivity(warmEmail, "guide_download", null, "Warm");
      await db.trackLeadActivity(warmEmail, "newsletter_signup", null, "Warm");
      
      // Create cold lead (10 points)
      await db.trackLeadActivity(coldEmail, "guide_download", null, "Cold");
      
      // Filter by hot
      const hotLeads = await db.getAllLeads("hot");
      expect(hotLeads.some(l => l.email === hotEmail)).toBe(true);
      expect(hotLeads.every(l => l.tier === "hot")).toBe(true);
      
      // Filter by warm
      const warmLeads = await db.getAllLeads("warm");
      expect(warmLeads.some(l => l.email === warmEmail)).toBe(true);
      expect(warmLeads.every(l => l.tier === "warm")).toBe(true);
      
      // Filter by cold
      const coldLeads = await db.getAllLeads("cold");
      expect(coldLeads.some(l => l.email === coldEmail)).toBe(true);
      expect(coldLeads.every(l => l.tier === "cold")).toBe(true);
    });
  });

  describe("Lead Statistics", () => {
    it("should calculate lead statistics correctly", async () => {
      const stats = await db.getLeadStats();
      
      expect(stats).toBeDefined();
      expect(typeof stats.totalLeads).toBe("number");
      expect(typeof stats.hotLeads).toBe("number");
      expect(typeof stats.warmLeads).toBe("number");
      expect(typeof stats.coldLeads).toBe("number");
      expect(typeof stats.avgScore).toBe("number");
      expect(typeof stats.recentActivities).toBe("number");
      
      // Total should equal sum of tiers
      expect(stats.totalLeads).toBe(stats.hotLeads + stats.warmLeads + stats.coldLeads);
    });
  });

  describe("Edge Cases", () => {
    it("should handle same email with multiple activities", async () => {
      const email = `repeat-${Date.now()}@example.com`;
      
      // Download guide twice
      await db.trackLeadActivity(email, "guide_download", null, "Repeat User");
      await db.trackLeadActivity(email, "guide_download", null, "Repeat User");
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.totalScore).toBe(20); // 10 + 10
      expect(lead?.activities.length).toBe(2);
    });

    it("should update lastActivityAt timestamp", async () => {
      const email = `timestamp-${Date.now()}@example.com`;
      
      await db.trackLeadActivity(email, "guide_download", null, "Timestamp User");
      const lead1 = await db.getLeadByEmail(email);
      const firstTimestamp = lead1?.lead.lastActivityAt;
      
      // Wait a bit
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      await db.trackLeadActivity(email, "newsletter_signup", null, "Timestamp User");
      const lead2 = await db.getLeadByEmail(email);
      const secondTimestamp = lead2?.lead.lastActivityAt;
      
      expect(new Date(secondTimestamp!).getTime()).toBeGreaterThan(new Date(firstTimestamp!).getTime());
    });

    it("should handle leads with no name", async () => {
      const email = `noname-${Date.now()}@example.com`;
      
      await db.trackLeadActivity(email, "guide_download", null, undefined);
      
      const lead = await db.getLeadByEmail(email);
      expect(lead?.lead.email).toBe(email);
      expect(lead?.lead.name).toBeNull();
    });
  });
});
