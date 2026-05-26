import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";

describe("Chat Dashboard Features", () => {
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

  describe("Quick Reply Templates", () => {
    it("should allow admin to create quick reply template", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.quickReplies.create({
        label: "Call in 5 min",
        message: "Thanks! I'll call you in 5 minutes to discuss details.",
        sortOrder: 0,
      });

      expect(result.success).toBe(true);
    });

    it("should allow admin to retrieve all templates", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      // Create a template first
      await caller.quickReplies.create({
        label: "Check schedule",
        message: "Let me check my schedule and get back to you.",
        sortOrder: 1,
      });

      const templates = await caller.quickReplies.getAll();
      expect(templates.length).toBeGreaterThan(0);
      expect(templates.some(t => t.label === "Check schedule")).toBe(true);
    });

    it("should allow admin to update template", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      // Create template
      await caller.quickReplies.create({
        label: "Original",
        message: "Original message",
        sortOrder: 0,
      });

      // Get the template
      const templates = await caller.quickReplies.getAll();
      const template = templates.find(t => t.label === "Original");
      expect(template).toBeDefined();

      // Update it
      const result = await caller.quickReplies.update({
        id: template!.id,
        label: "Updated",
        message: "Updated message",
        sortOrder: 0,
      });

      expect(result.success).toBe(true);

      // Verify update
      const updated = await caller.quickReplies.getAll();
      const updatedTemplate = updated.find(t => t.id === template!.id);
      expect(updatedTemplate?.label).toBe("Updated");
    });

    it("should allow admin to delete template", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      // Create template
      await caller.quickReplies.create({
        label: "To Delete",
        message: "This will be deleted",
        sortOrder: 0,
      });

      // Get the template
      const templates = await caller.quickReplies.getAll();
      const template = templates.find(t => t.label === "To Delete");
      expect(template).toBeDefined();

      // Delete it
      const result = await caller.quickReplies.delete({ id: template!.id });
      expect(result.success).toBe(true);

      // Verify deletion
      const remaining = await caller.quickReplies.getAll();
      expect(remaining.find(t => t.id === template!.id)).toBeUndefined();
    });

    it("should prevent non-admin from creating templates", async () => {
      const caller = appRouter.createCaller({
        user: regularUser,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        caller.quickReplies.create({
          label: "Test",
          message: "Test message",
          sortOrder: 0,
        })
      ).rejects.toThrow("Unauthorized");
    });

    it("should prevent non-admin from viewing templates", async () => {
      const caller = appRouter.createCaller({
        user: regularUser,
        req: {} as any,
        res: {} as any,
      });

      await expect(caller.quickReplies.getAll()).rejects.toThrow("Unauthorized");
    });
  });

  describe("Session Notes and Tags", () => {
    it("should allow admin to update session notes", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const sessionId = `test-session-${Date.now()}`;

      // Create session
      await caller.chat.upsertSession({ sessionId });

      // Update notes
      const result = await caller.chat.updateNotesAndTags({
        sessionId,
        notes: "Customer interested in 4-player cabinet. Quoted $3500.",
        tags: null,
      });

      expect(result.success).toBe(true);

      // Verify notes were saved
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.ownerNotes).toBe("Customer interested in 4-player cabinet. Quoted $3500.");
    });

    it("should allow admin to update session tags", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const sessionId = `test-session-tags-${Date.now()}`;

      // Create session
      await caller.chat.upsertSession({ sessionId });

      // Update tags
      const result = await caller.chat.updateNotesAndTags({
        sessionId,
        notes: null,
        tags: ["hot_lead", "quoted_3500", "follow_up"],
      });

      expect(result.success).toBe(true);

      // Verify tags were saved
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.tags).toBeDefined();
      const tags = JSON.parse(session!.tags!);
      expect(tags).toEqual(["hot_lead", "quoted_3500", "follow_up"]);
    });

    it("should allow admin to update both notes and tags", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const sessionId = `test-session-both-${Date.now()}`;

      // Create session
      await caller.chat.upsertSession({ sessionId });

      // Update both
      const result = await caller.chat.updateNotesAndTags({
        sessionId,
        notes: "Wants custom artwork with Street Fighter theme",
        tags: ["custom_artwork", "street_fighter", "ready_to_buy"],
      });

      expect(result.success).toBe(true);

      // Verify both were saved
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.ownerNotes).toBe("Wants custom artwork with Street Fighter theme");
      const tags = JSON.parse(session!.tags!);
      expect(tags).toEqual(["custom_artwork", "street_fighter", "ready_to_buy"]);
    });

    it("should allow clearing notes and tags", async () => {
      const caller = appRouter.createCaller({
        user: adminUser,
        req: {} as any,
        res: {} as any,
      });

      const sessionId = `test-session-clear-${Date.now()}`;

      // Create session with notes and tags
      await caller.chat.upsertSession({ sessionId });
      await caller.chat.updateNotesAndTags({
        sessionId,
        notes: "Test notes",
        tags: ["test_tag"],
      });

      // Clear them
      const result = await caller.chat.updateNotesAndTags({
        sessionId,
        notes: null,
        tags: null,
      });

      expect(result.success).toBe(true);

      // Verify cleared
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.ownerNotes).toBeNull();
      expect(session?.tags).toBeNull();
    });

    it("should prevent non-admin from updating notes and tags", async () => {
      const caller = appRouter.createCaller({
        user: regularUser,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        caller.chat.updateNotesAndTags({
          sessionId: "test-session",
          notes: "Test",
          tags: ["test"],
        })
      ).rejects.toThrow("Unauthorized");
    });
  });

  describe("Database Functions", () => {
    it("should update session notes and tags in database", async () => {
      const sessionId = `db-test-${Date.now()}`;
      
      // Create session
      await db.upsertChatSession(sessionId);

      // Update notes and tags
      await db.updateSessionNotesAndTags(
        sessionId,
        "Database test notes",
        ["db_tag_1", "db_tag_2"]
      );

      // Verify
      const session = await db.getChatSession(sessionId);
      expect(session?.ownerNotes).toBe("Database test notes");
      const tags = JSON.parse(session!.tags!);
      expect(tags).toEqual(["db_tag_1", "db_tag_2"]);
    });

    it("should create and retrieve quick reply templates", async () => {
      await db.createQuickReplyTemplate(
        adminUser.id,
        "DB Test Template",
        "This is a database test message",
        0
      );

      const templates = await db.getQuickReplyTemplates(adminUser.id);
      expect(templates.some(t => t.label === "DB Test Template")).toBe(true);
    });

    it("should update quick reply template", async () => {
      // Create template
      await db.createQuickReplyTemplate(
        adminUser.id,
        "Update Test",
        "Original message",
        0
      );

      // Get template
      const templates = await db.getQuickReplyTemplates(adminUser.id);
      const template = templates.find(t => t.label === "Update Test");
      expect(template).toBeDefined();

      // Update it
      await db.updateQuickReplyTemplate(
        template!.id,
        adminUser.id,
        "Updated Label",
        "Updated message",
        1
      );

      // Verify
      const updated = await db.getQuickReplyTemplates(adminUser.id);
      const updatedTemplate = updated.find(t => t.id === template!.id);
      expect(updatedTemplate?.label).toBe("Updated Label");
      expect(updatedTemplate?.message).toBe("Updated message");
    });

    it("should delete quick reply template", async () => {
      // Create template
      await db.createQuickReplyTemplate(
        adminUser.id,
        "Delete Test",
        "To be deleted",
        0
      );

      // Get template
      const templates = await db.getQuickReplyTemplates(adminUser.id);
      const template = templates.find(t => t.label === "Delete Test");
      expect(template).toBeDefined();

      // Delete it
      await db.deleteQuickReplyTemplate(template!.id, adminUser.id);

      // Verify deletion
      const remaining = await db.getQuickReplyTemplates(adminUser.id);
      expect(remaining.find(t => t.id === template!.id)).toBeUndefined();
    });
  });
});
