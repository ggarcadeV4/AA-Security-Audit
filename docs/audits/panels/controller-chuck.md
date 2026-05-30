# Controller Chuck — **Chuck Persona ONLY** — Panel Re-Audit

**Date**: 2026-05-28
**Auditor**: Claude Code (Opus 4.7, 1M context)
**Scope**: Chuck's domain ONLY — arcade panel hardware, encoder board detection, MAME/arcade-emulator configs, hands-free diagnostics. Wiz (handheld controllers, one-button cascade for RetroArch/Dolphin) is out-of-scope here.
**Prior audits referenced**:
- [controller-wizard.md](controller-wizard.md) — combined Wiz/Chuck (6.4/10)
- [controller-wizard-wiz.md](controller-wizard-wiz.md) — Wiz alone (5.6/10)
- [console-wizard.md](console-wizard.md) — Console Wizard panel (which Chuck also owns architecturally)
**Codebase root**: `C:\Users\Dad's PC\Desktop\AI-Hub\`

---

## TL;DR

Chuck's promised surface is **encoder-board detection, arcade button mapping, MAME config, and hands-free diagnostics**. Reality on the ground:

1. **Encoder detection** — works **only by name-string match** (`"pactotech" in name.lower()` in [device_scanner.py:139](backend/services/device_scanner.py:139)). The `PactoTechBoard.VID/PID = "0x1234"/"0x5678"` placeholders at [pactotech.py:27-28](backend/services/chuck/pactotech.py:27) still ship; real boards are recognized via Brooklyn-style heuristics, not vendor IDs.
2. **Board database** — `backend/data/known_encoders.json` contains exactly **one** entry (Brook UFB). I-PAC, Paxco/Pacto, Ultimarc — none of the boards the README brags about are in the data file.
3. **Arcade panel UI** — `ControllerChuckPanel.jsx` (914 lines) is well-structured around the 4-player / 8-button cabinet doctrine. Mounts `<EngineeringBaySidebar>` for chat and diagnosis mode.
4. **`onCapabilityAction` is NOT passed** to EngineeringBaySidebar at [ControllerChuckPanel.jsx:900-903](frontend/src/panels/controller/ControllerChuckPanel.jsx:900) — confirms the codebase-wide gap.
5. **Three orphaned components** in `panels/controller/` — `MicButton.jsx`, `DiagnosisToggle.jsx`, `ContextChips.jsx` are unused duplicates of canonical `panels/_kit/` versions.
6. **README.md and PERFORMANCE_AUDIT.md are both stale** — the README lists VIDs that don't appear anywhere in code; PERFORMANCE_AUDIT.md cites line numbers and a `PinMappingGrid` component that no longer exist.
7. **Hands-free diagnosis** — flag exists in CHUCK_PERSONA (`diagnosisMode: true`), but no STT pipeline, no natural-language symptom router.
8. **Chuck/Wiz boundary** — `chuck/ai.py` correctly serves both personas via prompt-key dispatch (`controller-chuck` vs `controller-wizard` at [chuck/ai.py:37-44](backend/services/chuck/ai.py:37)). But a **second** `services/wiz/ai.py` exists (151 LoC) doing roughly the same job — duplication.
9. **chuck_hardware.py is 863 lines, not 1,711** — the re-audit prompt's line count is stale (probably a pre-refactor number). The router is reasonably sized.

**Chuck's foundation is more solid than Wiz's** — the `chuck/` service package is coherent, tests exist (5 chuck-specific test files), and the panel UI is properly themed. Where Chuck falls apart is at the **encoder-detection promise**: the placeholder VIDs in `pactotech.py` have survived multiple audits, and the docs that brag about "✅ Complete" board detection are fiction.

---

## Notes on prompt drift

The re-audit prompt's file inventory has stale numbers. Verified actuals:

| Prompt says | Actually |
|-------------|----------|
| `chuck_hardware.py` 1,711 lines | **863 lines** |
| `controller.py` 1,758 lines | **1,604 lines** |
| `chuck/ai.py` 33 KB | **789 LoC (~25 KB)** |
| `ControllerChuckPanel.jsx` 35 KB | **914 LoC** |
| `controller_ai.py` (listed as Chuck router) | **Exists at 146 LoC** — Wiz audit was wrong to call it deleted |
| `mame_input_config.py` | **Does not exist** — closest is `mame_config_generator.py` (868 LoC) |
| `diagnostics.py` router | **15 lines** — pure proxy, not a real diagnostics router |

None of these affect Chuck's score, but the prompt is feeding wrong numbers to future auditors. Sync the source-of-truth doc.

---

## Scorecard — Chuck Only

| Dimension | Score | Notes |
|-----------|:-----:|-------|
| Structure | 7/10 | `chuck/` service package is coherent (8 modules, clear responsibilities); `ControllerChuckPanel.jsx` at 914 LoC is the right size for what it does; `chuck_hardware.py` at 863 LoC justified by 13 endpoints; spoiled by 3 orphan components in the panel dir |
| Readability | 7/10 | Doctrine comments at top of `ControllerChuckPanel.jsx` (lines 5-13) make the cabinet layout legible; `chuck/detection.py` has a clean module docstring; `controller_system_context.md` documents Chuck's mental model for AI consumption |
| Duplication Viability | 6/10 | PactoTech VID/PID placeholders survive (`pactotech.py:27-28`); `known_encoders.json` ships with one Brook entry only; **most arcade-board recognition is name-string heuristics** — fine for Pacto, falls over for any board not pre-named in `device_scanner.py:139` |
| Dead Code | 4/10 | Three orphan components (`MicButton.jsx`, `DiagnosisToggle.jsx`, `ContextChips.jsx`) in `panels/controller/` shadow the canonical `panels/_kit/` versions; `PERFORMANCE_AUDIT.md` and `README.md` are stale; `mapping_recovery.py` still ends `# rest????` and is imported here at [chuck_hardware.py:27](backend/routers/chuck_hardware.py:27) |
| Completeness — encoder detection | 5/10 | Detection service exists and is real; **PactoTech VIDs are placeholders**; data file has 1 board; name-string fallback works for PactoTech specifically but is not a general solution; "diagnosis mode" flag exists, no STT/symptom-router behind it |
| Chuck ↔ Console Wizard boundary | 8/10 | `chuck/ai.py` correctly dispatches on prompt-key for both panels — clean and documented; **but** a parallel `services/wiz/ai.py` exists (151 LoC) doing the same job for the Wiz prompt — duplication that should collapse into one |
| Security | 6/10 | `require_scope` consistently used in chuck_hardware.py endpoints; PactoTech name-string match at [device_scanner.py:139](backend/services/device_scanner.py:139) could be spoofed by any device whose product string contains "pacto" — low-impact but worth noting; `/board/repair` and `/board/firmware/apply` exist as POST endpoints (verify auth) |
| Documentation | 4/10 | Strong: module docstrings in `chuck/*.py`; `controller_system_context.md` is purpose-built for AI consumption; doctrine comments in `ControllerChuckPanel.jsx`. Weak: `README.md` (14 KB) and `PERFORMANCE_AUDIT.md` (6 KB) are both stale; `README.md` confidently lists VIDs that don't exist in code |
| **CHUCK AVERAGE** | **5.9/10** | Coherent persona, real services, real tests; **detection still leans on placeholder VIDs and a single-row encoder file**, and the customer-facing docs lie about it |

Compared to the combined 6.4/10 and Wiz's solo 5.6/10, Chuck lands at **5.9/10** — stronger backend organization than Wiz, weaker than the combined score because the "Chuck detects your encoder board" promise is propped up by a Brooklyn-named string match.

---

## 1. Frontend Structure — `ControllerChuckPanel.jsx`

### What it does
914 lines. Renders the cabinet's 4-player button layout with the explicit doctrine ([lines 5-13](frontend/src/panels/controller/ControllerChuckPanel.jsx:5)):

```
Top row:    1  2  3  7      (P1/P2: 8-button)
Bottom row: 4  5  6  8
P3/P4: 4-button only → top: 1  2  |  bottom: 4  5
```

Layouts hardcoded at [lines 87-94](frontend/src/panels/controller/ControllerChuckPanel.jsx:87):

```jsx
const LAYOUT_8BTN = { topRow: [1, 2, 3, 7], bottomRow: [4, 5, 6, 8] };
const LAYOUT_4BTN = { topRow: [1, 2],       bottomRow: [3, 4] };
```

This **is** the arcade panel doctrine; it matches the prior Wiz audit's observation that this directory is Chuck's, not shared.

### Persona configuration ([lines 36-60](frontend/src/panels/controller/ControllerChuckPanel.jsx:36))

```jsx
const CHUCK_PERSONA = {
  agentName: 'Chuck',
  title: 'CONTROLLER CHUCK',
  subtitle: 'Arcade Encoder Board Mapping',
  chatEndpoint: '/api/local/engineering-bay/chat',
  diagnosisMode: true,
  ...
  voiceId: CHUCK_VOICE_ID,  // 'vDchjyOZZytffNeZXfZK'
  chips: chuckChips,
};
```

Clean object, well-named, suitable as a prop blob. The chat endpoint routes through `engineering-bay/chat` (not `controller-ai/chat`), so Chuck's chat is owned by EngineeringBaySidebar's backend, not the `controller_ai.py` router that nominally exists for Chuck.

### Sidebar mount ([lines 900-903](frontend/src/panels/controller/ControllerChuckPanel.jsx:900))

```jsx
<EngineeringBaySidebar
  persona={CHUCK_PERSONA}
  contextAssembler={chuckContextAssembler}
/>
```

**`onCapabilityAction` is NOT passed.** This is the codebase-wide gap the re-audit prompt flagged — confirmed for Chuck. Without `onCapabilityAction`, capability chips fired from inside the sidebar have nowhere to dispatch back to.

### Hardware integration
[Line 18](frontend/src/panels/controller/ControllerChuckPanel.jsx:18): `import { useInputDetection } from '../../hooks/useInputDetection';` — live input polling. Confirms Chuck *does* consume live hardware state in the UI.

### Orphan imports in the panel directory
`MicButton.jsx`, `DiagnosisToggle.jsx`, `ContextChips.jsx` are all in `frontend/src/panels/controller/` (and listed in the re-audit prompt as Chuck files) **but ControllerChuckPanel.jsx imports zero of them**:

```
Grep "MicButton|DiagnosisToggle|ContextChips" in ControllerChuckPanel.jsx → No matches found
```

The canonical versions live in `frontend/src/panels/_kit/` and are imported by `EngineeringBaySidebar.jsx`. The Chuck-directory copies are pre-refactor forks left behind. **~13 KB of CSS + JSX in the panel dir is dead.**

---

## 2. Frontend Context Assembler — `chuckContextAssembler.js`

131 lines. Builds a 3-tier context payload for Chuck's chat ([lines 39-?](frontend/src/panels/controller/chuckContextAssembler.js:39)):

- Tier 1 (always): timestamp, hardware devices, baseline mapping count
- Tier 2 (conditional): not shown but referenced
- Tier 3 (static): not shown but referenced

Reads from `/api/local/hardware/devices` and `/api/local/controller/baseline` in parallel ([lines 42-45](frontend/src/panels/controller/chuckContextAssembler.js:42)). Sends `x-panel: 'controller-chuck'` ([line 23](frontend/src/panels/controller/chuckContextAssembler.js:23)) — **correctly branded as Chuck**, unlike `apiHelpers.js` in the same directory which Chuck-stamps even Wiz cascade calls.

Strong panel-isolation comment at [lines 11-12](frontend/src/panels/controller/chuckContextAssembler.js:11): *"PANEL ISOLATION RULE: Chuck's world only. No LaunchBox feed, no LED states, no score data, no other panel data."* — explicit, good doctrine.

---

## 3. Encoder Board Detection — The Promise vs Code

### The promise (per README.md:13-31)

| Feature | Status (per README) |
|---------|---------------------|
| Board Detection | ✅ Complete — "Auto-detects arcade boards via USB VID/PID from backend" |
| Supported boards listed | Paxco Tech 4000T (VID `0d62`, PID `0001`), Paxco Tech 5000, Paxco Tech Ultratik, Ultimarc I-PAC2 (`16c0:0403`), I-PAC4 (`16c0:0404`), Mini-PAC, U-PAC |

### The reality

#### 3.1 `PactoTechBoard` placeholders (pactotech.py:27-28)

```python
class PactoTechBoard:
    VID = "0x1234"  # Placeholder - replace with vendor provided VID
    PID = "0x5678"  # Placeholder - replace with vendor provided PID
```

These have survived **multiple audits**. The class's `matches()` method ([line 41-50](backend/services/chuck/pactotech.py:41)) falls back to:

```python
matches_name = bool(name and "pacto" in name.lower())
return matches_vid_pid or matches_name
```

So if a real PactoTech device has its product string set, it gets matched on the substring `"pacto"`. The VID/PID test is effectively dead code.

#### 3.2 The known-encoders database is one row

[`backend/data/known_encoders.json`](backend/data/known_encoders.json) — entire file, 13 lines:

```json
[
  {
    "vid": "0x0C12", "pid": "0x0EF8",
    "family": "brook_ufb", "vendor": "Brook",
    "product_name": "Brook Universal Fighting Board",
    "spoof_xinput": true, "confidence": 0.9,
    "notes": "Often enumerates as an Xbox-compatible XInput encoder."
  }
]
```

**No I-PAC, no Paxco/Pacto, no Ultimarc.** None of the boards the README brags about.

#### 3.3 The real detection path

[`backend/services/device_scanner.py:139-160`](backend/services/device_scanner.py:139):

```python
is_pactotech = "pactotech" in name.lower() or "pactec" in name.lower()
...
vid = "0x045e" if is_xbox or is_pactotech else None  # Microsoft VID for XInput
pid = "0x028e" if is_xbox or is_pactotech else None  # Standard Xbox controller PID
...
"suggested_role": "arcade_encoder" if is_pactotech else None,
```

This is the actual production path: name-string match → if it contains "pactotech" or "pactec", assign Microsoft's Xbox VID/PID (because PactoTech encoders enumerate as XInput devices). **It works for PactoTech specifically. It doesn't work for any other encoder.**

#### 3.4 `chuck/mapping.py` has real I-PAC profiles ([lines 134-153](backend/services/chuck/mapping.py:134))

```python
profiles = {
    "ipac2": cls(max_buttons=32, available_pins=set(range(1, 33)), name="I-PAC 2"),
    "ipac4": cls(max_buttons=64, available_pins=set(range(1, 65)), name="I-PAC 4"),
    "zerog": cls(max_buttons=12, max_axes=2, supports_analog=True, name="Zero Delay"),
}
```

I-PAC capability data is real **but the lookup is keyed by string ID, not VID/PID**. Nothing in `device_scanner.py` returns `"ipac2"` or `"ipac4"` as a board_type. The capability profiles are unreachable from the detection path.

### Verdict

Chuck CAN detect a PactoTech board today — via heuristic name match. He CANNOT detect an I-PAC, a Brook (well, Brook is in `known_encoders.json` but isn't wired into the panel UI), or any other encoder. The README's "Supported Arcade Boards" list is **fiction**.

---

## 4. Backend Routers — Chuck's Surface

### 4.1 `chuck_hardware.py` (863 LoC, 13 endpoints)

Endpoints ([extracted via grep on `^@router\.`]):

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/board/sanity` | GET | Run BoardSanityScanner |
| `/board/repair` | POST | Apply repair actions (dry-run flag) |
| `/board/firmware/preview` | POST | Firmware update preview |
| `/board/firmware/apply` | POST | Apply firmware update |
| `/board/mapping/preview` | POST | MappingRecoveryService preview |
| `/board/mapping/recover` | POST | Same preview, config-scope version |
| `/board/mapping/apply` | POST | MappingRecoveryService apply |
| `/devices` | GET | USB device scan |
| `/input/start` | GET | Start input detection polling |
| `/input/stop` | GET | Stop polling |
| `/input/latest` | GET | Latest input event |
| `/refresh` | POST | Force refresh |
| `/health` | GET | Service health |

Solid set, justifies the 863 LoC. Module docstring at top ([lines 1-8](backend/routers/chuck_hardware.py:1)) clearly states the post-refactor purpose. Imports are logically grouped.

**Concern**: imports `MappingRecoveryService` from `services/mapping_recovery.py` ([line 27](backend/routers/chuck_hardware.py:27)) — that's the same file that still ends with `# rest????` at line 431 (verified in the Wiz audit). Three `/board/mapping/*` endpoints route into a half-built service. The Wiz audit attributed this to Wiz; **on closer look, mapping_recovery is wired exclusively into Chuck's hardware router** (`chuck_hardware.py:27, 417, 475, 533`) — so the dead-stub problem is **Chuck's to finish**, not Wiz's.

### 4.2 `controller_ai.py` (146 LoC) — exists, contradicts prior audits

Both the original combined audit and the Wiz re-audit declared this file deleted. **It's not.** It exists, imports `get_controller_ai_service` from `chuck/ai.py` ([line 13](backend/routers/controller_ai.py:13)), and exposes three endpoints:

- `POST /chat` — Chuck/Controller chat ([line 37](backend/routers/controller_ai.py:37))
- `GET /events` — Server-Sent Events stream for board detection ([line 62](backend/routers/controller_ai.py:62))
- `GET /health` — AI readiness ([line 142](backend/routers/controller_ai.py:142))

The `/events` endpoint ([lines 62-139](backend/routers/controller_ai.py:62)) reads the cabinet's mapping file, extracts the active board's VID/PID, and starts a polling task via `detection_service.start_polling(boards)`. This is the **real** detection-status pipeline; it works for whichever VID/PID is already in `controls.json` — but if `controls.json` has the PactoTech placeholder VIDs, polling will never confirm a board.

### 4.3 `diagnostics.py` router — 15 lines

[Whole file](backend/routers/diagnostics.py):

```python
@router.get("/controller/diagnostics/next-event")
async def diagnostics_next_event(request: Request):
    """Proxy to controller input event endpoint."""
    return await get_latest_input_event(request)
```

A single endpoint that proxies to `chuck_hardware.get_latest_input_event`. Not a real diagnostics router — likely a teach-flow alias.

---

## 5. Chuck Service Package — `backend/services/chuck/`

| Module | LoC | Purpose | State |
|--------|-----|---------|-------|
| `__init__.py` | 77 | Package public surface | Healthy |
| `ai.py` | 789 | Persona-aware AI service (Chuck + Wiz prompt dispatch) | Healthy, well-documented, **but parallel `services/wiz/ai.py` exists** |
| `detection.py` | 593 | Async BoardDetectionService, hot-plug events | Healthy module docstring, clean enums, good shape |
| `diagnostics.py` | 511 | HealthCheck framework with severity levels | Health-check framework, NOT a natural-language diagnostic engine |
| `encoder_state.py` | 223 | Encoder state tracking | Not deeply audited; small enough to be one concern |
| `input_detector.py` | 578 | Physical input event detection | Imported by chuck_hardware.py |
| `mapping.py` | 571 | Button-to-game mapping + BoardCapabilities profiles | Has real I-PAC/Zero Delay profiles ([lines 134-153](backend/services/chuck/mapping.py:134)) |
| `pactotech.py` | 194 | PactoTech-specific helpers | **Placeholder VIDs at [lines 27-28](backend/services/chuck/pactotech.py:27)** |
| `controller_system_context.md` | — | AI consumption doc | Real, useful, two-layer model |

**Verdict**: Coherent package. Each module has a clear responsibility. The `chuck/` directory is the best-organized service grouping I've seen in this audit pass.

---

## 6. AI Layer — `chuck/ai.py` Serves Both Personas

### The good
[`chuck/ai.py:37-44`](backend/services/chuck/ai.py:37):

```python
PROMPT_FILES = {
    "controller-chuck":  PROMPT_ROOT / "controller_chuck.prompt",
    "controller-wizard": PROMPT_ROOT / "controller_wizard.prompt",
}
KNOWLEDGE_FILES = {
    "controller-chuck":  PROMPT_ROOT / "chuck_knowledge.md",
    "controller-wizard": PROMPT_ROOT / "wiz_knowledge.md",
}
```

Prompt-key dispatch. Falls back to embedded default prompts ([lines 45-58](backend/services/chuck/ai.py:45)):
- Chuck: *"Brooklyn-born controller mapping maestro... arcade technician..."*
- Wiz: *"Console Wizard — an ancient guide... whimsical, encouraging language with a dash of mysticism"* (note: the encoded `â€”` at [line 53](backend/services/chuck/ai.py:53) is a UTF-8/CP-1252 mojibake — was once an em-dash, somewhere along the line got recoded)

**This is the architecture the prompt called out as correct**: one service, persona-aware prompts. Chuck's hardware expertise reaches both panels via the prompt-key.

### The redundancy
`backend/services/wiz/ai.py` exists at **151 LoC** and **also** loads `prompts/controller_wizard.prompt`. From the Wiz audit:

> [services/wiz/ai.py:23-24]: `_PROMPT_FILE = Path("prompts/controller_wizard.prompt")` — loads the exact same prompt that `chuck/ai.py` already loads under the `"controller-wizard"` key.

So there are **two implementations** of the Wiz chat surface:
- `services/chuck/ai.py` with `panel="controller-wizard"` — used by `routers/controller_ai.py`
- `services/wiz/ai.py` with `wizard_ai_chat(...)` — used by `routers/console_wizard.py:207`

Different code paths reach the same model with the same prompt. Future drift hazard.

### Mojibake at chuck/ai.py:53
The fallback Wiz prompt contains `â€”` where an em-dash should be. Cosmetic but visible if the prompt file is missing on disk.

---

## 7. Hands-Free Diagnostic Mode

`CHUCK_PERSONA` sets `diagnosisMode: true` at [ControllerChuckPanel.jsx:41](frontend/src/panels/controller/ControllerChuckPanel.jsx:41). `DiagnosisToggle.jsx` exists in the panel directory at 33 lines — a pure presentational pill toggle, no business logic.

**But:**
- `DiagnosisToggle.jsx` is **not imported** by `ControllerChuckPanel.jsx`
- The canonical `DiagnosisToggle.jsx` lives in `panels/_kit/` and is imported by `EngineeringBaySidebar.jsx`
- `chuck/diagnostics.py` ([line 1-13](backend/services/chuck/diagnostics.py:1)) is described as: *"Health checks, diagnostic events, and system monitoring for controller boards"* — a **HealthStatus / DiagnosticLevel** framework, not a natural-language symptom router
- No STT pipeline visible in Chuck's frontend (the legacy `MicButton.jsx` in `panels/controller/` is unused; canonical is in `_kit/`)

So the hands-free promise — *"customer says 'my Player 2 start doesn't work' and Chuck diagnoses"* — is **half-built**: the toggle UI exists, the diagnostic event framework exists, the natural-language layer and STT do not.

---

## 8. MAME Arcade Config — Chuck's Game-Side Surface

### Backend services
- `mame_config_generator.py` — 868 LoC. The real MAME `default.cfg` writer. Already covered by the Wiz audit (used in the cascade path).
- `mame_pergame_generator.py` — 565 LoC. Per-game arcade cabinet layouts. **This is more Chuck-flavored** — per-game tuning for arcade boards.
- `mame_hot_swap.py` — 196 LoC (from prior audit). Ephemeral session config writer.
- No `mame_input_config.py` (re-audit prompt is wrong about this filename).

### Backend routers
- `emulator_mame.py` exists. Not audited in detail; would be Chuck's surface for MAME-specific endpoints.

The MAME generators are real and substantial. Whether Chuck's UI exposes them coherently is a separate question (lives in Console Wizard — see [console-wizard.md](console-wizard.md)).

---

## 9. Tests

Five Chuck-specific test files exist:

```
backend/tests/test_chuck_ai.py
backend/tests/test_chuck_detection.py
backend/tests/test_chuck_diagnostics.py
backend/tests/test_chuck_mapping.py
backend/tests/test_board_sanity.py
```

**Better test coverage than Wiz** — Wiz has no service-level chat test, no detection test split. Chuck has them.

**`test_controller_ai_router.py`** — the Wiz audit declared this file broken-on-import because `backend.routers.controller_ai` was supposedly deleted. **Both the Wiz audit and the original combined audit were wrong.** `controller_ai.py` exists at 146 LoC and the test's imports (`backend.services.chuck.ai`, `backend.services.chuck.detection`, `backend.routers.controller_ai`) all resolve. The test should be importable. If it's failing for any other reason, that's a different problem.

**No `test_pactotech.py`** — fitting given the VIDs are placeholders, but worth noting once they get real values.

---

## 10. Documentation — Stale

### `README.md` (14 KB)
- Claims "Board Detection ✅ Complete" ([line 15](frontend/src/panels/controller/README.md:15))
- Lists 7 supported boards with VIDs `0d62:000?` (Paxco) and `16c0:040?` (Ultimarc I-PAC) ([lines 25-31](frontend/src/panels/controller/README.md:25))
- **None of these VIDs exist in the codebase.** The PactoTech VID in `pactotech.py` is `0x1234`. The `known_encoders.json` database has Brook UFB only.
- "Paxco Tech" vs `pactotech.py`'s "Pacto Tech" — even the vendor name is inconsistent

This README is **actively misleading**. A new developer reading it will believe board detection is feature-complete and will be confused when it isn't.

### `PERFORMANCE_AUDIT.md` (6 KB)
- Cites "Lines 36-65" of a `PinMappingGrid` component
- Cites "Line 38", "lines 528, 556-580, 612-636"
- **The current `ControllerChuckPanel.jsx` (914 lines) does not contain `PinMappingGrid`** (grep confirms)
- The cited line numbers don't correspond to anything actionable in the current code

Stale from a prior refactor. Either delete or rewrite against current line numbers.

### `controller_system_context.md` (4 KB)
- **Actually useful.** Documents Chuck's two-layer mental model (Cabinet / Player) for AI consumption
- Provides Chuck with canned guidance for common user phrases ("My controls are messed up", "I rewired my cabinet", etc.)
- Should stay; should be updated as features change

---

## 11. Security

- `chuck_hardware.py` consistently uses `require_scope` and `require_device_id` helpers ([imports at lines 35, 44](backend/routers/chuck_hardware.py:35)) — good
- `/board/repair` and `/board/firmware/apply` are POST endpoints; `BoardRepairRequest.dry_run` defaults to `True` ([line 78](backend/routers/chuck_hardware.py:78)) — sensible
- **PactoTech name-match spoofability** ([device_scanner.py:139](backend/services/device_scanner.py:139)) — any USB device whose product string contains `"pacto"` will be classified as an arcade encoder. Low-impact (worst case: a random gamepad gets routed through Chuck's pin-mapping UI), but worth a note
- No command injection or path traversal found in `chuck/*.py` (the spot-checks I did)

---

## 12. Documentation Strengths (the good parts)

- `chuck/detection.py` module docstring ([lines 1-12](backend/services/chuck/detection.py:1)) — explicit feature list (async polling, hot-plug, injectable backend, caching with TTL)
- `chuck_hardware.py` header ([lines 1-8](backend/routers/chuck_hardware.py:1)) — explains the Phase-2 persona split origin
- `controller_system_context.md` — AI-consumption doc, kept current
- Doctrine comments in `ControllerChuckPanel.jsx` — the cabinet layout is non-obvious and the comment block earns its place

---

## 13. Top Chuck-Specific Issues (Ranked)

### 🔴 High

1. **PactoTech VID/PID still placeholders** — [pactotech.py:27-28](backend/services/chuck/pactotech.py:27). Replace with real vendor IDs OR document explicitly that detection is name-string only and remove the misleading VID constants.
2. **`known_encoders.json` has one row** — [backend/data/known_encoders.json](backend/data/known_encoders.json). The "Chuck detects encoder boards" promise is held up by Brook UFB alone for any non-PactoTech board.
3. **`README.md` is materially wrong about supported boards** — lists 7 specific VIDs that don't exist anywhere in the codebase. Either fix or remove the list. Currently misleads developers and end-users.
4. **`PERFORMANCE_AUDIT.md` is stale** — references components and line numbers that don't exist in current ControllerChuckPanel.jsx. Delete or rewrite.
5. **Three orphan components in `panels/controller/`** — `MicButton.jsx`, `DiagnosisToggle.jsx`, `ContextChips.jsx` + their CSS. Not imported by ControllerChuckPanel.jsx; canonical versions live in `panels/_kit/`. Delete the panel-dir copies.
6. **`onCapabilityAction` not passed to EngineeringBaySidebar** at [ControllerChuckPanel.jsx:900-903](frontend/src/panels/controller/ControllerChuckPanel.jsx:900) — confirms the codebase-wide gap. Capability chips dispatched from the sidebar have no handler.

### 🟡 Medium

7. **`mapping_recovery.py:431` still ends `# rest????`** — and is wired into Chuck's `chuck_hardware.py` at lines 27, 417, 475, 533. The Wiz audit attributed this to Wiz; the consumer is actually Chuck. **This is Chuck's stub to finish.**
8. **Duplicate AI services** — `chuck/ai.py` already supports the `controller-wizard` panel via prompt-key dispatch, yet `services/wiz/ai.py` exists separately at 151 LoC doing the same job. Pick one.
9. **Hands-free diagnosis is half-built** — `diagnosisMode: true` set, `DiagnosisToggle.jsx` exists in `_kit/`, `chuck/diagnostics.py` provides health-check primitives — but no STT, no symptom router. Either build it or downgrade the promise in panel docs.
10. **`I-PAC` capability profiles unreachable** — [chuck/mapping.py:134-153](backend/services/chuck/mapping.py:134) defines real I-PAC2/4/Zero Delay capabilities, but nothing in detection returns those board_types. Dead data.
11. **`controller_ai.py` exists but prior two audits called it deleted** — sync the audit-prompt source so it stops feeding wrong files to future runs.

### 🟢 Low

12. **Mojibake in fallback Wiz prompt** — [chuck/ai.py:53](backend/services/chuck/ai.py:53) contains `â€”` where an em-dash should be. Cosmetic.
13. **`diagnostics.py` router is a 15-line proxy** — either inline it into `chuck_hardware.py` or rename it to reflect that it's just a teach-flow alias.
14. **"Paxco Tech" vs "Pacto Tech"** — `README.md` writes "Paxco", `pactotech.py` writes "Pacto". Pick a spelling; matters for grep and for AI-prompt knowledge files.
15. **`chuck/diagnostics.py` (511 LoC) is a health-check framework, not "diagnostics" in the customer-facing sense** — the name is overloaded with two meanings (system health vs hardware troubleshooting).

---

## 14. Quick Wins (< 30 min each)

1. **Delete the 3 orphan components** (`MicButton.jsx`, `DiagnosisToggle.jsx`, `ContextChips.jsx` + their CSS) in `frontend/src/panels/controller/`. Canonical versions in `_kit/` remain.
2. **Pass `onCapabilityAction` to `<EngineeringBaySidebar>`** at [ControllerChuckPanel.jsx:900](frontend/src/panels/controller/ControllerChuckPanel.jsx:900). Even an empty `() => {}` handler is better than nothing.
3. **Replace the `README.md` board list** with an accurate one — Brook UFB (in `known_encoders.json`), PactoTech (detected by name string), and a note that I-PAC capabilities exist but aren't wired into detection yet.
4. **Delete `PERFORMANCE_AUDIT.md`** — it references code that no longer exists.
5. **Add a TODO comment above [pactotech.py:27-28](backend/services/chuck/pactotech.py:27)** explaining that detection currently uses name-string match in `device_scanner.py:139` — so a future developer doesn't try to fix this by filling in fake VIDs.
6. **Decide on `services/wiz/ai.py`** — either delete it (use `chuck/ai.py` with `panel="controller-wizard"`) or document why the parallel implementation exists.
7. **Update the audit-prompt source-of-truth doc** to stop calling `controller_ai.py` deleted.
8. **Fix the em-dash mojibake** at [chuck/ai.py:53](backend/services/chuck/ai.py:53).

---

## 15. `onCapabilityAction` — Special Check

Per the prompt:
> The codebase-wide audit found this prop missing on 3+ panels. Check if ControllerChuckPanel.jsx has an EngineeringBaySidebar mount and whether `onCapabilityAction` is wired correctly.

**Confirmed missing.** [ControllerChuckPanel.jsx:900-903](frontend/src/panels/controller/ControllerChuckPanel.jsx:900):

```jsx
<EngineeringBaySidebar
  persona={CHUCK_PERSONA}
  contextAssembler={chuckContextAssembler}
/>
```

No `onCapabilityAction` prop. If the sidebar emits capability chips for Chuck (e.g., "Scan board", "Fix mapping" — both present in `CHUCK_PERSONA.quickChips` at [line 45-48](frontend/src/panels/controller/ControllerChuckPanel.jsx:45)), there is no handler to receive them. Either:

- (a) the sidebar handles the chip actions internally via the `chatEndpoint`, in which case the prop is genuinely unneeded and the codebase-wide audit's gap is a non-issue for Chuck; OR
- (b) the chips do nothing when clicked. Worth a 5-minute manual test in the running UI.

---

## Diff vs Prior Audits

| Item | Prior combined (6.4) | Wiz solo (5.6) | This Chuck audit |
|------|----------------------|-----------------|-------------------|
| `pactotech.py` VID placeholders | Flagged 🟢 low | Not Chuck's concern | **Promoted to 🔴 high** — the customer-facing promise depends on it |
| `mapping_recovery.py:431 # rest????` | Flagged 🔴 (attributed to Wiz) | Flagged again (uncertain owner) | **Resolved: Chuck owns it** (only consumer is `chuck_hardware.py`) |
| `controller_ai.py` | Listed as deleted | Listed as deleted | **It exists at 146 LoC** — both prior audits wrong |
| `chuck_hardware.py` size | 1,711 LoC | Untouched | **863 LoC** — prompt's number is stale |
| `chuck/ai.py` size | Untouched | Untouched | **789 LoC** — prompt's "33 KB" is high |
| Orphan components in `panels/controller/` | Not noted | Noted only `MappingOverlay` as Chuck's | **Confirmed**: 3 unused components (MicButton, DiagnosisToggle, ContextChips) shadow canonical `_kit/` versions |
| `onCapabilityAction` on sidebar | Not checked | Not checked | **Missing** — confirmed |
| README.md accuracy | Untouched | Untouched | **Actively misleading** |
| PERFORMANCE_AUDIT.md | Untouched | Untouched | **Stale** |
| Test coverage | Not split | Untouched | **Chuck has 5 test files; better than Wiz** |

---

## Verdict

Strip the joint inheritance from Wiz away and Chuck's actual surface is:

- **A coherent backend persona** — `chuck/` package is the best-organized service grouping in this audit pass; `chuck/ai.py` correctly handles dual-persona prompts; `chuck_hardware.py` is appropriately sized for 13 endpoints.
- **A panel UI with cabinet doctrine baked in** — `ControllerChuckPanel.jsx` knows the 4-player / 8-button layout and renders it cleanly.
- **An encoder-detection layer that brags more than it delivers** — PactoTech via name-string heuristic only, `known_encoders.json` with one row, I-PAC capabilities defined but unreachable, README claiming "✅ Complete" detection that isn't real.
- **A diagnosis-mode promise without an implementation** — toggle UI in `_kit/`, persona flag set, no STT, no symptom router, `chuck/diagnostics.py` is a health-check framework misnamed as diagnostics.
- **Three orphan components and two stale docs** cluttering the panel directory.

**Chuck alone is 5.9/10** — better-organized than Wiz but penalized hard for (a) the placeholder-VID story, (b) actively misleading documentation, and (c) the half-built diagnosis promise.

Recommended sequencing: (1) delete the 3 orphan components + `PERFORMANCE_AUDIT.md`; (2) rewrite `README.md` to match reality; (3) decide whether PactoTech VIDs will ever be real and either fill them in or remove them with a `# detection-by-name-only` comment; (4) finish `mapping_recovery.py` (now confirmed to be Chuck's); (5) either build the diagnosis-mode STT/symptom router or strip the flag.
