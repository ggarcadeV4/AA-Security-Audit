import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";

describe("ElevenLabs TTS", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  it("should generate audio from text", async () => {
    caller = appRouter.createCaller({ user: null });

    const result = await caller.tts.speak({
      text: "Hello, welcome to G&G Arcade!",
    });

    expect(result).toBeTruthy();
    expect(result.audio).toBeTruthy();
    expect(typeof result.audio).toBe("string");
    expect(result.audio.length).toBeGreaterThan(0);
    expect(result.mimeType).toBe("audio/mpeg");
  }, 15000); // Longer timeout for API call

  it("should handle markdown formatting in text", async () => {
    caller = appRouter.createCaller({ user: null });

    const result = await caller.tts.speak({
      text: "Check out our **LED blinky** feature! [Learn more](https://example.com)",
    });

    expect(result).toBeTruthy();
    expect(result.audio).toBeTruthy();
    expect(result.mimeType).toBe("audio/mpeg");
  }, 15000);

  it("should handle long text", async () => {
    caller = appRouter.createCaller({ user: null });

    const longText = "G&G Arcade specializes in custom arcade cabinets. We offer 2-player and 4-player models with various customization options including LED blinky buttons, dynamic marquees, light guns, and RGB trackballs. Our cabinets are handcrafted with modern technology and ship anywhere in the United States.";

    const result = await caller.tts.speak({
      text: longText,
    });

    expect(result).toBeTruthy();
    expect(result.audio).toBeTruthy();
    expect(result.mimeType).toBe("audio/mpeg");
  }, 20000);
});
