// Arcade Assistant — Shared Edge Function Auth Guard
// Validates caller identity via Supabase JWT or x-device-id + cabinet_config lookup
// Used by all AI proxy and sign_url edge functions
import { createClient } from "npm:@supabase/supabase-js@2";

export interface AuthResult {
  authenticated: boolean;
  deviceId: string | null;
  userId: string | null;
  error: string | null;
}

// Rate limiting state (per-function instance, resets on cold start)
const requestCounts: Map<string, { count: number; windowStart: number }> = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 100; // 100 requests per minute per device

/**
 * Authenticate an incoming request against Supabase auth.
 * 
 * Strategy (ordered):
 * 1. Check Authorization header for a valid Supabase JWT → extract user_id
 * 2. Check x-device-id header → verify it exists in cabinet_config table
 * 3. If neither passes, reject with 401
 * 
 * This allows both:
 * - Cabinet-to-cloud calls (x-device-id from gateway)
 * - Authenticated user calls (JWT from browser/app)
 */
export async function authenticateRequest(req: Request): Promise<AuthResult> {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !supabaseAnonKey) {
    return { authenticated: false, deviceId: null, userId: null, error: "Supabase not configured" };
  }

  // Strategy 1: JWT auth via Authorization header
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.replace("Bearer ", "");
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false },
      global: { headers: { Authorization: `Bearer ${token}` } }
    });

    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (user && !error) {
      const deviceId = req.headers.get("x-device-id") || null;
      return { authenticated: true, deviceId, userId: user.id, error: null };
    }
  }

  // Strategy 2: x-device-id verification against cabinet_config
  const deviceId = req.headers.get("x-device-id");
  if (deviceId && deviceId !== "unknown" && supabaseServiceKey) {
    const admin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false }
    });

    const { data, error } = await admin
      .from("cabinet_config")
      .select("device_id")
      .eq("device_id", deviceId)
      .maybeSingle();

    if (data && !error) {
      return { authenticated: true, deviceId, userId: null, error: null };
    }
  }

  // Neither strategy passed
  return { authenticated: false, deviceId: null, userId: null, error: "Unauthorized: valid JWT or registered device_id required" };
}

/**
 * Check rate limit for a given caller identity.
 * Returns true if the request should be REJECTED (over limit).
 */
export function isRateLimited(callerId: string): boolean {
  const now = Date.now();
  const entry = requestCounts.get(callerId);

  if (!entry || (now - entry.windowStart) > RATE_LIMIT_WINDOW_MS) {
    // New window
    requestCounts.set(callerId, { count: 1, windowStart: now });
    return false;
  }

  entry.count++;
  if (entry.count > RATE_LIMIT_MAX_REQUESTS) {
    return true; // Over limit
  }

  return false;
}

/**
 * Build a 401 Unauthorized response with CORS headers.
 */
export function unauthorizedResponse(corsHeaders: Record<string, string>, message?: string): Response {
  return new Response(
    JSON.stringify({
      error: message || "Unauthorized",
      code: "AUTH_REQUIRED"
    }),
    {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    }
  );
}

/**
 * Build a 429 Too Many Requests response with CORS headers.
 */
export function rateLimitResponse(corsHeaders: Record<string, string>): Response {
  return new Response(
    JSON.stringify({
      error: "Rate limit exceeded. Max 100 requests per minute.",
      code: "RATE_LIMITED"
    }),
    {
      status: 429,
      headers: { ...corsHeaders, "Content-Type": "application/json", "Retry-After": "60" }
    }
  );
}
