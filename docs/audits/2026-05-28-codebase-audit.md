# Arcade Assistant — Codebase Health Audit
**Date**: 2026-05-28
**Auditor**: Claude Code
**Overall Score**: 6.1 / 10
**Status**: BASELINE — First audit, no trend data yet

---

## Scorecard

| # | Dimension | Score | Trend | Notes |
|---|-----------|:-----:|:-----:|-------|
| 1 | Structure & Organization | — | — | Backend routers growing into monoliths |
| 2 | Human Readability | — | — | — |
| 3 | Duplication Viability | — | — | Hardcoded `A:\` in install_mame_plugin.py blocks cartridge test |
| 4 | Dead Code & Tech Debt | — | — | 16 orphaned marquee endpoints, stale root-level files |
| 5 | Consistency & Patterns | — | — | — |
| 6 | Test Coverage & Testability | — | — | — |
| 7 | Security & Secrets | — | — | `.env` gitignored ✅ but travels with golden drive |
| 8 | Documentation & Discoverability | — | — | — |

> **Note**: Individual dimension scores were not broken out in Claude Code's summary.
> Next audit MUST include per-dimension 1-10 scores for trend tracking.

---

## Critical Findings

### 🔴 Critical — Hardcoded `A:\` Path
- **File**: `backend/scripts/install_mame_plugin.py` (lines 21-24)
- **Issue**: Hardcoded `A:\` instead of `AA_DRIVE_ROOT`
- **Impact**: Only thing blocking the Arcade Cartridge duplication test
- **Fix**: Replace with `os.getenv('AA_DRIVE_ROOT')` per ARCHITECTURE.md

### 🔴 Critical — ConsoleWizardPanel Monolith
- **File**: `frontend/src/panels/console-wizard/ConsoleWizardPanel.jsx`
- **Size**: 270 KB / 7,172 lines (grew 3.5× past audit-prompt baseline of 78 KB)
- **Impact**: Unmaintainable, high merge-conflict risk, impossible to test in isolation
- **Fix**: Aggressive component extraction (wizard steps, sub-panels)

### 🟡 High — Backend Router Monoliths
- **File**: `backend/routers/launchbox.py` — 188 KB (was 157 KB at prompt time, +31 KB)
- **File**: `backend/routers/scorekeeper.py` — 165 KB (was 132 KB at prompt time, +33 KB)
- **Impact**: Growing ~30 KB between measurements. Will cross 200 KB soon.
- **Fix**: Set 200 KB hard cap. Extract route groups into sub-routers.

---

## Surprises & Verifications

| Finding | Status |
|---------|--------|
| `__pycache__/` committed to repo | ❌ FALSE — verified clean |
| `.env` in .gitignore | ✅ Confirmed safe |
| `.env` travels with golden drive copy | ⚠️ Worth reviewing before distribution |
| 16 orphaned marquee endpoints | ⚠️ May serve external consumers (Pixelcade, Third-Screen) — verify before deleting |
| 5 stale sibling copies of codebase at repo root (`W:\`) | ⚠️ Navigation hazard for humans and AI agents |

---

## Regression Watch List (Track in Next Audit)

| Item | Baseline Value | Watch For |
|------|---------------|-----------|
| ConsoleWizardPanel.jsx size | 270 KB / 7,172 lines | Any further growth = 🚨 |
| launchbox.py router size | 188 KB | Approaching 200 KB cap |
| scorekeeper.py router size | 165 KB | Approaching 200 KB cap |
| `_kit` orphan utilities | `ActionEnvelope.ts`, `ApplyBar.tsx` unwired | Wired up or removed? |
| Test coverage ratio | Unknown (not measured) | Must establish baseline |
| Hardcoded `A:\` count | 1 known (install_mame_plugin.py) | Must reach 0 |
| Orphaned marquee endpoints | 16 of 20 | Verified needed or deleted? |

---

## Next Audit Instructions

Add this preamble to the master prompt:

```
PREVIOUS AUDIT: Read docs/audits/2026-05-28-codebase-audit.md as the baseline.
For every dimension, provide a 1-10 score and indicate ⬆️/⬇️/➡️ trend.
Flag any regressions with 🚨 and explain what changed.
Compare file sizes for: ConsoleWizardPanel.jsx, launchbox.py, scorekeeper.py.
Check if _kit orphans (ActionEnvelope.ts, ApplyBar.tsx) have been resolved.
Report test coverage ratio if measurable.
```
