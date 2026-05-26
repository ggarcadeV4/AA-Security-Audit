import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";

describe("Guide Download System", () => {
  describe("guide.download procedure", () => {
    it("should track guide download with email only", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.guide.download({
        email: "test@example.com",
      });

      expect(result.success).toBe(true);
    });

    it("should track guide download with email and name", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.guide.download({
        email: "john@example.com",
        name: "John Doe",
      });

      expect(result.success).toBe(true);
    });

    it("should reject invalid email format", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        caller.guide.download({
          email: "invalid-email",
        })
      ).rejects.toThrow();
    });

    it("should reject empty email", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        caller.guide.download({
          email: "",
        })
      ).rejects.toThrow();
    });

    it("should accept name with minimum 2 characters", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.guide.download({
        email: "test@example.com",
        name: "Jo",
      });

      expect(result.success).toBe(true);
    });

    it("should reject name with less than 2 characters", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        caller.guide.download({
          email: "test@example.com",
          name: "J",
        })
      ).rejects.toThrow();
    });
  });

  describe("Database tracking", () => {
    it("should store guide download in database", async () => {
      const email = `test-${Date.now()}@example.com`;
      const name = "Test User";

      await db.trackGuideDownload(email, name);

      const downloads = await db.getAllGuideDownloads();
      const found = downloads.find(d => d.email === email);

      expect(found).toBeDefined();
      expect(found?.name).toBe(name);
    });

    it("should store download with email only", async () => {
      const email = `test-${Date.now()}@example.com`;

      await db.trackGuideDownload(email);

      const downloads = await db.getAllGuideDownloads();
      const found = downloads.find(d => d.email === email);

      expect(found).toBeDefined();
      expect(found?.name).toBeNull();
    });

    it("should allow duplicate email downloads (multiple downloads tracked)", async () => {
      const email = `test-${Date.now()}@example.com`;

      await db.trackGuideDownload(email, "First Download");
      await db.trackGuideDownload(email, "Second Download");

      const downloads = await db.getAllGuideDownloads();
      const matches = downloads.filter(d => d.email === email);

      expect(matches.length).toBeGreaterThanOrEqual(2);
    });

    it("should return downloads ordered by most recent first", async () => {
      const downloads = await db.getAllGuideDownloads();

      if (downloads.length > 1) {
        for (let i = 0; i < downloads.length - 1; i++) {
          const current = new Date(downloads[i].downloadedAt).getTime();
          const next = new Date(downloads[i + 1].downloadedAt).getTime();
          expect(current).toBeGreaterThanOrEqual(next);
        }
      }
    });
  });

  describe("PDF file availability", () => {
    it("should have PDF file in public directory", async () => {
      const fs = await import("fs/promises");
      const path = await import("path");
      
      const pdfPath = path.join(process.cwd(), "client", "public", "gg-arcade-ultimate-guide.pdf");
      
      try {
        const stats = await fs.stat(pdfPath);
        expect(stats.isFile()).toBe(true);
        expect(stats.size).toBeGreaterThan(0);
      } catch (error) {
        throw new Error(`PDF file not found at ${pdfPath}`);
      }
    });
  });
});
