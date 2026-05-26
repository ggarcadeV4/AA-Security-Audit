import { describe, it, expect, beforeEach } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";

describe("Saved Designs Feature", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    // Create a test context with no authenticated user (public access)
    caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });
  });

  it("should save a new cabinet design and return a unique design ID", async () => {
    const designInput = {
      cabinetType: "2-player" as const,
      hasComputer: true,
      buttonType: "led" as const,
      hasCustomArtwork: false,
      hasLightGuns: false,
      hasRgbTrackball: true,
      bodyColor: "black",
      trimColor: "purple",
      buttonColors: "white",
      sidePanelGraphic: "street-fighter",
      controlPanelOverlay: undefined,
      basePrice: "3000",
      totalPrice: "3600",
      artworkNotes: "Test design",
    };

    const result = await caller.savedDesigns.save(designInput);

    expect(result).toHaveProperty("designId");
    expect(result).toHaveProperty("url");
    expect(result.designId).toHaveLength(8);
    expect(result.url).toBe(`/design/${result.designId}`);
  });

  it("should retrieve a saved design by its ID", async () => {
    // First save a design
    const designInput = {
      cabinetType: "4-player" as const,
      hasComputer: false,
      buttonType: "standard" as const,
      hasCustomArtwork: true,
      hasLightGuns: true,
      hasRgbTrackball: false,
      bodyColor: "white",
      trimColor: "red",
      buttonColors: "black",
      sidePanelGraphic: "harley-davidson",
      controlPanelOverlay: undefined,
      basePrice: "2500",
      totalPrice: "3400",
      artworkNotes: "Harley theme",
    };

    const saveResult = await caller.savedDesigns.save(designInput);
    const designId = saveResult.designId;

    // Now retrieve it
    const retrievedDesign = await caller.savedDesigns.getById({ designId });

    expect(retrievedDesign).toBeDefined();
    expect(retrievedDesign.designId).toBe(designId);
    expect(retrievedDesign.cabinetType).toBe("4-player");
    expect(retrievedDesign.hasComputer).toBe(false);
    expect(retrievedDesign.buttonType).toBe("standard");
    expect(retrievedDesign.hasCustomArtwork).toBe(true);
    expect(retrievedDesign.hasLightGuns).toBe(true);
    expect(retrievedDesign.hasRgbTrackball).toBe(false);
    expect(retrievedDesign.bodyColor).toBe("white");
    expect(retrievedDesign.trimColor).toBe("red");
    expect(retrievedDesign.sidePanelGraphic).toBe("harley-davidson");
    expect(retrievedDesign.totalPrice).toBe("3400.00");
  });

  it("should increment view count when retrieving a design", async () => {
    // Save a design
    const designInput = {
      cabinetType: "2-player" as const,
      hasComputer: true,
      buttonType: "led" as const,
      hasCustomArtwork: false,
      hasLightGuns: false,
      hasRgbTrackball: false,
      basePrice: "3000",
      totalPrice: "3000",
    };

    const saveResult = await caller.savedDesigns.save(designInput);
    const designId = saveResult.designId;

    // Retrieve it multiple times
    const firstView = await caller.savedDesigns.getById({ designId });
    expect(firstView.viewCount).toBeGreaterThanOrEqual(0); // View count starts at 0

    const secondView = await caller.savedDesigns.getById({ designId });
    expect(secondView.viewCount).toBeGreaterThan(firstView.viewCount);

    const thirdView = await caller.savedDesigns.getById({ designId });
    expect(thirdView.viewCount).toBeGreaterThan(secondView.viewCount);
  });

  it("should throw error when retrieving non-existent design", async () => {
    await expect(
      caller.savedDesigns.getById({ designId: "INVALID1" })
    ).rejects.toThrow("Design not found");
  });

  it("should generate unique design IDs for multiple saves", async () => {
    const designInput = {
      cabinetType: "2-player" as const,
      hasComputer: true,
      buttonType: "led" as const,
      hasCustomArtwork: false,
      hasLightGuns: false,
      hasRgbTrackball: false,
      basePrice: "3000",
      totalPrice: "3000",
    };

    const result1 = await caller.savedDesigns.save(designInput);
    const result2 = await caller.savedDesigns.save(designInput);
    const result3 = await caller.savedDesigns.save(designInput);

    expect(result1.designId).not.toBe(result2.designId);
    expect(result2.designId).not.toBe(result3.designId);
    expect(result1.designId).not.toBe(result3.designId);
  });
});
