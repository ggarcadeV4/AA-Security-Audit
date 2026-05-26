import * as db from "./db";
import { sendDay1FollowUp, sendDay3FollowUp, sendDay7FollowUp } from "./followUpEmails";

/**
 * Process follow-up emails for configurator sessions
 * This function is called by the scheduled job every hour
 */
export async function processFollowUpEmails() {
  console.log('[Email Scheduler] Starting follow-up email processing...');
  
  try {
    // Process Day 1 emails (24 hours after configuration)
    const day1Sessions = await db.getSessionsForFollowUp(1);
    console.log(`[Email Scheduler] Found ${day1Sessions.length} sessions for Day 1 follow-up`);
    
    for (const session of day1Sessions) {
      try {
        await sendDay1FollowUp(session);
        await db.markEmailSent(session.id, 1);
        console.log(`[Email Scheduler] Sent Day 1 email to ${session.email}`);
      } catch (error) {
        console.error(`[Email Scheduler] Failed to send Day 1 email to ${session.email}:`, error);
      }
    }
    
    // Process Day 3 emails (72 hours after configuration)
    const day3Sessions = await db.getSessionsForFollowUp(3);
    console.log(`[Email Scheduler] Found ${day3Sessions.length} sessions for Day 3 follow-up`);
    
    for (const session of day3Sessions) {
      try {
        await sendDay3FollowUp(session);
        await db.markEmailSent(session.id, 3);
        console.log(`[Email Scheduler] Sent Day 3 email to ${session.email}`);
      } catch (error) {
        console.error(`[Email Scheduler] Failed to send Day 3 email to ${session.email}:`, error);
      }
    }
    
    // Process Day 7 emails (1 week after configuration)
    const day7Sessions = await db.getSessionsForFollowUp(7);
    console.log(`[Email Scheduler] Found ${day7Sessions.length} sessions for Day 7 follow-up`);
    
    for (const session of day7Sessions) {
      try {
        await sendDay7FollowUp(session);
        await db.markEmailSent(session.id, 7);
        console.log(`[Email Scheduler] Sent Day 7 email to ${session.email}`);
      } catch (error) {
        console.error(`[Email Scheduler] Failed to send Day 7 email to ${session.email}:`, error);
      }
    }
    
    const totalSent = day1Sessions.length + day3Sessions.length + day7Sessions.length;
    console.log(`[Email Scheduler] Completed. Sent ${totalSent} follow-up emails.`);
    
    return {
      success: true,
      totalSent,
      day1: day1Sessions.length,
      day3: day3Sessions.length,
      day7: day7Sessions.length,
    };
  } catch (error) {
    console.error('[Email Scheduler] Error processing follow-up emails:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
