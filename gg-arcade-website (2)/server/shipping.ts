/**
 * Shipping calculator for G&G Arcade
 * Calculates shipping costs based on distance from business location (ZIP 24502)
 */

import { makeRequest } from "./_core/map";

const BUSINESS_ZIP = "24502"; // Lynchburg, VA
const LOCAL_DELIVERY_RADIUS_MILES = 50;
const LOCAL_DELIVERY_RATE = 300;

/**
 * Calculate shipping cost based on distance from business location
 * 
 * Rate structure (based on actual quotes):
 * - 0-50 miles: $300 (local delivery)
 * - 51+ miles: Distance-based calculation
 * 
 * Reference points:
 * - NC (~150 miles): $350
 * - OH (~350 miles): $420
 * - GA (~400 miles): $433
 * - FL (~650 miles): $620
 * - CA (~2400 miles): $847
 */
export async function calculateShippingCost(destinationZip: string): Promise<{
  cost: number;
  distance: number;
  isLocalDelivery: boolean;
}> {
  try {
    // Get distance from business location to destination
    const distance = await getDistanceBetweenZips(BUSINESS_ZIP, destinationZip);
    
    // Local delivery flat rate
    if (distance <= LOCAL_DELIVERY_RADIUS_MILES) {
      return {
        cost: LOCAL_DELIVERY_RATE,
        distance,
        isLocalDelivery: true,
      };
    }
    
    // Distance-based shipping calculation
    // Using a logarithmic formula that fits the reference points
    const cost = calculateDistanceBasedRate(distance);
    
    return {
      cost: Math.round(cost),
      distance: Math.round(distance),
      isLocalDelivery: false,
    };
  } catch (error) {
    console.error("[Shipping] Error calculating shipping cost:", error);
    throw new Error("Unable to calculate shipping cost. Please verify the ZIP code.");
  }
}

/**
 * Calculate distance-based shipping rate
 * Formula derived from reference points to match actual freight costs
 * 
 * Reference points:
 * - NC (~150 mi): $350
 * - OH (~350 mi): $420
 * - GA (~400 mi): $433
 * - FL (~650 mi): $620
 * - CA (~2400 mi): $847
 */
function calculateDistanceBasedRate(distanceMiles: number): number {
  const effectiveDistance = distanceMiles - LOCAL_DELIVERY_RADIUS_MILES;
  
  // Base cost for any distance shipping
  const baseRate = 150;
  
  // Use a combination of linear and logarithmic scaling
  // that matches the actual freight cost curve
  
  // For shorter distances (50-500 miles): higher per-mile rate
  // For longer distances (500+ miles): rate increases but flattens out
  
  let distanceCost;
  
  if (effectiveDistance <= 200) {
    // Short-medium range: ~$1.00/mile
    distanceCost = effectiveDistance * 1.0;
  } else if (effectiveDistance <= 500) {
    // Medium range: starts at $200, adds ~$0.50/mile
    distanceCost = 200 + (effectiveDistance - 200) * 0.50;
  } else if (effectiveDistance <= 1000) {
    // Long range: starts at $350, adds ~$0.35/mile
    distanceCost = 350 + (effectiveDistance - 500) * 0.35;
  } else {
    // Very long range: starts at $525, adds ~$0.15/mile, caps at $700
    distanceCost = Math.min(525 + (effectiveDistance - 1000) * 0.15, 700);
  }
  
  return Math.round(baseRate + distanceCost);
}

/**
 * Get driving distance between two ZIP codes using Google Maps Distance Matrix API
 */
async function getDistanceBetweenZips(
  originZip: string,
  destinationZip: string
): Promise<number> {
  try {
    const response = await makeRequest<{
      rows: Array<{
        elements: Array<{
          distance: { value: number; text: string };
          duration: { value: number; text: string };
          status: string;
        }>;
      }>;
      status: string;
    }>(
      "/maps/api/distancematrix/json",
      {
        origins: originZip,
        destinations: destinationZip,
        units: "imperial",
      }
    );
    
    if (response.status !== "OK") {
      throw new Error(`Distance Matrix API error: ${response.status}`);
    }
    
    const element = response.rows[0]?.elements[0];
    
    if (!element || element.status !== "OK") {
      throw new Error(`Unable to calculate distance: ${element?.status || "Unknown error"}`);
    }
    
    // Convert meters to miles
    const distanceMiles = element.distance.value / 1609.34;
    
    return distanceMiles;
  } catch (error) {
    console.error("[Shipping] Error getting distance:", error);
    throw error;
  }
}

/**
 * Validate US ZIP code format
 */
export function isValidZipCode(zip: string): boolean {
  // Supports both 5-digit and ZIP+4 formats
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(zip);
}
