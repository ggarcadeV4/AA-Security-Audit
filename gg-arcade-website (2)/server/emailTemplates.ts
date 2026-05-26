/**
 * Email templates for customer communications
 */

interface QuoteConfirmationData {
  customerName: string;
  cabinetType: string;
  computer: string;
  buttons: string;
  customArtwork: string;
  cabinetPrice: number;
  shippingCost: number;
  totalPrice: number;
  zipCode: string;
}

export function generateQuoteConfirmationEmail(data: QuoteConfirmationData): {
  subject: string;
  html: string;
  text: string;
} {
  const subject = "Your Custom Arcade Cabinet Quote Request Received";

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Quote Confirmation</title>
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
              <h2 style="margin: 0 0 20px 0; color: #a78bfa; font-size: 24px;">Thanks, ${data.customerName}!</h2>
              <p style="margin: 0 0 20px 0; color: #e2e8f0; font-size: 16px; line-height: 1.6;">
                We've received your custom arcade cabinet quote request. Here's a summary of your build:
              </p>

              <!-- Build Summary -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f0f23; border-radius: 8px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px;">
                    <h3 style="margin: 0 0 15px 0; color: #a78bfa; font-size: 18px;">Your Custom Configuration</h3>
                    <table width="100%" cellpadding="8" cellspacing="0">
                      <tr>
                        <td style="color: #94a3b8; font-size: 14px;">Cabinet Type:</td>
                        <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${data.cabinetType}</td>
                      </tr>
                      <tr>
                        <td style="color: #94a3b8; font-size: 14px;">Computer:</td>
                        <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${data.computer}</td>
                      </tr>
                      <tr>
                        <td style="color: #94a3b8; font-size: 14px;">Buttons:</td>
                        <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${data.buttons}</td>
                      </tr>
                      <tr>
                        <td style="color: #94a3b8; font-size: 14px;">Custom Artwork:</td>
                        <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">${data.customArtwork}</td>
                      </tr>
                      <tr style="border-top: 1px solid #334155;">
                        <td style="color: #94a3b8; font-size: 14px; padding-top: 15px;">Cabinet Price:</td>
                        <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold; padding-top: 15px;">$${data.cabinetPrice.toLocaleString()}</td>
                      </tr>
                      <tr>
                        <td style="color: #94a3b8; font-size: 14px;">Estimated Shipping:</td>
                        <td style="color: #e2e8f0; font-size: 14px; text-align: right; font-weight: bold;">$${data.shippingCost.toLocaleString()}</td>
                      </tr>
                      <tr style="border-top: 1px solid #a78bfa;">
                        <td style="color: #a78bfa; font-size: 18px; padding-top: 15px; font-weight: bold;">Estimated Total:</td>
                        <td style="color: #a78bfa; font-size: 18px; text-align: right; font-weight: bold; padding-top: 15px;">$${data.totalPrice.toLocaleString()}</td>
                      </tr>
                    </table>
                    <p style="margin: 15px 0 0 0; color: #94a3b8; font-size: 12px; font-style: italic;">
                      Estimated total includes cabinet + estimated shipping to ${data.zipCode}. Final shipping is confirmed before approval.
                    </p>
                  </td>
                </tr>
              </table>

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
  `;

  const text = `
G&G ARCADE - Custom Arcade Cabinets
Quote Confirmation

Thanks, ${data.customerName}!

We've received your custom arcade cabinet quote request. Here's a summary of your build:

YOUR CUSTOM CONFIGURATION
-------------------------
Cabinet Type: ${data.cabinetType}
Computer: ${data.computer}
Buttons: ${data.buttons}
Custom Artwork: ${data.customArtwork}

Cabinet Price: $${data.cabinetPrice.toLocaleString()}
Estimated Shipping: $${data.shippingCost.toLocaleString()}
-------------------------
Estimated Total: $${data.totalPrice.toLocaleString()}

Estimated total includes cabinet + estimated shipping to ${data.zipCode}. Final shipping is confirmed before approval.

WHAT HAPPENS NEXT (WITHIN 24 HOURS):
✓ We'll confirm your build details and any custom requests
✓ We'll confirm your shipping estimate and delivery timing
✓ We'll send your final quote + build timeline

DELIVERY (WHAT TO EXPECT)
Your cabinet ships via residential freight delivery to your address (doorstep/threshold). You'll be responsible for moving it inside. We'll provide weight/dimensions and handling tips ahead of delivery so there are no surprises.

Optional delivery upgrades may be available by location (liftgate, appointment scheduling).

We're excited to help you build your dream arcade cabinet! If you have any questions in the meantime, just reply to this email.

Greg & the G&G Arcade Team

---
G&G Arcade | Custom Arcade Cabinets
Handcrafted retro gaming machines with modern technology
  `.trim();

  return { subject, html, text };
}
