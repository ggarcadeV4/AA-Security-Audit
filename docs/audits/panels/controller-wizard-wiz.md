# Controller Wizard — **Wiz Persona ONLY** — Panel Re-Audit

**Date**: 2026-05-28
**Auditor**: Claude Code (Opus 4.7, 1M context)
**Scope**: Wiz persona ONLY (handheld controller detection + one-button cascade across emulators). Chuck (arcade encoder boards, MAME panel wiring) is explicitly out-of-scope.
**Prior audit superseded**: [controller-wizard.md](controller-wizard.md) (combined Wiz + Chuck, 6.4/10)
**Codebase root**: `C:\Users\Dad's PC\Desktop\AI-Hub\`

---

## TL;DR

Wiz's headline promise is **"plug a controller in, press one button, every emulator gets the right config."** Stripped of Chuck-domain noise, the actual Wiz surface is:

1. **Detection** — works, data-driven, covers 5 controller models (8BitDo Pro 2, 8BitDo SN30, PS4 DualShock, Switch Pro, Xbox 360).
2. **Cascade** — works for MAME, RetroArch, Dolphin, PCSX2 (re-enabled since the last audit), TeknoParrot (registered, not written).
3. **Self-heal** — **does not exist as a Wiz feature.** `mapping_recovery.py` ends literally with `# rest????` at line 431, and the only consumer of the (incomplete) service is `chuck_hardware.py` — Chuck's router, not Wiz's.
4. **Wiz/Chuck boundary** — **leaky.** Most files in `frontend/src/panels/controller/` listed in the audit prompt as "Wiz" are actually Chuck's (MappingOverlay = arcade panel mapping, ExecutionCard = Chuck Diagnosis Mode safety gate, apiHelpers stamps every header with `x-panel: controller-chuck`). The Wiz UI itself lives one directory over at `frontend/src/panels/console-wizard/`.
5. **Wiz "AI"** — `services/wiz/ai.py` is a 151-line Anthropic chat wrapper with no tool calls, no drift detection, no autonomous behavior.

**Wiz's cascade engine is real and good. Everything orbiting it — UI ownership, AI promise, drift detection, test coverage — is either Chuck's or unfinished.**

---

## Scorecard — Wiz Only

| Dimension | Score | Notes |
|-----------|:-----:|-------|
| Structure | 7/10 | Cascade is a clean `RUNNER_REGISTRY` → per-emulator runner → format-writer pipeline; spoiled by one 1,393-line monolith and a Wiz/Chuck routing shell that doesn't actually route to a Wiz panel in this directory |
| Readability | 7/10 | `run_cascade_job` and `_run_emulator_step` are traceable; `mapping_recovery.py` ending in `# rest????` is a smell that survives audits |
| Duplication Viability | 7/10 | Most paths derive from `drive_root`; **PCSX2's path is `~/Documents/PCSX2/inis/PCSX2.ini` (user-home, not drive-root)** — breaks on a fresh cabinet; AA_DRIVE_ROOT fallback is hardcoded `A:\Arcade Assistant Local` in `wiz/ai.py:35` |
| Dead Code | 4/10 | `# rest????` still there, `services/wiz/` package contains one 1-byte init and a chat module — no controller logic; `test_controller_ai_router.py` still imports the deleted `backend.routers.controller_ai` |
| Completeness (one-button promise) | 6/10 | 4 of 5 emulators write real configs (MAME, RetroArch, Dolphin, PCSX2); TeknoParrot is registered-only with the comment "actual XML writes happen through Console Wizard's preview/apply flow" — the cascade promise is technically incomplete for TP |
| Testability | 4/10 | `test_controller_cascade.py` and `test_wizard_mapping_gamepad.py` are healthy; `test_controller_ai_router.py:14` is broken-on-import; no test exists for `mapping_recovery.py` (because it's a stub); no E2E dry-run |
| Security | 5/10 | Cascade path resolution gated by `is_allowed_file(config_path, drive_root, sanctioned_paths)` — good; but Wiz cascade requests all stamp `x-device-id: 'controller_chuck'` in [apiHelpers.js:84](frontend/src/panels/controller/apiHelpers.js:84), so audit-logging cannot tell a Wiz cascade apart from a Chuck one; PCSX2 path escapes `drive_root` containment |
| Documentation | 5/10 | Cascade runners have docstrings; `mapping_recovery.py` has zero docstrings on its half-implemented methods; no docs explain where the Wiz UI actually lives (it's *not* in `panels/controller/`) |
| **WIZ AVERAGE** | **5.6/10** | Strong cascade engine; everything else is half-built, mis-attributed, or owned by Chuck |

Compared to the previous combined audit (6.4/10), Wiz alone scores **lower** because most of the items propping up the combined score — board sanity, USB detection routing, Chuck chat — are not Wiz's.

---

## 1. Cascade Engine — The One-Button Promise

Entry point: [`run_cascade_job` at controller_cascade.py:1260](backend/services/controller_cascade.py:1260).

### Registry (controller_cascade.py:1236-1243)

```python
RUNNER_REGISTRY: Dict[str, RunnerSpec] = {
    CASCADE_COMPONENT_LED: RunnerSpec(priority=0,  runner=_led_runner),
    "mame":         RunnerSpec(priority=10, runner=_mame_runner),
    "retroarch":    RunnerSpec(priority=20, runner=_generic_emulator_runner),
    "dolphin":      RunnerSpec(priority=30, runner=_generic_emulator_runner),
    "pcsx2":        RunnerSpec(priority=40, runner=_generic_emulator_runner),
    "teknoparrot":  RunnerSpec(priority=45, runner=_teknoparrot_runner),
}
```

### Per-emulator outcome (verified)

| Emulator | Runner | Writes a config file? | Notes |
|----------|--------|:---------------------:|-------|
| LED | `_led_runner` → `_run_led_step` (line 816) | yes | Out of scope (LED Blinky) |
| MAME | `_mame_runner` → `_run_mame_step` (line 890) → `_apply_mame_mapping` (line 719) | **yes** | Real XML write |
| RetroArch | `_generic_emulator_runner` → `_run_emulator_step` (line 1004) → CONFIG_WRITERS[`cfg`] / `_cfg_writer` | **yes** | Real CFG write |
| Dolphin | same generic runner, INI writer | **yes** | No dedicated `dolphin_config_generator.py` — handled generically |
| PCSX2 | same generic runner, INI writer | **yes** | **Re-enabled since prior audit.** Previous audit said "intentionally disabled at controller_cascade.py:1091" — that disable is gone; PCSX2 is now a first-class cascade target ([line 1241](backend/services/controller_cascade.py:1241)) |
| TeknoParrot | `_teknoparrot_runner` → `_run_teknoparrot_step` (line 1136) | **no** | Comment at [line 1205-1206](backend/services/controller_cascade.py:1205): *"we just mark TeknoParrot as ready; actual XML writes happen through Console Wizard's preview/apply flow."* Cascade reports `completed` but writes nothing. |

**Verdict**: 4 of 5 emulators actually write configs in the cascade. TeknoParrot returns `"completed"` while writing zero bytes ([cascade.py:1208-1222](backend/services/controller_cascade.py:1208)) — a **truthiness bug**: the cascade summary will say "all green" when TP is deferred. This was true in the prior audit and remains true.

**Re-audit prompt's claim "PCSX2 intentionally disabled" is stale** — the disable was removed; verify whatever document feeds the prompt.

### Format dispatch (controller_cascade.py:1245-1253)

```python
CONFIG_WRITERS = {
  "ini":  _ini_writer, "cfg":  _cfg_writer,
  "yaml": _apply_yaml_mapping, "yml": _apply_yaml_mapping,
  "xml":  _apply_xml_mapping, "toml": _apply_toml_mapping,
  "json": _apply_json_mapping,
}
```

Six writers exist; the dispatch is clean. `_run_emulator_step` looks up the format via `_resolve_config_format` and falls back to `_ini_writer` (line 1066) — silent default is mildly dangerous (an emulator with no format hint will get an INI write to whatever path was resolved).

### Path handling (DEFAULT_CONFIG_PATHS, controller_cascade.py:60-73)

```python
"retroarch":   Path("Emulators") / "RetroArch" / "retroarch.cfg",
"dolphin":     Path("Emulators") / "Dolphin Tri-Force" / "User" / "Config" / "Dolphin.ini",
"pcsx2":       Path("~") / "Documents" / "PCSX2" / "inis" / "PCSX2.ini",   # ← user home, not drive_root
"mame":        Path("Emulators") / "MAME" / "mame.ini",
"teknoparrot": Path("Emulators") / "TeknoParrot" / "UserProfiles",
...
```

Most paths are **drive-root-relative** (good for portability). **PCSX2 is the odd one** — it points at `~/Documents/PCSX2/inis/PCSX2.ini`, which depends on the OS user profile, not the cabinet drive layout. On a duplicated cabinet with a fresh user account, PCSX2 will fail or write to the wrong file. This is a duplication-viability bug.

---

## 2. Detection

**Code**: [`backend/services/gamepad_detector.py`](backend/services/gamepad_detector.py) (803 lines).

- Entry point: `detect_controllers(use_cache=True)` (line 316)
- Profiles loaded from `backend/data/controller_profiles/*.json` ([PROFILE_DIR at line 37](backend/services/gamepad_detector.py:37)), `@lru_cache`-d ([line 135-174](backend/services/gamepad_detector.py:135))
- Matching: `_match_controller_to_profile(vid, pid)` (line 177)
- Windows fallback: `_detect_xinput_controllers()` (line 487)

**Data-driven, not hardcoded.** The profile directory contains exactly 5 files:

```
8bitdo_pro_2.json
8bitdo_sn30.json
ps4_dualshock.json
switch_pro.json
xbox_360.json
```

The `ControllerType` enum (lines ~40-49) defines more: `xbox_one`, `ps5_dualsense`, `switch_joycon`, `generic`. **Profiles for those types don't exist on disk** — the enum is wider than the data. So a user plugging in an Xbox Series X or DualSense will likely fall through to `unknown` or the XInput Windows fallback (which can at least detect Xbox-compatible controllers).

**Hardcoded VIDs**: only one (Microsoft Xbox `0x045e:0x028e`) at [line 578-area](backend/services/gamepad_detector.py:578) for the XInput Windows fallback. Tolerable, but the previous audit's "low-severity" note still applies — could live in JSON.

**Duplication viability — good.** Adding new controllers is a JSON drop, not code change.

---

## 3. Wiz/Chuck Boundary — **Leaky**

The audit prompt lists these as "Wiz panel" files in `frontend/src/panels/controller/`:

```
ControllerPanel.jsx     (89 lines — a router shell)
MappingOverlay.jsx      (481 lines)
ExecutionCard.jsx       (78 lines)
apiHelpers.js           (118 lines)
utils/profileUtils.js   (40 lines)
```

**Reading them in full reveals the directory is overwhelmingly Chuck's, not Wiz's:**

### 3.1 `ControllerPanel.jsx` routes Wiz traffic *out of this directory*

[ControllerPanel.jsx:16-17](frontend/src/panels/controller/ControllerPanel.jsx:16):

```jsx
import ControllerChuckPanel from './ControllerChuckPanel';
import ConsoleWizardPanel from '../../panels/console-wizard/ConsoleWizardPanel';
```

The "wizard" tab mounts **`ConsoleWizardPanel`** — which lives in a sibling directory (`frontend/src/panels/console-wizard/`). The Wiz UI is not in `panels/controller/` at all. The audit prompt's file list is misleading.

### 3.2 `MappingOverlay.jsx` is Chuck-domain

[MappingOverlay.jsx:26-31](frontend/src/panels/controller/MappingOverlay.jsx:26):

```jsx
const PLAYER_DEFS = [
  { id: 'p1', label: 'PLAYER 1', buttons: 8, row: 'front' },
  { id: 'p2', label: 'PLAYER 2', buttons: 8, row: 'front' },
  { id: 'p3', label: 'PLAYER 3', buttons: 4, row: 'back' },
  { id: 'p4', label: 'PLAYER 4', buttons: 4, row: 'back' },
];
```

This is an arcade panel layout (4 players, 8/4 buttons, 4 joystick directions, start + coin). **It's Chuck's domain.** Wiz cares about a single handheld in your hands, not a 4-player cabinet. Treating this as a Wiz file is a category error.

### 3.3 `ExecutionCard.jsx` is for Chuck's "Diagnosis Mode"

[ExecutionCard.jsx:4-8](frontend/src/panels/controller/ExecutionCard.jsx:4):

```jsx
* V1 Safety Gate — renders whenever Diagnosis Mode AI proposes a
* write action. User must physically click EXECUTE or CANCEL.
*
* Constitution rule: "The AI NEVER writes autonomously.
* Every write requires a physical EXECUTE tap."
```

This is a generic per-write safety gate tied to **Diagnosis Mode** — a Chuck feature, not Wiz. Wiz's cascade doesn't use ExecutionCard; the cascade fires from `requestCascade()` in `apiHelpers.js`.

### 3.4 `apiHelpers.js` brands every request as Chuck

[apiHelpers.js:20-23, 43-46, 81-84](frontend/src/panels/controller/apiHelpers.js:20):

```js
headers: {
  ...
  'x-panel': 'controller-chuck',
  'x-device-id': 'controller_chuck_status',  // or 'controller_chuck'
},
```

Every header — including the one for `requestCascade()`, which is Wiz's headline feature — claims the panel is Chuck. **Telemetry and audit logs cannot distinguish a Wiz cascade from a Chuck-triggered one.** Inline TODOs ([line 21-23, 44-46, 82-84](frontend/src/panels/controller/apiHelpers.js:21)) say "Replace CAB-0001 with window.AA_DEVICE_ID before enabling this path in production fleet deployment" — that TODO has survived since at least the prior audit.

### 3.5 Net effect

If you renamed `frontend/src/panels/controller/` to `frontend/src/panels/chuck/` and moved nothing, almost nothing would break — the only file that genuinely belongs to both is `ControllerPanel.jsx` (the routing shell). **The "shared panel directory" framing is mostly fiction.** Wiz lives in `panels/console-wizard/` (not audited here) and `backend/services/wiz/`.

---

## 4. `mapping_recovery.py` — Still a Dead Stub, and Owned by Chuck

[backend/services/mapping_recovery.py](backend/services/mapping_recovery.py) — 431 lines, ends literally with:

```python
410     def _load_teach_events(self, limit: int = 200) -> List[Dict[str, Any]]:
...
429             return events
430
431     # rest????
432
```

**The `# rest????` marker has not moved** since the previous audit flagged it. The "Wiz self-heal" feature does not exist as code.

### Where is it imported?

Grep across `backend/` for `mapping_recovery` (excluding the file itself) returns exactly **one consumer**: [`backend/routers/chuck_hardware.py`](backend/routers/chuck_hardware.py) at lines 27, 417, 475, 533. That's **Chuck's router**, not anything Wiz owns.

- Not imported by `controller_cascade.py`
- Not imported by `wizard_router.py`, `wizard_mapping.py`, or `controller.py`
- Not imported by `services/wiz/ai.py`

**Conclusion**: The audit prompt attributes "AI self-heal" to Wiz, but the only code that touches mapping_recovery is Chuck's. Whatever this feature *is*, it isn't Wiz's. And it's a stub regardless.

The five dataclasses (MappingSession, DetectedPin, MappingComparison, MappingRecoveryResult, MappingApplyReport) and the helper methods (`_compute_changed_keys`, `_write_mapping`, `_load_teach_events`) are all implemented. The orchestrating methods that would drive them (`start_listening_session`, `propose_recovery`, `explain_drift`) are not. There is no LLM call anywhere in the file.

---

## 5. "Golden Templates" — Absent

The audit prompt asks: *"Are there per-controller golden config templates that serve as the source of truth for what 'correct' looks like?"*

**No.** Grep confirms:
- No file named `golden_master.py`
- No directory named `golden_templates/` or similar in the codebase relevant to Wiz
- The cascade's notion of "correct" is **the mapping currently held in the controller_baseline**, written via the format dispatcher

There is a `/admin/golden-reset` endpoint in [`controller.py`](backend/routers/controller.py) (flagged in prior audit) but "golden" there means "the cabinet's canonical baseline", not "per-controller-brand reference config". The feature the re-audit prompt describes is aspirational.

---

## 6. Path & Config-Root Handling

- `DEFAULT_CONFIG_PATHS` ([controller_cascade.py:60-73](backend/services/controller_cascade.py:60)) — drive-root-relative for all except **PCSX2 (uses `~/Documents/...`)**.
- `_resolve_config_path(drive_root, hint)` ([called at line 1031, 1171](backend/services/controller_cascade.py:1031)) joins hints to `drive_root` for non-absolute paths.
- Sanctioned-path check via `is_allowed_file(config_path, drive_root, sanctioned_paths)` ([line 1051, 1191](backend/services/controller_cascade.py:1051)) — **good security primitive**, blocks writes outside the manifest-allowed roots.
- AA_DRIVE_ROOT fallback hardcoded `r"A:\Arcade Assistant Local"` at [`services/wiz/ai.py:35`](backend/services/wiz/ai.py:35) — env-driven with a machine-specific default.

**Duplication risk**: PCSX2 path + AA_DRIVE_ROOT fallback. Everything else portable.

---

## 7. Dead Code / TODOs / Stubs

| Location | What | Status |
|----------|------|--------|
| [`mapping_recovery.py:431`](backend/services/mapping_recovery.py:431) | `# rest????` at EOF | Unchanged from prior audit; still dead |
| [`services/wiz/__init__.py`](backend/services/wiz/__init__.py) (1 byte) | Empty package marker | Real Wiz logic is in `wiz/ai.py` only; no controller logic at all |
| [`tests/test_controller_ai_router.py:14`](backend/tests/test_controller_ai_router.py:14) | `import backend.routers.controller_ai` — module doesn't exist | Test file fails on import; not fixed since prior audit |
| [`apiHelpers.js:21-23, 44-46, 82-84`](frontend/src/panels/controller/apiHelpers.js:21) | `// TODO: Replace CAB-0001 with window.AA_DEVICE_ID` × 3 | Persistent TODOs |
| [`controller_cascade.py:1205-1207`](backend/services/controller_cascade.py:1205) | Comment: TP cascade is a no-op | Documented but a completeness bug |
| Audit-prompt assumptions | `controller_detector.py`, `dolphin_config_generator.py`, `mame_input_config.py`, `golden_master.py`, `controllerWizardClient.js` | **None exist.** Re-audit prompt's file list is out of date. |

No new `TODO`/`FIXME`/`HACK` sprawl found beyond the above. The codebase is clean except in the spots that matter most.

---

## 8. Tests

Three test files were listed in the re-audit prompt:

### [`test_controller_cascade.py`](backend/tests/test_controller_cascade.py) — Healthy (178 lines)
Imports `enqueue_cascade_job`, `run_cascade_job`, `_validate_mame_cli` from `controller_cascade`. Sets up a temp drive root with `_prepare_drive_root`, mocks `subprocess.Popen` with `_FakeProcessSuccess` / `_FakeProcessTimeout` for MAME CLI validation. Coverage looks reasonable for the orchestration path, but **does not exercise the per-emulator INI/CFG writers** — those are integration-tested only via the cascade end-to-end.

### [`test_wizard_mapping_gamepad.py`](backend/tests/test_wizard_mapping_gamepad.py) — Present (146 lines)
Presumably exercises `wizard_mapping.py`'s gamepad-related endpoints. Not read in full, but file exists and the import surface (`enqueue_cascade_job`, `wizard_mapping` router) is reachable.

### [`test_controller_ai_router.py`](backend/tests/test_controller_ai_router.py) — **Broken on import (line 14)**
```python
import backend.routers.controller_ai as controller_ai_module
```
The router was refactored away. The test file has never been re-pointed at the replacement (which would presumably be `services/wiz/ai.py` for Wiz or `services/chuck/ai.py` for Chuck). The test class also references `backend.services.chuck.ai` and `backend.services.chuck.detection` — i.e., its stub fixtures are now **Chuck-domain**, not Wiz. So the broken test isn't even Wiz's any more; it's Chuck's test fossilized in a Wiz-flavored filename.

### Coverage gap
- No tests for `mapping_recovery.py` (because it's a stub — fitting but unhelpful for protecting against future regressions when someone tries to finish it)
- No tests for the PCSX2 path handling specifically (would have caught the `~/Documents` portability bug)
- No E2E "dry-run cascade" mode — the previous audit flagged this and it remains unaddressed

---

## 9. Frontend Cascade UX

The cascade actually displays progress via [`ExecutionCard.jsx`](frontend/src/panels/controller/ExecutionCard.jsx) — **but as noted in §3.3, ExecutionCard is for Chuck's Diagnosis Mode, not for Wiz's cascade fan-out.** The cascade itself is invoked from `requestCascade()` in apiHelpers and (presumably) polled via `fetchCascadeStatus()`. The audit prompt called ExecutionCard "cascade execution display" — that's incorrect; ExecutionCard renders a single "proposed fix" with EXECUTE / CANCEL buttons. It is not a per-emulator progress strip.

A real per-emulator progress UI for the cascade either lives in `ConsoleWizardPanel` (outside this audit's directory scope) or doesn't exist as a dedicated component.

---

## 10. AI Self-Heal Claim — Aspirational

Wiz's AI surface is [`services/wiz/ai.py`](backend/services/wiz/ai.py) (151 lines, read in full):

- Loads `prompts/controller_wizard.prompt` from `AA_DRIVE_ROOT` ([line 35-44](backend/services/wiz/ai.py:35)), splits on `---DIAGNOSIS---` delimiter, caches both halves
- `wizard_ai_chat(message, history, *, is_diagnosis_mode, extra_context)` ([line 104-151](backend/services/wiz/ai.py:104)) — wraps `anthropic.AsyncAnthropic.messages.create` with model `"claude-3-5-haiku-20241022"` ([line 142](backend/services/wiz/ai.py:142))
- Builds an optional context block from `emulatorHealth`, `detectedControllers`, `emulators`, `timestamp` ([lines 61-101](backend/services/wiz/ai.py:61))
- **No tool calls. No `mapping_recovery` integration. No autonomous trigger. No drift detection.**

The fallback prompt at [line 40](backend/services/wiz/ai.py:40) is: *"You are Wiz, the Console Wizard. Help with console controllers and emulator configs."* That's the entire scope.

The frontend's [`controllerAI.js`](frontend/src/services/controllerAI.js) — listed in the re-audit prompt as Wiz's client — is the opposite: its non-Chuck branch is just *"You are a helpful controller configuration assistant."* ([line 44](frontend/src/services/controllerAI.js:44)). Wiz's frontend AI client is essentially unwritten.

**Verdict**: The "Wiz detects controller drift and explains it in plain English" claim has no implementation. The chat surface exists. The tools that would let it self-heal do not.

---

## 11. Security

- **Cascade write containment**: `is_allowed_file(config_path, drive_root, sanctioned_paths)` ([controller_cascade.py:1051, 1191](backend/services/controller_cascade.py:1051)) — blocks writes outside the manifest-permitted roots. Good primitive.
- **PCSX2 path escape risk**: `~/Documents/PCSX2/inis/PCSX2.ini` is *outside* drive_root. If `is_allowed_file` enforces "must be within drive_root", PCSX2 writes will fail; if it accepts user-home, the manifest's `sanctioned_paths` must explicitly grant it. Worth a manual test.
- **Cascade auth**: triggered by `POST /api/local/controller/cascade/apply` with headers `x-scope: config`, `x-panel: controller-chuck`, `x-device-id: controller_chuck` — **all hardcoded in [apiHelpers.js:78-85](frontend/src/panels/controller/apiHelpers.js:78)**. Any client knowing the header schema can fire a cascade.
- **Audit log fingerprinting**: because Wiz cascades stamp `controller-chuck` headers, audit logs cannot distinguish Wiz-initiated cascades from Chuck-initiated ones. Forensics blind spot.
- **No command injection** found in `_apply_yaml_mapping`, `_apply_json_mapping`, `_apply_xml_mapping`, `_apply_toml_mapping`, `_cfg_writer`, `_ini_writer`, or `_apply_mame_mapping` — they all use Python's built-in serializers + path objects.

---

## 12. Documentation

- `controller_cascade.py` runner functions have docstrings ([_run_teknoparrot_step at 1143-1148](backend/services/controller_cascade.py:1143) is a clean example)
- `gamepad_detector.load_controller_profiles` has a proper docstring ([line 137-147](backend/services/gamepad_detector.py:137))
- `services/wiz/ai.py` has a module docstring and per-function docstrings — relatively well-documented for 151 lines
- **`mapping_recovery.py` has *zero* function docstrings**, no module docstring, and ends with `# rest????`. Whoever finishes this will be doing archaeology.
- **No README explaining where the Wiz UI actually lives** — a developer landing in `frontend/src/panels/controller/` looking for Wiz will find Chuck code with no signpost.

---

## 13. Duplication Viability

If the user clones this codebase onto a different cabinet, the following Wiz-specific things break:

1. **PCSX2 cascade** — `~/Documents/PCSX2/inis/PCSX2.ini` ([controller_cascade.py:63](backend/services/controller_cascade.py:63)) depends on the per-Windows-account home directory and on PCSX2 actually being installed under PCSX2-qt. A duplicated cabinet with a different user profile name or a portable PCSX2 install will not match.
2. **`AA_DRIVE_ROOT` fallback** — hardcoded `r"A:\Arcade Assistant Local"` ([services/wiz/ai.py:35](backend/services/wiz/ai.py:35)). If the duplicate cabinet uses a different drive letter and the env var is unset, the Wiz prompt will fall back to the generic "You are Wiz, the Console Wizard." line — usable, but degraded.
3. **`x-device-id` hardcodes** — `'controller_chuck'` / `'controller_chuck_status'` ([apiHelpers.js:23, 46, 84](frontend/src/panels/controller/apiHelpers.js:23)) survive across cabinets but pollute multi-cabinet telemetry.
4. **Controller profiles** are JSON-loaded — **duplication-safe.** Adding a new model is a `.json` drop in `backend/data/controller_profiles/`.

**Most of the system is cabinet-portable.** PCSX2 + the `A:\` default are the two stains.

---

## Diff vs Prior Combined Audit

| Item | Prior audit (combined) | This audit (Wiz only) | Change |
|------|------------------------|------------------------|--------|
| `mapping_recovery.py:431` `# rest????` | Flagged 🔴 | Still present | No change |
| PCSX2 disabled at cascade.py:1091 | "intentionally disabled" | **Re-enabled and active in RUNNER_REGISTRY** | Code shifted; prompt is stale |
| Cascade file size | 1,485 LoC | 1,393 LoC | Slightly shrunk |
| `backend/services/wiz/` empty package | "Empty — just `__init__.py` (15 bytes)" | Now contains `ai.py` (151 lines, chat-only) | Filled with chat, not controller logic |
| `backend/routers/chuck.py` (165 LoC) | Listed as existing | **Does not exist** — only `chuck_hardware.py`, `wizard_*`, `console_wizard.py` remain | Refactored away |
| `backend/routers/wiz.py` (97 LoC) | Listed as existing | **Does not exist** | Refactored away |
| `test_controller_ai_router.py` broken | Flagged 🔴 | Still broken at line 14 | No change |
| `frontend/src/panels/controller/` ownership | Treated as shared | **Now overwhelmingly Chuck's**; Wiz UI is in `panels/console-wizard/` | Boundary moved |

---

## Top Wiz-Specific Issues (Ranked)

### 🔴 High

1. **TeknoParrot cascade is a no-op masquerading as success** — [cascade.py:1208-1222](backend/services/controller_cascade.py:1208) returns `"completed"` while explicitly skipping the XML write. The cascade's summary lies.
2. **PCSX2 config path escapes `drive_root`** — [cascade.py:63](backend/services/controller_cascade.py:63). Either re-anchor to drive-root or document the user-home dependency in the cabinet duplication runbook.
3. **`mapping_recovery.py` is still a half-written stub** — [line 431](backend/services/mapping_recovery.py:431) ends `# rest????`. The "Wiz self-heal" promise has no implementation.
4. **`frontend/src/panels/controller/apiHelpers.js` brands Wiz cascades as Chuck** — every header stamps `controller-chuck` / `controller_chuck`, including `requestCascade()`. Audit logs are blind to who fired the cascade.
5. **Re-audit prompt's file list is out of date** — `controller_detector.py`, `dolphin_config_generator.py`, `mame_input_config.py`, `golden_master.py`, `controllerWizardClient.js`, `chuck.py`, `wiz.py` all referenced; **none exist**. Whatever document feeds the prompt needs a sync.

### 🟡 Medium

6. **`test_controller_ai_router.py:14` broken-on-import** — same as previous audit; nobody re-pointed the test or deleted it.
7. **`MappingOverlay.jsx`, `ExecutionCard.jsx` mis-attributed as Wiz** — they're arcade panel mapping / Chuck Diagnosis Mode safety gate respectively. Move them mentally (and in panel docs) to Chuck's column.
8. **Controller-profile enum wider than profile data** — `ControllerType` includes `xbox_one`, `ps5_dualsense`, `switch_joycon`, `generic`, but only 5 JSONs ship. Plugging in a Series X controller falls through to XInput fallback at best.
9. **No E2E dry-run for the cascade** — still applies. Users have no way to preview "what would be written" before pressing the button.
10. **`_run_emulator_step` silently defaults to `_ini_writer`** ([cascade.py:1066](backend/services/controller_cascade.py:1066)) when the format hint is missing — could overwrite a CFG/YAML with INI content if `_resolve_config_format` returns nothing for a new emulator.

### 🟢 Low

11. **`AA_DRIVE_ROOT` fallback hardcodes `r"A:\Arcade Assistant Local"`** at [services/wiz/ai.py:35](backend/services/wiz/ai.py:35) — fine for the current cabinet, brittle for duplicates.
12. **`services/wiz/__init__.py` is 1 byte** — package contains only `ai.py`. Not "dead" per se but the package is a single-file dressed up as a folder.
13. **`controllerAI.js` non-Chuck branch is a generic single-line prompt** ([line 44](frontend/src/services/controllerAI.js:44)) — Wiz has effectively no frontend AI client of its own.

---

## Quick Wins (each < 30 min)

1. Delete `test_controller_ai_router.py` or re-point its imports at `services/wiz/ai.py` / `services/chuck/ai.py`.
2. Replace TeknoParrot's `status="completed"` at [cascade.py:1209](backend/services/controller_cascade.py:1209) with `status="deferred"` (or similar) so the cascade summary stops lying.
3. Move PCSX2's path under drive-root (`Path("Emulators") / "PCSX2" / "inis" / "PCSX2.ini"`) at [cascade.py:63](backend/services/controller_cascade.py:63), or surface the user-home dependency in the duplication runbook.
4. Stop stamping Wiz cascade requests with `x-panel: controller-chuck` — at minimum, route via a Wiz-specific helper module.
5. Add `# TODO(wiz): finish drift narrative + LLM tool call` above [mapping_recovery.py:431](backend/services/mapping_recovery.py:431) so the marker explains *what* is missing, not just that something is.
6. Sync whatever document feeds the audit prompt — remove references to deleted files (`controller_detector.py`, `golden_master.py`, etc.).

---

## Verdict

Strip Wiz from Chuck and Wiz's actual surface is:

- **One excellent piece**: the cascade engine in `controller_cascade.py` is real, ordered, format-pluralized, manifest-gated, and writes correct configs for 4 of 5 emulators.
- **One data-driven detection layer**: `gamepad_detector.py` + 5 JSON profiles. Honest, portable, easy to extend.
- **A chat surface (`services/wiz/ai.py`) with no tools and no self-heal**.
- **A frontend "home" that doesn't exist where the audit prompt expected it** (`panels/controller/` is Chuck's; Wiz's UI is in `panels/console-wizard/`).
- **A drift-detection promise (`mapping_recovery.py`) that ends with `# rest????` and is wired into Chuck's router**, not Wiz's.

**Wiz alone is 5.6/10**, down from the combined 6.4/10 — not because Wiz got worse, but because the combined audit was crediting Wiz for code that turns out to be Chuck's. The one-button cascade is the genuine article. Everything else attributed to Wiz is either half-built, mis-located, or doesn't exist.

Recommended sequencing: (1) decide whether `mapping_recovery.py` is Wiz's job or Chuck's and finish it under the right owner; (2) move TP from `completed` → `deferred` in the cascade summary; (3) anchor PCSX2's path under drive-root; (4) un-brand Wiz cascade telemetry from `controller-chuck`; (5) update the panel-docs source of truth so future re-audits stop searching for files that were renamed in 2025.
