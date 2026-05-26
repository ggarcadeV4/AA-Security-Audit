import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { shareAnalytics } from "../drizzle/schema";
import { eq, sql, desc } from "drizzle-orm";

const connection = mysql.createPool(process.env.DATABASE_URL!);
const db = drizzle(connection);

/**
 * Record a share button click
 */
export async function recordShareClick(data: {
  postSlug: string;
  platform: "twitter" | "facebook" | "linkedin" | "reddit" | "native";
  referrer?: string;
  userAgent?: string;
}) {
  await db.insert(shareAnalytics).values({
    postSlug: data.postSlug,
    platform: data.platform,
    referrer: data.referrer || null,
    userAgent: data.userAgent || null,
  });
}

/**
 * Get share analytics for a specific post
 */
export async function getPostShareAnalytics(postSlug: string) {
  const results = await db
    .select({
      platform: shareAnalytics.platform,
      count: sql<number>`COUNT(*)`.as("count"),
    })
    .from(shareAnalytics)
    .where(eq(shareAnalytics.postSlug, postSlug))
    .groupBy(shareAnalytics.platform);

  return results;
}

/**
 * Get overall share analytics across all posts
 */
export async function getAllShareAnalytics() {
  const results = await db
    .select({
      postSlug: shareAnalytics.postSlug,
      platform: shareAnalytics.platform,
      count: sql<number>`COUNT(*)`.as("count"),
    })
    .from(shareAnalytics)
    .groupBy(shareAnalytics.postSlug, shareAnalytics.platform)
    .orderBy(desc(sql`COUNT(*)`));

  return results;
}

/**
 * Get total shares by platform
 */
export async function getSharesByPlatform() {
  const results = await db
    .select({
      platform: shareAnalytics.platform,
      count: sql<number>`COUNT(*)`.as("count"),
    })
    .from(shareAnalytics)
    .groupBy(shareAnalytics.platform)
    .orderBy(desc(sql`COUNT(*)`));

  return results;
}

/**
 * Get recent share activity
 */
export async function getRecentShareActivity(limit: number = 50) {
  const results = await db
    .select()
    .from(shareAnalytics)
    .orderBy(desc(shareAnalytics.clickedAt))
    .limit(limit);

  return results;
}
