# Arcade Assistant — Master Audit Findings
**Date**: 2026-05-28 | **Auditor**: Claude Code (directed by Antigravity Architect)
**Panels Audited**: 10 of 10 (Marquee deferred to V2) | **Overall Score: 5.7/10**

---

## Executive Summary

The Arcade Assistant codebase has **solid architectural bones and genuine engineering** across all 10 panels. The core promises — one-button controller apply, game launching, chip-based AI routing, hi-score tracking, PWM-safe LED control — are **real and functional**.

The debt is concentrated in three categories:
1. **Wiring gaps** — features that are built but not connected (onCapabilityAction ×5, Doc's `/diagnose` endpoint, InitialsMappingService)
2. **Dead code** — ~450 KB of orphaned files, abandoned refactors, and phantom references
3. **Structural forks** — duplicate frontends (Gunner ×3), duplicate routers (Gunner ×2), duplicate AI backends (Doc, Chuck/Wiz)

**Duplication viability is 7.4/10** — the Arcade Cartridge test passes. Zero hardcoded `A:\` paths in shipping code across all 10 panels.

**Estimated effort to lift all panels to 7.0+**: ~71 hours of focused Codex work over 2-3 weeks.

---

## Complete Scorecard

| # | Panel | Owner | Score | Status Summary |
|---|-------|-------|:-----:|----------------|
| 1 | LaunchBox | LoRa | **6.5** | Most polished. Gem is gold standard. 3,000-line JSX needs split. |
| 2 | System Health | Doc | **6.3** | Best architecture. 145-line cross-panel health endpoint has zero frontend callers. |
| 3 | Dewey | Dewey | **6.0** | Chip routing works. F9 hotkey overlay quarantined since April 13. Card system missing. |
| 4 | Controller Chuck | Chuck | **5.9** | Encoder detection stubs (`0x1234`). `known_encoders.json` has 1 entry. `onCapabilityAction` missing. |
| 5 | ScoreKeeper | Sam | **5.9** | MAME hi-score pipeline works end-to-end. Live tournament ~88 hrs from shippable. |
| 6 | Voice | Vicky | **5.9** | Tenant system works. Initials→profile policy undecided. Vocab in-memory only. |
| 7 | Controller Wizard | Wiz | **5.6** | Cascade writes real configs to 4 emulators. TeknoParrot lies ("completed" but skips write). |
| 8 | Console Wizard | Chuck | **5.6** | Config restore works for 10 emulators. Wrong persona displayed. Wrong detection endpoint wired. |
| 9 | Light Guns | Gunner | **5.1** | Most structurally forked: 3 frontends, 2 routers, 2 hardware libs with conflicting PIDs. |
| 10 | LED Blinky | Blinky | **4.4** | Work is real but unwired. 1 missing callback prop blocks ALL voice-commanded LED effects. |
| — | ~~Marquee~~ | — | ❌ | Deferred to V2 per user decision (scope discipline). |

---

## Dimension Breakdown

| Dimension | Wiz | Chuck | Console | Dewey | LoRa | Sam | Blinky | Vicky | Doc | Gunner | **Avg** |
|-----------|:---:|:-----:|:-------:|:-----:|:----:|:---:|:------:|:-----:|:---:|:------:|:---:|
| Structure | 6 | 6 | 6 | 7 | 7 | 6 | 4 | 6 | 7 | 4 | **5.9** |
| Readability | 6 | 6 | 6 | 7 | 7 | 6 | 5 | 6 | 7 | 5 | **6.1** |
| Duplication | 7 | 7 | 7 | 8 | 8 | 7 | 6 | 7 | 9 | 6 | **7.2** ✅ |
| Dead Code | 5 | 5 | 5 | 5 | 6 | 4 | 2 | 5 | 6 | 4 | **4.7** 🔴 |
| Consistency | 6 | 6 | 6 | 7 | 7 | 6 | 5 | 6 | 7 | 4 | **6.0** |
| Testability | 5 | 5 | 5 | 4 | 6 | 5 | 3 | 5 | 5 | 5 | **4.8** 🔴 |
| Security | 6 | 6 | 6 | 5 | 7 | 5 | 6 | 5 | 6 | 5 | **5.7** |
| Documentation | 4 | 4 | 4 | 5 | 5 | 5 | 4 | 5 | 5 | 4 | **4.5** 🔴 |

> **Strongest**: Duplication Viability (7.2) — Arcade Cartridge portability confirmed
> **Weakest**: Documentation (4.5), Dead Code (4.7), Testability (4.8)

---

## Cross-Panel Systemic Patterns

These recurring defects appear across multiple panels and should be fixed at the architecture level.

### Pattern 1: `onCapabilityAction` Missing from EngineeringBaySidebar (5 panels)

The AI sidebar generates valid action JSON, the parser extracts it, checks `if (typeof onCapabilityAction !== 'function')`, and **silently no-ops**. Voice commands work through the LLM perfectly but their results are thrown away.

| Panel | File | Line |
|-------|------|:----:|
| LED Blinky | `LEDBlinkyPanelNew.jsx` | 1373 |
| Voice (Vicky) | `VoicePanel.jsx` | 1567 |
| System Health (Doc) | `SystemHealthPanel.jsx` | 896 |
| Controller Chuck | `ControllerChuckPanel.jsx` | 900 |
| Light Guns (Gunner) | `GunnerPanel.jsx` | 169 |

**Console Wizard wires it correctly** — use as reference implementation.

**Grep to find all**: `grep -rn "EngineeringBaySidebar" frontend/src --include="*.jsx" | grep -v "onCapabilityAction"`

### Pattern 2: Feature Flags Hiding Finished Work (3 panels)

| Panel | File | Line | What's Hidden |
|-------|------|:----:|---------------|
| LED Blinky | `LEDBlinkyPanelNew.jsx` | 206 | 4 tabs / 1,770 lines |
| Console Wizard | `ConsoleWizardPanel.jsx` | 416 | TeknoParrot tab (polished) |
| Voice (Vicky) | — | — | Doc WS listener |

**Grep**: `grep -rn "_ENABLED\s*=\s*false" frontend/src --include="*.jsx" --include="*.js"`

### Pattern 3: Dead `*_optimized.py` Files (3 files, 62 KB)

Never-landed performance refactors with zero imports:
- `backend/services/scorekeeper/service_optimized.py` (27 KB)
- `backend/services/blinky/service_optimized.py` (19 KB)
- `backend/services/blinky/resolver_optimized.py` (16 KB)

### Pattern 4: Dual AI Backends for Same Persona (2 panels)

| Panel | Backend A | Backend B |
|-------|-----------|-----------|
| Doc | `routers/doc.py` (SecureAIClient) | `engineering_bay/ai.py` (direct Gemini) |
| Chuck/Wiz | `chuck/ai.py` (789 LoC) | `wiz/ai.py` (151 LoC, reinvents same job) |

### Pattern 5: Phantom Files in Docs/Prompts (Every panel)

Every audit found internal docs referencing files that don't exist. README.md in Controller lists 7 encoder boards with VIDs that appear nowhere in the codebase. INTEGRATION.md documents port 31337 (stale). PERFORMANCE_AUDIT.md cites components that have been deleted.

### Pattern 6: Split-Brain Frontends (Gunner)

Light Guns has THREE frontend implementations:
- `panels/lightguns/LightGunsPanel.jsx` (1,324 LoC) — registered route, voice, no AI sidebar
- `components/gunner/GunnerPanel.jsx` (181 LoC) — assistants route, AI sidebar, shallow
- `frontend/components/GunnerPanel.jsx` — orphan, hardcoded `localhost:8787`

Two routers (`gunner.py` + `lightguns.py`) both mounted in `app.py`. Two hardware libraries disagree on Sinden's PID (`0x0F38` vs `0x05DF`).

---

## Per-Panel Detailed Findings

### LaunchBox (LoRa) — 6.5/10

**What works:**
- LoRa Gem is the cleanest AI module (modular, DI, bounded 10-round tool loop, fast path handles ~70% without LLM)
- Two-layer cache: 7-day disk + in-memory targets <3s startup for 14k games
- Launch pipeline: `subprocess` with `shell=False`, sanctioned-path validation, per-platform guardrails
- All paths via `AA_DRIVE_ROOT`

**What's broken:**
- 🔴 Plugin port version drift: `.env.example` says `10099`, active plugin uses `9999`, legacy says `31337`
- 🔴 `LaunchBoxPanel.jsx` is 3,000 lines / 118 KB (worst JSX in codebase)
- 🟡 `conversation_engine.js` — 870 lines of dead Pac-Man state machine in the Gem
- 🟡 Privacy: no `track_consent` in game lifecycle

**Best test coverage**: 1,384-line `test_launchbox_router.py`

---

### System Health (Doc) — 6.3/10

**What works:**
- Best duplication viability (9/10) — zero `A:\` literals
- DocVoiceControls.jsx is the gold standard voice implementation
- CPU/RAM/disk monitoring via psutil is real and displayed
- Cross-panel `/api/local/health/diagnose` endpoint is built (145 lines)

**What's broken:**
- 🔴 `/diagnose` endpoint has **zero frontend callers** — the canary can't sing
- 🔴 No disk-full threshold (A: drive filling is THE customer failure mode)
- 🔴 `onCapabilityAction` missing at line 896
- 🟡 Dual AI backends: `doc.py` + `engineering_bay/ai.py`
- 🟡 Heartbeat hardcodes `ip='127.0.0.1'` — breaks fleet management

---

### Dewey — 6.0/10

**What works:**
- Chip routing (`target_gem` field) hands off to specialist AIs correctly
- Trivia core is functional with 5 categories
- Knowledge base integration works

**What's broken:**
- 🔴 F9 HotkeyOverlay quarantined since 2026-04-13 — the customer front door doesn't fire
- 🔴 Card system doesn't exist (described in features, no code)
- 🔴 Prompt injection risk in trivia_generator.py
- 🟡 "Collection" trivia category points to non-existent endpoint
- 🟡 Dewey voice ID not pinned (`ttsClient.js:585`)

---

### Controller Chuck — 5.9/10

**What works:**
- `chuck/ai.py` serves both Console Wizard and Controller Chuck correctly via prompt-key dispatch
- `chuck/detection.py` (593 LoC) has real encoder detection logic
- Diagnostics framework exists

**What's broken:**
- 🔴 PacToTech VIDs are stubs: `0x1234`, `0x5678` at `pactotech.py:27-28`
- 🔴 `known_encoders.json` has exactly ONE entry (Brook UFB)
- 🔴 `README.md` lists 7 boards with VIDs that don't exist in code
- 🔴 `mapping_recovery.py:431` ends with `# rest????`
- 🔴 `onCapabilityAction` missing at line 900
- 🟡 3 orphan components: MicButton, DiagnosisToggle, ContextChips (duplicates of `_kit/`)
- 🟡 Dual AI: `chuck/ai.py` + `wiz/ai.py` do the same job

---

### ScoreKeeper (Sam) — 5.9/10

**What works:**
- MAME hi-score pipeline: `.hi` files → `hi2txt.exe` → `mame_scores.json` → WebSocket → Gemini commentary → TTS → Supabase
- Tournament bracket CRUD is functional
- Three-service mystery solved: `service.py` is canonical, `service_optimized.py` is dead, `sam_enhanced.py` is active but hidden behind 25 lazy imports

**What's broken:**
- 🔴 `service_optimized.py` (27 KB) has zero imports — dead
- 🔴 `InitialsMappingService` exists but never called by hiscore_watcher
- 🔴 `sam` missing from Dewey's chip routing
- 🟡 No `require_scope("tournament_admin")` on bracket-mutating endpoints
- 🟡 Sam Gem is shallow vs LoRa Gem (no tool_loop, no system_prompt)

**Live Tournament Estimate**: ~88 hours / 2.5 weeks for production-ready. MVP at ~50 hours.

---

### Voice (Vicky) — 5.9/10

**What works:**
- Tenant registration and profile system functional
- NLP parser with vocabulary expansion exists
- Physical position tracking (P1-P4) exists in profile model

**What's broken:**
- 🔴 `onCapabilityAction` missing at line 1567
- 🔴 Tenant → Sam pipeline breaks on a POLICY decision (initials preservation vs profile hydration at `hiscore_watcher.py:303-318`)
- 🔴 No runtime position-swap endpoint (can't reassign P1↔P2 live)
- 🟡 Vocabulary is in-memory only — dies on restart (`nlp_parser.py:436`)
- 🟡 Vocab endpoint unauthenticated (no `require_scope`)
- 🟡 Two parallel vocab surfaces that don't talk to each other

---

### Controller Wizard (Wiz) — 5.6/10

**What works:**
- Cascade engine writes real configs: MAME, RetroArch, Dolphin, PCSX2 (re-enabled since prior audit)
- `RUNNER_REGISTRY` with priority ordering and per-emulator format writers
- Golden template system

**What's broken:**
- 🔴 TeknoParrot cascade LIES — returns `"completed"` while skipping the XML write at `controller_cascade.py:1208`
- 🔴 PCSX2 path escapes `AA_DRIVE_ROOT` — uses `~/Documents/PCSX2/inis/` (breaks portability)
- 🟡 `panels/controller/` directory is overwhelmingly Chuck's — Wiz's UI lives in `panels/console-wizard/`
- 🟡 Many phantom files in audit prompt don't exist

---

### Console Wizard — 5.6/10

**What works:**
- Config restore chain works for 10 emulators (RetroArch, Dolphin, CEMU, RPCS3, Redream, DuckStation, PPSSPP, Yuzu, Vita3K, Xenia)
- `console_wizard_manager.py` is well-structured

**What's broken:**
- 🔴 Wrong persona displayed — shows "Wiz" instead of "Chuck" at `ConsoleWizardPanel.jsx:33-34`
- 🔴 "Detect Controller" calls wrong service — `gamepad_detector.py` (Xbox/PS gamepads) instead of `chuck/detection.py` (encoder boards)
- 🔴 `ConsoleWizardPanel.jsx` is 270 KB / 7,172 lines / 105 useState hooks (worst single file in codebase)
- 🟡 TeknoParrot tab hidden behind hardcoded `false` (but the backend is polished)
- 🟡 Hands-free diagnostic mode: state hook exists, backend has `---DIAGNOSIS---` prompt branch, but no pipeline between them

---

### Light Guns (Gunner) — 5.1/10

**What works:**
- Real vendor IDs for 8 light-gun families (no placeholders unlike Chuck)
- 559-line test file exists (shape-correct)
- Voice controls implemented in `GunnerVoiceControls.jsx`

**What's broken:**
- 🔴 3 frontend implementations — split-brain persona
- 🔴 2 routers both mounted (`gunner.py` + `lightguns.py`)
- 🔴 2 hardware libraries disagree on Sinden PID (`0x0F38` vs `0x05DF`)
- 🔴 `onCapabilityAction` missing at line 169
- 🔴 Config drift repair is vapor (two `# future enhancement` comments)
- 🟡 `lightguns.py` router imports zero gunner services

---

### LED Blinky — 4.4/10

**What works:**
- PWM safety triple-layered (LUT clamp + Pydantic validation + device clamp) — customers cannot brick LEDs
- Color picker → physical LED chain verified end-to-end (when C++ daemon compiled)
- LoRa → Blinky game profile works via LEDBlinky.exe CLI
- LED-Wiz driver hierarchy: shim → daemon → Named Pipe → hardware

**What's broken:**
- 🔴 `onCapabilityAction` missing at line 1373 — blocks ALL voice effects (highest-ROI single fix in entire audit)
- 🔴 4 tabs hidden behind `BLINKY_ADVANCED_TABS_ENABLED = false` (1,770 lines)
- 🔴 280 KB dead code: backup file, 5 unused hooks, 3 dead drivers, 2 dead services
- 🔴 C++ daemon not in git — fresh clone gets silent hardware failure
- 🔴 Roll Call code exists but zero API endpoints, zero UI buttons
- 🟡 Blinky Gem is a hardware facade, not a real AI agent (no system_prompt, no tool_loop)
- 🟡 870-line `conversation_engine.js` dead (Pac-Man state machine, not imported)

**Connect-the-Dots**: ~50 hours of wiring takes Blinky from 4.4 → ~7.5. Tier 1 (fix voice chain) is 8 hours for maximum ROI.

---

## Dead Code Summary

**Total verified dead code: ~450 KB across 25+ files**

| Category | Files | KB |
|----------|------:|---:|
| `*_optimized.py` / `*_optimized.py` | 3 | 62 |
| LED Blinky backup + dead hooks + dead drivers | 12 | 215 |
| LaunchBox mockups + unused components + dead Gem code | 5 | 88 |
| Controller orphan duplicates | 6 | 16 |
| Gunner orphan frontend | 1 | ~10 |
| Stale docs (PERFORMANCE_AUDIT, README, INTEGRATION) | 3+ | ~45 |

---

## Effort Estimates

| Work Item | Hours | Timeline |
|-----------|------:|----------|
| TIER 0: Systemic fixes (all panels benefit) | ~12 | 2 days |
| TIER 1: Per-panel critical fixes | ~55 | 5-7 days |
| TIER 2: Dead code deletion (~450 KB) | ~4 | 1 day |
| **Total to 7.0+ across all panels** | **~71** | **2-3 weeks** |
| Sam live tournament (MVP) | +50 | +1.5 weeks |
| Sam live tournament (production) | +88 | +2.5 weeks |
| Blinky full wiring (all tiers) | +50 | +1.5 weeks |

---

## Decisions Required (Cannot Be Automated)

| # | Decision | Options | Impact |
|---|----------|---------|--------|
| 1 | **HotkeyOverlay fate** | Mount / Rebuild / Delete | Dewey F9 front door |
| 2 | **Tenant → initials policy** | A (intent wins) / B (display-time) / C (smart hydrate) | Vicky → Sam |
| 3 | **PacToTech real VID/PID** | Look up from hardware | Chuck detection |
| 4 | **LED Blinky hidden tabs** | Ship / Leave / Delete | 1,770 lines of UI |
| 5 | **Card system for Dewey** | Build / Defer V2 / Remove | Dewey completeness |
| 6 | **Gunner canonical frontend** | `LightGunsPanel` or `GunnerPanel` | End split-brain |
| 7 | **Gunner canonical router** | `gunner.py` or `lightguns.py` | End dual-mounting |
| 8 | **Sinden PID** | `0x0F38` or `0x05DF` | Hardware detection |

---

## What's Genuinely Healthy (Preserve These)

- **LoRa Gem** — template for all panel AI integration
- **Doc voice controls** — template for all panel voice implementation
- **Controller cascade** — real multi-emulator config writing
- **MAME hi-score pipeline** — end-to-end automated score tracking
- **PWM triple-clamp** — customers cannot brick LEDs
- **Duplication viability 7.2/10** — zero hardcoded paths, Arcade Cartridge test passes
- **Config restore for 10 emulators** — real and functional

---

## Audit Reports Location

All individual panel reports saved to: `docs/audits/panels/`

| File | Panel |
|------|-------|
| `controller-wizard-wiz.md` | Controller Wizard (Wiz only) |
| `controller-chuck.md` | Controller Chuck (only) |
| `console-wizard.md` | Console Wizard |
| `dewey.md` | Dewey |
| `launchbox-lora.md` | LaunchBox (LoRa) |
| `scorekeeper-sam.md` | ScoreKeeper Sam |
| `led-blinky.md` | LED Blinky |
| `voice-vicky.md` | Voice (Vicky) |
| `system-health-doc.md` | System Health (Doc) |
| `lightguns-gunner.md` | Light Guns (Gunner) |

---

## Audit Meta-Learning

1. **Intent context changes everything.** Auditing code at face value vs. auditing against the panel's purpose produced radically different findings. The PacToTech stub VIDs were only flagged because we knew Chuck was supposed to detect encoder boards.

2. **Agents disagree on cross-file claims.** In every single audit, Claude Code's agents made conflicting assertions about import graphs. Direct verification by grep caught at least one critical error per panel. Future audits must verify load-bearing claims by hand.

3. **Separating Wiz and Chuck was essential.** The combined 6.4 score was masking reality — Wiz is 5.6 and Chuck is 5.9, with fundamentally different gaps.

4. **Most defects are the same defect copy-pasted.** The `onCapabilityAction` missing prop appears in 5 panels. The `*_optimized.py` dead files appear in 3 services. Fixing the pattern once and sweeping the codebase is 5× more efficient than fixing panel by panel.
