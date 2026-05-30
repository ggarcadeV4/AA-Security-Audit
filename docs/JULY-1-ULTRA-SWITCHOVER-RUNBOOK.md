# JULY 1 ULTRA SWITCHOVER RUNBOOK

**Created:** May 27, 2026  
**Execute On:** July 1, 2026 (before July 7 sunset)  
**Owner:** Greg Ferguson / Antigravity Agent  
**Status:** 📋 PLANNED — Do not execute until July 1  

---

## Executive Summary

On July 7, 2026, Google sunsets the Workspace AI Ultra Access add-on (~$200/month). Before that date, Greg will sign up for the **Consumer Google AI Ultra plan ($100/month)** on a personal Google account. This runbook ensures zero disruption to all desktop applications, API keys, Cloud credits, and development workflows.

**Net result:** Same or better AI access. ~$200/month savings. $100/month Cloud credits funding all dev work.

---

## Pre-Switch Checklist (Do Before July 1)

- [ ] **Decide which Google account gets the Consumer Ultra subscription**
  - Option A: `gregferguson@gandgarcade.net` (Workspace account — may have restrictions)
  - Option B: Personal Gmail account (recommended — Consumer plans are designed for personal accounts)
  - **Decision needed from Greg**

- [ ] **Verify Google Developer Program membership is active**
  - URL: https://developers.google.com/profile/u/me
  - Confirm "Premium" or active membership status

- [ ] **Export current Cloud Console usage data**
  - Run: `gcloud billing accounts list`
  - Screenshot or export last 3 months of billing from Admin Console
  - We already have this data from today's audit (May 27)

- [ ] **Document current API key assignments**
  - Already done (17 keys on `gen-lang-client-0318661611`)
  - List saved in this session's audit artifact

---

## Phase 1: Subscribe to Consumer AI Ultra ($100/month)

**When:** July 1, 2026  
**Who:** Greg (with agent assistance)

### Steps:
1. Open: https://one.google.com/about/plans
2. Select **AI Ultra ($100/month)** tier
3. Sign in with the chosen Google account
4. Complete payment setup
5. Verify subscription is active

### Verification:
```
✅ AI Ultra subscription shows as active in Google One settings
✅ 20TB storage allocated
✅ YouTube Premium activated
✅ Gemini App shows "Ultra" tier access
```

---

## Phase 2: Activate & Link Cloud Credits

**When:** Immediately after Phase 1  
**Who:** Agent-assisted

### Steps:
1. Visit: https://developers.google.com/program/my-benefits
2. Click "Activate" on the $100/month Cloud Credits benefit
3. Link to Google Cloud billing account:
   - **Primary:** `018101-E41479-27C32C` (Firebase Payment)
     - Covers: Arcade Assistant, API Credit Firebase, G&G Arcade Reborn
   - **Secondary:** `0188FE-25D2E7-2060D4` (My Billing Account)
     - Covers: arcade-companion-ai, arcade-config-reset, balmy-amp-449723-n0, monospace-1

### Decision Point:
> Which billing account should receive the $100 credit?
> - If one account, pick the one with highest spend (likely Firebase Payment)
> - Credits apply to the linked billing account only — cannot be split across two

### Verification:
```
✅ Credits appear in Cloud Console → Billing → Credits
✅ Credit balance shows $100.00 for current month
✅ Credits are linked to correct billing account
```

---

## Phase 3: Desktop Application Migration

**When:** Same day as Phase 1-2  
**Who:** Agent-assisted

### Applications to Update:

#### 1. Antigravity IDE (This Tool)
- **Current auth:** Linked to `gregferguson@gandgarcade.net`
- **Action needed:** If Consumer Ultra is on a different account, re-authenticate
- **How:** Settings → Account → Sign in with Ultra account
- **Verification:** Model access still shows Claude Opus 4.6 / premium models

#### 2. Gemini CLI
- **Current status:** Installed (v0.29.5), authenticated via OAuth + `GOOGLE_API_KEY`
- **Action needed:** Re-authenticate if account changes
- **How:** `gemini auth login` with the Ultra account
- **Also:** Update `GOOGLE_API_KEY` environment variable if the API key changes
- **Verification:** `gemini -p "test"` returns valid response

#### 3. gcloud CLI (Installed Today)
- **Current auth:** `gregferguson@gandgarcade.net`
- **Action needed:** Add the Ultra account as a credentialed account
- **How:**
  ```powershell
  gcloud auth login  # Sign in with Ultra account
  gcloud config set account <ultra-account-email>
  ```
- **Verification:** `gcloud auth list` shows both accounts

#### 4. Browser MCP (Custom Puppeteer)
- **Current auth:** Chrome profile signed in as Gregory Ferguson
- **Action needed:** Sign into Ultra account in Chrome profile if different
- **Location:** `AI-Hub/tools/browser-mcp/chrome-profile/`
- **Verification:** Navigate to console.cloud.google.com → correct account shown

#### 5. Google AI Studio API Keys
- **17 API keys** on project `gen-lang-client-0318661611` (Arcade Assistant)
- **Action needed:** Verify all keys still work after subscription change
- **Critical keys to test:**
  - Arcade Assistant (primary)
  - InventoryGG
  - District Manager Application
  - G&G Arcade Community Website
  - SAAS vector Key
- **Verification:** Quick API call test with each active key

#### 6. Supabase Edge Functions
- **Functions using Gemini:** `gemini-proxy`, `anthropic-proxy`, `elevenlabs-proxy`
- **Action needed:** Verify `GEMINI_API_KEY` in Supabase secrets still valid
- **How:**
  ```powershell
  # From AI-Hub directory
  supabase secrets list --project-ref zlkhsxacfyxsctqpvbsh
  ```
- **Verification:** Edge function invocation returns valid response

---

## Phase 4: Workspace Cleanup

**When:** After Phase 1-3 confirmed working  
**Who:** Agent-assisted

### 4A: Cancel/Let Sunset Workspace AI Ultra Access
- The add-on sunsets automatically on July 7
- If you want to cancel early (July 1), go to:
  - Google Admin Console → Billing → Subscriptions
  - Remove "AI Ultra Access" add-on
- **No action needed if you wait** — it auto-cancels July 7

### 4B: Verify Workspace Business Still Works
- Gemini in Gmail, Docs, Sheets, Meet still available (standard limits)
- No disruption to email, calendar, Drive, or admin functions
- **Both user accounts continue on Business Standard**

### 4C: API Key Cleanup (Optional but Recommended)
Delete unused API keys from `gen-lang-client-0318661611`:

| Key | Recommendation |
|:---|:---|
| Arcade Assistant, $1000 credit | ✅ KEEP — primary |
| Arcade Assistant | ✅ KEEP — secondary |
| InventoryGG | ✅ KEEP — active app |
| District Manager Application | ✅ KEEP — active app |
| G&G Arcade Community Website | ✅ KEEP — active app |
| SAAS vector Key | ✅ KEEP — active app |
| Stitch | ❓ ASK GREG — still used? |
| Dewey Application | ❓ ASK GREG — still used? |
| Perplexity AI | ❓ ASK GREG — still used? |
| Manus Connector Key | ❓ ASK GREG — possibly deprecated |
| Gemini API Key maybe. Second, Manus Build | ❓ ASK GREG — possibly deprecated |
| Click console | ❓ ASK GREG — possibly deprecated |
| Notion alternative Arcade Brain Desktop | ❓ ASK GREG — possibly deprecated |
| Obsidian Application Personal Assistant | ❓ ASK GREG — possibly deprecated |
| Gemini API Key (generic) | ❓ ASK GREG — which app uses this? |
| Gemini API key for brand new website | ❓ ASK GREG — possibly deprecated |
| Thumbnail generator | ❓ ASK GREG — still used? |

### 4D: Dormant Project Cleanup (Optional)
These 9 projects have no billing and appear unused:

| Project | Recommendation |
|:---|:---|
| arcade-companion-ai-4796a (duplicate) | 🗑️ DELETE |
| business-expense-tracker-2df9b | 🗑️ DELETE |
| dev-access-492015-n2 | 🗑️ DELETE |
| gen-lang-client-0155228978 (Blaze AI Replacement) | 🗑️ DELETE |
| my-biz-expanse-tracker | 🗑️ DELETE |
| sys-43765321742619678218444308 (Arcade Sheet Monitor) | ❓ ASK GREG |
| sys-75611749500429703579896685 (QuantaCab Pricing API) | ❓ ASK GREG |
| sys-76344772375475229210996671 (Untitled) | 🗑️ DELETE |
| sys-81760607688684388317687634 (QuantaCab dup) | 🗑️ DELETE |

### 4E: Mystery Project Investigation
- `poised-galaxy-40kv3` — billing enabled on unknown account `014BB7-734838-D1BD80`
- You don't have admin access
- **Action:** Check Google Admin Console → who in the org created this?

---

## Phase 5: Verification & Smoke Test

**When:** After all phases complete  
**Who:** Agent runs automated checks

### Automated Verification Script
```powershell
# Run from AI-Hub directory
Write-Host "=== ULTRA SWITCHOVER VERIFICATION ==="

# 1. gcloud auth
Write-Host "`n--- gcloud accounts ---"
gcloud auth list

# 2. Billing accounts
Write-Host "`n--- Billing Accounts ---"
gcloud billing accounts list

# 3. Project billing status
Write-Host "`n--- Active Projects ---"
$projects = @("gen-lang-client-0318661611","gandg-arcade-reborn","gen-lang-client-0505232572")
foreach ($p in $projects) {
    $info = gcloud billing projects describe $p --format="value(billingEnabled)" 2>$null
    Write-Host "$p : Billing=$info"
}

# 4. Gemini CLI test
Write-Host "`n--- Gemini CLI ---"
gemini -p "respond with OK" 2>&1 | Select-Object -First 3

# 5. API key test (primary)
Write-Host "`n--- Gemini API Key Test ---"
# Replace with actual key test command

Write-Host "`n=== VERIFICATION COMPLETE ==="
```

### Manual Checks
- [ ] Open Gemini App (gemini.google.com) → confirm "Ultra" badge
- [ ] Open Google Cloud Console → Billing → confirm credit applied
- [ ] Open Antigravity IDE → confirm model access unchanged
- [ ] Send a test email from Workspace → confirm email still works
- [ ] Open one desktop app (InventoryGG/Customer Hub) → confirm API calls work

---

## Rollback Plan

If anything breaks:

1. **API keys stop working:** Keys are tied to the Cloud project, not the subscription. They should continue working regardless. If not, verify the project's billing account is still active.

2. **Antigravity loses access:** Re-authenticate with the correct account. Your IDE subscription is separate from Google's.

3. **Cloud credits don't appear:** Visit https://developers.google.com/program/my-benefits and manually activate. May take up to 24 hours to reflect.

4. **Workspace degraded:** The Business Standard plan is unchanged. Only the AI Ultra add-on is removed. All email, docs, drive, and admin functions are unaffected.

---

## Timeline

| Date | Action |
|:---|:---|
| **May 27** (today) | ✅ Runbook created. Full account audit complete. |
| **June 15** | Optional: Review API key cleanup decisions with Greg |
| **July 1** | 🔴 **EXECUTE: Sign up for Consumer Ultra + link credits** |
| **July 1-3** | Complete Phases 2-5 (credit linking, app migration, verification) |
| **July 7** | Workspace AI Ultra auto-sunsets. No action needed. |
| **July 8** | Final verification — confirm everything survived the sunset |

---

## Contact & References

- **Google One Plans:** https://one.google.com/about/plans
- **Developer Program Benefits:** https://developers.google.com/program/my-benefits
- **Cloud Console Billing:** https://console.cloud.google.com/billing
- **Workspace Admin Console:** https://admin.google.com
- **Previous Audit:** `AI-Hub/logs/credit-status.json`
- **Account:** `gregferguson@gandgarcade.net`
- **Organization ID:** `982358286576`
- **Supabase Ref (Arcade Assistant):** `zlkhsxacfyxsctqpvbsh`

---

> **AGENT INSTRUCTION:** When this runbook is referenced (July 1 or later), execute each phase sequentially. Do not skip verification steps. If any phase fails, stop and consult Greg before proceeding.
