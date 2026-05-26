import { sendViaCustomerHub } from "./customerHubEmail";
import type { ConfiguratorSession } from "../drizzle/schema";

/**
 * Day 1 Follow-Up: Gentle reminder highlighting their specific configuration
 */
export async function sendDay1FollowUp(session: ConfiguratorSession) {
  const cabinetLabel = session.cabinetType === "2-player" ? "2-Player Classic" : "4-Player Social Hub";
  const buttonLabel = session.buttonType === "led" ? "LED Light-Up" : "Standard Arcade";
  
  const addOns = [];
  if (session.hasLightGuns) addOns.push("Light Gun System");
  if (session.hasRgbTrackball) addOns.push("RGB Trackball");
  if (session.hasCustomArtwork) addOns.push("Custom Artwork");
  
  const addOnsText = addOns.length > 0 
    ? `\n\nYour configuration includes:\n${addOns.map(a => `• ${a}`).join('\n')}`
    : "";

  const subject = `Your ${cabinetLabel} Cabinet Configuration`;
  
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #8b5cf6;">Hi ${session.name || "there"}!</h2>
      
      <p>I noticed you configured a <strong>${cabinetLabel}</strong> cabinet with <strong>${buttonLabel}</strong> buttons yesterday. That's a great choice!</p>
      
      ${addOnsText ? `<div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">${addOnsText}</div>` : ""}
      
      <p>Building custom arcade cabinets is my passion, and I'd love to help bring your vision to life. Each cabinet is handcrafted here in Virginia with attention to every detail.</p>
      
      <p><strong>What makes your ${cabinetLabel} special:</strong></p>
      <ul>
        <li>Handcrafted solid wood construction</li>
        <li>Professional-grade arcade components</li>
        <li>Pre-loaded with 15,000+ games</li>
        <li>Lifetime technical support</li>
      </ul>
      
      <p>Have any questions about your build? I'm here to help!</p>
      
      <p style="margin-top: 30px;">
        <a href="https://ggarcadeai.com/configure" style="background: #8b5cf6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">View Your Configuration</a>
      </p>
      
      <p style="margin-top: 30px; color: #6b7280; font-size: 14px;">
        Best regards,<br>
        Greg<br>
        G&G Arcade<br>
        <a href="mailto:greg@arcadessistant.com">greg@arcadessistant.com</a><br>
        (434) 202-4342
      </p>
      
      <p style="margin-top: 20px; color: #9ca3af; font-size: 12px;">
        <a href="https://ggarcadeai.com/unsubscribe?session=${session.id}" style="color: #9ca3af;">Unsubscribe from follow-ups</a>
      </p>
    </div>
  `;

  await sendViaCustomerHub({
    to: session.email,
    subject,
    html: htmlBody,
    tags: {
      triggerType: 'configurator_followup_day1',
      entityId: session.id.toString(),
      source: 'automated_email',
    },
  });
}

/**
 * Day 3 Follow-Up: Educational content answering common questions
 */
export async function sendDay3FollowUp(session: ConfiguratorSession) {
  const cabinetLabel = session.cabinetType === "2-player" ? "2-Player" : "4-Player";
  
  const subject = "Common Questions About Custom Arcade Cabinets";
  
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #8b5cf6;">Still thinking about your ${cabinetLabel} cabinet?</h2>
      
      <p>Hi ${session.name || "there"},</p>
      
      <p>I wanted to share answers to the most common questions I get from customers considering a custom arcade cabinet:</p>
      
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #8b5cf6; margin-top: 0;">How long does it take to build?</h3>
        <p style="margin-bottom: 0;">Most cabinets are completed in 4-6 weeks. I'll keep you updated with photos throughout the build process.</p>
      </div>
      
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #8b5cf6; margin-top: 0;">What if I need help after delivery?</h3>
        <p style="margin-bottom: 0;">You get lifetime technical support. I'm always just a phone call or email away if you need anything.</p>
      </div>
      
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #8b5cf6; margin-top: 0;">Can I make changes to my configuration?</h3>
        <p style="margin-bottom: 0;">Absolutely! Your configuration isn't locked in. We can adjust anything before I start building.</p>
      </div>
      
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #8b5cf6; margin-top: 0;">Do you offer financing?</h3>
        <p style="margin-bottom: 0;">Yes! We partner with Affirm and PayPal Credit to offer flexible payment plans.</p>
      </div>
      
      <p>Your ${cabinetLabel} configuration is still saved. Ready to move forward?</p>
      
      <p style="margin-top: 30px;">
        <a href="https://ggarcadeai.com/configure" style="background: #8b5cf6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Request a Quote</a>
      </p>
      
      <p style="margin-top: 30px; color: #6b7280; font-size: 14px;">
        Best regards,<br>
        Greg<br>
        G&G Arcade<br>
        <a href="mailto:greg@arcadessistant.com">greg@arcadessistant.com</a><br>
        (434) 202-4342
      </p>
      
      <p style="margin-top: 20px; color: #9ca3af; font-size: 12px;">
        <a href="https://ggarcadeai.com/unsubscribe?session=${session.id}" style="color: #9ca3af;">Unsubscribe from follow-ups</a>
      </p>
    </div>
  `;

  await sendViaCustomerHub({
    to: session.email,
    subject,
    html: htmlBody,
    tags: {
      triggerType: 'configurator_followup_day3',
      entityId: session.id.toString(),
      source: 'automated_email',
    },
  });
}

/**
 * Day 7 Follow-Up: Final soft CTA offering to discuss their build
 */
export async function sendDay7FollowUp(session: ConfiguratorSession) {
  const cabinetLabel = session.cabinetType === "2-player" ? "2-Player" : "4-Player";
  
  const subject = "Ready to start your arcade build?";
  
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #8b5cf6;">Let's bring your arcade to life</h2>
      
      <p>Hi ${session.name || "there"},</p>
      
      <p>It's been about a week since you configured your ${cabinetLabel} cabinet. I wanted to reach out one last time to see if you're ready to move forward.</p>
      
      <p>Here's what happens next if you decide to proceed:</p>
      
      <ol style="line-height: 1.8;">
        <li><strong>Free Consultation</strong> - We'll discuss your vision and finalize the details</li>
        <li><strong>Design Approval</strong> - I'll send you mockups and measurements for approval</li>
        <li><strong>Build Updates</strong> - You'll receive photos as your cabinet takes shape</li>
        <li><strong>Delivery & Setup</strong> - White-glove delivery and setup in your space</li>
        <li><strong>Lifetime Support</strong> - I'm here whenever you need help</li>
      </ol>
      
      <p>No pressure at all - I just wanted to make sure you have all the information you need to make the best decision for your space.</p>
      
      <p style="margin-top: 30px;">
        <a href="https://ggarcadeai.com/contact" style="background: #8b5cf6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Let's Talk About Your Build</a>
      </p>
      
      <p style="margin-top: 20px;">Or if you prefer, just reply to this email or give me a call at (434) 202-4342.</p>
      
      <p style="margin-top: 30px; color: #6b7280; font-size: 14px;">
        Thanks for considering G&G Arcade!<br><br>
        Greg<br>
        G&G Arcade<br>
        <a href="mailto:greg@arcadessistant.com">greg@arcadessistant.com</a><br>
        (434) 202-4342
      </p>
      
      <p style="margin-top: 20px; color: #9ca3af; font-size: 12px;">
        <a href="https://ggarcadeai.com/unsubscribe?session=${session.id}" style="color: #9ca3af;">Unsubscribe from follow-ups</a>
      </p>
    </div>
  `;

  await sendViaCustomerHub({
    to: session.email,
    subject,
    html: htmlBody,
    tags: {
      triggerType: 'configurator_followup_day7',
      entityId: session.id.toString(),
      source: 'automated_email',
    },
  });
}
