# Codebase Health Audits

This directory contains recurring health audit reports for the Arcade Assistant codebase.

## Naming Convention

```
YYYY-MM-DD-codebase-audit.md
```

## How It Works

1. A standardized audit prompt is given to Claude Code (read-only scan)
2. Claude Code produces a scored report across 8 dimensions
3. Each subsequent audit compares against the previous scorecard
4. Regressions are flagged with 🚨 markers

## Dimensions Tracked

| # | Dimension |
|---|-----------|
| 1 | Structure & Organization |
| 2 | Human Readability |
| 3 | Duplication Viability |
| 4 | Dead Code & Tech Debt |
| 5 | Consistency & Patterns |
| 6 | Test Coverage & Testability |
| 7 | Security & Secrets |
| 8 | Documentation & Discoverability |

## Audit Cadence

- After every major panel completion
- Before any deploy to a second cabinet
- Monthly minimum during quiet periods
