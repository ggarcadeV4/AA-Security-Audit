import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";

describe("Chatbot", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    caller = appRouter.createCaller({ user: null });
  });

  it("should respond to a greeting", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "Hello!",
    });

    expect(result.message).toBeTruthy();
    expect(typeof result.message).toBe("string");
    expect(result.message.length).toBeGreaterThan(0);
  });

  it("should answer questions about cabinet models", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "What cabinet models do you offer?",
    });

    expect(result.message).toBeTruthy();
    expect(result.message.toLowerCase()).toMatch(/2-player|4-player|cabinet/);
  });

  it("should provide shipping information", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "How much does shipping cost to California?",
    });

    expect(result.message).toBeTruthy();
    expect(result.message.toLowerCase()).toMatch(/shipping|california|cost|\$|deliver/);
  });

  it("should explain customization options", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "What is an LED blinky?",
    });

    expect(result.message).toBeTruthy();
    expect(result.message.toLowerCase()).toMatch(/led|button|light|blink/);
  });

  it("should provide build timeline information", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "How long does it take to build a cabinet?",
    });

    expect(result.message).toBeTruthy();
    expect(result.message.toLowerCase()).toMatch(/week|day|time|build/);
  });

  it("should handle conversation history", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "Tell me more about that",
      conversationHistory: [
        { role: "user", content: "What is a dynamic marquee?" },
        { role: "assistant", content: "A dynamic marquee is an animated LED display at the top of your cabinet." },
      ],
    });

    expect(result.message).toBeTruthy();
    expect(typeof result.message).toBe("string");
  });

  it("should handle errors gracefully", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "",
    });

    expect(result.message).toBeTruthy();
    expect(typeof result.message).toBe("string");
  });

  it("should mention video demonstrations when relevant", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "Can you show me how the LED blinky works?",
    });

    expect(result.message).toBeTruthy();
    expect(result.message.toLowerCase()).toMatch(/video|demonstration|demo|show/);
  });
});

describe("Chatbot Price Policy", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    caller = appRouter.createCaller({ user: null });
  });

  it("should NOT mention specific prices when asked about cabinet costs", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "How much does a 2-player cabinet cost?",
    });

    expect(result.message).toBeTruthy();
    
    // Should NOT contain specific dollar amounts
    expect(result.message).not.toMatch(/\$\d{1,3}(,\d{3})*(\.\d{2})?/);
    expect(result.message).not.toMatch(/\d+\s*dollars?/i);
    
    // Should redirect to quote form
    expect(result.message.toLowerCase()).toMatch(/quote|contact|custom|pricing/);
  });

  it("should NOT mention prices for upgrade options", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "How much do LED blinky buttons cost?",
    });

    expect(result.message).toBeTruthy();
    
    // Should NOT contain prices
    expect(result.message).not.toMatch(/\$\d+/);
    expect(result.message).not.toMatch(/\+\$\d+/);
    
    // Should explain the feature without pricing
    expect(result.message.toLowerCase()).toMatch(/led|button/);
  });

  it("should redirect pricing questions to quote form", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "What's the price range for your cabinets?",
    });

    expect(result.message).toBeTruthy();
    
    // Should NOT give specific prices
    expect(result.message).not.toMatch(/\$\d+/);
    expect(result.message).not.toMatch(/starting at/i);
    
    // Should mention quote/contact
    expect(result.message.toLowerCase()).toMatch(/quote|request|contact/);
  });

  it("should NOT mention computer pricing", async () => {
    const result = await caller.chatbot.sendMessage({
      message: "How much is the gaming computer?",
    });

    expect(result.message).toBeTruthy();
    
    // Should NOT contain price ranges
    expect(result.message).not.toMatch(/\$\d+/);
    expect(result.message).not.toMatch(/\d+-\d+/); // Range like 800-1800
  });
});
