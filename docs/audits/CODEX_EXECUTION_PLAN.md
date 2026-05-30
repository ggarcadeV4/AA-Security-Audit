# Arcade Assistant — FINAL Codex Execution Plan
**Generated**: 2026-05-28 | **All 10 Panels Audited** | **Overall: 5.7/10**

> **Instructions for Codex**: This is your prioritized work queue. Execute top-to-bottom.
> Each fix has exact file:line references, expected behavior, and done criteria.
> STRICT: Do NOT refactor anything not listed here. Fix the specific issues only.

---

## Complete Scorecard

| # | Panel | Owner | Score | Headline |
|---|-------|-------|:-----:|----------|
| 1 | LaunchBox | LoRa | **6.5** | Most polished; Gem is gold standard |
| 2 | System Health | Doc | **6.3** | Best architecture; canary not wired to frontend |
| 3 | Dewey | Dewey | **6.0** | Chip routing works; F9 front door broken |
| 4 | Controller Chuck | Chuck | **5.9** | Encoder detection stubbed; `onCapabilityAction` missing |
| 5 | ScoreKeeper | Sam | **5.9** | Hi-score pipeline works; live tournament half-built |
| 6 | Voice | Vicky | **5.9** | Tenant system works; initials policy undecided |
| 7 | Controller Wizard | Wiz | **5.6** | Cascade writes real configs; TeknoParrot lies |
| 8 | Console Wizard | Chuck | **5.6** | Config restore works for 10 emulators; wrong persona |
| 9 | Light Guns | Gunner | **5.1** | Most structurally forked; 3 frontends, 2 routers |
| 10 | LED Blinky | Blinky | **4.4** | Work is real; 1 prop blocks all voice effects |
| | ~~Marquee~~ | — | ❌ | Deferred to V2 |
| | **OVERALL** | | **5.7** | |

---

## TIER 0: Cross-Panel Systemic Fixes (Do These FIRST — ~12 hours)

### 0A. Missing `onCapabilityAction` Prop — 5 CONFIRMED PANELS

**Find ALL instances**:
```bash
grep -rn "EngineeringBaySidebar" frontend/src --include="*.jsx" | grep -v "onCapabilityAction"
```

**Confirmed broken**:
| Panel | File | Line |
|-------|------|------|
| LED Blinky | `components/led-blinky/LEDBlinkyPanelNew.jsx` | 1373 |
| Voice (Vicky) | `panels/voice/VoicePanel.jsx` | 1567 |
| System Health (Doc) | `panels/system-health/SystemHealthPanel.jsx` | 896 |
| Controller Chuck | `panels/controller/ControllerChuckPanel.jsx` | 900 |
| Light Guns (Gunner) | `components/gunner/GunnerPanel.jsx` | 169 |

**Reference implementation**: Console Wizard wires it correctly.

**Fix**: Add `onCapabilityAction={handleCapabilityAction}` prop. Create the handler per the Console Wizard pattern.

**Effort**: 5 hours (all 5 panels)

---

### 0B. Feature Flags Hiding Finished Work

```bash
grep -rn "_ENABLED\s*=\s*false" frontend/src --include="*.jsx" --include="*.js"
```

**Known instances**:
- `LEDBlinkyPanelNew.jsx:206` — `BLINKY_ADVANCED_TABS_ENABLED = false` (4 tabs / 1,770 lines)
- `ConsoleWizardPanel.jsx:416` — `ENABLE_INTERNAL_NON_SHIPPING_EMULATOR_TOOLS = false` (TeknoParrot tab)

**Fix**: Smoke-test each hidden feature. Flip to `true` if working, annotate with `// BLOCKED: [reason]` if not.

**Effort**: 2 hours

---

### 0C. Dead `*_optimized.py` Files — Delete Immediately

```bash
grep -rn "service_optimized\|resolver_optimized" backend/ --include="*.py"
```

**Delete** (zero imports verified):
- `backend/services/scorekeeper/service_optimized.py` (27 KB)
- `backend/services/blinky/service_optimized.py` (19 KB)
- `backend/services/blinky/resolver_optimized.py` (16 KB)

**Effort**: 15 minutes

---

### 0D. Dewey Chip Routing Gaps

**File**: Find `PANEL_TARGET_MAP` in `frontend/src/panels/dewey/DeweyPanel.jsx`
**Add**: `sam` and `doc` entries following existing pattern.

**Effort**: 5 minutes

---

### 0E. InitialsMappingService → hiscore_watcher

**File**: `backend/services/hiscore_watcher.py`
**Import**: `InitialsMappingService` from `backend/services/scorekeeper/sam_enhanced.py:82`
**Wire**: Call `resolve_initials()` after score parse to hydrate "GGA" → "Greg".

**Effort**: 30 minutes

---

### 0F. Privacy Opt-Out Flag

**Files**: `tendency_service.py`, `game_lifecycle.py`
**Add**: `track_consent: bool` check before logging.

**Effort**: 2 hours

---

### 0G. Stale Internal Docs Cleanup

Every panel audit found phantom file references in README/INTEGRATION docs:

| Doc | Problem |
|-----|---------|
| `launchbox-plugin/INTEGRATION.md` | Documents port `31337` (stale) |
| `frontend/src/panels/controller/README.md` | Lists 7 boards with VIDs that don't exist in code |
| `frontend/src/panels/controller/PERFORMANCE_AUDIT.md` | Cites components that no longer exist |
| `backend/services/scorekeeper/PERFORMANCE_ANALYSIS.md` | May be stale |

**Fix**: Delete or rewrite each to match reality.

**Effort**: 2 hours

---

## TIER 1: Per-Panel Critical Fixes

### Controller Wizard (Wiz) — 5.6/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | **Fix TeknoParrot cascade lie** — returns "completed" but skips XML write | `controller_cascade.py:1208` | 4 hrs |
| 2 | **Fix PCSX2 path escaping drive_root** — uses `~/Documents/PCSX2/inis/` | `controller_cascade.py:63` | 2 hrs |
| 3 | Fix `apiHelpers.js:13` localhost fallback | `panels/controller/apiHelpers.js` | 10 min |

---

### Controller Chuck — 5.9/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | **Replace PacToTech stub VIDs** (`0x1234`, `0x5678`) with real values | `chuck/pactotech.py:27-28` | Research + 1 hr |
| 2 | **Expand `known_encoders.json`** — only has Brook UFB, needs I-PAC, Ultimarc, PacToTech | `known_encoders.json` | 3 hrs |
| 3 | **Finish `mapping_recovery.py`** — `# rest????` at line 431 | `mapping_recovery.py:431` | 8 hrs |
| 4 | **Delete 3 orphan components** — `MicButton.jsx`, `DiagnosisToggle.jsx`, `ContextChips.jsx` (duplicates of `_kit/` versions) | `panels/controller/` | 15 min |
| 5 | **Consolidate dual AI** — `chuck/ai.py` + `wiz/ai.py` (151 LoC) do the same job | `services/wiz/ai.py` | 2 hrs |
| 6 | Fix `onCapabilityAction` (covered in 0A) | `ControllerChuckPanel.jsx:900` | — |

---

### Console Wizard — 5.6/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | **Rebrand persona** — shows Wiz instead of Chuck | `ConsoleWizardPanel.jsx:33-34` | 1 hr |
| 2 | **Wire "Detect" to `chuck/detection.py`** — currently calls wrong service | `ConsoleWizardPanel.jsx:6350` | 3 hrs |
| 3 | Flip TeknoParrot flag after smoke test | `ConsoleWizardPanel.jsx:416` | 1 hr |
| 4 | Add TeknoParrot + MAME to restore chain | `console_wizard_manager.py:707+` | 6 hrs |

---

### Dewey — 6.0/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | **DECISION**: HotkeyOverlay fate (mount/rebuild/delete) | `HotkeyOverlay.jsx:14-19` | Decision + 4 hrs |
| 2 | Hide "Collection" trivia category | trivia CategorySelector | 10 min |
| 3 | Pin Dewey voice ID | `ttsClient.js:585` | 30 min |
| 4 | Delete 6 TODO stubs | `deweyClient.js:119-170` | 5 min |
| 5 | Move RSS URLs to config | `gaming_news.py:19-48` | 30 min |

---

### LaunchBox (LoRa) — 6.5/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | Set `.env.example` `LB_PLUGIN_PORT=9999` | `.env.example` | 2 min |
| 2 | Delete stitch mockups (53 KB) | `panels/launchbox/` | 2 min |
| 3 | Delete unused sub-components | `panels/launchbox/components/` | 2 min |
| 4 | Delete `conversation_engine.js` (870 lines) | `gems/aa-lora/` | 1 min |
| 5 | Archive `launchbox-plugin/` or add deprecation | root | 15 min |

---

### ScoreKeeper (Sam) — 5.9/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | Promote `sam_enhanced.py` to exports; clean up 25 lazy imports | `scorekeeper/__init__.py` | 2 hrs |
| 2 | Add `require_scope("tournament_admin")` | `scorekeeper.py` | 1 hr |
| 3 | Verify/delete `PERFORMANCE_ANALYSIS.md` | `scorekeeper/` | 15 min |

---

### LED Blinky — 4.4/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | Fix `onCapabilityAction` (covered in 0A — highest-ROI single fix in entire audit) | `LEDBlinkyPanelNew.jsx:1373` | — |
| 2 | Delete backup file (67 KB) | `LEDBlinkyPanel.jsx.backup` | 1 min |
| 3 | Delete 5 zero-import hooks | `frontend/src/hooks/` | 5 min |
| 4 | Delete 3 dead drivers | `led_engine/` | 5 min |
| 5 | Delete orphaned `commandExecutor.js` | `panels/led-blinky/` | 1 min |
| 6 | Rename `LEDBlinkyPanelNew.jsx` → `LEDBlinkyPanel.jsx` | `components/led-blinky/` | 10 min |
| 7 | Document C++ daemon build | `led_engine/` | 30 min |
| 8 | Wire Roll Call to API + UI | `roll_call.py` | 4 hrs |

---

### Voice (Vicky) — 5.9/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | Fix `onCapabilityAction` (covered in 0A) | `VoicePanel.jsx:1567` | — |
| 2 | Add `require_scope` to vocab endpoint | `voice_advanced.py:319` | 1 min |
| 3 | **DECISION**: Tenant → Sam initials policy | `hiscore_watcher.py:303-318` | Decision + 6 hrs |
| 4 | Add position-swap endpoint | `voice.py` or `profile.py` | 4 hrs |
| 5 | Persist vocabulary to disk | `nlp_parser.py:436` | 3 hrs |

---

### System Health (Doc) — 6.3/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | **Wire `/diagnose` to frontend tab** — 145-line endpoint with zero callers | `health.py:671-816` | 3 hrs |
| 2 | Add disk-full threshold for A: drive | `system_health.py` | 30 min |
| 3 | Display plugin URL in health panel (catches port drift) | `SystemHealthPanel.jsx` | 1 hr |
| 4 | Fix `onCapabilityAction` (covered in 0A) | `SystemHealthPanel.jsx:896` | — |
| 5 | Fix heartbeat localhost hardcode | `heartbeat.py:94,102` | 15 min |
| 6 | **Pick canonical Doc AI** — `doc.py` vs `engineering_bay/ai.py` do the same thing | — | 2 hrs |

---

### Light Guns (Gunner) — 5.1/10

| # | Fix | File | Effort |
|---|-----|------|:------:|
| 1 | **Pick ONE canonical frontend** — 3 implementations exist | See below | 4 hrs |
|   | - `panels/lightguns/LightGunsPanel.jsx` (1,324 LoC) — registered route, voice, no AI sidebar | | |
|   | - `components/gunner/GunnerPanel.jsx` (181 LoC) — assistants route, AI sidebar, shallow | | |
|   | - `frontend/components/GunnerPanel.jsx` — orphan, hardcoded `localhost:8787` | | |
| 2 | **Pick ONE canonical router** — `gunner.py` (972 LoC) vs `lightguns.py` (466 LoC) both mounted | `app.py:608-611` | 2 hrs |
| 3 | **Resolve Sinden PID disagreement** — `0x0F38` vs `0x05DF` | `gunner_hardware.py` vs `gunner/hardware.py` | 1 hr |
| 4 | **Delete orphan frontend** — `frontend/components/GunnerPanel.jsx` (outside `src/`) | — | 1 min |
| 5 | Fix `onCapabilityAction` (covered in 0A) | `GunnerPanel.jsx:169` | — |
| 6 | Mark `gunner_hardware.py` as deprecated (legacy, tagged in source) | — | 15 min |

---

## TIER 2: Dead Code Deletion Manifest (~450 KB)

```bash
# ScoreKeeper
rm backend/services/scorekeeper/service_optimized.py            # 27 KB

# LED Blinky
rm frontend/src/components/LEDBlinkyPanel.jsx.backup            # 67 KB
rm backend/services/blinky/service_optimized.py                 # 19 KB
rm backend/services/blinky/resolver_optimized.py                # 16 KB
rm backend/services/led_engine/ledwiz_dll_driver.py             # 5 KB
rm backend/services/led_engine/ledwiz_dll_wrapper.py            # 11 KB
rm backend/services/led_engine/ledwiz_direct.py                 # 24 KB
rm frontend/src/panels/led-blinky/commandExecutor.js            # 16 KB
rm frontend/src/hooks/useCaptureMode.js                         # 10 KB
rm frontend/src/hooks/useLEDChannels.js                         # 9 KB
rm frontend/src/hooks/useLEDDemoControls.js                     # 4 KB
rm frontend/src/hooks/useLEDLearnWizard.js                      # 10 KB
rm frontend/src/hooks/useLEDProfiles.js                         # 14 KB

# LaunchBox
rm frontend/src/panels/launchbox/stitch-dashboard-mockup.html   # 20 KB
rm frontend/src/panels/launchbox/stitch-mockup.html             # 33 KB
rm frontend/src/panels/launchbox/components/LoraChatDrawer.jsx  # 3 KB
rm frontend/src/panels/launchbox/components/ShaderPreviewModal.jsx # 2 KB
rm gateway/gems/aa-lora/conversation_engine.js                  # ~30 KB

# Controller (orphan duplicates of _kit/ versions)
rm frontend/src/panels/controller/MicButton.jsx                 # 6 KB
rm frontend/src/panels/controller/MicButton.css                 # 3 KB
rm frontend/src/panels/controller/DiagnosisToggle.jsx           # 1 KB
rm frontend/src/panels/controller/DiagnosisToggle.css           # 3 KB
rm frontend/src/panels/controller/ContextChips.jsx              # 1 KB
rm frontend/src/panels/controller/ContextChips.css              # 2 KB

# Light Guns (orphan)
rm frontend/components/GunnerPanel.jsx                          # outside src/

# Stale docs
rm frontend/src/panels/controller/PERFORMANCE_AUDIT.md          # 6 KB
# Rewrite or delete: panels/controller/README.md, launchbox-plugin/INTEGRATION.md
```

---

## TIER 3: Decisions Required

| # | Decision | Options | Impact | Panel |
|---|----------|---------|--------|-------|
| 1 | **HotkeyOverlay fate** | Mount / Rebuild / Delete | Dewey F9 front door | Dewey |
| 2 | **Tenant → initials policy** | A (intent wins) / B (display-time) / C (smart hydrate) | Vicky → Sam pipeline | Vicky |
| 3 | **PacToTech real VID/PID** | Look up from hardware | Chuck encoder detection | Chuck |
| 4 | **LED Blinky hidden tabs** | Ship / Leave / Delete | 1,770 lines of UI | Blinky |
| 5 | **Card system for Dewey** | Build / Defer V2 / Remove | Dewey completeness | Dewey |
| 6 | **Gunner canonical frontend** | `LightGunsPanel` or `GunnerPanel` | End split-brain | Gunner |
| 7 | **Gunner canonical router** | `gunner.py` or `lightguns.py` | End dual-mounting | Gunner |
| 8 | **Sinden PID** | `0x0F38` or `0x05DF` | Hardware detection | Gunner |

---

## Recommended 3-Week Timeline (Target: July 1)

### Week 1 (May 29 – Jun 4): Systemic Sweep
- **Day 1-2**: TIER 0 systemic fixes — `onCapabilityAction` ×5, feature flags, chip routing, dead `*_optimized.py` (~12 hrs)
- **Day 3**: TIER 2 dead code deletion (~450 KB gone) + stale doc cleanup (~4 hrs)
- **Day 4-5**: Make TIER 3 decisions + begin implementation

### Week 2 (Jun 5 – Jun 11): Panel-by-Panel Fixes
- **Day 1**: LoRa quick wins + Doc wiring (highest scores, fastest to close) (~6 hrs)
- **Day 2**: Dewey + Vicky fixes (~8 hrs)
- **Day 3**: Sam + Console Wizard fixes (~8 hrs)
- **Day 4**: Wiz + Chuck fixes (~8 hrs)
- **Day 5**: Gunner consolidation (pick canonical, delete dupes) (~8 hrs)

### Week 3 (Jun 12 – Jun 18): Blinky + Polish + Verify
- **Day 1-2**: LED Blinky deep wiring (voice chain, Roll Call, hidden tabs) (~16 hrs)
- **Day 3-4**: Re-audit all panels (run same prompts with regression preamble)
- **Day 5**: Final Codex execution plan update + ship prep

### Buffer (Jun 19 – Jul 1): Integration testing, customer UX polish

---

## Cross-Panel Pattern Summary (Final, 10 audits)

| Pattern | Count | Panels |
|---------|:-----:|--------|
| `onCapabilityAction` missing | **5** | Blinky, Vicky, Doc, Chuck, Gunner |
| Feature flag hiding work | **3** | Blinky, Console Wizard, (Vicky Doc WS) |
| Dead `*_optimized.py` | **3** files | Sam, Blinky ×2 |
| Dual AI backends for same persona | **2** | Doc, Chuck/Wiz |
| Split-brain (2+ frontends for 1 panel) | **1** | Gunner (3 frontends!) |
| Dual routers both mounted | **1** | Gunner |
| Built backend with no frontend caller | **1** | Doc `/diagnose` |
| Phantom files in docs/prompts | **10** | Every single panel |

---

## Estimated Totals

| Category | Hours |
|----------|------:|
| TIER 0 (systemic) | ~12 |
| TIER 1 (per-panel) | ~55 |
| TIER 2 (dead code) | ~4 |
| **Total to 7.0+ across all panels** | **~71 hours** |

At Codex speed with exact file:line references, realistic timeline: **2-3 weeks**.
