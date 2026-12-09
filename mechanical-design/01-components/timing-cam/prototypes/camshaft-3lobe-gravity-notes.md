# Prototype 4 — 3-Lobe Gravity-Return Test Camshaft (Split Pillow-Block Stand)

**Saved file:** `camshaft-3lobe-gravity.f3d`  
**Printer target:** Bambu Lab 3D printer  
**Fasteners:** 4 × M3×12 mm (or M3×16 mm) screws

## Architecture
- **Split Pillow-Block Stand** mated at the camshaft centerline (`z = 30.0 mm`):
  - **`TestStandBase`** (grounded): Base plate + lower bearing pillars with semicircular `14.5 mm` bores and 4 × `2.7 mm` M3 pilot holes (`12 mm` deep at `x = ±13 mm, y = ±36 mm`).
  - **`UpperGuideFrame`**: Upper bearing legs with semicircular `14.5 mm` bores, `8 mm` bolt flanges with 4 × `3.3 mm` M3 clearance holes, and upper guide bar with 3 vertical `8.6 × 8.6 mm` slots (`0.30 mm` clearance per side).
- **`TestCamshaft`**: Single rotating shaft with `14 mm` bearing journals, `20 mm` hand knob, and 3 cam lobes (`R_base = 20.0 mm`, `S = 5.0 mm` → `50.0 mm` peak OD, Quintic 3-4-5, `70:30` dwell ratio).
- **`Follower1`, `Follower2`, `Follower3`**: Vertical gravity-return followers with `R = 4 mm` rounded contact shoes and weighted top heads.

| Lobe | Y Position | Rise (`α`) | Return (`β`) | Dwell A (`D_A`) | Dwell B (`D_B`) |
|---|---|---:|---:|---:|---:|
| `Lobe1_FastRise` (`Follower1`) | `-25 → -15 mm` | `27.0°` | `54.0°` | `195.3°` | `83.7°` |
| `Lobe2_Balanced` (`Follower2`) | `-5 → +5 mm` | `36.0°` | `36.0°` | `201.6°` | `86.4°` |
| `Lobe3_Smooth` (`Follower3`) | `+15 → +25 mm` | `54.0°` | `54.0°` | `176.4°` | `75.6°` |
