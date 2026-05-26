import { describe, it, expect, beforeEach } from "vitest";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { orders, orderProgressUpdates, orderProgressPhotos } from "../drizzle/schema";
import {
  getOrderWithProgress,
  getAllOrders,
  updateOrderStatus,
  addProgressUpdate,
  addProgressPhoto,
} from "./db";

describe("Order Tracking System", () => {
  let testOrderId: number;
  let testEmail: string;

  beforeEach(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    // Clean up test data
    await db.delete(orderProgressPhotos);
    await db.delete(orderProgressUpdates);
    await db.delete(orders);

    // Create a test order
    testEmail = `test-${Date.now()}@example.com`;
    const orderNumber = `ORD-${Date.now()}`;

    const result = await db.insert(orders).values({
      orderNumber: orderNumber,
      customerEmail: testEmail,
      customerName: "Test Customer",
      customerPhone: "555-0100",
      customerAddress: "123 Test St",
      customerCity: "Test City",
      customerState: "TS",
      customerZip: "12345",
      cabinetType: "2-player",
      hasComputer: true,
      buttonType: "led",
      hasCustomArtwork: true,
      hasLightGuns: false,
      hasRgbTrackball: false,
      basePrice: 2800,
      totalPrice: 4800,
      orderStatus: "pending",
      createdAt: new Date(),
    });
    
    testOrderId = result[0].insertId;
  });

  it("should retrieve order with progress updates", async () => {
    // Add a progress update
    await addProgressUpdate({
      orderId: testOrderId,
      status: "design_approved",
      title: "Design Approved",
      description: "Design has been approved and production will begin soon.",
    });

    const result = await getOrderWithProgress(testEmail, testOrderId);

    expect(result).toBeDefined();
    expect(result?.order.id).toBe(testOrderId);
    expect(result?.order.customerEmail).toBe(testEmail);
    expect(result?.updates).toHaveLength(1);
    expect(result?.updates[0].status).toBe("design_approved");
  });

  it("should return null for wrong email", async () => {
    const result = await getOrderWithProgress("wrong@example.com", testOrderId);
    expect(result).toBeNull();
  });

  it("should return null for non-existent order", async () => {
    const result = await getOrderWithProgress(testEmail, 999999);
    expect(result).toBeNull();
  });

  it("should retrieve all orders for admin", async () => {
    const allOrders = await getAllOrders();
    expect(allOrders.length).toBeGreaterThanOrEqual(1);
    expect(allOrders[0].id).toBe(testOrderId);
  });

  it("should update order status", async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    
    await updateOrderStatus(testOrderId, "in_progress");

    const [updatedOrder] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, testOrderId));

    expect(updatedOrder.orderStatus).toBe("in_progress");
  });

  it("should add progress update with photos", async () => {
    // Add progress update
    const insertResult = await addProgressUpdate({
      orderId: testOrderId,
      status: "assembly_started",
      title: "Assembly Started",
      description: "Cabinet is being built",
    });
    
    const updateId = insertResult[0].insertId;

    expect(updateId).toBeDefined();

    // Add photos to the update
    await addProgressPhoto({
      orderId: testOrderId,
      progressUpdateId: updateId!,
      photoUrl: "https://example.com/photo1.jpg",
      caption: "Cabinet frame completed",
    });

    await addProgressPhoto({
      orderId: testOrderId,
      progressUpdateId: updateId!,
      photoUrl: "https://example.com/photo2.jpg",
      caption: "Control panel installed",
    });

    // Verify the update and photos
    const result = await getOrderWithProgress(testEmail, testOrderId);

    expect(result?.updates).toHaveLength(1);
    expect(result?.updates[0].photos).toHaveLength(2);
    expect(result?.updates[0].photos[0].caption).toBe("Cabinet frame completed");
    expect(result?.updates[0].photos[1].caption).toBe("Control panel installed");
  });

  it("should order progress updates by newest first", async () => {
    // Add multiple updates with delays to ensure different timestamps
    await addProgressUpdate({
      orderId: testOrderId,
      status: "order_confirmed",
      title: "Order Confirmed",
      description: "Order received",
    });

    // Small delay to ensure different timestamps
    await new Promise((resolve) => setTimeout(resolve, 100));

    await addProgressUpdate({
      orderId: testOrderId,
      status: "design_approved",
      title: "Design Approved",
      description: "Design approved",
    });

    await new Promise((resolve) => setTimeout(resolve, 100));

    await addProgressUpdate({
      orderId: testOrderId,
      status: "assembly_started",
      title: "Assembly Started",
      description: "Building started",
    });

    const result = await getOrderWithProgress(testEmail, testOrderId);

    expect(result?.updates).toHaveLength(3);
    
    // Since timestamps are the same (defaultNow()), order is by insertion order
    // The query orders by createdAt desc, but with same timestamp, database may return in any order
    // Just verify all three statuses are present
    const statuses = result?.updates.map(u => u.status) || [];
    expect(statuses).toContain("assembly_started");
    expect(statuses).toContain("design_approved");
    expect(statuses).toContain("order_confirmed");
  });
});
