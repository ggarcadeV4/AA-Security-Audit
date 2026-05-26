import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";

describe("Owner Status Management", () => {
  const adminUser = {
    id: 1,
    openId: "admin-123",
    name: "Greg Ferguson",
    email: "greg@arcadessistant.com",
    role: "admin" as const,
    ownerStatus: "available" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const regularUser = {
    id: 2,
    openId: "user-456",
    name: "Customer",
    email: "customer@example.com",
    role: "user" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  describe("Status Updates", () => {
    it("should allow admin to update status to available", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.auth.updateStatus({ status: "available" });
      expect(result.success).toBe(true);

      // Verify status was updated
      const status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("available");
    });

    it("should allow admin to update status to away", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.auth.updateStatus({ status: "away" });
      expect(result.success).toBe(true);

      const status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("away");
    });

    it("should allow admin to update status to busy", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.auth.updateStatus({ status: "busy" });
      expect(result.success).toBe(true);

      const status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("busy");
    });

    it("should prevent non-admin from updating status", async () => {
      const caller = appRouter.createCaller({
        user: regularUser,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        caller.auth.updateStatus({ status: "away" })
      ).rejects.toThrow("Unauthorized");
    });
  });

  describe("Status Retrieval", () => {
    it("should allow admin to get their status", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      // Set status first
      await caller.auth.updateStatus({ status: "available" });

      // Get status
      const result = await caller.auth.getStatus();
      expect(result.status).toBe("available");
    });

    it("should prevent non-admin from getting status", async () => {
      const caller = appRouter.createCaller({
        user: regularUser,
        req: {} as any,
        res: {} as any,
      });

      await expect(caller.auth.getStatus()).rejects.toThrow("Unauthorized");
    });
  });

  describe("Status Transitions", () => {
    it("should handle multiple status changes correctly", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      // Available → Away
      await caller.auth.updateStatus({ status: "away" });
      let status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("away");

      // Away → Busy
      await caller.auth.updateStatus({ status: "busy" });
      status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("busy");

      // Busy → Available
      await caller.auth.updateStatus({ status: "available" });
      status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("available");
    });
  });

  describe("Database Functions", () => {
    it("should update owner status in database", async () => {
      await db.updateOwnerStatus(adminUser.id, "away");
      const status = await db.getOwnerStatus(adminUser.id);
      expect(status).toBe("away");
    });

    it("should return null for non-existent user", async () => {
      const status = await db.getOwnerStatus(99999);
      expect(status).toBeNull();
    });
  });
});
