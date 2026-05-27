# Arcade Assistant — Quick Reference

> **Purpose**: Single-page cheat sheet for AI agents. Read this instead of exploring the codebase.

---

## Port Map

| Service | Port | Protocol | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend (Vite)** | 5173 | HTTP | Dev mode with HMR. Not running in production. |
| **Gateway (Express)** | 8787 | HTTP + WS | BFF layer. Serves SPA in production. WebSocket for real-time. |
| **Backend (FastAPI)** | 8000 | HTTP | Python data services. All `/api/local/*` routes. |

## Drive Architecture

| Drive | Purpose | Key Paths |
| :--- | :--- | :--- |
| **C:** | Application code | `C:\Users\Dad's PC\Desktop\AI-Hub\` (dev), `C:\Arcade Assistant Local\` (prod) |
| **A:** | Content & data (4TB SSD) | `A:\LaunchBox\`, `A:\Emulators\`, `A:\Roms\`, `A:\Gun Build\`, `A:\.aa\` |

**Environment variable**: `AA_DRIVE_ROOT=A:\` — ALWAYS use this, never hardcode `A:\`.

---

## Panels (12 total)

| Panel | Directory | Persona | Backend Router | Status |
| :--- | :--- | :--- | :--- | :--- |
| **LED Blinky** | `led-blinky/` | Blinky | `blinky/` | Reference pattern |
| **Controller Chuck** | `controller/` | Chuck | `controller.py` | ~95% |
| **Console Wizard** | `console-wizard/` | Wiz | `console_wizard.py` | ~90% |
| **Light Guns** | `lightguns/` | Gunner | `lightgun.py` | WIP |
| **LaunchBox LoRa** | `launchbox/` | LoRa | `launchbox.py` | Working |
| **Dewey News** | `dewey/` | Dewey | `dewey.py` | Working |
| **System Health** | `system-health/` | Doc | `system.py` | Working |
| **ScoreKeeper** | `scorekeeper/` | Sam | `scorekeeper.py` | Working |
| **Voice** | `voice/` | Vicky | `voice/` | Working |
| **Marquee** | `marquee/` | — | — | Working |
| **Diagnostics** | `diagnostics/` | — | — | Dev tool |

### Reference Pattern: LED Blinky
All new panels should follow the LED Blinky pattern:
- `LEDBlinkyPanelNew.jsx` + `useBlinkyChat` + shared sidebar
- Click-toggle, inline drawer, Gemini routing confirmed
- Copy patterns, do not invent new ones

---

## Supabase

| Item | Value |
| :--- | :--- |
| **Project Ref** | `zlkhsxacfyxsctqpvbsh` |
| **Project Name** | Arcade Assistant Backend |
| **Edge Functions** | `gemini-proxy`, `anthropic-proxy`, `elevenlabs-proxy`, `register_device`, `send_command`, `sign_url` |
| **Context Rule** | STRICTLY FORBIDDEN from accessing `asceipzpbqezwjtwvryi` (G&G Arcade Website) |

### Edge Function Deployment
```bash
supabase functions deploy <function-name> --project-ref zlkhsxacfyxsctqpvbsh
```

### Migration Standard
- Always use **timestamped migrations** (YYYYMMDDHHmmss_)
- Never disable **Row Level Security (RLS)**

---

## GitHub

| Item | Value |
| :--- | :--- |
| **Remote** | `https://github.com/ggarcadeV4/Arcade-Assistant-Basement-Build.git` |
| **Branch** | `master` |
| **Suite Repo** | `https://github.com/ggarcadeV4/GG-Arcade-Suite` |

---

## Common Commands

### Start Stack
```powershell
# Full stack (production)
.\start-aa.bat

# Development mode
.\start-dev.bat

# Backend only
.\start_backend.ps1

# Frontend dev server
cd frontend; npm run dev
```

### Testing
```powershell
# Frontend tests
cd frontend; npm test

# Backend smoke test
python scripts/smoke_test_supabase.py

# Preflight check
python scripts/preflight_check.py

# Full acceptance
python scripts/acceptance/
```

### Session Management
```powershell
# Start of session — get the brief
.\scripts\session-bootstrap.ps1

# Generate compressed context
.\scripts\context-snapshot.ps1

# End of session — log, commit, push
.\scripts\session-sync.ps1 -Summary "description" -NetProgress "details"
```

### Browser Automation
```powershell
# Launch visible Chrome (Google signed in as gregferguson@gandgarcade.net)
node tools/browser-mcp/browser-control.js launch

# Navigate
node tools/browser-mcp/browser-control.js navigate "https://example.com"

# Screenshot
node tools/browser-mcp/browser-control.js screenshot

# Type / Click
node tools/browser-mcp/browser-control.js type "selector" "text"
node tools/browser-mcp/browser-control.js click "selector"
```

### Git
```powershell
# Check unpushed
git log origin/master..HEAD --oneline

# Standard sync
git add .; git commit -m "message"; git push origin master
```

---

## AI Model Configuration

| Context | Model | Access Method |
| :--- | :--- | :--- |
| **Production (on-cabinet)** | Gemini | `gemini-proxy` edge function |
| **Persona chat** | Gemini | `gemini-proxy` with persona system prompt |
| **Voice TTS** | ElevenLabs | `elevenlabs-proxy` edge function |
| **Fallback** | Anthropic | `anthropic-proxy` edge function |

**Production AI is Gemini — NOT Grok.** Grok is a coding partner, not an on-cabinet model.

---

## Key File Locations

| File | Purpose |
| :--- | :--- |
| `ARCHITECTURE.md` | Non-negotiable path rules. Read before ANY path changes. |
| `ROLLING_LOG.md` | Full session history. Use `session-bootstrap.ps1` instead of reading directly. |
| `AGENTS.md` / `GEMINI.md` | Agent protocols and rules of engagement |
| `CLAUDE.md` | Claude-specific execution rules |
| `DEPLOYMENT_WORKFLOW.md` | Deploy procedures |
| `docs/Google-API-Credits-Knowledge-Base.md` | API credit tracking |
| `docs/PANEL_DIAGNOSTIC_AUDIT.md` | Panel health audit |
| `prompts/` | Per-persona and per-emulator knowledge files |
| `config/launchers.json` | Emulator launcher configurations |
| `.env` | Environment variables (never commit) |

---

## Known Gotchas

1. **Windows charmap codec** — No emojis in `print()` or `logger.info()`. Use ASCII only. Emoji chars crash Windows logging.
2. **`logger.info()` invisible** — In `launch_remediation.py` and `game_lifecycle.py`, only `print(flush=True)` works. This is a Windows charmap + log handler issue.
3. **A: drive `launch_remediation.py`** — The NEW version, not the old `remediation.py`.
4. **MAME uses `plugin_first` path** — In `launchbox.py` (~L3430), not `direct_only` or `forced_method`.
5. **Dolphin/Cemu require structured routes** — Generic config patch endpoint refuses them by design.
6. **Chrome profile lock** — Cannot use user's main Chrome. Agent uses separate `tools/browser-mcp/chrome-profile/`.
7. **Google Search CAPTCHA** — Puppeteer fingerprint detected. Not an issue for other services.
8. **Flycast Dreamcast is audit-only** — Redream is primary. Don't add flycast to write sets.

---

## 3-File Rule

**MUST stop and wait for "Clear for Execution" before modifying more than 3 files at once.**

This is a Human-in-the-Loop checkpoint from AGENTS.md. Every major architectural change requires it.

---

## Credit Status

| Credit | Amount | Expiry |
| :--- | :--- | :--- |
| Google Cloud API | $1,000 | ~May 2027 |
| Developer Program | $500 + $45/month | Requires sub through Sep 23, 2026 |
| Monthly (Ultra) | $100/month | Ends July 7, 2026 (sunset) |
| **Total banked** | **~$1,545** | Various |
