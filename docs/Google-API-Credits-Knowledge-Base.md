# G&G Arcade — Google API Credits & Billing Knowledge Base
**Last Updated:** 2026-05-27  
**Maintained By:** Greg Ferguson  
**Purpose:** Canonical reference for all AI agents managing the Arcade Assistant project's Google Cloud billing, API credits, and subscription benefits.

---

## 1. Account Overview

G&G Arcade operates across **two Google accounts** with distinct roles:

### Primary Business Account (Workspace)
| Field | Value |
|---|---|
| **Email** | `gregferguson@gandgarcade.net` |
| **Account Type** | Google Workspace Business Plus |
| **Organization** | gandgarcade.net |
| **Role** | Production — runs all Arcade Assistant infrastructure |
| **Supabase Project** | `zlkhsxacfyxsctqpvbsh` (Arcade Assistant Backend) |
| **GitHub Remote** | `jules` → `ggarcadeV4/Arcade-Assistant-0304-2026` |

### Personal Account
| Field | Value |
|---|---|
| **Email** | `arcadeassistantv4@gmail.com` |
| **Account Type** | Personal Google Account |
| **Google One Plan** | Google AI Pro (5 TB) — $19.99/month |
| **Role** | Secondary — personal AI tools, not used for production billing |

> **IMPORTANT:** All production API keys and billing MUST flow through the Workspace account (`gandgarcade.net`). The personal account is NOT connected to Arcade Assistant production infrastructure.

---

## 2. Google Cloud Billing Accounts

The Workspace account has **two** Google Cloud billing accounts. Understanding which one is active is critical.

### Active Billing Account: Firebase Payment ✅
| Field | Value |
|---|---|
| **Billing Account Name** | Firebase Payment |
| **Billing Account ID** | `018101-E41479-27C32C` |
| **Account Type** | Direct, Paid |
| **Organization** | gandgarcade.net |
| **Status** | ✅ **ACTIVE — Primary billing for Arcade Assistant** |
| **Linked Projects** | `Arcade Assistant` (gen-lang-client-0318661611), `gandg-arcade-reborn` |
| **Switched On** | 2026-05-08 |

### Legacy Billing Account: My Billing Account
| Field | Value |
|---|---|
| **Billing Account Name** | My Billing Account |
| **Billing Account ID** | `0188FE-25D2E7-2060D4` |
| **Account Type** | Direct, Paid |
| **Organization** | gandgarcade.net |
| **Status** | ⚠️ Secondary — no longer linked to Arcade Assistant |
| **Linked Projects** | Arcade Config Reset, My First Project, arcade-companion-ai, monospace-1 |
| **Previous Role** | Was the primary billing account for Arcade Assistant until 2026-05-08 |

> **WHY WE SWITCHED:** The $1,000 GenAI credit is on Firebase Payment. The $45/month Developer Program credit was on My Billing Account, but $1,000 > $472.50 (the $45/month value over the remaining credit period). The math was unmistakable.

---

## 3. Active Credits Inventory

### Credit 1: Trial Credit for GenAI App Builder — $1,000 ✅
| Field | Value |
|---|---|
| **Credit Name** | Trial credit for GenAI App Builder |
| **Credit ID** | d14303936... |
| **Original Amount** | $1,000.00 |
| **Remaining** | $1,000.00 (100% as of 2026-05-08) |
| **Type** | One-time promotional |
| **Start Date** | March 24, 2026 |
| **Expiration Date** | **March 24, 2027** |
| **Billing Account** | Firebase Payment (`018101-E41479-27C32C`) |
| **Usage Scope** | GenAI services (Gemini API, Vertex AI, etc.) |
| **Status** | ✅ Active — now covering all Arcade Assistant API costs |

**Burn Rate Context:**
- Current dev-only usage: ~$14/month
- At $14/month: lasts ~71 months (well beyond expiration)
- At $50/month (5 cabinets estimated): lasts ~20 months (still beyond expiration)
- **ACTUAL May 2026 burn rate: ~$0.85/month** (verified May 20, 2026 via Cloud Console)
- At $100/month (10 cabinets estimated): lasts ~10 months (tight but sufficient)

> **⚠️ CRITICAL REMINDER:** This credit **expires March 24, 2027 regardless of remaining balance.** Set a calendar reminder for **February 2027** to evaluate remaining balance and plan accordingly. Do NOT let this credit expire unused like the previous $1,000 credit expired on May 6, 2026.

### Credit 2: Google Developer Program — $45/month (Recurring) ⚠️
| Field | Value |
|---|---|
| **Credit Name** | Developer Program Premium monthly credits |
| **Amount** | $45/month (recurring) |
| **Type** | Recurring monthly |
| **Billing Account** | My Billing Account (`0188FE-25D2E7-2060D4`) |
| **Status** | ⚠️ Still active, but NOT linked to Arcade Assistant anymore |
| **Applied To** | Other projects on "My Billing Account" (Arcade Config Reset, My First Project, etc.) |

**Important Notes:**
- These credits continue to accrue monthly as long as the Developer Program Premium subscription remains active.
- Since Arcade Assistant was moved to Firebase Payment billing, these credits are NOT currently being consumed by the Arcade Assistant project.
- They could be used by other projects linked to "My Billing Account" if needed.
- The standalone Google Developer Program Premium was **discontinued March 31, 2026** — benefits are grandfathered while the subscription remains active.

### Credit 3: $500 Developer Certification Bonus 🔒
| Field | Value |
|---|---|
| **Credit Name** | Cloud Credit Bonus (Developer Program) |
| **Amount** | $500 (one-time) |
| **Type** | One-time promotional |
| **Unlock Date** | **September 23, 2026** |
| **Requirements** | Must maintain Developer Program Premium subscription AND complete a Google Cloud certification exam |
| **Certification Voucher** | Free — included with Developer Program Premium |
| **Status** | 🔒 Locked — requires certification completion. **Once claimed, this credit does NOT expire** (confirmed May 20, 2026). |
| **Billing Account** | TBD — will likely apply to My Billing Account (verify at claim time) |

**Action Items for the $500 Bonus:**
1. **Keep Developer Program Premium subscription active** through at least September 23, 2026
2. **Use the free certification voucher** — study using the 100 monthly Skills credits (available now at cloudskillsboost.google)
3. **Take a Google Cloud certification exam** before September 23, 2026
4. **Claim the $500 credit** once it unlocks
5. **Consider linking it** to Firebase Payment billing when claimed, so it stacks with the $1,000 credit

### Credit 4: AI Studio Prepay — $10 ✅
| Field | Value |
|---|---|
| **Amount** | $10 |
| **Added** | May 5, 2026 |
| **Status** | ✅ Active |
| **Notes** | Small balance, supplementary |

### Credit 5: New Firebase Credit - $1,000 (Active)
| Field | Value |
|---|---|
| **Credit Name** | Firebase / GenAI Credit (new) |
| **Amount** | $1,000 |
| **Type** | One-time promotional |
| **Obtained** | ~Mid-May 2026 (week of May 12-16) |
| **Expires** | ~May 2027 (exact date TBD - verify on Cloud Console) |
| **Billing Account** | Firebase Payment (confirmed by user) |
| **Status** | Active -- VERIFIED May 20, 2026: $1,000.00 remaining (100%), $0.32 spent May 1-20, forecast $0.85/mo |
| **Notes** | This is a SECOND $1,000 credit, separate from Credit 1. The original Credit 1 GenAI App Builder credit was claimed before its May 6, 2026 expiry. This new credit was obtained approximately 1-2 weeks before May 20, 2026. User confirmed via verbal on May 20, 2026. Exact balance and expiry date need Cloud Console verification. |

---

## 4. Expired Credits (Lessons Learned)

| Credit | Amount | Expired On | Billing Account | Lesson |
|---|---|---|---|---|
| Trial credit for GenAI App Builder | $1,000 | May 6, 2026 | My Billing Account | ❌ CLAIMED before expiry. User confirmed May 20, 2026: credit was secured before May 6 deadline. |
| Google Cloud Free Trial | $300 | ~2025 | Personal account | ❌ Never used for production. |

> **POLICY: Never let a credit expire again.** Monthly check-ins on the 1st of each month at: https://console.cloud.google.com/billing/018101-E41479-27C32C/credits/all

---

## 5. Subscription Inventory

### Workspace Subscriptions (Admin Console)
| Subscription | Status | Licenses | Payment |
|---|---|---|---|
| **AI Ultra Access** (Workspace add-on) | ✅ Active | 1 assigned | Flexible plan |
| **Google Voice Premier** | ✅ Active | 1 assigned | Flexible plan |
| **Google Workspace Additional Storage (100GB)** | ✅ Active | 1 bundle | Annual (monthly payment) |
| **Google Workspace Business Plus** | ✅ Active | 2 assigned | Flexible plan |

### Personal Subscriptions (Google One)
| Subscription | Status | Cost |
|---|---|---|
| **Google AI Pro** (5 TB) | ✅ Active | $19.99/month |

### Developer Program
| Subscription | Status | Key Benefits |
|---|---|---|
| **Google Developer Program Premium** | ✅ Active (grandfathered*) | $45/mo credits, 100 Skills credits/mo, cert voucher, $500 bonus |

> *"Grandfathered" does not appear in the UI — the plan simply shows as "Premium plan." The program was discontinued March 31, 2026, but benefits continue while subscribed. Last verified: **May 20, 2026** via live browser audit. March '26 credit: $27.89 remaining. April '26 credit: $45.00 remaining.

> **Note on AI Ultra Access vs Consumer AI Ultra:** The Workspace "AI Ultra Access" add-on gives enhanced Gemini AI features in Workspace apps (Gmail, Docs, Sheets, Meet). It does NOT include the $100/month Cloud credits — those are only available through the consumer "Google AI Ultra" plan at $249.99/month via Google One. The Workspace add-on is being **discontinued July 7, 2026** and will transition to "AI Expanded Access."

---

## 6. API Key & Project Architecture

### Production API Keys
| Key Source Project | Project ID | Billing Account | Used By |
|---|---|---|---|
| **Arcade Assistant** | `gen-lang-client-0318661611` | Firebase Payment | All cabinet personas (LoRa, Dewey, etc.) |

### How Credits Apply to Cabinets
```
Cabinet 1 (Dev Unit)  ──┐
Cabinet 2 (Field)     ──┤── Same API Key ──→ Arcade Assistant Project ──→ Firebase Payment ──→ $1,000 Credit
Cabinet 3 (Field)     ──┤
Cabinet N ...         ──┘
```

All cabinets using the same API key from the Arcade Assistant project draw from the same $1,000 credit pool. No per-machine configuration needed.

### AI Studio Tier
| Field | Value |
|---|---|
| **Current Tier** | Tier 1 (Paid) |
| **Applies To** | Arcade Assistant project |
| **Rate Limits** | Higher than Free tier (exact limits vary by model) |

---

## 7. Persona Fleet Configuration

All AI personas are configured in the Supabase `panel_config` table:

| Persona | Model | Provider | Role |
|---|---|---|---|
| LoRa | gemini-2.5-flash | google | LaunchBox game launcher |
| Dewey | gemini-2.5-flash | google | Knowledge assistant |
| All others | gemini-2.5-flash | google | Various roles |

**Key Facts:**
- System prompts are defined **code-side**, not in the database
- Model routing is done through `panel_config` and takes effect on gateway restart
- All personas default to `gemini-2.5-flash` (fast, cost-efficient)
- No persona uses Gemini Pro (which would be slower and more expensive)

---

## 8. Monthly Maintenance Checklist

### 1st of Every Month — Credit Health Check
- [ ] Visit [Firebase Payment Credits Page](https://console.cloud.google.com/billing/018101-E41479-27C32C/credits/all)
- [ ] Verify $1,000 credit remaining balance
- [ ] Check for any new credits that appeared
- [ ] Review AI Studio Spend page for burn rate trends
- [ ] Verify no unexpected charges on either billing account

### Quarterly — Strategic Review
- [ ] Evaluate burn rate vs. remaining credit balance
- [ ] Assess if additional cabinets have changed the burn profile
- [ ] Check Developer Program Premium subscription status
- [ ] Progress on certification exam prep (for $500 bonus)

### Key Dates Calendar
| Date | Event | Action Required |
|---|---|---|
| **July 7, 2026** | AI Ultra Access Workspace add-on discontinued | Auto-transitions to AI Expanded Access — verify no disruption |
| **September 23, 2026** | $500 certification bonus unlocks | Must have cert exam completed; claim the credit |
| **February 2027** | 1 month before $1,000 credit expires | Evaluate remaining balance; plan next credit source |
| **March 24, 2027** | $1,000 GenAI credit expires | **HARD DEADLINE** — any remaining balance is forfeited |

---

## 9. Decision History & Rationale

### 2026-05-08: Billing Account Switch
- **Action:** Moved Arcade Assistant project from "My Billing Account" → "Firebase Payment"
- **Reason:** $1,000 one-time credit on Firebase Payment > $45/month recurring on My Billing Account ($1,000 vs ~$472 over same period)
- **Trade-off:** $45/month credit no longer consumed by Arcade Assistant (still accrues, can be used by other projects)
- **Reversible:** Yes — can switch back in Google Cloud Console in 30 seconds if needed

### 2026-05-08: AI Ultra Access Activated
- **Action:** Added AI Ultra Access Workspace add-on (1 license)
- **Reason:** Enhanced Gemini AI features in Workspace apps; additional storage for data consolidation
- **Cost:** Flexible plan pricing
- **Note:** This does NOT provide $100/month Cloud credits (that's the consumer plan only)

---

## 9b. Wallet Safety & Drive Duplication (Added May 20, 2026)

### Critical Architecture Note
The $45/month Dev Program credits go to **My Billing Account** (`0188FE-25D2E7-2060D4`). Arcade Assistant is on **Firebase Payment** (`018101-E41479-27C32C`). **The $45/month credits do NOT protect Arcade Assistant from wallet drain.**

### Drive Duplication Impact
When the golden drive is cloned to additional cabinets:
- All cabinets use the same API key and draw from the same credit pool
- No per-machine configuration needed
- Burn rate increases linearly with cabinet count
- Budget alerts MUST be set before scaling to multiple cabinets

### Required Budget Alerts (VERIFY ON CLOUD CONSOLE)
- [ ] $50/month spending alert on Firebase Payment
- [ ] $900 total credit alert on Firebase Payment
- [ ] Verify payment method status (credit card on file = risk when credits run out)

### Post-Credit Transition Plan
When the $1,000 Firebase credit runs out:
1. Switch Arcade Assistant project back to My Billing Account
2. The accrued $45/month credits will then cover Arcade Assistant costs
3. This provides a seamless transition instead of hitting a credit card

---

## 10. Rules for AI Agents

1. **NEVER change billing account linkages** without explicit user approval and a clear cost/benefit analysis
2. **NEVER disable or remove API keys** from the Arcade Assistant project
3. **Always verify credit balances** before recommending billing changes
4. **Monitor the March 24, 2027 expiration** — proactively alert the user starting February 2027
5. **Supabase and Google Cloud are separate** — Supabase billing (`zlkhsxacfyxsctqpvbsh`) is independent of Google Cloud billing
6. **Context A rules apply** — this is the Arcade Assistant context. STRICTLY FORBIDDEN from accessing "G&G Arcade Website" resources (Supabase ref `asceipzpbqezwjtwvryi`)
7. **The $45/month Dev Program credit is NOT wasted** — it can still serve other projects on "My Billing Account" or be redirected in the future
8. **If burn rate exceeds $95/month**, alert the user — the $1,000 credit would be consumed before expiration at that rate

---

## 11. Ultra Sunset Transition Strategy (Added 2026-05-27)

### Background
The Google Workspace **AI Ultra Access** add-on is being sunset **July 7, 2026**. Users auto-transition to **AI Expanded Access** (~$24/user/month). Key tools removed: Flow, Antigravity IDE access (becomes free/Pro tier), Gemini CLI (deprecated June 18 for individuals), Code Assist plugins.

### Credit Retention Analysis

| Credit Type | Survives Sunset? | Rationale |
|---|---|---|
| **$1,000 GenAI App Builder (Credit 1)** | ✅ YES | Tied to Firebase Payment billing account, not subscription tier. Expires March 24, 2027 regardless. |
| **$1,000 Firebase Credit (Credit 5)** | ✅ YES | Same — billing account credit with fixed expiry. |
| **$45/month Dev Program** | ✅ YES | Separate subscription (grandfathered Developer Program Premium). Not tied to AI Ultra. |
| **$500 Certification Bonus** | ⚠️ CONDITIONAL | Requires active Developer Program subscription through Sept 23, 2026. Verify that AI Expanded Access still qualifies. |
| **$100/month recurring (Ultra perk)** | ❌ NO | Dies with the Ultra plan on July 7. Last credit drop: June 2026 billing cycle. |
| **$10 AI Studio Prepay** | ✅ YES | Separate prepay balance. |

### Post-Sunset Plan (User Approved 2026-05-27)

**Decision: Let it sunset. Save ~$180/month.**

1. **Account A (gandgarcade.net)** drops to AI Expanded Access (~$30/month)
2. **All existing credits stay** on Firebase Payment billing account (~$1,545+ total)
3. **Arcade Assistant API** continues using same API key, same billing, same credits
4. **Antigravity IDE access** drops to Pro-level compute limits (baseline quota, 5-hour refresh)
5. **Developer Program** stays active for $45/month credits + $500 bonus eligibility
6. **No new consumer subscription** needed unless Pro compute limits prove insufficient

### Runway Projection

| Scenario | Monthly Burn | Runway from $1,545 |
|---|---|---|
| Dev only (current) | ~$0.85 | 1,800+ months |
| Soft launch (10K conversations) | ~$9 | ~172 months |
| Production (50K conversations) | ~$45 | ~34 months |
| Heavy (100K conversations) | ~$90 | ~17 months |

### Consumer Ultra Consideration
If Pro-level Antigravity compute limits prove insufficient post-build:
- Consumer Ultra ($99/month) gives 5x Pro limits + $40/month Cloud credits
- Consumer credits CAN be used for business projects (no ToS restriction)
- Decision deferred until Arcade Assistant build is complete

### Automated Tracking
Credit balance and runway are tracked locally via:
```powershell
# View current status
.\scripts\api-credit-tracker.ps1

# Update after checking Cloud Console
.\scripts\api-credit-tracker.ps1 -Balance 1500 -MonthlyBurn 12

# Tracked in: logs/credit-status.json
```

### Key Actions
1. ❌ **DO NOT close the Cloud Billing account** — credits are forfeited on closure
2. ✅ **Let the plan auto-transition** on July 7 — don't manually cancel
3. ✅ **Verify $500 bonus eligibility** — confirm AI Expanded Access qualifies for Developer Program
4. ✅ **Check billing dashboard monthly** — run `api-credit-tracker.ps1`
5. ✅ **Email gdp-premium-support@google.com** if credit types are unclear
