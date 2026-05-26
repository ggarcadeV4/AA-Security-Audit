import { eq, desc, and, like, gte, lte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  newsletterSubscribers,
  InsertNewsletterSubscriber,
  guideDownloads,
  InsertGuideDownload,
  inquiries,
  InsertInquiry,
  quoteRequests,
  quickReplyTemplates,
  InsertQuoteRequest,
  orders,
  InsertOrder,
  cartItems,
  InsertCartItem,
  orderProgressUpdates,
  InsertOrderProgressUpdate,
  orderProgressPhotos,
  InsertOrderProgressPhoto,
  blogPosts,
  InsertBlogPost,
  savedDesigns,
  InsertSavedDesign,
  SavedDesign,
  chatSessions,
  InsertChatSession,
  ChatSession,
  chatMessages,
  InsertChatMessage,
  ChatMessage,
  leadScores,
  InsertLeadScore,
  LeadScore,
  leadActivities,
  InsertLeadActivity,
  LeadActivity,
  configuratorSessions,
  InsertConfiguratorSession,
  ConfiguratorSession
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Newsletter subscribers
export async function addNewsletterSubscriber(email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const subscriber: InsertNewsletterSubscriber = { email };
  await db.insert(newsletterSubscribers).values(subscriber).onDuplicateKeyUpdate({
    set: { email },
  });
  
  return subscriber;
}

export async function getAllNewsletterSubscribers() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(newsletterSubscribers);
}

// Guide downloads (lead magnet)
export async function trackGuideDownload(email: string, name?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const download: InsertGuideDownload = { email, name };
  await db.insert(guideDownloads).values(download);
  
  return download;
}

export async function getAllGuideDownloads() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(guideDownloads).orderBy(desc(guideDownloads.downloadedAt));
}

// Inquiries
export async function createInquiry(inquiry: InsertInquiry) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(inquiries).values(inquiry);
  return result;
}

// Quote Requests
export async function createQuoteRequest(quoteRequest: InsertQuoteRequest) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(quoteRequests).values(quoteRequest);
  return result;
}

export async function getAllQuoteRequests() {
  const db = await getDb();
  if (!db) return [];
  
  const results = await db.select().from(quoteRequests).orderBy(desc(quoteRequests.createdAt));
  return results;
}

export async function getAllInquiries() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(inquiries);
}

export async function updateInquiryStatus(id: number, status: "new" | "contacted" | "completed") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
}

// Orders
export async function createOrder(order: InsertOrder) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Generate unique order number
  const year = new Date().getFullYear();
  const prefix = `GGA-${year}-`;
  
  // Find the latest order number for this year
  const latestOrder = await db
    .select({ orderNumber: orders.orderNumber })
    .from(orders)
    .where(like(orders.orderNumber, `${prefix}%`))
    .orderBy(desc(orders.orderNumber))
    .limit(1);
  
  let nextNumber = 1;
  if (latestOrder.length > 0 && latestOrder[0].orderNumber) {
    const lastNumber = parseInt(latestOrder[0].orderNumber.split('-')[2]);
    nextNumber = lastNumber + 1;
  }
  
  const orderNumber = `${prefix}${nextNumber.toString().padStart(4, '0')}`;
  
  // Insert order with generated order number
  const result = await db.insert(orders).values({
    ...order,
    orderNumber,
  });
  
  // Get the inserted order ID
  const insertId = Number((result as any).insertId);
  
  return { orderId: insertId, orderNumber };
}

export async function getOrderById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getOrdersByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(orders).where(eq(orders.userId, userId));
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(orders);
}

export async function updateOrderPaymentStatus(
  id: number, 
  paymentStatus: "pending" | "paid" | "failed" | "refunded",
  stripePaymentIntentId?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: any = { paymentStatus };
  if (stripePaymentIntentId) {
    updateData.stripePaymentIntentId = stripePaymentIntentId;
  }
  
  await db.update(orders).set(updateData).where(eq(orders.id, id));
}

export async function updateOrderStatus(
  id: number,
  orderStatus: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled"
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(orders).set({ orderStatus }).where(eq(orders.id, id));
}

// Cart items
export async function addCartItem(item: InsertCartItem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(cartItems).values(item);
  return result;
}

export async function getCartItemsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(cartItems).where(eq(cartItems.userId, userId));
}

export async function removeCartItem(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(cartItems).where(eq(cartItems.id, id));
}

export async function clearCartForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// Order progress tracking
export async function getOrderWithProgress(email: string, orderNumber: number) {
  const db = await getDb();
  if (!db) return null;
  
  // Get order by email and ID
  const orderResult = await db
    .select()
    .from(orders)
    .where(eq(orders.id, orderNumber));
  
  if (orderResult.length === 0) return null;
  
  const order = orderResult[0];
  
  // Check if email matches
  if (order.customerEmail !== email) return null;
  
  // Get progress updates for this order (newest first)
  const updates = await db
    .select()
    .from(orderProgressUpdates)
    .where(eq(orderProgressUpdates.orderId, orderNumber))
    .orderBy(desc(orderProgressUpdates.createdAt));
  
  // Get photos for each update
  const updatesWithPhotos = await Promise.all(
    updates.map(async (update) => {
      const photos = await db
        .select()
        .from(orderProgressPhotos)
        .where(eq(orderProgressPhotos.progressUpdateId, update.id));
      
      return {
        ...update,
        photos,
      };
    })
  );
  
  return {
    order,
    updates: updatesWithPhotos,
  };
}

export async function addProgressUpdate(update: InsertOrderProgressUpdate) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(orderProgressUpdates).values(update);
  return result;
}

export async function addProgressPhoto(photo: InsertOrderProgressPhoto) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(orderProgressPhotos).values(photo);
  return result;
}


// ===== Blog Functions =====

export async function createBlogPost(post: InsertBlogPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(blogPosts).values(post);
  return result;
}

export async function updateBlogPost(id: number, post: Partial<InsertBlogPost>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.update(blogPosts).set(post).where(eq(blogPosts.id, id));
  return result;
}

export async function deleteBlogPost(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.delete(blogPosts).where(eq(blogPosts.id, id));
  return result;
}

export async function getBlogPostById(id: number) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
  return result[0] || null;
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
  return result[0] || null;
}

export async function getAllBlogPosts(status?: "draft" | "published") {
  const db = await getDb();
  if (!db) return [];
  
  let query = db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  
  if (status) {
    query = query.where(eq(blogPosts.status, status)) as any;
  }
  
  return await query;
}

export async function getPublishedBlogPosts() {
  return getAllBlogPosts("published");
}

/**
 * Generate a unique 8-character design ID
 */
function generateDesignId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Save a new cabinet design and return the unique design ID
 */
export async function saveDesign(design: Omit<InsertSavedDesign, 'designId' | 'viewCount'>): Promise<string> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Generate unique design ID (retry if collision)
  let designId = generateDesignId();
  let attempts = 0;
  while (attempts < 5) {
    try {
      await db.insert(savedDesigns).values({
        ...design,
        designId,
        viewCount: 0
      });
      return designId;
    } catch (error: any) {
      if (error.code === 'ER_DUP_ENTRY') {
        designId = generateDesignId();
        attempts++;
      } else {
        throw error;
      }
    }
  }
  throw new Error("Failed to generate unique design ID");
}

/**
 * Get a saved design by its design ID
 */
export async function getDesignById(designId: string): Promise<SavedDesign | null> {
  const db = await getDb();
  if (!db) return null;
  
  const results = await db.select().from(savedDesigns).where(eq(savedDesigns.designId, designId)).limit(1);
  return results[0] || null;
}

/**
 * Increment view count for a design
 */
export async function incrementDesignViews(designId: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  
  const design = await getDesignById(designId);
  if (!design) return;
  
  await db.update(savedDesigns)
    .set({ viewCount: (design.viewCount || 0) + 1 })
    .where(eq(savedDesigns.designId, designId));
}

// ===== Chat Session Functions =====

/**
 * Create or get existing chat session
 */
export async function upsertChatSession(sessionId: string, data?: Partial<InsertChatSession>): Promise<ChatSession> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Try to get existing session
  const existing = await db.select().from(chatSessions).where(eq(chatSessions.sessionId, sessionId)).limit(1);
  
  if (existing.length > 0) {
    // Update existing session
    if (data) {
      await db.update(chatSessions)
        .set({ ...data })
        .where(eq(chatSessions.sessionId, sessionId));
      
      const updated = await db.select().from(chatSessions).where(eq(chatSessions.sessionId, sessionId)).limit(1);
      return updated[0];
    }
    return existing[0];
  }
  
  // Create new session
  await db.insert(chatSessions).values({
    sessionId,
    ...data
  });
  
  const created = await db.select().from(chatSessions).where(eq(chatSessions.sessionId, sessionId)).limit(1);
  return created[0];
}

/**
 * Get chat session by ID
 */
export async function getChatSession(sessionId: string): Promise<ChatSession | null> {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(chatSessions).where(eq(chatSessions.sessionId, sessionId)).limit(1);
  return result[0] || null;
}

/**
 * Get all active chat sessions (for owner dashboard)
 */
export async function getActiveChatSessions(): Promise<ChatSession[]> {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(chatSessions)
    .where(eq(chatSessions.status, "active"))
    .orderBy(desc(chatSessions.lastMessageAt));
}

/**
 * Get all sessions that need handoff (for owner dashboard)
 */
export async function getHandoffSessions(): Promise<ChatSession[]> {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(chatSessions)
    .where(eq(chatSessions.status, "handed_off"))
    .orderBy(desc(chatSessions.handoffRequestedAt));
}

/**
 * Get all sessions where owner is active
 */
export async function getOwnerActiveSessions(): Promise<ChatSession[]> {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(chatSessions)
    .where(eq(chatSessions.status, "owner_active"))
    .orderBy(desc(chatSessions.lastMessageAt));
}

/**
 * Request handoff for a session
 */
export async function requestHandoff(sessionId: string, reason: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(chatSessions)
    .set({
      handoffRequested: true,
      handoffReason: reason,
      handoffRequestedAt: new Date(),
      status: "handed_off"
    })
    .where(eq(chatSessions.sessionId, sessionId));
}

/**
 * Owner takes over a session
 */
export async function ownerTakeOver(sessionId: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(chatSessions)
    .set({
      ownerTookOver: true,
      ownerTookOverAt: new Date(),
      status: "owner_active"
    })
    .where(eq(chatSessions.sessionId, sessionId));
}

/**
 * Owner releases a session back to AI
 */
export async function ownerRelease(sessionId: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(chatSessions)
    .set({
      ownerReleasedAt: new Date(),
      status: "active"
    })
    .where(eq(chatSessions.sessionId, sessionId));
}

/**
 * Add a message to a chat session
 */
export async function addChatMessage(message: InsertChatMessage): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(chatMessages).values(message);
  
  // Update session's lastMessageAt
  await db.update(chatSessions)
    .set({ lastMessageAt: new Date() })
    .where(eq(chatSessions.sessionId, message.sessionId));
}

/**
 * Get all messages for a session
 */
export async function getChatMessages(sessionId: string): Promise<ChatMessage[]> {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(chatMessages)
    .where(eq(chatMessages.sessionId, sessionId))
    .orderBy(chatMessages.createdAt);
}

/**
 * Update session interest level
 */
export async function updateInterestLevel(
  sessionId: string, 
  level: "browsing" | "interested" | "serious" | "ready_to_buy"
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(chatSessions)
    .set({ interestLevel: level })
    .where(eq(chatSessions.sessionId, sessionId));
}

/**
 * Update owner status (available, away, busy)
 */
export async function updateOwnerStatus(
  userId: number,
  status: "available" | "away" | "busy"
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(users)
    .set({ ownerStatus: status })
    .where(eq(users.id, userId));
}

/**
 * Get owner status
 */
export async function getOwnerStatus(userId: number): Promise<"available" | "away" | "busy" | null> {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  return result[0]?.ownerStatus || null;
}

/**
 * Update session notes and tags
 */
export async function updateSessionNotesAndTags(
  sessionId: string,
  notes: string | null,
  tags: string[] | null
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(chatSessions)
    .set({
      ownerNotes: notes,
      tags: tags ? JSON.stringify(tags) : null,
    })
    .where(eq(chatSessions.sessionId, sessionId));
}

/**
 * Quick Reply Templates
 */
export async function createQuickReplyTemplate(
  userId: number,
  label: string,
  message: string,
  sortOrder: number = 0
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(quickReplyTemplates).values({
    userId,
    label,
    message,
    sortOrder,
  });
}

export async function getQuickReplyTemplates(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select()
    .from(quickReplyTemplates)
    .where(eq(quickReplyTemplates.userId, userId))
    .orderBy(quickReplyTemplates.sortOrder);
}

export async function updateQuickReplyTemplate(
  id: number,
  userId: number,
  label: string,
  message: string,
  sortOrder: number
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(quickReplyTemplates)
    .set({ label, message, sortOrder })
    .where(and(
      eq(quickReplyTemplates.id, id),
      eq(quickReplyTemplates.userId, userId)
    ));
}

export async function deleteQuickReplyTemplate(id: number, userId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(quickReplyTemplates)
    .where(and(
      eq(quickReplyTemplates.id, id),
      eq(quickReplyTemplates.userId, userId)
    ));
}

// ===== Lead Scoring Functions =====

/**
 * Point values for different actions
 */
export const LEAD_SCORE_POINTS = {
  guide_download: 10,
  account_creation: 20,
  quote_request: 50,
  contact_form: 15,
  cabinet_config: 30,
  cart_addition: 40,
  newsletter_signup: 5,
} as const;

/**
 * Calculate tier based on total score
 */
function calculateTier(totalScore: number): 'hot' | 'warm' | 'cold' {
  if (totalScore >= 75) return 'hot';
  if (totalScore >= 30) return 'warm';
  return 'cold';
}

/**
 * Track a lead activity and update their score
 */
export async function trackLeadActivity(
  email: string,
  actionType: keyof typeof LEAD_SCORE_POINTS,
  userId?: number | null,
  name?: string | null,
  metadata?: any
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const pointsAwarded = LEAD_SCORE_POINTS[actionType];

  // Insert activity record
  await db.insert(leadActivities).values({
    userId,
    email,
    actionType,
    pointsAwarded,
    metadata: metadata ? JSON.stringify(metadata) : null,
  });

  // Check if lead score exists
  const existingScore = await db.select()
    .from(leadScores)
    .where(eq(leadScores.email, email))
    .limit(1);

  if (existingScore.length > 0) {
    // Update existing score
    const oldScore = existingScore[0].totalScore;
    const oldTier = existingScore[0].tier;
    const newScore = oldScore + pointsAwarded;
    const newTier = calculateTier(newScore);

    // Check if lead just became hot and hasn't been notified yet
    const justBecameHot = oldTier !== 'hot' && newTier === 'hot' && !existingScore[0].lastHotNotificationSent;

    await db.update(leadScores)
      .set({
        totalScore: newScore,
        tier: newTier,
        lastActivityAt: new Date(),
        ...(userId && { userId }),
        ...(name && { name }),
        ...(justBecameHot && { lastHotNotificationSent: new Date() }),
      })
      .where(eq(leadScores.email, email));

    // Send hot lead notifications if just became hot
    if (justBecameHot) {
      // Get recent activities for the notification
      const recentActivities = await db.select()
        .from(leadActivities)
        .where(eq(leadActivities.email, email))
        .orderBy(desc(leadActivities.createdAt))
        .limit(5);

      // Import Customer Hub email functions
      const { sendHotLeadOwnerNotification, sendHotLeadCustomerFollowUp } = await import('./customerHubEmail');
      
      // Send notification to owner via Customer Hub
      await sendHotLeadOwnerNotification({
        email,
        name: name || existingScore[0].name,
        totalScore: newScore,
        recentActions: recentActivities,
      });

      // Send follow-up email to customer via Customer Hub
      await sendHotLeadCustomerFollowUp({
        email,
        name: name || existingScore[0].name,
      });
    }
  } else {
    // Create new lead score
    const newScore = pointsAwarded;
    const newTier = calculateTier(newScore);

    await db.insert(leadScores).values({
      userId,
      email,
      name,
      totalScore: newScore,
      tier: newTier,
      lastActivityAt: new Date(),
    });
  }
}

/**
 * Get all leads sorted by score
 */
export async function getAllLeads(
  tier?: 'hot' | 'warm' | 'cold',
  limit: number = 100,
  offset: number = 0
) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(leadScores);

  if (tier) {
    query = query.where(eq(leadScores.tier, tier)) as any;
  }

  return query
    .orderBy(desc(leadScores.totalScore), desc(leadScores.lastActivityAt))
    .limit(limit)
    .offset(offset);
}

/**
 * Get lead by email with activity history
 */
export async function getLeadByEmail(email: string) {
  const db = await getDb();
  if (!db) return null;

  const leadScore = await db.select()
    .from(leadScores)
    .where(eq(leadScores.email, email))
    .limit(1);

  if (leadScore.length === 0) return null;

  const activities = await db.select()
    .from(leadActivities)
    .where(eq(leadActivities.email, email))
    .orderBy(desc(leadActivities.createdAt));

  return {
    lead: leadScore[0],
    activities,
  };
}

/**
 * Get lead by userId with activity history
 */
export async function getLeadByUserId(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const leadScore = await db.select()
    .from(leadScores)
    .where(eq(leadScores.userId, userId))
    .limit(1);

  if (leadScore.length === 0) return null;

  const activities = await db.select()
    .from(leadActivities)
    .where(eq(leadActivities.userId, userId))
    .orderBy(desc(leadActivities.createdAt));

  return {
    lead: leadScore[0],
    activities,
  };
}

/**
 * Get lead statistics
 */
export async function getLeadStats() {
  const db = await getDb();
  if (!db) return {
    totalLeads: 0,
    hotLeads: 0,
    warmLeads: 0,
    coldLeads: 0,
    avgScore: 0,
    recentActivities: 0,
  };

  const allLeads = await db.select().from(leadScores);
  
  const hotLeads = allLeads.filter(l => l.tier === 'hot').length;
  const warmLeads = allLeads.filter(l => l.tier === 'warm').length;
  const coldLeads = allLeads.filter(l => l.tier === 'cold').length;
  
  const avgScore = allLeads.length > 0
    ? allLeads.reduce((sum, l) => sum + l.totalScore, 0) / allLeads.length
    : 0;

  // Count activities in last 24 hours
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const recentActivities = await db.select()
    .from(leadActivities)
    .where(gte(leadActivities.createdAt, oneDayAgo));

  return {
    totalLeads: allLeads.length,
    hotLeads,
    warmLeads,
    coldLeads,
    avgScore: Math.round(avgScore),
    recentActivities: recentActivities.length,
  };
}

/**
 * Create a configurator session when user completes configuration
 */
export async function createConfiguratorSession(session: InsertConfiguratorSession) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(configuratorSessions).values(session);
  return Number(result[0].insertId);
}

/**
 * Mark configurator session as quote requested
 */
export async function markSessionQuoteRequested(sessionId: number) {
  const db = await getDb();
  if (!db) return false;

  await db.update(configuratorSessions)
    .set({
      quoteRequested: true,
      quoteRequestedAt: new Date(),
    })
    .where(eq(configuratorSessions.id, sessionId));
  
  return true;
}

/**
 * Get sessions that need follow-up emails
 * Returns sessions where quote was not requested and email hasn't been sent yet
 */
export async function getSessionsForFollowUp(dayNumber: 1 | 3 | 7) {
  const db = await getDb();
  if (!db) return [];

  const now = new Date();
  const targetDate = new Date(now.getTime() - dayNumber * 24 * 60 * 60 * 1000);
  
  const emailField = `emailDay${dayNumber}Sent` as keyof ConfiguratorSession;
  
  const sessions = await db.select()
    .from(configuratorSessions)
    .where(
      and(
        eq(configuratorSessions.quoteRequested, false),
        eq(configuratorSessions.unsubscribed, false),
        eq(configuratorSessions[emailField] as any, false),
        lte(configuratorSessions.completedAt, targetDate)
      )
    );

  return sessions;
}

/**
 * Mark email as sent for a session
 */
export async function markEmailSent(sessionId: number, dayNumber: 1 | 3 | 7) {
  const db = await getDb();
  if (!db) return false;

  const emailSentField = `emailDay${dayNumber}Sent`;
  const emailSentAtField = `emailDay${dayNumber}SentAt`;

  await db.update(configuratorSessions)
    .set({
      [emailSentField]: true,
      [emailSentAtField]: new Date(),
    } as any)
    .where(eq(configuratorSessions.id, sessionId));
  
  return true;
}

/**
 * Unsubscribe a session from follow-up emails
 */
export async function unsubscribeSession(sessionId: number) {
  const db = await getDb();
  if (!db) return false;

  await db.update(configuratorSessions)
    .set({
      unsubscribed: true,
      unsubscribedAt: new Date(),
    })
    .where(eq(configuratorSessions.id, sessionId));
  
  return true;
}
