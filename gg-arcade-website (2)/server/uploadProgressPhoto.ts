import { Router } from "express";
import { storagePut } from "./storage";

const router = Router();

router.post("/upload-progress-photo", async (req, res) => {
  try {
    const { orderId, fileName, fileData, mimeType } = req.body;

    if (!orderId || !fileName || !fileData || !mimeType) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Convert base64 to buffer
    const buffer = Buffer.from(fileData, "base64");

    // Generate unique filename
    const timestamp = Date.now();
    const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
    const fileKey = `order-${orderId}/progress/${timestamp}-${sanitizedFileName}`;

    // Upload to S3
    const { url } = await storagePut(fileKey, buffer, mimeType);

    res.json({ url });
  } catch (error) {
    console.error("Photo upload error:", error);
    res.status(500).json({ error: "Failed to upload photo" });
  }
});

export default router;
