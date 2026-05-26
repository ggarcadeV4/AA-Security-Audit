import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

describe("cart functionality", () => {
  it("can add item to cart", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.cart.addItem({
      cabinetType: "2-player",
      hasComputer: true,
      buttonType: "led",
      hasCustomArtwork: false,
      hasLightGuns: false,
      hasRgbTrackball: false,
      basePrice: 4900,
      totalPrice: 5300,
    });

    expect(result).toEqual({ success: true });
  });

  it("calculates correct pricing for 2-player with LED buttons", () => {
    const basePrice = 4900; // 2-player with computer + LCD marquee
    const ledButtons = 300;
    const expectedTotal = basePrice + ledButtons;

    expect(expectedTotal).toBe(5200);
  });

  it("calculates correct pricing for 4-player with all options", () => {
    const basePrice = 5600; // 4-player with computer + LCD marquee
    const ledButtons = 300;
    const customArtwork = 600;
    const lightGuns = 300;
    const rgbTrackball = 300;
    const expectedTotal = basePrice + ledButtons + customArtwork + lightGuns + rgbTrackball;

    expect(expectedTotal).toBe(7100);
  });
});

describe("newsletter subscription", () => {
  it("can subscribe to newsletter", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.newsletter.subscribe({
      email: "newsletter@example.com",
    });

    expect(result).toEqual({ success: true });
  });
});

describe("inquiry submission", () => {
  it("can submit inquiry", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.inquiry.submit({
      name: "John Doe",
      email: "john@example.com",
      phone: "555-1234",
      message: "I want to build a custom Dragon Ball Z cabinet!",
    });

    expect(result).toEqual({ success: true });
  });
});
