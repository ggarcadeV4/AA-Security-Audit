import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";

describe("Chat API", () => {
  const sessionId = `test-session-${Date.now()}`;
  
  describe("Session Management", () => {
    it("should create a new chat session", async () => {
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      const result = await caller.chat.upsertSession({ sessionId });
      
      expect(result).toBeDefined();
      expect(result.sessionId).toBe(sessionId);
      expect(result.status).toBe("active");
      expect(result.interestLevel).toBe("browsing");
    });

    it("should get existing chat session", async () => {
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      // Create session first
      await caller.chat.upsertSession({ sessionId });
      
      // Get session
      const result = await caller.chat.getSession({ sessionId });
      
      expect(result).toBeDefined();
      expect(result?.sessionId).toBe(sessionId);
    });

    it("should update interest level", async () => {
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      // Create session
      await caller.chat.upsertSession({ sessionId });
      
      // Update interest level
      await caller.chat.updateInterestLevel({
        sessionId,
        level: "serious",
      });
      
      // Verify update
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.interestLevel).toBe("serious");
    });
  });

  describe("Message Management", () => {
    it("should add user message to session", async () => {
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      // Create session
      await caller.chat.upsertSession({ sessionId });
      
      // Add message
      const result = await caller.chat.addMessage({
        sessionId,
        role: "user",
        content: "I'm interested in a 4-player cabinet",
      });
      
      expect(result.success).toBe(true);
    });

    it("should add assistant message to session", async () => {
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      // Create session
      await caller.chat.upsertSession({ sessionId });
      
      // Add message
      const result = await caller.chat.addMessage({
        sessionId,
        role: "assistant",
        content: "Great! Our 4-player cabinets start at $5,600.",
      });
      
      expect(result.success).toBe(true);
    });

    it("should retrieve all messages for a session", async () => {
      const testSessionId = `test-messages-${Date.now()}`;
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      // Create session
      await caller.chat.upsertSession({ sessionId: testSessionId });
      
      // Add messages
      await caller.chat.addMessage({
        sessionId: testSessionId,
        role: "user",
        content: "What's the price?",
      });
      
      await caller.chat.addMessage({
        sessionId: testSessionId,
        role: "assistant",
        content: "Prices start at $2,800 for 2-player cabinets.",
      });
      
      // Get messages
      const messages = await caller.chat.getMessages({ sessionId: testSessionId });
      
      expect(messages).toHaveLength(2);
      expect(messages[0].role).toBe("user");
      expect(messages[1].role).toBe("assistant");
    });
  });

  describe("Handoff System", () => {
    it("should request handoff with reason", async () => {
      const caller = appRouter.createCaller({ user: null, req: {} as any, res: {} as any });
      
      // Create session
      await caller.chat.upsertSession({ sessionId });
      
      // Request handoff
      const result = await caller.chat.requestHandoff({
        sessionId,
        reason: "Customer asking about custom pricing for bulk order",
      });
      
      expect(result.success).toBe(true);
      
      // Verify session status changed
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.status).toBe("handed_off");
      expect(session?.handoffRequested).toBe(true);
      expect(session?.handoffReason).toContain("bulk order");
    });

    it("should allow owner to take over session", async () => {
      const adminUser = {
        id: 1,
        openId: "admin-123",
        name: "Admin",
        email: "admin@test.com",
        role: "admin" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      };
      
      const caller = appRouter.createCaller({ 
        user: adminUser, 
        req: {} as any, 
        res: {} as any 
      });
      
      // Create session and request handoff
      await caller.chat.upsertSession({ sessionId });
      await caller.chat.requestHandoff({
        sessionId,
        reason: "Customer needs help",
      });
      
      // Owner takes over
      const result = await caller.chat.ownerTakeOver({ sessionId });
      
      expect(result.success).toBe(true);
      
      // Verify status
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.status).toBe("owner_active");
      expect(session?.ownerTookOver).toBe(true);
    });

    it("should allow owner to release session back to AI", async () => {
      const adminUser = {
        id: 1,
        openId: "admin-123",
        name: "Admin",
        email: "admin@test.com",
        role: "admin" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      };
      
      const caller = appRouter.createCaller({ 
        user: adminUser, 
        req: {} as any, 
        res: {} as any 
      });
      
      // Create session, request handoff, owner takes over
      await caller.chat.upsertSession({ sessionId });
      await caller.chat.requestHandoff({
        sessionId,
        reason: "Customer needs help",
      });
      await caller.chat.ownerTakeOver({ sessionId });
      
      // Owner releases
      const result = await caller.chat.ownerRelease({ sessionId });
      
      expect(result.success).toBe(true);
      
      // Verify status
      const session = await caller.chat.getSession({ sessionId });
      expect(session?.status).toBe("active");
    });

    it("should prevent non-admin from taking over session", async () => {
      const regularUser = {
        id: 2,
        openId: "user-456",
        name: "User",
        email: "user@test.com",
        role: "user" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      };
      
      const caller = appRouter.createCaller({ 
        user: regularUser, 
        req: {} as any, 
        res: {} as any 
      });
      
      // Create session
      await caller.chat.upsertSession({ sessionId });
      
      // Try to take over (should fail)
      await expect(
        caller.chat.ownerTakeOver({ sessionId })
      ).rejects.toThrow("Unauthorized");
    });
  });

  describe("Owner Dashboard Queries", () => {
    it("should get handoff sessions for admin", async () => {
      const adminUser = {
        id: 1,
        openId: "admin-123",
        name: "Admin",
        email: "admin@test.com",
        role: "admin" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      };
      
      const caller = appRouter.createCaller({ 
        user: adminUser, 
        req: {} as any, 
        res: {} as any 
      });
      
      // Create session and request handoff
      await caller.chat.upsertSession({ sessionId });
      await caller.chat.requestHandoff({
        sessionId,
        reason: "Customer ready to buy",
      });
      
      // Get handoff sessions
      const sessions = await caller.chat.getHandoffSessions();
      
      expect(sessions).toBeDefined();
      expect(Array.isArray(sessions)).toBe(true);
      // Should include our session
      const ourSession = sessions.find(s => s.sessionId === sessionId);
      expect(ourSession).toBeDefined();
      expect(ourSession?.status).toBe("handed_off");
    });

    it("should prevent non-admin from viewing dashboard", async () => {
      const regularUser = {
        id: 2,
        openId: "user-456",
        name: "User",
        email: "user@test.com",
        role: "user" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      };
      
      const caller = appRouter.createCaller({ 
        user: regularUser, 
        req: {} as any, 
        res: {} as any 
      });
      
      // Try to get handoff sessions (should fail)
      await expect(
        caller.chat.getHandoffSessions()
      ).rejects.toThrow("Unauthorized");
    });
  });
});
