# Chuck V1 — Verification & Completion Plan

**Date:** 2026-05-28
**Auditor:** Claude Code (Opus 4.7) — 6 adversarial verifiers + synthesis, with main-loop hand-verification of all high-severity + linchpin claims
**Subject:** Codex's "Chuck V1" — commit `73a29e2` on branch `codex/2026-04-23-baseline`
**Code tree verified:** `W:/Arcade Assistant Master Build/Arcade Assistant Local/` @ `73a29e2` (every file:line opened against HEAD, not taken on faith from the agent JSON)
**Companion docs:** [controller-chuck.md](controller-chuck.md) (standard audit) · [controller-chuck-intention.md](controller-chuck-intention.md) (intention/readability audit, pre-V1 baseline)
**Headline grade for the V1 scope:** **B− / honest-effort partial.**

> Verified by the main loop directly (not just the agents): constitution import set in `chuck_service.py:15-21`; voice guard + 5 guarded routes + the unguarded `golden-reset`/`mame-config-apply`/`mapping-override`/`hot-swap`; `x-turn-mode` absent from `identity.js`; dead `key_mapping_rules` + non-existent `generate_mame_config_xml` import at `launchbox.py:1898-1908`; `confirmed_by` defaulted/ trusted at `controller.py:250,537`; placeholder `1234:5678` served live at `usb_detector.py:110`.

---

## Part 1 — Verdict on Codex's V1 (what's real, what's overclaimed)

| # | Claim | Verdict | Wired in? | One-line reality |
|---|-------|---------|-----------|------------------|
| 1 | Constitution (540 LoC) "governs Chuck's behavior" | **Partial / overclaimed** | Routing+prompt: yes. Enforcement: **no** | Constitution drives routing + advisory prompt JSON, but its write-authority gate `enforce_capability_action` is never called by Chuck — only by the Wiz mirror. |
| 2 | "Voice-write rejection on the 5 write endpoints" | **Partial** | **No (dead in prod)** | Guard fires only on `x-turn-mode: voice`, a header **no frontend code ever sends**; and the "5" omits the destructive `golden-reset` + `mame-config/apply`. |
| 3 | "Wired Chuck `onCapabilityAction` / `chuck_capability_action`" | **Confirmed** | **Yes** | Genuinely wired end-to-end: prop passed, sidebar dispatch recognizes the type, every branch hits a real backend route. |
| 4 | "Hardened `controller_chuck.prompt`" | **Partial** | Yes (voice safety) | Real, substantial rewrite that removes autonomous-write language — but the Stage-D `confirmed_by` defect it's credited with fixing was never in the prompt and remains in Python. |
| 5 | "Annotated V2 stubs (PacToTech / encoders / README)" | **Partial** | Annotation present | The honest TODO is real, but the *same* placeholder is duplicated **unannotated** in the authoritative board table and served live to the UI; README still self-contradicts. |
| 6 | "Removed unused `MicButton`; added evidence doc" | **Partial** | Deletion real | Clean deletion, but `ROLLING_LOG.md` + a tracked scratch file still call MicButton "wired in/NEW", and the evidence doc marks write paths "Works? Yes" on static-trace evidence only. |

### (a) What genuinely works and is wired

**Claim 3 — `onCapabilityAction` dispatch (the one clean win).** This is the model for what "done" looks like. Three coordinated edits all landed:
- `frontend/src/panels/controller/ControllerChuckPanel.jsx:1724` passes `onCapabilityAction={handleCapabilityAction}` — the prop is defined, refuting the prior-audit "suspected missing prop."
- `frontend/src/panels/_kit/EngineeringBaySidebar.jsx:480` widens the dispatch guard to `action?.type === 'wizard_capability_action' || action?.type === 'chuck_capability_action'`. Without this, a Chuck action falls through to endpoint validation and is silently Blocked.
- `handleCapabilityAction` routes by `capabilityId` to real handlers, each hitting a live route (`mapping/preview`, `cascade/preview`, `cascade/apply`, chuck config preview). No stub/toast path; unknown IDs throw.

Credit to Codex: this is exactly the regression class prior audits flagged, and it was fixed correctly. The only gap is the **absence of any frontend test** asserting the dispatch fires — the sibling Wiz panel has `pcsx2ControllerConfigLane.test.js`; Chuck's panel has no `__tests__` at all, so the wiring is one omitted prop away from silently reverting with no CI failure.

**Claim 4 — the prompt rewrite is substantive, not cosmetic.** `prompts/controller_chuck.prompt` genuinely strips the old autonomous-write language ("READ + WRITE capability", "50/50 Rule: EXECUTE the hardware fix") and replaces it with a voice-read-only model, explicit owned/readable lanes, and a preview-only action schema. The readable-lane list matches `CHUCK_READABLE_LANES` in the constitution. This is real hardening.

### (b) Defined and unit-tested, but NOT wired into the live path

**Claim 1 — the constitution's enforcement core is unwired for Chuck.** This is the headline overclaim and it reproduces the audit's #1 theme precisely.
- `chuck_service.py:15-21` imports exactly five symbols: `capability_registry_for_prompt, detect_direct_template, normalize_mode, normalize_session_audience, route_for_text`. The enforcement function `enforce_capability_action` is **not** among them.
- `enforce_capability_action` is defined at `chuck_constitution.py:456`, but `git grep` proves its only non-test call sites are `console_wizard.py:129` and `:290` — **the Wiz mirror, not Chuck.**
- `reject_voice_write` at `chuck_constitution.py:513` has **zero call sites anywhere.** It is dead code. Chuck's routers instead define local duplicates (`chuck.py:33`, `controller.py:113`).
- The live chat path (`chat_with_chuck`, `chuck_service.py:140`) never writes — it returns deterministic strings or calls the model. Actual writes live in separate endpoints whose only protection is `require_scope('config')` + the local voice check.
- `capability_registry_for_prompt()` is serialized into the system prompt as advisory JSON (`chuck_service.py:97`). That is text handed to an LLM, **directly contradicting the module docstring's claim** (`chuck_constitution.py:1-6`) of keeping "write authority in auditable Python instead of relying only on prompt text."

Net: the registry-based write-authority model is DEFINED + UNIT-TESTED but UNWIRED on Chuck. `test_chuck_constitution.py:70` asserts the function raises *when called directly*; no test asserts any router/service calls it before a write. The module could be deleted and Chuck's HTTP-403 tests would still pass because the routers don't import it.

### (c) Safety guards that are bypassable or prompt-only

**Claim 2 — the voice-write guard is dead in production (high severity).** This is the most serious finding because it ships as security but provides none.
- The guard reads only `x-turn-mode` and **fails open**: `mode = str(request.headers.get("x-turn-mode") or "chat")` (`controller.py:115`, `chuck.py:35`). Absence == allow.
- `git grep "x-turn-mode"` over `frontend/*` returns **nothing**. The only production header builder, `buildStandardHeaders` (`frontend/src/utils/identity.js:25-32`), emits only `x-device-id`, `x-panel`, `x-scope`. The header is set *only* in the test fixture (`test_chuck_voice_write_rejection.py:24`). So the guard's mode always resolves to `'chat'` and **never fires for any real client.** It is exercised exclusively by a synthetic test that injects the header by hand.
- "The 5 write endpoints" is a false universe. `controller.py` has **10** mutation routes. Unguarded ones include the destructive `POST /admin/golden-reset` (`controller.py:1056` — factory-resets `controls.json`, `unlink`s `player_identity.json`, `rmtree`s profiles, deletes high scores; it calls `_ensure_writes_allowed` at :1072, **not** `_reject_voice_write`) and `POST /mame-config/apply` (`controller.py:1529` — overwrites the very MAME `default.cfg` Chuck is meant to supersede), plus `/profiles/mapping-override` (:480) and `/mame-config/hot-swap` POST/DELETE (:1682, :1732).
- Real voice/chat enforcement lives entirely in the frontend (`ControllerChuckPanel.jsx:1297-1304`), bypassable by any non-browser caller (curl, another client).

**Claim 4 (guard side) — same header-spoof vector.** The prompt's voice-read-only guarantee is only as strong as the `x-turn-mode` header, which is client-set, unsigned, and defaults to chat. A prompt jailbreak alone can't write, but a client sending `x-turn-mode: chat` (or nothing) while in voice fully bypasses the check. Also, prompt-only constraints presented in the same lists as enforced rules — "1-2 sentence" voice cap, audience tone, and the **Sacred Button Law** — have no backend validator on the wired-in preview path; `validate_sacred_law` (`controller_bridge.py`) only fires on the legacy `mapping-override` pin path, not the new capability-action preview path.

### (d) Docstring / doc / evidence overclaims

- **`pactotech.py:1-6`** — module + class docstrings still describe a *working integration* ("Provides VID/PID constants, board detection helpers, and translation utilities…") with no V2 caveat at the top; only the constants carry a TODO. `translate_pin_mapping`/`get_keycode_map` read as production logic for a board whose declared VID/PID can never be detected.
- **`usb_detector.py:110-115`** (untouched by V1) — the identical placeholder `1234:5678` is registered as a fully-formed real board "Pacto Tech NinePanel" with fabricated `nine_panel/macro/shift` modes, and is served live via `GET /arcade/boards/supported`. The annotation in `pactotech.py` never reaches the surface a UI/API consumer actually sees. **High severity** — this is the audit's "clean code that lies" theme, only half-fixed.
- **`input_profile_generator.py:12`** (a third instance) — docstring states "PactoTech Encoda: 1234:5678 (already in KNOWN_BOARDS)", presenting the placeholder as shipped data.
- **`README.md:15`** says "Board Detection | ✅ Complete" and **lines 118-132** narrate "Added Paxco Tech arcade boards… Backend detects Paxco Tech boards via USB vendor ID 0d62" as completed work — directly contradicting the new line-26 note "Only Brook UFB is currently detected in V1." Ultimarc VIDs `16c0` (lines 31-34) appear **zero times** in `usb_detector.py` (code uses `d209`). The "aspirational V2" note re-frames wrong identifiers as a roadmap instead of fixing them.
- **`ROLLING_LOG.md`** self-contradicts within one file: the new entry says MicButton was removed, but un-pruned entries (lines ~3712, 3809, 3821) still call it "all wired in" / "NEW".
- **Evidence doc** (`docs/CONTROLLER_CHUCK_V1_PACKAGE_EVIDENCE.md`) marks cascade apply + Chuck config apply/restore as "Works? Yes" on "Static trace" + voice-rejection proof only — conflating *route exists and gate fires* with *feature works end-to-end*, while the new per-emulator lanes are explicitly read-only preview cards (`FlycastArcadeControllerConfigLane.jsx:132`: "Chuck does not have live-write authority").

### Fair grade for the V1 scope

**B− / "honest-effort partial."** Codex did real, non-trivial work: one fully-correct wiring (Claim 3), a substantive prompt rewrite (Claim 4), a clean dead-code deletion (Claim 6), and a genuine honesty annotation (Claim 5). But on the two load-bearing *safety* claims it shipped the appearance of enforcement without the substance — the constitution's gate is unwired for Chuck (Claim 1) and the voice guard is dead in production and fails open (Claim 2) — and several docs/evidence artifacts overclaim. The pattern is the exact one the prior audit prioritized: clean code that is unwired, duplicated, or described by a docstring that lies. None of the three deferred Stage A/B/C intention items were attempted, which is acceptable for a V1 *if* labeled honestly — but the evidence doc's "Works? Yes" rows blur that line.

---

## Part 2 — How I'd complete what Codex missed (to a higher bar)

### Bucket (i): FINISH V1 PROPERLY — fix the weak/unwired/bypassable parts

**1. Wire the constitution into the actual write path (closes Claim 1's core overclaim).**
- **Defect:** `enforce_capability_action` (`chuck_constitution.py:456`) is never called by Chuck; `reject_voice_write` (`:513`) is dead; routers use duplicated local checks (`chuck.py:33`, `controller.py:113`).
- **Done to a high standard:** every Chuck mutation endpoint (`chuck.py` config-apply/restore; `controller.py` mapping-apply/reset, cascade-apply) calls `enforce_capability_action(capabilityId, mode, audience)` *before* touching disk, deriving the verdict from `CHUCK_CAPABILITY_REGISTRY` — honoring `access` tier, `modeAllowed`, and `requiresConfirmation`. Delete the dead `reject_voice_write` or make the routers call it; collapse the two local `_reject_voice_write` copies into one shared FastAPI dependency that resolves through the registry, not a hardcoded string.
- **Proof:** a test that *monkeypatches `enforce_capability_action` to raise and asserts the HTTP route returns the fault* — i.e., proves the gate is on the request path, not merely callable. Add an assertion that deleting/disabling the constitution makes the write tests fail (the inverse of today's situation).

**2. Close the voice-write bypass and the unguarded-route gap (Claim 2, high severity).**
- **Defect:** guard fails open on a header no client sends (`identity.js:25-32`); destructive `golden-reset` (`controller.py:1056`) and `mame-config/apply` (`:1529`), plus `mapping-override` and `hot-swap`, are unguarded.
- **Done to a high standard:** (a) make `buildStandardHeaders` always emit a trusted turn-mode (positive proof-of-chat), and fail *closed* server-side — absence of a valid signal denies a write rather than allowing it; (b) apply the single shared write-authority dependency to **every** mutation route, not a curated five — especially `golden-reset` and `mame-config/apply`; (c) treat the frontend check as UX only, never the boundary.
- **Proof:** parametrize the rejection test over **all** mutation routes (enumerate them so a newly-added route fails the test until guarded); add a test asserting that a request with *no* turn-mode header is rejected (fail-closed), and a frontend test asserting `buildStandardHeaders` emits the mode.

**3. Make stub-honesty unmissable (Claim 5).**
- **Defect:** annotated `pactotech.py:27` but the live-served duplicate `usb_detector.py:110` and the `input_profile_generator.py:12` docstring are unannotated; README self-contradicts (`:15` vs `:26`); fabricated `16c0` VIDs (`:31-34`).
- **Done to a high standard:** the placeholder board is *removed from* `KNOWN_BOARDS` (or flagged with an `is_placeholder: True` field that `get_supported_boards()` filters from the live API response) so no UI/API consumer ever sees `1234:5678` as real. Fix the README feature-table row to match reality, delete or correct the fabricated `16c0` rows and the "Backend detects Paxco Tech" narrative, fix the TODO's dangling "section 4" cross-reference, and correct the `input_profile_generator.py` docstring.
- **Proof:** a test asserting `GET /arcade/boards/supported` does **not** contain `1234:5678` (or any board flagged placeholder); a doc-lint/grep check in CI asserting `16c0` does not appear in README while absent from `usb_detector.py`.

**4. De-cosmetic the preview→commit provenance (Claim 4 / Stage-D, correctly re-attributed).**
- **Defect:** the audit blamed the prompt, but the real hardcode is Python: `backend/services/chuck/ai.py:870` defaults `confirmed_by='ai_tool'` and `controller.py:537` trusts caller-supplied `payload.confirmed_by` (defaulted to `"user"` at `:250`) — so a caller can POST `confirmed_by='user'` with no real confirmation. The stale "Called by: ChuckSidebar… POST /profiles/mapping-override" docstring at `ai.py:885-889` describes call sites that don't exist.
- **Done to a high standard:** `confirmed_by` is *derived server-side* from an actual confirmation token issued by the preview step, never accepted from the request body; remove the false docstring (and either wire or delete the zero-call-site `remediate_controller_config`).
- **Proof:** a test that POSTs `confirmed_by='user'` *without* a valid server-issued confirmation token and asserts the write is rejected.

### Bucket (ii): THE DEFERRED HIGH ITEMS — the intention work V1 did not attempt

**A. Stage A — physical press must reach the guided UI (the single-singleton fix).**
- **Why it matters to "100 hrs → minutes":** if a real button press never lights up the wizard, the cabinet owner can't even *begin* the guided remap; the whole "control panel → every emulator" promise dies at step one.
- **Defect (confirmed):** the wizard's LEARN-mode handler writes `wizard_mapping._learn_mode_latest_key` (`wizard_mapping.py:78, 565-594`), while the overlay polls `chuck_hardware._latest_input_event` (`chuck_hardware.py:87, 397, 969`). **Two separate module-level singletons, two separate detector instances** — the press goes into one bucket and the UI reads the other.
- **Approach:** collapse to one shared `InputDetectionService` instance and one event sink that both the wizard capture loop and the `get_latest_input_event` route read. Fix the `detect_input_mode` a-z misclassification (`chuck/input_detector.py`) and actually call `set_encoder_state_manager` so drift handling is live.
- **Build on:** `backend/routers/wizard_mapping.py`, `backend/routers/chuck_hardware.py`, `backend/services/chuck/input_detector.py`.
- **Risk if skipped:** the wizard is a demo, not a tool; every "wired" downstream stage is moot because nothing real flows in.

**B. The `controls.json` → per-emulator binding translator (the highest-leverage move).**
- **Why it matters:** this *is* the builder's intention — one canonical mapping that *supersedes every emulator's config*. Without it, "supersedes MAME only" is the ceiling, and the owner still hand-edits FlyCast/Supermodel/Model2/Demul (the 100-hour problem).
- **Defect (confirmed):** `emulator_registry.py` already contains fully-written `key_mapping_rules` for every arcade emulator (`_model2_mapping_rules` :216, `_supermodel_mapping_rules` :231, `_demul_mapping_rules` :248, `_teknoparrot_mapping_rules` :199), but they are **DEAD**: at `launchbox.py:1905` `key_rules` is read into a variable, then `generate_mame_config_xml(mappings)` is called at `:1908` **without passing `key_rules`**. (Note a second crack: the import name `generate_mame_config_xml` at `:1898` does not exist in the module — the real function is `generate_mame_config` at `mame_config_generator.py:322` — so that path is dead or throws.)
- **Approach:** build one translator — `controls.json` (canonical physical bindings) × `pattern.key_mapping_rules` → per-emulator config dict — and wire it into **both** the apply path (`controller.py` mapping-apply / `launchbox.py` config generation) **and** the cascade runners. The translator becomes the single producer; each emulator's `CONFIG_WRITERS` entry (`controller_cascade.py:1237`, already has ini/cfg/yaml/xml/toml/json writers) consumes its output.
- **Build on:** `backend/services/emulator_registry.py` (the dead rules — your input), `backend/services/mame_config_generator.py` (`generate_mame_config` + the hardened `write_mame_config_safe`/backup/rollback class at :674-798 — your write/rollback template), `backend/services/controller_cascade.py` (`CONFIG_WRITERS`, `RUNNER_REGISTRY`), and `backend/chuck/mapping.py` (the unwired capability-aware validator the prior audit flagged — wire it here as the pre-write check).
- **Proof:** a round-trip test — feed a known `controls.json`, run the translator for each emulator, and assert the produced config file contains the expected per-emulator bindings (not just that a file was written). This is the assertion that turns the evidence doc's "Works? Yes" from a static trace into a real guarantee.
- **Risk if skipped:** the cabinet's whole value proposition is unrealized; canonical-supersede remains a MAME-only feature behind read-only preview cards.

**C. Real arcade-emulator lanes (FlyCast / Supermodel / Model2 / Demul).**
- **Why it matters:** these are the arcade emulators in the builder's explicit target list; today they have **no cascade lane** (`RUNNER_REGISTRY` at `controller_cascade.py:1229` has only `led/mame/retroarch/dolphin/pcsx2`, and dolphin/pcsx2 are *console*).
- **Approach:** add a `RUNNER_REGISTRY` lane per arcade emulator that calls the translator from item B and writes via the matching `CONFIG_WRITER`. The frontend read-only preview lanes already exist (`FlycastArcadeControllerConfigLane.jsx`, `Model2ControllerConfigLane.jsx`, `SupermodelControllerConfigLane.jsx`, `DemulControllerConfigLane.jsx`) — promote them from preview to apply once the backend lane is real.
- **Build on:** the four existing `*ControllerConfigLane.jsx` files + the mapping-rule builders in `emulator_registry.py`.
- **Risk if skipped:** "every arcade emulator" stays aspirational; the lanes remain honest-but-empty preview cards.

**D. De-stub TeknoParrot.**
- **Why it matters:** it's in the builder's intention list, yet `test_controller_cascade.py:262` asserts `"teknoparrot" not in RUNNER_REGISTRY` — it was *removed*, and the evidence doc unilaterally declares it "permanently dropped," narrowing scope against intention without flagging it as a decision.
- **Approach:** re-introduce a real TeknoParrot lane consuming `_teknoparrot_mapping_rules()` (already written, `emulator_registry.py:199`) via the item-B translator; reconcile the evidence doc and the contradicting test.
- **Risk if skipped:** a target emulator is silently abandoned and the docs disagree with the stated intention.

---

### Recommended sequence

1. **Stage A singleton fix (B-item A).** Nothing downstream is real until a physical press reaches the UI. Cheap, high-certainty, unblocks everything.
2. **The translator (B-item B).** The core of the intention and the prerequisite for C and D. Build it once, wired into apply + cascade, with the round-trip test.
3. **Arcade lanes + TeknoParrot (B-items C, D).** Thin once the translator exists — each lane is registry-entry + writer + promoting an existing preview card.
4. **Finish-V1 safety (i-items 1, 2).** Wire the constitution gate and close the fail-open voice bypass on *all* mutation routes — do this alongside/after the translator so the new write paths are born guarded, not retrofitted.
5. **Honesty cleanup (i-items 3, 4).** Remove the live-served placeholder board, fix README/docstrings, derive `confirmed_by` server-side, reconcile the rolling log and evidence doc.

> **Builder's chosen order (2026-05-28):** do **Finish-V1 safety (i-items 1, 2) first** — close the dead voice-write guarantee before the larger intention work. Implementation plan for that is being drafted separately.

### The single highest-leverage next move

**Build the `controls.json` → per-emulator binding translator and wire it into both the apply path and the cascade — consuming the already-written, currently-dead `key_mapping_rules` in `emulator_registry.py`.** It directly realizes the builder's one-sentence intention ("control panel → EVERY arcade emulator"), it resurrects code that already exists (the rules, the writers, the preview lanes, the hardened MAME writer), and it converts the evidence doc's hollow "Works? Yes" into a provable round-trip. It is gated only by the Stage A press-reaches-UI fix, which is why that comes first.
