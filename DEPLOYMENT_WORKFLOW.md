# Arcade Assistant — Deployment & Verification Workflow

**Document Version:** 1.0 | **Created:** 2026-03-16
**Purpose:** Knowledge base reference for all future sessions — pre-duplication through basement deployment

---

## Overview

This document defines the full workflow from A-drive code completion through basement deployment on real hardware. It exists so that any future session — regardless of where in the process we are — has complete contextual awareness of the plan, the method, and the current state.

**The core philosophy:** do everything possible in software before touching hardware, so that any failure on real hardware is immediately diagnosable as a hardware problem, not a code mystery.

---

## The Three-Layer Quality Gate

Every change to the Arcade Assistant codebase passes through three verification layers before it is considered proven:

### Layer 1 — Codex (Code Verification)

Surgical, scoped changes verified against source. Codex reads every relevant file, makes targeted fixes, and confirms diffs against the payload contract. Codex does not run the system — it proves the code is correct.

**Codex's constraints:**
- Always READ before writing — audit first, fix second
- Scope is always explicitly defined — DO NOT TOUCH items are as important as the fix items
- Acceptance criteria are always stated — build pass, compile check, diff confirmation
- When runtime verification is environment-blocked, it is flagged for the hardware validation checklist

### Layer 2 — Anti-Gravity (Runtime Verification)

Live functional verification on the actual running system. What Codex proves in source, Anti-Gravity proves in behavior. Anti-Gravity confirms that panels launch, AI responds, hardware responds, and the user experience is what was intended.

**Anti-Gravity's role:**
- Panel-by-panel live confirmation after every Codex fix pass
- Catches runtime failures that source-correct code can still produce (environment issues, dependency gaps, timing problems)
- Reports findings back to Claude for logging and decision-making
- Is the final gate before drive duplication

### Layer 3 — Basement Hardware (Real-World Verification)

Real cabinet, real hardware, real conditions. By the time this layer runs, every software variable has been eliminated. Any failure maps immediately to a hardware variable.

**The basement promise:** If it worked on the A-drive and it doesn't work in the basement, it's hardware. No guessing.

---

## The Agent Architecture

Three agents are in play. Each has a defined role and guardrails.

| Agent | Role | Guardrails |
|-------|------|------------|
| **Claude** | Strategic direction, prompt authoring, audit synthesis, record-keeping, contextual memory | Project knowledge base, conversation history, this document |
| **Codex** | Code implementation, file surgery, diff verification | README, AGENTS.md, CODEX.md — these files stay on the drive until basement deployment is proven |
| **Anti-Gravity** | Runtime verification, live panel testing, environment-level fixes | README, known issues log, checklist items |

**Critical rule:** The MD guardrail files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `CODEX.md`, `ROLLING_LOG.md`, `SESSION_HANDOFF.md`) are **NOT** removed before basement deployment. They exist to keep agents scoped and safe during a period where unexpected failures are expected. They are retired only after real hardware validation is complete and the system is proven.

---

## Pre-Duplication Checklist

### Code Pass (Codex + Claude)

- [x] All 9 panels audited (deep audit, panel by panel)
- [x] All 9 panels fixed (scoped fix pass per audit findings)
- [x] Fleet identity hardened across all panels (`window.AA_DEVICE_ID` guarded pattern)
- [x] Sidebar header encoding fixed (Vicky, Dewey, Wiz — 🎤🗣️, his own, 🕹️🎮)
- [x] Doc sidebar header confirmed correct (🩺 — was never broken)
- [x] Marquee auto-launch disabled (`AA_MARQUEE_ENABLED=0`, `start-aa.bat` line 28)
- [x] Marquee re-enable documented in README (S5 checklist item — PENDING)
- [ ] `py_compile` check — `console.py` (Wiz fix, environment-blocked on dev machine)
- [ ] `py_compile` check — `health.py` (Doc fix, environment-blocked on dev machine)
- [ ] `clean_for_clone.bat` updated to cover dev artifacts not in original script
- [ ] `clean_for_clone.bat` executed — drive in showroom mode

### Runtime Verification Pass (Anti-Gravity + Claude)

Panel-by-panel live confirmation. Each panel is checked for:
- Panel launches without error
- AI chat responds correctly (correct persona, correct provider)
- Hardware detection functions (or fails predictably when hardware absent)
- Key panel-specific features work as intended

| Panel | Verified | Notes |
|-------|----------|-------|
| Dewey | ✅ | Fixed post-session — 2hr live debug, now confirmed working |
| LoRa | ⬜ | |
| Sam | ⬜ | |
| Blinky | ⬜ | |
| Chuck | ⬜ | Known: PacDrive `detected:false` — may need hardware |
| Gunner | ⬜ | |
| Vicky | ⬜ | |
| Wiz | ⬜ | |
| Doc | ⬜ | |

### Outstanding Items for Hardware Validation (Cannot Verify Without Cabinet)

These items cannot be proven on the A-drive. They are not blockers for duplication — they are the expected scope of the basement deployment pass.

- `py_compile` checks for `console.py` and `health.py` (environment-blocked, not code issues)
- Chuck PacDrive detection (`detected:false` — physical board required)
- Marquee content rendering (`AA_MARQUEE_ENABLED=0` — re-enable when ready: S5)
- GPU temperature sensor (requires LibreHardwareMonitor or vendor API)
- Blinky LEDBlinky physical LED chain (predicted hardest nut — legacy exe + AI layer)
- Full audio/voice pipeline on real hardware (Vicky STT, TTS chain)
- Wiz guided mapping apply path on real connected gamepad
- Visual Diff tab wiring (post-duplication fix, Wiz)
- Wiz Auto-Configure All detection path (post-duplication fix)
- Doc hardware tab placeholders (joystick/trackball/CRT are still static)
- Doc chat layout restructure (post-duplication)
- Doc static FPS/latency constants (post-duplication)

---

## Reporting Protocol (The Live Loop)

During both the Anti-Gravity verification pass and basement deployment, Gregory reports findings back to Claude after each panel or significant event. Claude logs the result, notes what's working vs what needs attention, and flags anything that requires a Codex fix before moving forward.

**Why this works:**
- Claude maintains the full picture across sessions via conversation history and project knowledge
- Nothing is forgotten between sessions
- Every failure in the basement maps to a known variable (was this verified on A-drive or not?)
- The context Claude carries into the basement is the same context built during the pre-duplication pass

**How to report:**
After each Anti-Gravity panel verification, drop a brief summary into the Claude session:
- Panel name
- Pass or fail
- What worked / what didn't
- Any error messages or unexpected behavior

Claude will log it, update the verification table, and flag next steps.

---

## Drive Duplication Protocol

**When to duplicate:** After the runtime verification pass is complete (or as complete as possible without hardware) and `clean_for_clone.bat` has been run.

**What `clean_for_clone.bat` does (8 steps):**
1. Strips cabinet identity (`.aa/device_id.txt`, `cabinet_manifest.json`)
2. Wipes runtime state (`.aa/logs/`, `.aa/state/`)
3. Clears profile/score state
4. Removes runtime files (`marquee_current.json`, etc.)
5. Sanitizes `.env` (`DEVICE_NAME` → "Arcade Cabinet", `DEVICE_SERIAL` → "UNPROVISIONED")
6. Wipes and recreates empty `logs/`
7. Removes dev artifacts (`.git`, `.pytest_cache`, caches, `.venv`, `node_modules`, `__pycache__`)
8. Removes temp files

**What it does NOT remove (by design, for basement deployment):**
- Agent guardrail files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `CODEX.md`, `ROLLING_LOG.md`)
- Test scripts at root (useful for hardware debugging)
- MAME config artifacts (may be needed)

**After duplication:**
- The cloned drive gets a new UUID generated for `AA_DEVICE_ID` on first boot
- The basement cabinet registers as a unique entity in Supabase
- The A-drive remains the golden master — **do not modify it after duplication**

---

## Basement Deployment Philosophy

The basement cabinet will have behaviors we don't predict. That's expected and acceptable. The approach:

1. **Audit before assuming** — same methodology used on the A-drive. Don't assume something works or doesn't work. Look at what's actually happening.
2. **Panel by panel** — same order, same process. LoRa first (she drives everything), then work through the stack.
3. **Report back to Claude** — every finding goes into the session. Claude builds the picture in real time.
4. **Hardware failures are hardware failures** — if it was verified on the A-drive and it breaks in the basement, it's a hardware variable. Narrow it from there.
5. **Blinky last** — LEDBlinky is the predicted hardest integration. Legacy 20-year-old executable + AI dynamic control layer. Approach it with patience and full audit context before touching anything.

---

## Known Post-Duplication Backlog

These items are intentionally deferred. They are not regressions — they are known scope for after the basement proves the core system.

- **Wiz:** Visual Diff tab wiring
- **Wiz:** Auto-Configure All detection path
- **Wiz:** Guided mapping visual highlight for unmapped buttons
- **Doc:** Chat layout restructure (overlay → in-flow)
- **Doc:** Hardware placeholder replacement
- **Doc:** Static FPS/latency/frame consistency → real telemetry
- **Doc:** GPU temperature (LibreHardwareMonitor integration)
- **Doc:** Orphaned file cleanup (`SystemHealth.jsx`, `DocVoiceControls.jsx`, `doc-mic.png`)
- **Dewey:** Dynamic LaunchBox-driven trivia (static templates still in place)
- **Marquee:** Re-enable (`AA_MARQUEE_ENABLED=1`) and test content pipeline
- **Content Display Manager:** GUI toggle for marquee enable/disable
- **Blinky:** Calibration wizard physical button press wiring
- **Chuck:** Mapping UI-to-API wiring for `wizard_mapping.py`
- **Sam:** Automated tournament match result sync
- **Vicky:** Wake word detection and STT skeleton completion
- **All panels:** Runtime `py_compile` verification when environment allows

---

## The Bottom Line

This is not a sprint to the finish line. It is a methodical, documented, verified progression from working software to working hardware. Every hour spent verifying before duplication is an hour not spent debugging in the basement. Every failure that gets caught in the software pass is a failure that doesn't become a mystery on real hardware.

**The goal is a cabinet that an owner can glance at, see that Doc says it's healthy, and walk away with confidence.** Everything in this workflow is in service of that moment.

---

> *This document should be updated after each major milestone: completion of the runtime verification pass, drive duplication, and basement deployment.*
