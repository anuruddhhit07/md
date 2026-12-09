# Milestone 1 — Planetary Gearset, Integrated Arbor/Sun & Cable-Drum Carrier

**Status:** Saved before adding `RingLockLever` and integrating the `10:1` Timing Cam onto `Base`  
**Fusion 360 Project:** `Storemech` (`mainAssembly/` + `plantergear/`)

## Included Archives
- `Assembly_ringgear.f3d` — Full main assembly (`Base`, `ASSEMBLY_Arbor`, `Planetary_Assembly`, `RingSpacer`, `EndCapbarrel`, `Pawl`, `upperpart` ×2)
- `Planetary_Assembly.f3d` — Standalone `4:1` planetary gearset (`m = 1.25 mm`, `12T` integrated Sun / `3 × 12T` Planets / `36T` Ring / `Planetary_Carrier`)

## Key Design State at This Milestone
- **Integrated Input (`Arbor`)**: `12T`, `m = 1.25 mm` involute sun gear merged directly onto `Arbor`; `14.0 mm` shoulder trimmed to `10.0 mm` OD for `0.50 mm` radial clearance through `Planetary_Ring`'s `11.0 mm` bore.
- **Lockable Ring (`Planetary_Ring`)**: Hollow `56.0 mm` OD internal `36T` gear with **18 symmetric trapezoidal locking notches** (`3.6 → 2.8 mm` wide, `1.6 mm` deep, `2.34 mm` remaining wall).
- **Output Cable Drum (`Planetary_Carrier`)**: `16.0 mm` OD hub extended to `Y = 39.2 mm` (`0.30 mm` clear of right bearing block), with `24.0 mm` OD right flange (`Y = 37.7 → 39.2 mm`) and `1.6 mm` cable tie-off pinhole.
- **Axial Retention (`RingSpacer`)**: Slip-on collar (`10.2 mm` ID × `16.0 mm` OD × `5.5 mm`, `Y = -7.3 → -1.8 mm`) between `ratchetGear` and `Planetary_Ring`.

## Next Milestone
- Design **`RingLockLever`** on the `-X` side of `Planetary_Ring` (engaging the 18 trapezoidal notches).
- Integrate the **`10:1` Timing Cam** driven by `Arbor` onto `Base` to actuate the fork and `RingLockLever`.
