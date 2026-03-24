# Arcade Drive Manager — Application Spec

> **Created:** 2026-03-22 | **Status:** Pre-Development Brainstorm  
> **Context:** Born from a real-world session where USB cloning took 50+ hours. Robocopy with multi-threading proved 3x faster and file-level copying skips empty space.

---

## Problem Statement

Cloning arcade cabinet drives (3-4 TB) for production deployment is painful:
- Third-party GUI tools (AOMEI) are confusing and slow
- USB-to-SATA adapters bottleneck at ~16 MB/s (USB 2.0)
- Sector-level clones copy empty space unnecessarily
- No arcade-aware validation — you don't know if the clone actually works
- No way to push incremental updates after initial deployment

## Proven Solution (Validated 2026-03-22)

`robocopy /MIR /MT:16` achieved **~50 MB/s** (3x faster than AOMEI) by:
- Copying only actual files (skipping 736 GB empty space on a 3.64 TB drive)
- Using 16 parallel threads
- Running file-level, not sector-level (no sector size mismatch issues)

---

## Architecture Decision

### Where It Lives
| Layer | Tool | Purpose |
|---|---|---|
| **Local operations** | Arcade Assistant (AI-Hub Dashboard) | Clone, backup, sync, drive health |
| **Fleet operations** | Fleet Console | Deploy images to remote cabinets, track versions |
| **Shared data** | Supabase | Image version registry, deployment history |

### Tech Stack
- **Backend:** PowerShell / Node.js (robocopy orchestration, disk management APIs)
- **Frontend:** React panel inside Arcade Assistant dashboard
- **Engine:** `robocopy /MIR /MT:16` for file-level ops, Windows Disk Management APIs for partition info

---

## Core Features

### 1. Drive Manager Panel (Arcade Assistant)
- **Drive Discovery:** Auto-detect connected drives, show name/size/bus type/health
- **Connection Advisor:** Flag USB 2.0 bottlenecks, recommend SATA when possible
- **Speed Estimation:** Real-time throughput display with accurate ETA

### 2. Golden Image Management
- **Create Golden Image:** One-click snapshot of a perfected drive to a fast internal disk
- **Clean Image:** Strip dev files (.md, logs, session handoffs) before production
- **Version Tracking:** Tag images with version numbers, stored in Supabase

### 3. Clone / Backup Operations
- **Full Mirror:** robocopy /MIR with progress UI, multi-threading
- **Differential Sync:** After first clone, only push changes (minutes vs hours)
- **Parallel Operations:** Clone to one drive while backing up to another
- **Resume Support:** Robocopy is inherently resumable — surface this in the UI

### 4. Post-Copy Verification
- **File Count Comparison:** Source vs target
- **Size Validation:** Total bytes match
- **Arcade-Aware Checks:** Verify game folders, emulator binaries, config files exist
- **Spot-Check Hashing:** Random sample of files for integrity

### 5. Fleet Deployment (Fleet Console Integration)
- **Deploy Image to Cabinet:** Push golden image to a specific cabinet over the network
- **Track Versions per Cabinet:** Know which image version each cabinet is running
- **OTA Updates:** Differential sync to deployed cabinets

---

## Drive Hierarchy (Production Workflow)

```
┌─────────────────────┐
│   A: Original Build  │  ← "Vault" — never modify, get-out-of-jail-free
│   (USB, kept aside)  │
└────────┬────────────┘
         │ robocopy /MIR
         ▼
┌─────────────────────┐
│  W: Golden Master    │  ← Internal NAS, fast access, cleaned for production
│  (NAS Server Pool)   │
└────────┬────────────┘
         │ robocopy /MIR (fast, internal)
         ▼
┌─────────────────────┐
│  Target Drive(s)     │  ← Plugged in, cloned from W:, shipped to cabinets
│  (USB or SATA)       │
└─────────────────────┘
```

## Lessons Learned (2026-03-22 Session)

1. **USB 2.0 is a silent killer** — drives can connect to USB 3.0 ports but still run at 2.0 speed if the adapter/cable is 2.0
2. **Sector-level clones are wasteful** — file-level copy skips empty space (saved 736 GB / ~12 hours)
3. **Multi-threading matters** — `/MT:16` gave 3x speedup over single-threaded clone
4. **Sector size mismatches block cloning tools** — robocopy sidesteps this entirely
5. **SATA > USB, always** — 500 MB/s vs 16 MB/s. Worth opening the case for.
6. **AOMEI went from 50% in 30 min to 2% in 3 hours** — likely hit large files or fragmentation. Robocopy handles this better with threading.

---

## UI Mockup Priorities

- [ ] Drive selection (visual, not disk numbers — show labels and sizes)
- [ ] Real-time speed + ETA progress bar
- [ ] One-click "Create Golden Image"
- [ ] One-click "Clone to Drive"
- [ ] Differential sync button
- [ ] Post-clone verification report
- [ ] Connection quality indicator (USB 2.0 ⚠️ / USB 3.0 ✅ / SATA ✅✅)

---

## Next Steps

1. User to create Claude Code project file with this spec
2. Design UI mockups for the Drive Manager panel
3. Build Phase 1: Drive discovery + clone with progress UI
4. Build Phase 2: Golden image management + cleanup tools
5. Build Phase 3: Differential sync + fleet deployment
