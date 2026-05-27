# Panel Status Matrix

> **Purpose**: Living document tracking the completion status of every Arcade Assistant panel.
> **Last Updated**: 2026-05-27

---

## Panel Overview

| # | Panel | Persona | Backend | Frontend | Prompts | Knowledge | Tests | Overall | Notes |
|---|-------|---------|---------|----------|---------|-----------|-------|---------|-------|
| 1 | **LED Blinky** | Blinky | ✅ | ✅ | ✅ | ✅ | ✅ | **REFERENCE** | Gold standard pattern. All new panels must follow this. |
| 2 | **Controller Chuck** | Chuck | ✅ | ⚠️ | ✅ | ✅ | ✅ | **~95%** | UI needs alignment to LED Blinky pattern. Write support for 6 arcade emulators complete. |
| 3 | **Console Wizard** | Wiz | ✅ | ⚠️ | ✅ | ✅ | ✅ | **~90%** | UI alignment needed. Write support for 11 console emulators. Auto-configure system built (4 commits). |
| 4 | **Light Guns** | Gunner | ⚠️ | 🔴 | ⚠️ | ⚠️ | ❌ | **~30%** | Earliest stage. Sinden/Gun4IR calibration. Gun Build path at A:\Gun Build\. |
| 5 | **LaunchBox LoRa** | LoRa | ✅ | ✅ | ✅ | ✅ | ✅ | **WORKING** | Game library management. Performance refactored. Plugin architecture documented. |
| 6 | **Dewey News** | Dewey | ✅ | ✅ | ✅ | ✅ | ⚠️ | **WORKING** | News chat, TTS voice, push-to-talk. Migrated from Anthropic to Gemini. |
| 7 | **System Health** | Doc | ✅ | ✅ | ✅ | ⚠️ | ⚠️ | **WORKING** | CPU/memory telemetry, docContextAssembler, diagnostic mode toggle. |
| 8 | **ScoreKeeper** | Sam | ✅ | ✅ | ✅ | ✅ | ✅ | **WORKING** | Score tracking pipeline, 6 fixes applied, atomic file writes. |
| 9 | **Voice** | Vicky | ✅ | ⚠️ | ✅ | ⚠️ | ⚠️ | **~85%** | Voice control core. ElevenLabs integration. |
| 10 | **Marquee** | — | ✅ | ✅ | — | — | ⚠️ | **WORKING** | Marquee display, 36K line script. |
| 11 | **Diagnostics** | — | — | 🔴 | — | — | ❌ | **DEV TOOL** | 1 file. Development/debugging panel. |

---

## Legend

| Symbol | Meaning |
|--------|---------|
| ✅ | Complete and verified |
| ⚠️ | Partially complete / needs work |
| 🔴 | Minimal / early stage |
| ❌ | Not started |
| — | Not applicable |

---

## Reference Pattern: LED Blinky

All panels must follow the LED Blinky architecture:

```
Panel Structure:
├── LEDBlinkyPanelNew.jsx     ← Main panel component
├── useBlinkyChat.js          ← Chat hook (Gemini routing)
└── [shared sidebar]          ← Click-toggle, inline drawer
```

**Key patterns**:
- Click-toggle interaction model
- Inline drawer for expanded content
- Gemini routing via edge function
- Context assembler for AI chat

---

## Priority Alignment Queue

1. **Light Guns (Gunner)** — Lowest completion. Needs backend router, frontend panel, prompts.
2. **Controller Chuck UI** — Backend done. UI needs LED Blinky pattern alignment.
3. **Console Wizard UI** — Backend done. Same UI alignment need.
4. **Voice (Vicky)** — Needs knowledge files and test coverage.
5. **System Health (Doc)** — Needs real FPS/latency/display data hooks.

---

## File Counts by Panel

| Panel | Files | Key Files |
|-------|-------|-----------|
| console-wizard | 15 | ConsoleWizardPanel.jsx, DashboardTab.jsx, AutoConfigureSection.jsx |
| controller | 22 | ControllerChuckPanel.jsx, 8 lane JSX components |
| dewey | 14 | DeweyPanel.jsx, useNewsChat.js |
| diagnostics | 1 | — |
| launchbox | 12 | LaunchBoxPanel.jsx |
| led-blinky | 3 | LEDBlinkyPanelNew.jsx, useBlinkyChat.js |
| lightguns | 2 | LightGunsPanel.jsx |
| marquee | 4 | marquee_display.py |
| scorekeeper | 4 | — |
| system-health | 4 | SystemHealthPanel.jsx, docContextAssembler.js |
| voice | 3 | — |
