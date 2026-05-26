// Lazy initialization - only import and create Resend instance when actually sending email
let resendClient: any = null;

async function getResendClient(): Promise<any | null> {
  if (!process.env.RESEND_API_KEY) {
    return null;
  }
  if (!resendClient) {
    const { Resend } = await import("resend");
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

export interface OrderConfirmationData {
  customerName: string;
  customerEmail: string;
  orderNumber: string;
  cabinetType: string;
  hasComputer: boolean;
  buttonType: string;
  hasCustomArtwork: boolean;
  hasLightGuns: boolean;
  hasRgbTrackball: boolean;
  basePrice: string;
  shippingCost: string;
  totalPrice: string;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingZipCode: string;
  trackingUrl: string;
}

/**
 * Generate HTML email template for order confirmation
 */
function generateOrderConfirmationEmail(data: OrderConfirmationData): string {
  const features = [];
  if (data.hasComputer) features.push("Gaming Computer Included");
  if (data.buttonType === "led") features.push("LED Light-Up Buttons");
  if (data.hasCustomArtwork) features.push("Custom Artwork");
  if (data.hasLightGuns) features.push("Light Guns");
  if (data.hasRgbTrackball) features.push("RGB Trackball");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation - G&G Arcade</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .container {
      background-color: #ffffff;
      border-radius: 8px;
      padding: 40px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 3px solid #8b5cf6;
    }
    .header h1 {
      color: #8b5cf6;
      margin: 0;
      font-size: 28px;
    }
    .order-number {
      background-color: #f3f4f6;
      padding: 15px;
      border-radius: 6px;
      text-align: center;
      margin: 20px 0;
    }
    .order-number strong {
      color: #8b5cf6;
      font-size: 20px;
    }
    .section {
      margin: 25px 0;
    }
    .section h2 {
      color: #1f2937;
      font-size: 18px;
      margin-bottom: 12px;
      border-bottom: 2px solid #e5e7eb;
      padding-bottom: 8px;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid #f3f4f6;
    }
    .detail-label {
      color: #6b7280;
      font-weight: 500;
    }
    .detail-value {
      color: #1f2937;
      font-weight: 600;
    }
    .features {
      list-style: none;
      padding: 0;
      margin: 10px 0;
    }
    .features li {
      padding: 6px 0;
      padding-left: 24px;
      position: relative;
    }
    .features li:before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #10b981;
      font-weight: bold;
    }
    .total-row {
      background-color: #f9fafb;
      padding: 15px;
      border-radius: 6px;
      margin-top: 15px;
    }
    .total-row .detail-value {
      color: #8b5cf6;
      font-size: 20px;
    }
    .cta-button {
      display: inline-block;
      background-color: #8b5cf6;
      color: #ffffff !important;
      padding: 14px 28px;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
      text-align: center;
      margin: 20px 0;
    }
    .cta-button:hover {
      background-color: #7c3aed;
    }
    .footer {
      text-align: center;
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      color: #6b7280;
      font-size: 14px;
    }
    .highlight-box {
      background-color: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 15px;
      margin: 20px 0;
      border-radius: 4px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎮 G&G ARCADE</h1>
      <p style="color: #6b7280; margin: 10px 0 0 0;">Thank you for your order!</p>
    </div>

    <p>Hi ${data.customerName},</p>
    <p>We're excited to start building your custom arcade cabinet! Your order has been confirmed and payment has been received.</p>

    <div class="order-number">
      <p style="margin: 0; color: #6b7280;">Order Number</p>
      <strong>#${data.orderNumber}</strong>
    </div>

    <div class="highlight-box">
      <strong>📦 What's Next?</strong>
      <p style="margin: 5px 0 0 0;">We'll begin production on your cabinet shortly. You can track your build progress in real-time using the link below.</p>
    </div>

    <div class="section">
      <h2>Cabinet Configuration</h2>
      <div class="detail-row">
        <span class="detail-label">Cabinet Type:</span>
        <span class="detail-value">${data.cabinetType === "2-player" ? "2-Player" : "4-Player"}</span>
      </div>
      ${features.length > 0 ? `
      <div style="margin-top: 15px;">
        <strong>Included Features:</strong>
        <ul class="features">
          ${features.map(f => `<li>${f}</li>`).join("")}
        </ul>
      </div>
      ` : ""}
    </div>

    <div class="section">
      <h2>Pricing</h2>
      <div class="detail-row">
        <span class="detail-label">Cabinet Price:</span>
        <span class="detail-value">$${parseFloat(data.basePrice).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Shipping:</span>
        <span class="detail-value">$${parseFloat(data.shippingCost).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>
      <div class="total-row">
        <div class="detail-row" style="border: none;">
          <span class="detail-label" style="font-size: 18px;">Total Paid:</span>
          <span class="detail-value">$${parseFloat(data.totalPrice).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>
    </div>

    <div class="section">
      <h2>Shipping Address</h2>
      <p style="margin: 10px 0; line-height: 1.8;">
        ${data.shippingAddress}<br>
        ${data.shippingCity}, ${data.shippingState} ${data.shippingZipCode}
      </p>
    </div>

    <div style="text-align: center;">
      <a href="${data.trackingUrl}" class="cta-button">
        Track Your Build Progress
      </a>
    </div>

    <div class="section">
      <h2>Build Timeline</h2>
      <p>Custom arcade cabinets typically take 4-6 weeks to complete, depending on complexity and current order volume. You'll receive updates at each stage:</p>
      <ul style="color: #6b7280; margin-top: 10px;">
        <li>Design approval</li>
        <li>Production started</li>
        <li>Assembly complete</li>
        <li>Quality testing</li>
        <li>Ready for delivery</li>
      </ul>
    </div>

    <div class="footer">
      <p><strong>Questions?</strong> Reply to this email or visit our website.</p>
      <p style="margin-top: 10px;">G&G Arcade - Handcrafted Retro Gaming Machines</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Send order confirmation email to customer
 */
/**
 * Send simple quote confirmation email to customer
 */
export async function sendQuoteConfirmationEmail({
  to,
  customerName,
  cabinetType,
}: {
  to: string;
  customerName: string;
  cabinetType: string;
}): Promise<boolean> {
  try {
    const client = await getResendClient();
    if (!client) {
      console.warn("[Email] RESEND_API_KEY not configured. Email not sent.");
      return false;
    }

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Quote Request Received - G&G Arcade</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <h1 style="color: #8b5cf6; text-align: center; margin-bottom: 20px;">🎮 G&G ARCADE</h1>
    
    <p>Hi ${customerName},</p>
    
    <p>Thank you for your interest in a custom arcade cabinet!</p>
    
    <p>We've received your quote request for a <strong>${cabinetType} cabinet</strong> and will respond within <strong>48 hours</strong>.</p>
    
    <p>In the meantime, feel free to call us at <strong>(434) 278-6393</strong> to leave a message if you have any questions.</p>
    
    <p style="margin-top: 30px;">Best regards,<br>
    Greg Ferguson<br>
    G&G Arcade<br>
    <a href="mailto:greg@arcadessistant.com">greg@arcadessistant.com</a></p>
  </div>
</body>
</html>
    `.trim();

    const result = await client.emails.send({
      from: "G&G Arcade <gregferguson@gandgarcade.net>",
      to,
      subject: "Quote Request Received - G&G Arcade",
      html: htmlContent,
    });

    console.log("[Email] Quote confirmation sent successfully:", result.data?.id);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send quote confirmation:", error);
    return false;
  }
}

/**
 * Send consultation request confirmation email to customer
 */
export async function sendConsultationConfirmationEmail({
  to,
  customerName,
  cabinetConfig,
  preferredContact,
  bestTime,
}: {
  to: string;
  customerName: string;
  cabinetConfig?: any;
  preferredContact?: string;
  bestTime?: string;
}): Promise<boolean> {
  try {
    const client = await getResendClient();
    if (!client) {
      console.warn("[Email] RESEND_API_KEY not configured. Email not sent.");
      return false;
    }

    // Build configuration summary with full pricing details
    let configDetails = "";
    if (cabinetConfig && cabinetConfig.price) {
      const cabinetPrice = cabinetConfig.price || 0;
      const shippingCost = cabinetConfig.shippingCost || 0;
      const totalPrice = cabinetPrice + shippingCost;
      const zipCode = cabinetConfig.zipCode || "your location";

      configDetails = `
        <!-- Build Summary -->
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f0f23; border-radius: 8px; margin-bottom: 30px;">
          <tr>
            <td style="padding: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #a78bfa; font-size: 18px;">Your Custom Configuration</h3>
              <table width="100%" cellpadding="8" cellspacing="0">
                <tr>
                  <td style="color: #94a3b8; font-size: 14px;">Cabinet Type:</td>
                  <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${cabinetConfig.cabinetType || "N/A"}</td>
                </tr>
                <tr>
                  <td style="color: #94a3b8; font-size: 14px;">Computer:</td>
                  <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${cabinetConfig.hasComputer ? "With Gaming Computer" : "Without Computer"}</td>
                </tr>
                <tr>
                  <td style="color: #94a3b8; font-size: 14px;">Buttons:</td>
                  <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${cabinetConfig.buttonType || "Standard"}</td>
                </tr>
                <tr>
                  <td style="color: #94a3b8; font-size: 14px;">Custom Artwork:</td>
                  <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${cabinetConfig.hasCustomArtwork ? "Yes" : "No"}</td>
                </tr>
                <tr style="border-top: 1px solid #334155;">
                  <td style="color: #94a3b8; font-size: 14px; padding-top: 15px;">Cabinet Price:</td>
                  <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold; padding-top: 15px;">$${cabinetPrice.toLocaleString()}</td>
                </tr>
                ${shippingCost > 0 ? `
                <tr>
                  <td style="color: #94a3b8; font-size: 14px;">Estimated Shipping:</td>
                  <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">$${shippingCost.toLocaleString()}</td>
                </tr>
                ` : ""}
                <tr style="border-top: 1px solid #a78bfa;">
                  <td style="color: #a78bfa; font-size: 18px; padding-top: 15px; font-weight: bold;">Estimated Total:</td>
                  <td style="color: #a78bfa; font-size: 18px; text-align: right; font-weight: bold; padding-top: 15px;">$${totalPrice.toLocaleString()}</td>
                </tr>
              </table>
              ${shippingCost > 0 ? `
              <p style="margin: 15px 0 0 0; color: #94a3b8; font-size: 12px; font-style: italic;">
                Estimated total includes cabinet + estimated shipping to ${zipCode}. Final shipping is confirmed before approval.
              </p>
              ` : ""}
            </td>
          </tr>
        </table>
      `;
    }

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Quote Confirmation - G&G Arcade</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #0f0f23; color: #e2e8f0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f0f23;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #1a1a2e; border-radius: 8px; overflow: hidden;">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #9333ea 0%, #ec4899 100%); padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">G&G ARCADE</h1>
              <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 16px;">Custom Arcade Cabinets</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="margin: 0 0 20px 0; color: #a78bfa; font-size: 24px;">Thanks, ${customerName}!</h2>
              <p style="margin: 0 0 20px 0; color: #e2e8f0; font-size: 16px; line-height: 1.6;">
                We've received your custom arcade cabinet quote request. Here's a summary of your build:
              </p>

              ${configDetails}

              <!-- What Happens Next -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #1e3a5f; border-radius: 8px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px;">
                    <h3 style="margin: 0 0 15px 0; color: #60a5fa; font-size: 18px;">What Happens Next (Within 24 Hours):</h3>
                    <table width="100%" cellpadding="5" cellspacing="0">
                      <tr>
                        <td style="vertical-align: top; width: 20px;">
                          <span style="color: #10b981; font-size: 16px;">✓</span>
                        </td>
                        <td style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">
                          We'll confirm your build details and any custom requests
                        </td>
                      </tr>
                      <tr>
                        <td style="vertical-align: top; width: 20px;">
                          <span style="color: #10b981; font-size: 16px;">✓</span>
                        </td>
                        <td style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">
                          We'll confirm your shipping estimate and delivery timing
                        </td>
                      </tr>
                      <tr>
                        <td style="vertical-align: top; width: 20px;">
                          <span style="color: #10b981; font-size: 16px;">✓</span>
                        </td>
                        <td style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">
                          We'll send your final quote + build timeline
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Delivery Info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #78350f; border-radius: 8px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px;">
                    <h3 style="margin: 0 0 15px 0; color: #fbbf24; font-size: 18px;">Delivery (What to Expect)</h3>
                    <p style="margin: 0; color: #fef3c7; font-size: 14px; line-height: 1.6;">
                      Your cabinet ships via residential freight delivery to your address (doorstep/threshold). You'll be responsible for moving it inside. We'll provide weight/dimensions and handling tips ahead of delivery so there are no surprises.
                    </p>
                    <p style="margin: 10px 0 0 0; color: #fef3c7; font-size: 12px; font-style: italic;">
                      Optional delivery upgrades may be available by location (liftgate, appointment scheduling).
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 20px 0; color: #e2e8f0; font-size: 16px; line-height: 1.6;">
                We're excited to help you build your dream arcade cabinet! If you have any questions in the meantime, just reply to this email.
              </p>

              <p style="margin: 0; color: #e2e8f0; font-size: 16px; line-height: 1.6;">
                <strong>Greg & the G&G Arcade Team</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #0f0f23; padding: 20px 30px; text-align: center; border-top: 1px solid #334155;">
              <p style="margin: 0; color: #94a3b8; font-size: 12px;">
                G&G Arcade | Custom Arcade Cabinets<br>
                Handcrafted retro gaming machines with modern technology
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim();

    const result = await client.emails.send({
      from: "Greg Ferguson - G&G Arcade <gregferguson@gandgarcade.net>",
      to,
      subject: "Consultation Request Received - Let's Build Your Dream Arcade!",
      html: htmlContent,
    });

    console.log("[Email] Consultation confirmation sent successfully:", result.data?.id);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send consultation confirmation:", error);
    return false;
  }
}

export async function sendOrderConfirmationEmail(data: OrderConfirmationData): Promise<boolean> {
  try {
    const client = await getResendClient();
    if (!client) {
      console.warn("[Email] RESEND_API_KEY not configured. Email not sent.");
      return false;
    }

    const htmlContent = generateOrderConfirmationEmail(data);

    const result = await client.emails.send({
      from: "G&G Arcade <orders@ggarcade.com>", // You'll need to verify this domain in Resend
      to: data.customerEmail,
      subject: `Order Confirmation #${data.orderNumber} - Your Custom Arcade Cabinet`,
      html: htmlContent,
    });

    console.log("[Email] Order confirmation sent successfully:", result.data?.id);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send order confirmation:", error);
    return false;
  }
}

/**
 * Send notification to owner when a lead becomes hot
 */
export async function sendHotLeadNotification(data: {
  email: string;
  name?: string | null;
  totalScore: number;
  recentActions: Array<{ actionType: string; pointsAwarded: number; createdAt: Date }>;
}): Promise<boolean> {
  try {
    const client = await getResendClient();
    if (!client) {
      console.warn("[Email] RESEND_API_KEY not configured. Hot lead notification not sent.");
      return false;
    }

    const actionsHtml = data.recentActions
      .map(action => {
        const actionLabels: Record<string, string> = {
          guide_download: "📥 Downloaded Free Guide",
          newsletter_signup: "📧 Signed Up for Newsletter",
          contact_form: "💬 Submitted Contact Form",
          quote_request: "💰 Requested Quote",
          cart_addition: "🛒 Added to Cart",
          account_creation: "👤 Created Account",
          cabinet_config: "🎮 Configured Cabinet",
        };
        const label = actionLabels[action.actionType] || action.actionType;
        const date = new Date(action.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        return `<li style="margin: 8px 0;"><strong>${label}</strong> (+${action.pointsAwarded} pts) - ${date}</li>`;
      })
      .join('');

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>🔥 Hot Lead Alert - G&G Arcade</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
  <div style="background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <div style="text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 3px solid #ef4444;">
      <h1 style="color: #ef4444; margin: 0; font-size: 32px;">🔥 HOT LEAD ALERT!</h1>
      <p style="color: #6b7280; margin: 10px 0 0 0; font-size: 18px;">High-Value Customer Ready for Follow-Up</p>
    </div>
    
    <div style="background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 20px; margin: 20px 0; border-radius: 4px;">
      <h2 style="color: #dc2626; margin-top: 0; font-size: 24px;">Lead Score: ${data.totalScore} Points</h2>
      <p style="margin: 5px 0;"><strong>Name:</strong> ${data.name || 'Not provided'}</p>
      <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${data.email}" style="color: #8b5cf6;">${data.email}</a></p>
      <p style="margin: 15px 0 5px 0; color: #dc2626; font-weight: bold;">⚡ This lead has crossed the 75-point threshold and is ready for immediate contact!</p>
    </div>

    <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; margin: 20px 0;">
      <h3 style="color: #1f2937; margin-top: 0;">📊 Recent Activity</h3>
      <ul style="margin: 10px 0; padding-left: 20px; color: #374151;">
        ${actionsHtml}
      </ul>
    </div>

    <div style="background-color: #dbeafe; border-left: 4px solid #3b82f6; padding: 20px; margin: 20px 0; border-radius: 4px;">
      <h3 style="color: #1e40af; margin-top: 0;">💡 Recommended Next Steps</h3>
      <ol style="margin: 10px 0; padding-left: 20px; color: #1e3a8a;">
        <li style="margin: 8px 0;"><strong>Call within 24 hours</strong> - Hot leads convert 3x better with quick follow-up</li>
        <li style="margin: 8px 0;"><strong>Reference their activity</strong> - Mention the guide they downloaded or quote they requested</li>
        <li style="margin: 8px 0;"><strong>Offer specific value</strong> - Share a custom design idea or financing option</li>
        <li style="margin: 8px 0;"><strong>Set a meeting</strong> - Schedule a consultation to discuss their dream cabinet</li>
      </ol>
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <a href="mailto:${data.email}" style="display: inline-block; background-color: #8b5cf6; color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">📧 Email This Lead Now</a>
    </div>

    <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
      <p>G&G Arcade Lead Scoring System</p>
      <p style="margin-top: 10px;"><a href="https://ggarcadeai.com/admin/leads" style="color: #8b5cf6;">View All Leads Dashboard</a></p>
    </div>
  </div>
</body>
</html>
    `.trim();

    const result = await client.emails.send({
      from: "G&G Arcade Leads <leads@ggarcadeai.com>",
      to: "Greg@ArcadeAssistant.com",
      subject: `🔥 HOT LEAD: ${data.name || data.email} (${data.totalScore} points)`,
      html: htmlContent,
    });

    console.log("[Email] Hot lead notification sent successfully:", result.data?.id);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send hot lead notification:", error);
    return false;
  }
}

/**
 * Send personalized follow-up email to customer when they become a hot lead
 */
export async function sendHotLeadFollowUp(data: {
  email: string;
  name?: string | null;
}): Promise<boolean> {
  try {
    const client = await getResendClient();
    if (!client) {
      console.warn("[Email] RESEND_API_KEY not configured. Hot lead follow-up not sent.");
      return false;
    }

    const customerName = data.name || 'there';

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Let's Build Your Dream Arcade Cabinet - G&G Arcade</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
  <div style="background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <div style="text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 3px solid #8b5cf6;">
      <h1 style="color: #8b5cf6; margin: 0; font-size: 28px;">🎮 G&G ARCADE</h1>
      <p style="color: #6b7280; margin: 10px 0 0 0;">Let's Build Your Dream Arcade Cabinet</p>
    </div>
    
    <p>Hi ${customerName},</p>
    
    <p>I noticed you've been exploring our custom arcade cabinets, and I wanted to personally reach out to see how I can help bring your vision to life!</p>
    
    <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin: 20px 0; border-radius: 4px;">
      <h3 style="color: #92400e; margin-top: 0;">🎯 Ready to Take the Next Step?</h3>
      <p style="margin: 5px 0;">I'd love to schedule a quick 15-minute call to:</p>
      <ul style="margin: 10px 0; padding-left: 20px;">
        <li>Answer any questions you have about our cabinets</li>
        <li>Discuss your favorite games and design preferences</li>
        <li>Share custom artwork ideas and options</li>
        <li>Review pricing and financing options</li>
        <li>Walk through the build timeline</li>
      </ul>
    </div>

    <div style="background-color: #f3f4f6; padding: 20px; border-radius: 6px; margin: 20px 0;">
      <h3 style="color: #1f2937; margin-top: 0;">💜 What Makes G&G Arcade Different</h3>
      <ul style="margin: 10px 0; padding-left: 20px; color: #6b7280;">
        <li><strong>Handcrafted Quality:</strong> Every cabinet is built by hand with premium materials</li>
        <li><strong>AI-Powered Arcade Assistant:</strong> Your cabinet comes with intelligent game recommendations</li>
        <li><strong>Fully Customizable:</strong> From artwork to controls, we make it uniquely yours</li>
        <li><strong>Lifetime Support:</strong> I'm here to help long after your cabinet is delivered</li>
      </ul>
    </div>

    <div style="background-color: #dbeafe; border-left: 4px solid #3b82f6; padding: 20px; margin: 20px 0; border-radius: 4px;">
      <h3 style="color: #1e40af; margin-top: 0;">🎁 Special Offer for Serious Buyers</h3>
      <p style="margin: 5px 0; color: #1e3a8a;">Since you've shown strong interest, I'd like to offer you a <strong>complimentary custom artwork mockup</strong> before you commit. Just reply to this email with your favorite games or theme ideas, and I'll create a personalized design concept for your cabinet!</p>
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <a href="mailto:greg@arcadessistant.com?subject=Let's%20Discuss%20My%20Custom%20Arcade%20Cabinet" style="display: inline-block; background-color: #8b5cf6; color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">📧 Reply to This Email</a>
    </div>

    <p style="margin-top: 30px;">Looking forward to hearing from you!</p>
    
    <p style="margin-top: 20px;">Best regards,<br>
    <strong>Greg Ferguson</strong><br>
    Owner & Master Builder<br>
    G&G Arcade</p>

    <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
      <p>G&G Arcade - Handcrafted Retro Gaming Machines with AI-Powered Arcade Assistant</p>
      <p style="margin-top: 10px;"><a href="https://ggarcadeai.com" style="color: #8b5cf6;">Visit Our Website</a> | <a href="https://ggarcadeai.com/gallery" style="color: #8b5cf6;">View Gallery</a></p>
    </div>
  </div>
</body>
</html>
    `.trim();

    const result = await client.emails.send({
      from: "Greg Ferguson - G&G Arcade <gregferguson@gandgarcade.net>",
      to: data.email,
      subject: "Let's Build Your Dream Arcade Cabinet Together! 🎮",
      html: htmlContent,
    });

    console.log("[Email] Hot lead follow-up sent successfully:", result.data?.id);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send hot lead follow-up:", error);
    return false;
  }
}
