export type CabinetType = "2-player" | "4-player";
export type ButtonType = "standard" | "led";

export interface CabinetVisualCustomization {
  bodyColor: string;
  trimColor: string;
  buttonColor: string;
  sidePanelGraphic: string;
  marqueeGraphic: string;
}

export interface CabinetConfiguration {
  cabinetType: CabinetType;
  hasComputer: boolean;
  buttonType: ButtonType;
  hasCustomArtwork: boolean;
  hasLightGuns: boolean;
  hasRgbTrackball: boolean;
  artworkNotes?: string;
  visualCustomization?: CabinetVisualCustomization;
}

export interface PricingBreakdown {
  basePrice: number;
  buttonUpgrade: number;
  customArtwork: number;
  lightGuns: number;
  rgbTrackball: number;
  total: number;
}

// Pricing constants
export const PRICING = {
  "2-player": {
    withComputer: 4900,
    withoutComputer: 2800,
  },
  "4-player": {
    withComputer: 5600,
  },
  buttons: {
    standard: 100,
    led: 300,
  },
  customArtwork: 600,
  lightGuns: 300,
  rgbTrackball: 300,
} as const;

export function calculatePrice(config: CabinetConfiguration): PricingBreakdown {
  // Base price
  let basePrice = 0;
  if (config.cabinetType === "2-player") {
    basePrice = config.hasComputer 
      ? PRICING["2-player"].withComputer 
      : PRICING["2-player"].withoutComputer;
  } else {
    basePrice = PRICING["4-player"].withComputer;
  }
  
  // Button upgrade
  const buttonUpgrade = PRICING.buttons[config.buttonType];
  
  // Optional add-ons
  const customArtwork = config.hasCustomArtwork ? PRICING.customArtwork : 0;
  const lightGuns = config.hasLightGuns ? PRICING.lightGuns : 0;
  const rgbTrackball = config.hasRgbTrackball ? PRICING.rgbTrackball : 0;
  
  const total = basePrice + buttonUpgrade + customArtwork + lightGuns + rgbTrackball;
  
  return {
    basePrice,
    buttonUpgrade,
    customArtwork,
    lightGuns,
    rgbTrackball,
    total,
  };
}
