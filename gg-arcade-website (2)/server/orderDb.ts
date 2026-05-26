import { getDb } from "./db";
import { orders, orderProgressUpdates, orderProgressPhotos } from "../drizzle/schema";
import { eq, desc, like, or } from "drizzle-orm";

/**
 * Generate unique order number in format: GGA-YYYY-NNNN
 */
export async function generateOrderNumber(): Promise<string> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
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
  
  return `${prefix}${nextNumber.toString().padStart(4, '0')}`;
}

/**
 * Get order by order number
 */
export async function getOrderByNumber(orderNumber: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, orderNumber))
    .limit(1);
  
  return result[0] || null;
}

/**
 * Get order with progress updates and photos
 */
export async function getOrderWithProgress(orderNumber: string) {
  const order = await getOrderByNumber(orderNumber);
  if (!order) return null;
  
  const db = await getDb();
  if (!db) return null;
  
  const progress = await db
    .select()
    .from(orderProgressUpdates)
    .where(eq(orderProgressUpdates.orderId, order.id))
    .orderBy(desc(orderProgressUpdates.createdAt));
  
  const photos = await db
    .select()
    .from(orderProgressPhotos)
    .where(eq(orderProgressPhotos.orderId, order.id))
    .orderBy(desc(orderProgressPhotos.uploadedAt));
  
  return {
    ...order,
    progressUpdates: progress,
    photos,
  };
}

/**
 * Get all orders with optional filtering
 */
export async function getAllOrders(filters?: {
  status?: string;
  search?: string;
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) return [];
  
  // Build query with proper typing
  let queryBuilder = db.select().from(orders);
  
  if (filters?.status) {
    queryBuilder = queryBuilder.where(eq(orders.orderStatus, filters.status as any)) as any;
  }
  
  if (filters?.search) {
    queryBuilder = queryBuilder.where(
      or(
        like(orders.orderNumber, `%${filters.search}%`),
        like(orders.customerName, `%${filters.search}%`),
        like(orders.customerEmail, `%${filters.search}%`)
      )
    ) as any;
  }
  
  queryBuilder = queryBuilder.orderBy(desc(orders.createdAt)) as any;
  
  if (filters?.limit) {
    queryBuilder = queryBuilder.limit(filters.limit) as any;
  }
  
  if (filters?.offset) {
    queryBuilder = queryBuilder.offset(filters.offset) as any;
  }
  
  return await queryBuilder;
}

/**
 * Add progress update to order
 */
export async function addOrderProgressUpdate(data: {
  orderId: number;
  status: string;
  title: string;
  description?: string;
  estimatedCompletionDate?: Date;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(orderProgressUpdates).values(data as any);
  return result;
}

/**
 * Add photo to order
 */
export async function addOrderProgressPhoto(data: {
  orderId: number;
  progressUpdateId?: number;
  photoUrl: string;
  caption?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(orderProgressPhotos).values(data);
  return result;
}

/**
 * Update order status
 */
export async function updateOrderStatus(orderId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db
    .update(orders)
    .set({ orderStatus: status as any })
    .where(eq(orders.id, orderId));
  
  return result;
}

/**
 * Get order statistics
 */
export async function getOrderStatistics() {
  const db = await getDb();
  if (!db) return { total: 0, pending: 0, confirmed: 0, inProgress: 0, completed: 0, cancelled: 0 };
  
  const allOrders = await db.select().from(orders);
  
  const stats = {
    total: allOrders.length,
    pending: allOrders.filter((o: any) => o.orderStatus === 'pending').length,
    confirmed: allOrders.filter((o: any) => o.orderStatus === 'confirmed').length,
    inProgress: allOrders.filter((o: any) => o.orderStatus === 'in_progress').length,
    completed: allOrders.filter((o: any) => o.orderStatus === 'completed').length,
    cancelled: allOrders.filter((o: any) => o.orderStatus === 'cancelled').length,
  };
  
  return stats;
}

/**
 * Get progress updates for an order
 */
export async function getOrderProgressUpdates(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const updates = await db
    .select()
    .from(orderProgressUpdates)
    .where(eq(orderProgressUpdates.orderId, orderId))
    .orderBy(desc(orderProgressUpdates.createdAt));
  
  return updates;
}

/**
 * Get progress photos for an order
 */
export async function getOrderProgressPhotos(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const photos = await db
    .select()
    .from(orderProgressPhotos)
    .where(eq(orderProgressPhotos.orderId, orderId))
    .orderBy(desc(orderProgressPhotos.uploadedAt));
  
  return photos;
}
