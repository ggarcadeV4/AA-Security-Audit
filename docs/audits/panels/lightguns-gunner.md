# Light Guns — Gunner Persona — Panel Audit

**Date**: 2026-05-28
**Auditor**: Claude Code (Opus 4.7, 1M context)
**Scope**: The Gunner persona — light-gun hardware detection, calibration, per-game profiles, voice support
**Codebase root**: `C:\Users\Dad's PC\Desktop\AI-Hub\`

---

## TL;DR

Gunner was billed as the **simplest panel**. He is not.

For a panel that handles "one type of USB hardware from one manufacturer," the codebase ships:

- **TWO routers** mounted in parallel for the same domain — `gunner.py` (972 LoC) and `lightguns.py` (466 LoC) — with overlapping endpoint shapes and no coordination.
- **TWO hardware libraries** — flat `gunner_hardware.py` (366 LoC) and packaged `gunner/hardware.py` (602 LoC). The flat one is explicitly tagged `# Legacy, for backward compatibility` in [gunner_service.py:35](backend/services/gunner_service.py:35), but both are still imported and active.
- **THREE separate frontend implementations**: `panels/lightguns/LightGunsPanel.jsx` (1,324 LoC, mounted via `/lightguns`), `components/gunner/GunnerPanel.jsx` (181 LoC, mounted via `/assistants`), and `frontend/components/GunnerPanel.jsx` (outside `src/`, unmounted).
- **A 559-line test file** that mocks Supabase entirely and covers shape but not real I/O.
- **A "config drift repair" promise** that is two TODO comments and a slider hint — no implementation.
- **Voice controls** that work and are wired into LightGunsPanel.jsx, but the AI persona (`GUNNER_PERSONA`, EngineeringBaySidebar) lives only in the OTHER panel.

The hardware vendor table is the brightest spot: real VID/PID values for 8 light-gun families (Sinden, AimTrak, Gun4IR, EMS TopGun, Wiimote, Mayflash NES Zapper, Ultimarc U-HID, retro CH340 shooters). Detection has substance.

But the panel as a system is **two parallel forks of Gunner shipped at the same time** — the "calibration UI" one and the "AI chat" one — talking to two parallel routers backed by two parallel hardware libraries. For "the simplest panel," that's a 7-way fan-out.

---

## Scorecard

| Dimension | Score | Notes |
|-----------|:-----:|-------|
| Structure | 3/10 | 2 routers + 2 hardware libs + 3 frontend panels for one USB device class; explicit `# Legacy` comment never cashed in; `gunner.py` covers gateway-proxied surface, `lightguns.py` is a parallel file-persistence layer with no service imports |
| Readability | 6/10 | Individual files are clean (LightGunsPanel.jsx has a tidy reducer, gunner.py endpoints are docstring'd, `gunner_factory.py` documents its LRU caching), but tracing "device detected → profile saved" across the parallel stacks is unnecessarily hard |
| Duplication Viability | 6/10 | Real VIDs/PIDs (good); profile paths derived from `gunner_config.py`; **frontend uses hardcoded `localhost:8787` in the abandoned `frontend/components/GunnerPanel.jsx`**, but the live panels use relative `/api/local/...` |
| Dead Code | 4/10 | `frontend/components/GunnerPanel.jsx` (outside src/) is an unmounted prototype; flat `gunner_hardware.py` is `# Legacy`; `lightguns.py` router duplicates `gunner.py`'s domain with zero gateway traffic; only 2 explicit TODOs in code, but architectural debt is significant |
| Completeness | 6/10 | Detection: real. Calibration: 9-point grid + 3 strategy modes (Standard/Precision/Arcade) — real. Profiles: save/load works, persisted to disk + Supabase dual-write. Drift repair: **two `# future enhancement` comments, no implementation.** |
| AI / persona integration | 4/10 | `GUNNER_PERSONA` defined only in unmounted... wait — `components/gunner/GunnerPanel.jsx` IS mounted via the `/assistants` route through `Assistants.jsx:7,211`. So both UIs are live. The **registered** Light Guns panel (`LightGunsPanel.jsx` at `/lightguns`) has voice but **no AI sidebar**; the `/assistants` panel has AI but uses different sub-tabs. Split-brain persona. |
| Testability | 6/10 | 559-line `test_gunner_service.py` is shape-correct (async pytest, Pydantic validation, mocked Supabase + MockDetector). Supabase I/O is fully mocked — no integration test confirms a real save round-trips. |
| Security | 6/10 | `gateway/routes/gunner.js` enforces `x-device-id`, `x-scope`, `x-corr-id` headers; gateway WS bridge forwards same. Backend itself: PII-free; calibration data is normalized floats. No command injection paths in the service code I sampled. |
| Documentation | 5/10 | Decent docstrings in `gunner_factory.py` and `gunner_service.py`; the **Design Decision comment** at [LightGunsPanel.jsx:6](frontend/src/panels/lightguns/LightGunsPanel.jsx:6) is exactly the kind of inline-note I want to see in a panel that has structural questions. But there's no architecture doc explaining why two routers, two hardware libs, three panels exist simultaneously. |
| **PANEL AVERAGE** | **5.1/10** | "Simplest panel" promise broken by parallel implementations; underlying hardware/calibration work is real and well-typed; structural debt dominates the score |

---

## Notes on prompt drift

Prompt-listed sizes vs reality:

| Prompt | Actual |
|--------|--------|
| `LightGunsPanel.jsx` 53 KB | 1,324 LoC (~45 KB) — close |
| `GunnerVoiceControls.jsx` 11 KB | 325 LoC |
| `gunner.py` 36 KB | 972 LoC |
| `gunner_service.py` 34 KB | 901 LoC |
| `gunner_config.py` 5 KB | 148 LoC |
| `gunner_factory.py` 12 KB | 337 LoC |
| `gunner_hardware.py` 13 KB | 366 LoC |
| `gunner/hardware.py` 22 KB | 602 LoC |
| `gunner/modes.py` 18 KB | 548 LoC |

All in the right ballpark; nothing wildly stale here.

---

## 1. Structure — The Two-Router Problem

[`backend/app.py:608-611`](backend/app.py:608) — both routers mounted, both double-mounted:

```python
app.include_router(lightguns.router, prefix="/lightguns", tags=["lightguns"])
app.include_router(lightguns.router, prefix="/api/local/lightguns", tags=["lightguns"])
app.include_router(gunner.router)  # Light gun calibration and profiles
app.include_router(gunner.router, prefix="/api/local", tags=["gunner"])
```

### gunner.py (972 LoC)
Defines `router = APIRouter(prefix="/gunner", tags=["Gunner Light Guns"])` at [line 38](backend/routers/gunner.py:38). Endpoints:

| Path | Method | Line |
|------|--------|-----:|
| `/gunner/devices` | GET | 188 |
| `/gunner/profiles` | GET | 219 |
| `/gunner/registry` | GET | 239 |
| `/gunner/modes` | GET | 277 |
| `/gunner/calibrate/point` | POST | 336 |
| `/gunner/profile/apply` | POST | 393 |
| `/gunner/profile/save` | POST | 418 |
| `/gunner/profile/load` | POST | 483 |
| `/gunner/calibrate` | POST | 522 |
| `/gunner/calibrate/stream` | POST | 578 |
| `/gunner/tendencies/preview` | POST | 640 |
| `/gunner/tendencies/apply` | POST | 675 |
| `/gunner/test` | POST | 736 |
| `/gunner/ws` | WebSocket | 764 |
| `/gunner/advice` | GET | 869 |

Imports both flat and package services ([lines 20-32](backend/routers/gunner.py:20)):
```python
from ..services.gunner_hardware import HardwareDetector         # flat
from ..services.gunner.hardware import get_gun_registry         # package
from ..services.gunner_factory import detector_factory          # flat
```

### lightguns.py (466 LoC)
Defines `router = APIRouter()` at [line 12](backend/routers/lightguns.py:12) — no prefix, picks up `/lightguns/*` and `/api/local/lightguns/*` from `app.include_router`. Endpoints:

| Path | Method | Line |
|------|--------|-----:|
| `/lightguns/devices` | GET | 148 |
| `/lightguns/calibrate/preview` | POST | 173 |
| `/lightguns/calibrate/apply` | POST | 206 |
| `/lightguns/profile/preview` | POST | 265 |
| `/lightguns/profile/apply` | POST | 298 |
| `/lightguns/profile/restore` | POST | 358 |
| `/lightguns/test/preview` | POST | 409 |
| `/lightguns/test/apply` | POST | 420 |

**Imports zero gunner services.** Pure file-system persistence + Pydantic validation. Where `gunner.py` returns devices from a real `HardwareDetector`, `lightguns.py` returns devices from a different code path the live frontend doesn't call.

### Gateway tells you which one wins
[`gateway/routes/gunner.js`](gateway/routes/gunner.js) (190 LoC) proxies `/devices, /profiles, /calibrate, /calibrate/point, /calibrate/stream, /profile/*, /tendencies/*, /test` — that matches `gunner.py`'s surface exactly. **`gateway/routes/lightguns.js` does not exist.**

So `lightguns.py` is double-mounted, lacks gateway proxying, and serves no live frontend. It is a router built for an architecture nobody ended up using.

---

## 2. Structure — Flat vs Package Services

```
backend/services/
├── gunner_config.py       (148 LoC)
├── gunner_factory.py      (337 LoC)
├── gunner_hardware.py     (366 LoC) ← flat
├── gunner_service.py      (901 LoC)
└── gunner/                ← package
    ├── __init__.py        (39 LoC)
    ├── hardware.py        (602 LoC) ← duplicate concept, different impl
    └── modes.py           (548 LoC)
```

### The smoking gun
[`backend/services/gunner_service.py:35-36`](backend/services/gunner_service.py:35):

```python
from .gunner_hardware import HardwareDetector              # Legacy, for backward compatibility
from .gunner.hardware import MultiGunDetector, get_gun_registry  # New multi-gun system
```

The **same service file** imports both libraries with an explicit "Legacy" tag on the flat version. Whoever wrote this knew it was a migration point and didn't finish.

### What the two hardware files actually contain

**Flat — `backend/services/gunner_hardware.py`** ([lines 38-54](backend/services/gunner_hardware.py:38)): a hardcoded `KNOWN_DEVICES` table with three vendors (Sinden, AimTrak, Gun4IR).

**Package — `backend/services/gunner/hardware.py`** ([lines 43-213](backend/services/gunner/hardware.py:43)): `GunModel` Pydantic class with an extensible registry covering 8+ models (Sinden, Gun4IR, Ultimarc U-HID, AimTrak, Wiimote IR, Mayflash NES Zapper, EMS TopGun, Retro Shooter CH340 variants). Includes `MultiGunDetector` for multi-device cabinets.

**The package version is strictly more capable.** The flat version is dead weight that hasn't been removed.

### gunner_service.py (901 LoC) — orchestrator
Combines hardware + config + Supabase dual-write + telemetry. Defines `CalibrationMode` ABC ([lines 73-80](backend/services/gunner_service.py:73)) with `StandardMode`, `PrecisionMode`, `ArcadeMode` subclasses ([lines 101, 129, 163](backend/services/gunner_service.py:101)). Strategy pattern, well-structured internally.

### gunner_factory.py (337 LoC) — Hardware DI
LRU-cached factory (docstring claims "90% perf improvement" at [line 25](backend/services/gunner_factory.py:25)), lazy USB library loading, env-based dev-mock vs prod selection. Real value: decouples router from detector instantiation, enables testing. **This file justifies its existence.**

### gunner_config.py (148 LoC) — Profile persistence
Small, single-purpose, clean. Resolves the `profiles/` directory under `AA_DRIVE_ROOT`.

### `gunner/__init__.py` (39 LoC)
Re-exports from `.hardware` and `.modes` only. **No service export.** Routers can't `from .gunner import service` — they must `from .gunner_service import ...` (flat). The package was started but the orchestrator never migrated in.

---

## 3. Structure — Three Frontend Panels

| Path | LoC | How it's reached | What it does |
|------|----:|------------------|--------------|
| `frontend/src/panels/lightguns/LightGunsPanel.jsx` | 1,324 | Route `/lightguns` via `panels/index.json` | Calibration UI, voice controls, no AI sidebar |
| `frontend/src/components/gunner/GunnerPanel.jsx` | 181 | Route `/assistants` via `Assistants.jsx:7,211` (mounted at [App.jsx:100](frontend/src/App.jsx:100)) | AI persona + `EngineeringBaySidebar`, tabbed sub-views |
| `frontend/components/GunnerPanel.jsx` (outside `src/`) | 434 | **Not mounted** | Self-contained prototype, hardcoded `ws://localhost:8787/gunner/ws` |

### LightGunsPanel.jsx — the "registered" panel
1,324 lines. Reducer-driven calibration state machine ([lines 22-71](frontend/src/panels/lightguns/LightGunsPanel.jsx:22)). Imports `GunnerVoiceControls` ([line 5](frontend/src/panels/lightguns/LightGunsPanel.jsx:5)) and **does mount it** at [line 1296](frontend/src/panels/lightguns/LightGunsPanel.jsx:1296). Calls `/api/local/gunner/*` via `gunnerClient.js` ([lines 7-15](frontend/src/panels/lightguns/LightGunsPanel.jsx:7)).

**No `EngineeringBaySidebar`, no `GUNNER_PERSONA`.** Chat happens through `aiChat` from `services/aiClient` and `speak` from `services/ttsClient` ([lines 3-4](frontend/src/panels/lightguns/LightGunsPanel.jsx:3)) — the panel rolls its own AI surface rather than using the standard sidebar.

The inline comment at [line 6](frontend/src/panels/lightguns/LightGunsPanel.jsx:6) is the architectural fingerprint:

```jsx
// Design Decision (2025-11-29): Gunner voice uses the shared /ws/audio + /api/ai/chat pipeline--no panel-specific STT/TTS layers.
```

So this panel was explicitly chosen to bypass the EngineeringBay/persona pattern. That's an intentional fork, not an oversight.

### components/gunner/GunnerPanel.jsx — the "assistants" panel
181 lines. Defines `GUNNER_PERSONA` ([lines 19-35](frontend/src/components/gunner/GunnerPanel.jsx:19)) with icon 🔫, voice profile "gunner", capability chips for scan / calibrate / Sinden / Gun4IR. Mounts `<EngineeringBaySidebar persona={GUNNER_PERSONA} />` ([imported at line 10](frontend/src/components/gunner/GunnerPanel.jsx:10)).

This is where the **real persona lives** — but the `/lightguns` route doesn't see it, and the `/assistants` route doesn't get the 1,324-line calibration UI.

**`onCapabilityAction` is NOT passed** to EngineeringBaySidebar in this file either — same codebase-wide gap I confirmed for Chuck.

### Twelve sub-components in `frontend/src/components/gunner/`
`CalibrationTab`, `ConnectionMatrix`, `DeviceCard`, `DevicesTab`, `GunnerAlertBar`, `GunnerChatSidebar`, `GunnerHeader`, `GunnerNav`, `ProfilesTab`, `RetroModesTab`, `SensorGrid`, plus `GunnerPanel.jsx` itself. ~899 LoC total.

**They're real components, but they target the `/assistants` route's panel** — they are not reused by the registered `LightGunsPanel.jsx`. Two parallel sub-stacks of Gunner UI.

### frontend/components/GunnerPanel.jsx — the orphan
Outside `src/`, 434 LoC. Hardcodes `ws://localhost:8787/gunner/ws` and `http://localhost:8787/api/gunner/profile/{save,load}`. Self-contained calibration wizard. Not imported anywhere reachable.

This is the file to delete first. Zero callers.

---

## 4. Hardware Vendors — Real Identifiers

Confirmed real VID/PID tuples in [`gunner/hardware.py:133-213`](backend/services/gunner/hardware.py:133):

| Vendor / Model | VID | PID |
|----------------|-----|-----|
| Sinden Light Gun | 0x16C0 | 0x05DF |
| Gun4IR DIY | 0x1209 | 0xBEEF |
| Ultimarc U-HID | 0x1130 | 0x1001 |
| AimTrak (Ultimarc) | 0xD209 | 0x0301 |
| Wiimote IR | 0x057E | 0x0306 |
| Mayflash NES Zapper | 0x0079 | 0x0006 |
| EMS TopGun | 0x0B43 | 0x0003 |
| Retro Shooter (CH340) | 0x1A86 | 0x5750-0x5752 |

**No placeholders** (a la Chuck's PactoTech `0x1234`/`0x5678`). These are real vendor IDs. This is genuinely one of the better-typed hardware tables in the codebase.

The flat `gunner_hardware.py` covers only Sinden, AimTrak, and Gun4IR with slightly **different PIDs** (Sinden `0x0F38`, AimTrak `0x1601`) than the package. Two truth tables that disagree on PID values for the same vendor — verify which is canonical.

---

## 5. Per-Game Profiles

Storage path: [`gunner_service.py:756-773`](backend/services/gunner_service.py:756). Flat `profiles/*.json` keyed by profile name (game title like "Area51", "Time Crisis"). No per-game subdirectory hierarchy.

Save flow:
1. 9 calibration points + metadata gathered
2. `config_service.save_profile()` writes JSON
3. `_save_to_supabase()` ([line 481](backend/services/gunner_service.py:481)) dual-writes to cloud

End-to-end test coverage exists but **only with mocked Supabase**. No integration test confirms real round-trip persistence.

---

## 6. Voice Controls

[`GunnerVoiceControls.jsx`](frontend/src/panels/lightguns/GunnerVoiceControls.jsx) — 325 LoC.

- Uses browser MediaRecorder + Web Audio API for Voice Activity Detection ([SILENCE_DURATION = 350ms at line 7](frontend/src/panels/lightguns/GunnerVoiceControls.jsx:7))
- Sends audio chunks to `/ws/audio` (shared pipeline, not Gunner-specific)
- Receives `{ type: 'transcription', text }` back ([lines 87-98](frontend/src/panels/lightguns/GunnerVoiceControls.jsx:87))
- Manual-stop fallback when VAD unavailable ([line 155](frontend/src/panels/lightguns/GunnerVoiceControls.jsx:155))

**Mounted at [LightGunsPanel.jsx:1296](frontend/src/panels/lightguns/LightGunsPanel.jsx:1296)** — so the registered panel does have voice. (The Explore evidence was wrong about this; verified.)

Voice is a **legitimate Gunner feature on the registered panel**. The Design Decision comment at [LightGunsPanel.jsx:6](frontend/src/panels/lightguns/LightGunsPanel.jsx:6) explicitly chose the shared `/ws/audio` route over panel-specific STT — that's a good call.

---

## 7. Config Drift Repair — Promise, No Implementation

Promised: "config files drift over time (game updates, Windows updates). Gunner fixes them on the fly."

Reality — three grep hits across the entire gunner code surface:
- [`gunner_service.py:201`](backend/services/gunner_service.py:201): comment *"Confidence enables future ML-based drift prediction"*
- [`gunner_service.py:800`](backend/services/gunner_service.py:800): comment *"Future enhancement: regression analysis for drift prediction"*
- [`LightGunsPanel.jsx:640`](frontend/src/panels/lightguns/LightGunsPanel.jsx:640): UI hint *"Increase deadzone to ~3px if you notice drift; recalibrate after"*

No drift detector, no auto-repair, no snapshot-and-restore for config files. The only "repair" surface is `/lightguns/profile/restore` ([lightguns.py:358](backend/routers/lightguns.py:358)) which restores a previously saved profile — not a drift detector.

**This is an aspirational promise.** Either build it or remove it from the panel intent.

---

## 8. Calibration Wizard

Real, works:
- 9-point grid model ([calibReducer at LightGunsPanel.jsx:22-71](frontend/src/panels/lightguns/LightGunsPanel.jsx:22))
- Three strategy modes — `StandardMode` (3x3), `PrecisionMode` (corner-weighted), `ArcadeMode` (speed-optimized) — at [gunner_service.py:101, 129, 163](backend/services/gunner_service.py:101)
- Real-time LED feedback via `testLED` import ([line 16](frontend/src/panels/lightguns/LightGunsPanel.jsx:16))
- Streaming endpoint `/gunner/calibrate/stream` ([gunner.py:578](backend/routers/gunner.py:578)) with SSE proxy at [gateway/routes/gunner.js:174-178](gateway/routes/gunner.js:174)
- Tests cover accuracy calculation in `TestGunnerServiceCalibration` (lines 309+ in `test_gunner_service.py`)

The calibration UX is the **strongest piece of Gunner**. Per-game profiles save 9-point calibration data + per-mode metadata.

---

## 9. Gateway — Pure Infrastructure

[`gateway/routes/gunner.js`](gateway/routes/gunner.js) (190 LoC) — HTTP proxy with audit header enforcement:
- Requires `x-device-id`, `x-scope` (state|config|backup|local), `x-corr-id`
- Routes match `gunner.py`'s endpoint set
- SSE pass-through for `/calibrate/stream`

[`gateway/ws/gunner.js`](gateway/ws/gunner.js) (103 LoC) — WebSocket bridge at `/api/local/gunner/ws`. Transparent tunneling with header forwarding ([lines 62-100](gateway/ws/gunner.js:62)).

Good infrastructure. Adds audit headers, doesn't duplicate business logic. **No coverage for `lightguns.py` endpoints** — another signal that router is dead.

---

## 10. Tests

[`backend/tests/test_gunner_service.py`](backend/tests/test_gunner_service.py) — 559 LoC. Six test classes minimum:

- `TestCalibPoint` (lines 135-170) — coordinate bounds validation
- `TestCalibData` (lines 180-250) — 9-point requirement, empty-ID rejection
- `TestGunnerServiceDevices` (lines 251-307) — `get_devices` with/without Supabase
- `TestGunnerServiceCalibration` (lines 309+) — calibrate success, device-not-found, Supabase failure paths, accuracy calculation, confidence weighting

Shape-correct: async pytest, MagicMock for Supabase, MockDetector for hardware, temp file paths.

**Limitation**: Supabase is fully mocked. No test confirms a real profile actually persists across `_save_to_supabase` → `_load_from_supabase`. The dual-write path is "tested" only against itself.

No test file for `lightguns.py` router. No test for `gunner_factory.py`'s LRU caching (worth one).

---

## 11. AI / Persona Shape — Split-Brain

| Surface | Has `GUNNER_PERSONA`? | Has `EngineeringBaySidebar`? | Has voice? | Mounted at |
|---------|:----:|:----:|:----:|------|
| `panels/lightguns/LightGunsPanel.jsx` | No | No | **Yes** (line 1296) | `/lightguns` (per `panels/index.json`) |
| `components/gunner/GunnerPanel.jsx` | **Yes** ([lines 19-35](frontend/src/components/gunner/GunnerPanel.jsx:19)) | **Yes** ([line 10 import](frontend/src/components/gunner/GunnerPanel.jsx:10)) | No (no GunnerVoiceControls import) | `/assistants` (via `Assistants.jsx:7,211`) |
| `frontend/components/GunnerPanel.jsx` | No | No | No | Not mounted |

**Both live routes serve different Gunner UIs.** A user navigating `/lightguns` gets the calibration-heavy panel with voice. A user navigating `/assistants` gets the AI-sidebar panel with no calibration UI of comparable depth. They're parallel products of the same name.

**`onCapabilityAction` NOT passed** in either mounted panel — same codebase-wide gap confirmed for Chuck and now Gunner.

---

## 12. Dead Code Inventory

| Location | What | Recommendation |
|----------|------|----------------|
| `frontend/components/GunnerPanel.jsx` (outside `src/`) | 434 LoC orphan with hardcoded `localhost:8787` | Delete |
| `backend/services/gunner_hardware.py` (flat) | 366 LoC, tagged `# Legacy` in [gunner_service.py:35](backend/services/gunner_service.py:35); covers 3 vendors vs package's 8+ | Migrate, delete |
| `backend/routers/lightguns.py` | 466 LoC, no gateway proxy, no live frontend caller, no service imports | Merge into `gunner.py` or delete |
| `frontend/src/components/gunner/GunnerHeader.jsx:7-8` | Two `TODO` cosmetic comments | Trivial |
| Disagreement on Sinden PID — `gunner_hardware.py` says `0x0F38`, `gunner/hardware.py` says `0x05DF` | Two truth tables | Pick one |

---

## 13. Top Issues (Ranked)

### 🔴 High

1. **Two routers for one device class** — `gunner.py` (972) + `lightguns.py` (466), no coordination, only `gunner.py` has gateway + live frontend traffic. [app.py:608-611](backend/app.py:608) mounts both with overlapping prefixes.
2. **Two hardware libraries** — flat `gunner_hardware.py` (3 vendors, "Legacy") + package `gunner/hardware.py` (8 vendors). Both imported in `gunner_service.py:35-36`. **Sinden PIDs disagree between them.**
3. **Two live frontend panels** — `/lightguns` (`LightGunsPanel.jsx`, voice, no AI sidebar) and `/assistants` (`components/gunner/GunnerPanel.jsx`, AI sidebar, no calibration depth). Customer experience depends on which URL they land on.
4. **Config drift repair is vapor** — promised in the panel intent, delivered as two `# future enhancement` comments and a slider hint.

### 🟡 Medium

5. **`onCapabilityAction` not passed to `<EngineeringBaySidebar>`** in `components/gunner/GunnerPanel.jsx`. Confirms the codebase-wide gap for Gunner.
6. **Supabase integration not tested end-to-end** — every Supabase call in the 559-line test file is mocked. The dual-write path has zero confidence under real failure modes.
7. **`frontend/components/GunnerPanel.jsx` orphan** — 434 LoC outside `src/` with hardcoded `localhost:8787`. Clean delete candidate.
8. **`gunner_service.py:35` comment "Legacy, for backward compatibility"** — the migration was scheduled and never finished. Pick a sprint.

### 🟢 Low

9. **No README in `frontend/src/panels/lightguns/`** — every other panel has one. Even a 5-line "Here's why we have two UIs" would help.
10. **`lightguns.py` Pydantic models** (`CalibrationPoint`, `ProfilePayload`, `TestPayload`) duplicate names from `gunner.py`. If anyone ever tries to consolidate, the type clash is one more papercut.
11. **`gateway/routes/gunner.js` lacks rate-limiting** — gateway forwards calibration streams without throttling. Low-risk for a single-cabinet deploy but worth a note.

---

## 14. Quick Wins (< 30 min each)

1. **Delete `frontend/components/GunnerPanel.jsx`** (the orphan outside `src/`). Zero callers; hardcoded localhost; serves no purpose.
2. **Decide which of `/lightguns` and `/assistants` is the canonical Gunner UI**, then remove the other route or make one delegate to the other.
3. **Add `onCapabilityAction` to `<EngineeringBaySidebar>` at [components/gunner/GunnerPanel.jsx:169](frontend/src/components/gunner/GunnerPanel.jsx:169)** — even an empty `() => {}` handler.
4. **Reconcile the Sinden PID disagreement** — `0x0F38` (flat) vs `0x05DF` (package). Verify against an actual device and delete the wrong row.
5. **Delete `backend/services/gunner_hardware.py`** once Sinden PID is reconciled. The package version supersedes it on every dimension.
6. **Either delete `backend/routers/lightguns.py` or document why it exists** — currently 466 LoC of zero-traffic code with overlapping Pydantic models.
7. **Replace the two `# future enhancement` drift comments in `gunner_service.py` with explicit `TODO(gunner): drift detection unimplemented`** so it shows up in TODO scans.

---

## 15. `onCapabilityAction` Check

Per the prompt's special instruction:

| Panel | Mounts `<EngineeringBaySidebar>`? | `onCapabilityAction` passed? |
|-------|:----:|:----:|
| `LightGunsPanel.jsx` (registered) | **No** | N/A — no sidebar mount |
| `components/gunner/GunnerPanel.jsx` (also live, via `/assistants`) | **Yes** at [line 169](frontend/src/components/gunner/GunnerPanel.jsx:169) | **No** — only `persona` is passed |

Confirms the codebase-wide gap on the panel that uses the sidebar; the other panel sidesteps the question by not using the sidebar at all.

---

## Verdict

Gunner is "the simplest panel" in the same way a marathon is "just running." On paper, one hardware family, one calibration flow, one save-load loop. In code: **two routers, two hardware libraries, two live frontend panels, three frontend implementations total, an explicit `# Legacy` migration mid-stride, and a "drift repair" feature that is two comments and a UI hint.**

The pieces that are real are genuinely good:
- 8-vendor VID/PID table with real identifiers
- 9-point calibration grid with three strategy modes
- Working voice integration via the shared `/ws/audio` pipeline
- A clean factory pattern in `gunner_factory.py`
- 559 lines of well-shaped tests

But the structural fan-out makes Gunner look like the **noisiest** panel, not the simplest. The fix is consolidation, not new features.

**Score: 5.1/10** — the same range as Wiz and Chuck after their solo audits. The hardware substance is there; the architecture forks erase the simplicity that was the headline promise.

Recommended sequencing: (1) delete `frontend/components/GunnerPanel.jsx`; (2) pick one canonical Gunner route and merge the other; (3) finish the flat→package hardware migration and reconcile Sinden's PID; (4) decide whether `lightguns.py` exists for a reason and either delete it or document why; (5) build the drift detector or strip the promise.
