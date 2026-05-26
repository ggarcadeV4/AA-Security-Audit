/**
 * Customer Hub Email Integration
 * 
 * This service integrates with the G&G Arcade Customer Hub's email API
 * to ensure unified email communications across all systems.
 * 
 * Benefits:
 * - Single source of truth for all emails
 * - No duplicate emails to customers
 * - Centralized activity logging
 * - Coordinated email campaigns
 */

interface EmailPayload {
  to: string;
  toName?: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  tags?: {
    triggerType?: string;
    entityId?: string;
    source?: string;
    [key: string]: string | undefined;
  };
}

interface CustomerHubEmailResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Get Customer Hub email API configuration from environment
 */
function getCustomerHubConfig() {
  const apiUrl = process.env.CUSTOMER_HUB_EMAIL_API_URL || 'http://localhost:4173/api/email';
  const apiKey = process.env.CUSTOMER_HUB_EMAIL_API_KEY || 'gg-email-webhook-2026';
  
  return { apiUrl, apiKey };
}

/**
 * Send email via Customer Hub API
 */
export async function sendViaCustomerHub(payload: EmailPayload): Promise<boolean> {
  try {
    const { apiUrl, apiKey } = getCustomerHubConfig();
    
    const response = await fetch(`${apiUrl}/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[CustomerHub Email] API error:', response.status, errorText);
      return false;
    }

    const result: CustomerHubEmailResponse = await response.json();
    
    if (result.success) {
      console.log('[CustomerHub Email] Email sent successfully:', result.messageId);
      return true;
    } else {
      console.error('[CustomerHub Email] Send failed:', result.error);
      return false;
    }
  } catch (error) {
    console.error('[CustomerHub Email] Network error:', error);
    return false;
  }
}

/**
 * Send hot lead notification to owner via Customer Hub
 */
export async function sendHotLeadOwnerNotification(data: {
  email: string;
  name?: string | null;
  totalScore: number;
  recentActions: Array<{ actionType: string; pointsAwarded: number; createdAt: Date }>;
}): Promise<boolean> {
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
    <div style="text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-top: 3px solid #ef4444;">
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

  return sendViaCustomerHub({
    to: "greg@arcadessistant.com",
    toName: "Greg Ferguson",
    subject: `🔥 HOT LEAD: ${data.name || data.email} (${data.totalScore} points)`,
    html: htmlContent,
    replyTo: "noreply@ggarcadeai.com",
    tags: {
      triggerType: "hot_lead_notification",
      entityId: data.email,
      source: "website",
      leadScore: data.totalScore.toString(),
    },
  });
}

/**
 * Send hot lead follow-up to customer via Customer Hub
 */
export async function sendHotLeadCustomerFollowUp(data: {
  email: string;
  name?: string | null;
}): Promise<boolean> {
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

  return sendViaCustomerHub({
    to: data.email,
    toName: data.name || undefined,
    subject: `Let's Build Your Dream Arcade Cabinet Together! 🎮`,
    html: htmlContent,
    replyTo: "greg@arcadessistant.com",
    tags: {
      triggerType: "hot_lead_followup",
      entityId: data.email,
      source: "website",
    },
  });
}
