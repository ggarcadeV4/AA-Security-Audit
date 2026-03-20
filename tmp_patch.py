"""Patch launcher.py — Attempt 2: NES core path fix + SNES AHK wrapper detection."""

FILE = r"A:\Arcade Assistant Local\backend\services\launcher.py"

with open(FILE, "r", encoding="utf-8") as f:
    content = f.read()

# Normalize for matching
content = content.replace('\r\n', '\n')

OLD_BLOCK = '''            # ----- Gun platform direct-launch fallback -----
            # If gun_exe_override was set but no adapter resolved an exe,
            # build the command directly from the gun emulator + ROM path.
            if gun_exe_override:
                rom_path = self._resolve_rom_path(game)
                gun_exe = str(gun_exe_override)
                gun_cwd = str(gun_exe_override.parent)
                gun_args: list = []
                # RetroArch-based guns need -L core + ROM
                if "retroarch" in gun_exe.lower():
                    if gun_core_override:
                        cores_dir = gun_exe_override.parent / "cores"
                        # Try common core filename patterns
                        for suffix in ["_libretro.dll", ".dll"]:
                            candidate = cores_dir / f"{gun_core_override}{suffix}"
                            if candidate.exists():
                                gun_args = ["-L", str(candidate), str(rom_path)]
                                break
                        if not gun_args:
                            # Fallback: just pass core name and let RetroArch resolve
                            gun_args = ["-L", gun_core_override, str(rom_path)]
                    else:
                        gun_args = [str(rom_path)]
                else:
                    # Non-RetroArch gun emulators (PCSX2, Dolphin, etc.)
                    gun_args = [str(rom_path)]
                logger.info("[DIRECT] Gun platform direct-launch: exe=%s, args=%s, cwd=%s", gun_exe, gun_args, gun_cwd)
                full_cmd = [gun_exe, *[str(a) for a in gun_args]]
                win_cmd = _convert_wsl_paths_for_windows(full_cmd)
                if dry_run_enabled():
                    return {"success": True, "command": " ".join(win_cmd), "message": "dry-run (gun)"}
                trap_result = self._launch_with_stderr_trap(win_cmd, cwd=gun_cwd)
                if trap_result["success"]:
                    logger.info("[DIRECT] Gun platform launch SUCCESS: %s", " ".join(win_cmd))
                    result = {"success": True, "command": " ".join(win_cmd)}
                    if trap_result.get("pid"):
                        result["pid"] = trap_result["pid"]
                    return result
                else:
                    logger.warning("[DIRECT] Gun platform launch FAILED (code %s)", trap_result.get(\'return_code\'))
                    return {
                        "success": False,
                        "command": " ".join(win_cmd),
                        "stderr_trap": trap_result,
                    }'''

NEW_BLOCK = '''            # ----- Gun platform direct-launch fallback -----
            # If gun_exe_override was set but no adapter resolved an exe,
            # build the command directly from the gun emulator + ROM path.
            # Also handles .ahk wrapper scripts via AutoHotkey.
            if gun_exe_override:
                app_path = str(getattr(game, 'application_path', '') or '')
                # Resolve relative paths against LaunchBox root
                if app_path.startswith('..'):
                    app_path = str((Path(r"A:\\LaunchBox") / app_path).resolve())

                # --- AHK wrapper detection (SNES Gun Games, etc.) ---
                if app_path.lower().endswith('.ahk') and is_gun_platform:
                    ahk_exe = Path(r"A:\\Gun Build\\Tools\\Teknoparrot Auto Xinput\\AutoHotkeyU32.exe")
                    if ahk_exe.exists():
                        gun_exe = str(ahk_exe)
                        gun_args = [app_path]
                        gun_cwd = str(ahk_exe.parent)
                        logger.info("[Launcher] Gun AHK wrapper: %s -> %s %s",
                                    raw_platform, gun_exe, app_path)
                    else:
                        logger.error("[Launcher] AutoHotkey not found for gun AHK game: %s", app_path)
                        raise FileNotFoundError(f"AutoHotkey not found for gun AHK: {app_path}")
                else:
                    # --- Standard gun emulator launch ---
                    rom_path = self._resolve_rom_path(game)
                    gun_exe = str(gun_exe_override)
                    gun_cwd = str(gun_exe_override.parent)
                    gun_args: list = []

                    # NES Gun Games: hard-wire nestopia core (mesen_libretro.dll not on disk)
                    if raw_platform == 'nes gun games' and "retroarch" in gun_exe.lower():
                        nes_core = gun_exe_override.parent / "cores" / "nestopia_libretro.dll"
                        if nes_core.exists():
                            gun_args = ["-L", str(nes_core), str(rom_path)]
                            logger.info("[Launcher] NES Gun: using nestopia core at %s", nes_core)
                        else:
                            # Try fceumm as secondary NES core
                            fceumm = gun_exe_override.parent / "cores" / "fceumm_libretro.dll"
                            if fceumm.exists():
                                gun_args = ["-L", str(fceumm), str(rom_path)]
                                logger.info("[Launcher] NES Gun: using fceumm core at %s", fceumm)
                            else:
                                logger.error("[Launcher] No NES core found for Gun Build RetroArch")
                                gun_args = [str(rom_path)]
                    # Other RetroArch-based guns: resolve core from cores/ directory
                    elif "retroarch" in gun_exe.lower():
                        if gun_core_override:
                            cores_dir = gun_exe_override.parent / "cores"
                            for suffix in ["_libretro.dll", ".dll"]:
                                candidate = cores_dir / f"{gun_core_override}{suffix}"
                                if candidate.exists():
                                    gun_args = ["-L", str(candidate), str(rom_path)]
                                    break
                            if not gun_args:
                                gun_args = ["-L", gun_core_override, str(rom_path)]
                        else:
                            gun_args = [str(rom_path)]
                    else:
                        # Non-RetroArch gun emulators (PCSX2, Dolphin, etc.)
                        gun_args = [str(rom_path)]

                logger.info("[DIRECT] Gun platform direct-launch: exe=%s, args=%s, cwd=%s", gun_exe, gun_args, gun_cwd)
                full_cmd = [gun_exe, *[str(a) for a in gun_args]]
                win_cmd = _convert_wsl_paths_for_windows(full_cmd)
                if dry_run_enabled():
                    return {"success": True, "command": " ".join(win_cmd), "message": "dry-run (gun)"}
                trap_result = self._launch_with_stderr_trap(win_cmd, cwd=gun_cwd)
                if trap_result["success"]:
                    logger.info("[DIRECT] Gun platform launch SUCCESS: %s", " ".join(win_cmd))
                    result = {"success": True, "command": " ".join(win_cmd)}
                    if trap_result.get("pid"):
                        result["pid"] = trap_result["pid"]
                    return result
                else:
                    logger.warning("[DIRECT] Gun platform launch FAILED (code %s)", trap_result.get('return_code'))
                    return {
                        "success": False,
                        "command": " ".join(win_cmd),
                        "stderr_trap": trap_result,
                    }'''

if OLD_BLOCK in content:
    content = content.replace(OLD_BLOCK, NEW_BLOCK, 1)
    with open(FILE, "w", encoding="utf-8", newline='') as f:
        f.write(content)
    print("SUCCESS: Gun fallback block replaced with NES core fix + AHK detection.")
else:
    print("FAILED: Could not find old block. Dumping lines 1473-1520...")
    lines = content.split('\n')
    for i in range(1472, min(1520, len(lines))):
        print(f"  L{i+1}: {repr(lines[i])}")
