import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  ownerStatus: mysqlEnum("ownerStatus", ["available", "away", "busy"]).default("available"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Newsletter subscribers
 */
export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

/**
 * Guide downloads tracking (lead magnet)
 */
export const guideDownloads = mysqlTable("guide_downloads", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  name: varchar("name", { length: 255 }),
  downloadedAt: timestamp("downloadedAt").defaultNow().notNull(),
});

export type GuideDownload = typeof guideDownloads.$inferSelect;
export type InsertGuideDownload = typeof guideDownloads.$inferInsert;

/**
 * Lead scoring system - tracks total score and tier for each lead
 */
export const leadScores = mysqlTable("lead_scores", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").unique(),
  email: varchar("email", { length: 320 }).notNull(),
  name: varchar("name", { length: 255 }),
  totalScore: int("totalScore").notNull().default(0),
  tier: mysqlEnum("tier", ["hot", "warm", "cold"]).notNull().default("cold"),
  lastActivityAt: timestamp("lastActivityAt").defaultNow().notNull(),
  lastHotNotificationSent: timestamp("lastHotNotificationSent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LeadScore = typeof leadScores.$inferSelect;
export type InsertLeadScore = typeof leadScores.$inferInsert;

/**
 * Lead activities - tracks individual actions that contribute to lead score
 */
export const leadActivities = mysqlTable("lead_activities", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  email: varchar("email", { length: 320 }).notNull(),
  actionType: mysqlEnum("actionType", [
    "guide_download",
    "account_creation",
    "quote_request",
    "contact_form",
    "cabinet_config",
    "cart_addition",
    "newsletter_signup"
  ]).notNull(),
  pointsAwarded: int("pointsAwarded").notNull(),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LeadActivity = typeof leadActivities.$inferSelect;
export type InsertLeadActivity = typeof leadActivities.$inferInsert;

/**
 * Custom inquiry/contact form submissions
 */
export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "contacted", "completed"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;

/**
 * Quote requests from potential customers
 */
export const quoteRequests = mysqlTable("quote_requests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  cabinetType: mysqlEnum("cabinetType", ["2-player", "4-player", "unsure"]),
  message: text("message").notNull(),
  budget: varchar("budget", { length: 100 }),

  status: mysqlEnum("status", ["new", "contacted", "quoted", "converted", "declined"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuoteRequest = typeof quoteRequests.$inferSelect;
export type InsertQuoteRequest = typeof quoteRequests.$inferInsert;

/**
 * Orders table for cabinet purchases
 */
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  orderNumber: varchar("orderNumber", { length: 50 }).unique().$defaultFn(() => ''), // e.g., GGA-2026-0001, generated by createOrder()
  userId: int("userId"),
  customerName: varchar("customerName", { length: 255 }).notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  customerPhone: varchar("customerPhone", { length: 50 }),
  
  // Cabinet configuration
  cabinetType: mysqlEnum("cabinetType", ["2-player", "4-player"]).notNull(),
  hasComputer: boolean("hasComputer").notNull(),
  buttonType: mysqlEnum("buttonType", ["standard", "led"]).notNull(),
  hasCustomArtwork: boolean("hasCustomArtwork").default(false).notNull(),
  hasLightGuns: boolean("hasLightGuns").default(false).notNull(),
  hasRgbTrackball: boolean("hasRgbTrackball").default(false).notNull(),
  
  // Pricing
  basePrice: decimal("basePrice", { precision: 10, scale: 2 }).notNull(),
  shippingCost: decimal("shippingCost", { precision: 10, scale: 2 }).default("0.00").notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  
  // Payment
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "paid", "failed", "refunded"]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 50 }),
  
  // Order status
  orderStatus: mysqlEnum("orderStatus", ["pending", "confirmed", "in_progress", "completed", "cancelled"]).default("pending").notNull(),
  
  // Custom artwork details
  artworkNotes: text("artworkNotes"),
  
  // Shipping address
  shippingAddress: varchar("shippingAddress", { length: 500 }),
  shippingCity: varchar("shippingCity", { length: 255 }),
  shippingState: varchar("shippingState", { length: 2 }),
  shippingZipCode: varchar("shippingZipCode", { length: 10 }),
  shippingDistance: int("shippingDistance"), // Distance in miles
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

/**
 * Shopping cart items (for authenticated users)
 */
export const cartItems = mysqlTable("cart_items", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  // Cabinet configuration
  cabinetType: mysqlEnum("cabinetType", ["2-player", "4-player"]).notNull(),
  hasComputer: boolean("hasComputer").notNull(),
  buttonType: mysqlEnum("buttonType", ["standard", "led"]).notNull(),
  hasCustomArtwork: boolean("hasCustomArtwork").default(false).notNull(),
  hasLightGuns: boolean("hasLightGuns").default(false).notNull(),
  hasRgbTrackball: boolean("hasRgbTrackball").default(false).notNull(),
  
  // Pricing
  basePrice: decimal("basePrice", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  
  // Custom artwork details
  artworkNotes: text("artworkNotes"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

/**
 * Order progress updates for build tracking
 */
export const orderProgressUpdates = mysqlTable("order_progress_updates", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  status: mysqlEnum("status", [
    "order_confirmed",
    "design_approved",
    "parts_ordered",
    "assembly_started",
    "artwork_applied",
    "testing",
    "quality_check",
    "ready_to_ship",
    "shipped",
    "delivered"
  ]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  estimatedCompletionDate: timestamp("estimatedCompletionDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OrderProgressUpdate = typeof orderProgressUpdates.$inferSelect;
export type InsertOrderProgressUpdate = typeof orderProgressUpdates.$inferInsert;

/**
 * Photos for order progress updates
 */
export const orderProgressPhotos = mysqlTable("order_progress_photos", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("orderId").notNull(),
  progressUpdateId: int("progressUpdateId"),
  photoUrl: varchar("photoUrl", { length: 500 }).notNull(),
  caption: text("caption"),
  uploadedAt: timestamp("uploadedAt").defaultNow().notNull(),
});

export type OrderProgressPhoto = typeof orderProgressPhotos.$inferSelect;
export type InsertOrderProgressPhoto = typeof orderProgressPhotos.$inferInsert;

/**
 * Blog posts
 */
export const blogPosts = mysqlTable("blog_posts", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  featuredImage: varchar("featuredImage", { length: 500 }),
  authorId: int("authorId").notNull(),
  category: varchar("category", { length: 100 }),
  tags: text("tags"), // JSON array of tags
  status: mysqlEnum("status", ["draft", "published"]).default("draft").notNull(),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

/**
 * Social media share analytics
 */
export const shareAnalytics = mysqlTable("share_analytics", {
  id: int("id").autoincrement().primaryKey(),
  postSlug: varchar("postSlug", { length: 255 }).notNull(),
  platform: mysqlEnum("platform", ["twitter", "facebook", "linkedin", "reddit", "native"]).notNull(),
  referrer: varchar("referrer", { length: 500 }),
  userAgent: varchar("userAgent", { length: 500 }),
  clickedAt: timestamp("clickedAt").defaultNow().notNull(),
});

export type ShareAnalytic = typeof shareAnalytics.$inferSelect;
export type InsertShareAnalytic = typeof shareAnalytics.$inferInsert;

/**
 * Configurator sessions - tracks users who complete configurator but don't request quote
 */
export const configuratorSessions = mysqlTable("configurator_sessions", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  name: varchar("name", { length: 255 }),
  
  // Cabinet configuration
  cabinetType: mysqlEnum("cabinetType", ["2-player", "4-player"]).notNull(),
  hasComputer: boolean("hasComputer").notNull(),
  buttonType: mysqlEnum("buttonType", ["standard", "led"]).notNull(),
  hasCustomArtwork: boolean("hasCustomArtwork").default(false).notNull(),
  hasLightGuns: boolean("hasLightGuns").default(false).notNull(),
  hasRgbTrackball: boolean("hasRgbTrackball").default(false).notNull(),
  artworkNotes: text("artworkNotes"),
  
  // Pricing snapshot
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  
  // Tracking
  completedAt: timestamp("completedAt").defaultNow().notNull(),
  quoteRequested: boolean("quoteRequested").default(false).notNull(),
  quoteRequestedAt: timestamp("quoteRequestedAt"),
  
  // Email follow-up tracking
  emailDay1Sent: boolean("emailDay1Sent").default(false).notNull(),
  emailDay1SentAt: timestamp("emailDay1SentAt"),
  emailDay3Sent: boolean("emailDay3Sent").default(false).notNull(),
  emailDay3SentAt: timestamp("emailDay3SentAt"),
  emailDay7Sent: boolean("emailDay7Sent").default(false).notNull(),
  emailDay7SentAt: timestamp("emailDay7SentAt"),
  
  unsubscribed: boolean("unsubscribed").default(false).notNull(),
  unsubscribedAt: timestamp("unsubscribedAt"),
});

export type ConfiguratorSession = typeof configuratorSessions.$inferSelect;
export type InsertConfiguratorSession = typeof configuratorSessions.$inferInsert;

/**
 * Saved cabinet designs for shareable links
 */
export const savedDesigns = mysqlTable("saved_designs", {
  id: int("id").autoincrement().primaryKey(),
  designId: varchar("designId", { length: 8 }).notNull().unique(), // Short unique ID for URLs
  
  // Cabinet configuration
  cabinetType: mysqlEnum("cabinetType", ["2-player", "4-player"]).notNull(),
  hasComputer: boolean("hasComputer").notNull(),
  buttonType: mysqlEnum("buttonType", ["standard", "led"]).notNull(),
  hasCustomArtwork: boolean("hasCustomArtwork").default(false).notNull(),
  hasLightGuns: boolean("hasLightGuns").default(false).notNull(),
  hasRgbTrackball: boolean("hasRgbTrackball").default(false).notNull(),
  
  // Visual customization (from Step 6 customizer)
  bodyColor: varchar("bodyColor", { length: 50 }),
  trimColor: varchar("trimColor", { length: 50 }),
  buttonColors: text("buttonColors"), // JSON string of button color selections
  sidePanelGraphic: varchar("sidePanelGraphic", { length: 255 }),
  controlPanelOverlay: varchar("controlPanelOverlay", { length: 255 }),
  
  // Pricing
  basePrice: decimal("basePrice", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  
  // Custom artwork details
  artworkNotes: text("artworkNotes"),
  
  // Analytics
  viewCount: int("viewCount").default(0).notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SavedDesign = typeof savedDesigns.$inferSelect;
export type InsertSavedDesign = typeof savedDesigns.$inferInsert;

/**
 * Chat sessions for Arcade Assistant conversations
 */
export const chatSessions = mysqlTable("chat_sessions", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: varchar("sessionId", { length: 64 }).notNull().unique(), // Unique session identifier
  
  // Customer info (optional, collected during conversation)
  customerName: varchar("customerName", { length: 255 }),
  customerEmail: varchar("customerEmail", { length: 320 }),
  customerPhone: varchar("customerPhone", { length: 50 }),
  
  // Session metadata
  conversationSummary: text("conversationSummary"), // AI-generated summary
  interestLevel: mysqlEnum("interestLevel", ["browsing", "interested", "serious", "ready_to_buy"]).default("browsing").notNull(),
  topicsDiscussed: text("topicsDiscussed"), // JSON array of topics
  
  // Handoff tracking
  handoffRequested: boolean("handoffRequested").default(false).notNull(),
  handoffReason: text("handoffReason"),
  handoffRequestedAt: timestamp("handoffRequestedAt"),
    ownerTookOver: boolean("ownerTookOver").default(false).notNull(),
  ownerTookOverAt: timestamp("ownerTookOverAt"),
  ownerReleasedAt: timestamp("ownerReleasedAt"),
  
  // Status tracking
  status: mysqlEnum("status", ["active", "handed_off", "owner_active", "closed"]).default("active").notNull(),
  
  // Owner notes and tags
  ownerNotes: text("ownerNotes"), // Private notes for owner
  tags: text("tags"), // JSON array of tags (e.g., ["hot_lead", "follow_up", "quoted_3500"])
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  lastMessageAt: timestamp("lastMessageAt").defaultNow().notNull(),
  closedAt: timestamp("closedAt"),
});

export type ChatSession = typeof chatSessions.$inferSelect;
export type InsertChatSession = typeof chatSessions.$inferInsert;

/**
 * Chat messages within sessions
 */
export const chatMessages = mysqlTable("chat_messages", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: varchar("sessionId", { length: 64 }).notNull(),
  
  // Message content
  role: mysqlEnum("role", ["user", "assistant", "owner"]).notNull(),
  content: text("content").notNull(),
  
  // Metadata
  metadata: text("metadata"), // JSON for additional data (e.g., detected intent, confidence)
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;

/**
 * Quick reply templates for owner responses
 */
export const quickReplyTemplates = mysqlTable("quick_reply_templates", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // Owner who created the template
  
  // Template content
  label: varchar("label", { length: 100 }).notNull(), // Short label (e.g., "Call in 5 min")
  message: text("message").notNull(), // Full message text
  
  // Organization
  sortOrder: int("sortOrder").default(0).notNull(), // For custom ordering
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type QuickReplyTemplate = typeof quickReplyTemplates.$inferSelect;
export type InsertQuickReplyTemplate = typeof quickReplyTemplates.$inferInsert;
