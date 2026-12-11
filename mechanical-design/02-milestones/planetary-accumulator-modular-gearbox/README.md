# Planetary Mechanical Energy Accumulator — Modular 10:1 Cam-Actuated TestBed

This milestone documents the 3D-printable **Planetary Mechanical Energy Accumulator** mounted on a **split-cap TestBed** with a **bolt-on modular `CamGearbox_10_1`** that automatically locks and unlocks the output ring flange every 10 input turns (**80% locked / 20% unlocked**).

## Milestone Files

- [PlanetaryAccumulator_TestBed_ModularGearbox.f3d](PlanetaryAccumulator_TestBed_ModularGearbox.f3d) — Self-contained Fusion 360 archive
- [PlanetaryAccumulator_TestBed_ModularGearbox.step](PlanetaryAccumulator_TestBed_ModularGearbox.step) — Full assembly STEP for Bambu Studio / CAD

---

## 1. System Architecture

The assembly (`PlanetaryAccumulator_TestBed_Assembly`) is organized into three modular groups:

### A. `PlanetaryAccumulator_Assembly` (Coaxial Planetary Core, `m = 1.0 mm`, `20°` PA)

| Member | Component | Key Specifications |
| :--- | :--- | :--- |
| **Member A (Input)** | `SunInputShaft` | `15T` Sun gear (`Z = 0 → 10 mm`), `Ø 7.9 mm` solid shaft (`Z = -40 → +75 mm`), left input keyway (`Z = -38 → -28 mm`), and integral `14T` (`m = 0.8 mm`) cam-drive pinion (`Z = 52 → 58 mm`) |
| **Member C (Storage)** | `PlanetCarrier` + `SpiralSpring` | `Ø 36.0 mm` carrier plate with 3× `Ø 4.6 mm` pins (`R_c = 13.5 mm`, `120°` apart) + `Ø 18.0 mm` hub; `7.0 mm` wide `SpiralSpring` (`1.6 mm` blade, `2.25` turns) keyed into the carrier hub |
| **Planets (×3)** | `PlanetGear` | `12T` (`PCD = 12.0 mm`, `OD = 14.0 mm`, `10.0 mm` wide, `Ø 5.0 mm` bore) |
| **Member B (Output)** | `RingOutputFlange_v2` | `39T` internal ring gear (`OD = 48.0 mm`, `Z = -0.5 → 11.0 mm`), supporting drum (`Z = 11.0 → 14.5 mm`), hollow output sleeve (`OD = 22.0 mm`, `ID = 16.2 mm`, `Z = 14.5 → 36.0 mm`), and `Ø 38.0 mm` integral flange (`Z = 31.0 → 36.0 mm`) with **12× trapezoidal locking grooves** (`30°` spacing, `1.2 mm` deep), 4× M3 holes (`PCD = 30.0 mm`), and **Point A** (`R = 2.0 mm` hemispherical groove) |
| **Coaxial Bearings (×2)** | `CoaxialBearing_688` | `8 × 16 × 5 mm` (`688ZZ` or printable bushing) seated inside the hollow sleeve (`Z = 16.5 → 21.5 mm` and `Z = 29.5 → 34.5 mm`) |

### B. `CamGearbox_10_1` (Modular Bolt-On 10:1 Reduction, `m = 0.8 mm`, `20°` PA)

- **`Acc_CompoundGear_28T_10T`** at `(X = 12.151 mm, Y = 11.601 mm)`: `28T` stage (`Z = 52.0 → 58.0 mm`, meshes with `SunInputShaft`'s `14T` pinion at `C_1 = 16.80 mm`) + `10T` stage (`Z = 45.0 → 51.0 mm`), `Ø 5.2 mm` bore.
- **`Acc_CamGear_50T`** at `(X = 26.0 mm, Y = -8.0 mm)`: `50T` stage (`Z = 45.0 → 51.0 mm`, meshes with `10T` at `C_2 = 24.00 mm`) + **80:20 Quintic Radial Cam** (`Z = 39.5 → 44.5 mm`, `R_low = 14.0 mm` over `288°`, `R_high = 17.0 mm` over `72°`), `Ø 5.2 mm` bore.
- **`CamGearbox_Housing`**: Back wall (`Z = 58.5 → 64.5 mm`), 2× full-length `Ø 4.9 mm` shaft pins (`Z = 58.5 → 37.0 mm`), 1× top tie standoff at `(33.0, +16.0 mm)`, and a `4.0 mm` mounting foot with 2× `Ø 3.2 mm` M3 holes.
- **`CamGearbox_FrontPlate`**: Front support plate (`Z = 36.8 → 39.2 mm`) with `Ø 5.2 mm` shaft bores and its own `4.0 mm` mounting foot with 2× `Ø 3.2 mm` M3 holes.

### C. `TestBed_Base`, `TestBed_BearingCap` (×2), & `SquareGuide`

- **`TestBed_Base`**: Baseplate (`X: -32.0 → +50.0 mm`, `Z: -32.0 → +77.0 mm`, `Y: -36.0 → -30.0 mm`) with 4× M4 corner holes, two split `Ø 8.2 mm` bearing towers (`Z = -24.0 → -16.0 mm` and `Z = +61.0 → +69.0 mm`), and a **`16.0 × 16.0 mm`** square guider sleeve (`X: -8.0 → +8.0 mm`, `Z: 25.5 → 41.5 mm`, `Y: -30.0 → -21.5 mm`) with an **`11.4 × 11.4 mm`** pocket, a **`2.0 mm` integral bottom floor** (`Y = -36.0 → -34.0 mm`), and a `5.4 mm` wide `+Z` side slot.
- **`SquareGuide`**: `11.0 × 11.0 mm` sliding plunger (`Y = -27.0 → -19.2 mm`) with a `5.0 mm` trapezoidal locking tooth (`Y = -19.2 → -17.95 mm`) and a `CamFollowerArm` extending out to `X = +36.0 mm` (`Z_world = 42.0 → 45.0 mm`, `Y = -26.5 → -22.5 mm`) with `R = 2.0 mm` tip and `R = 0.8 mm` top-edge fillets.

---

## 2. How It Works (10-Turn Cycle)

1. **Energy Accumulation — Ring Locked (Turns 0–8, `288°` / 80% of Cam Cycle)**
   - The `Acc_CamGear_50T` cam is in its **`R_low = 14.0 mm`** low-dwell sector (`0.5 mm` clear above `SquareGuide`'s `CamFollowerArm` at `Y = -22.5 mm`).
   - A `10.0 mm` OD compression spring seated on `TestBed_Base`'s `2.0 mm` bottom floor pushes `SquareGuide` **UP** (`Y = -27.0 → -17.95 mm`, `7.0 mm` spring space), engaging its trapezoidal tooth inside `RingOutputFlange_v2`'s 6 o'clock flange groove.
   - With `RingOutputFlange_v2` (Member B) held stationary, turning `SunInputShaft` (Member A) drives the three `PlanetGear`s and winds `PlanetCarrier` + `SpiralSpring` (Member C) to store mechanical energy.

2. **Energy Release — Ring Unlocked (Turns 8–10, `72°` / 20% of Cam Cycle)**
   - `SunInputShaft`'s `14T` pinion drives `Acc_CompoundGear_28T_10T` (`28/14 = 2:1`) and `Acc_CamGear_50T` (`50/10 = 5:1`) for a **`10:1` total reduction**.
   - Over the `72°` raised lobe (`24°` quintic rise, `24°` high dwell at `R_high = 17.0 mm`, `24°` quintic return), the cam pushes `SquareGuide`'s `CamFollowerArm` **DOWN by `2.5 mm`** (`Y = -20.45 mm`, `1.45 mm` clear below the `Y = -19.0 mm` flange rim), compressing the `10 mm` spring to `4.5 mm`.
   - `RingOutputFlange_v2` (Member B) is released and delivers output rotation through its flanged hollow sleeve.

3. **Re-Lock**
   - Once the `72°` lobe passes, the cam returns to `R_low = 14.0 mm` and the spring pushes `SquareGuide` back up into the next `30°`-spaced trapezoidal groove on `RingOutputFlange_v2`.

---

## 3. Modular Gearbox Mounting Interface (For Future Ratios)

To swap in another gear ratio (e.g., 5:1 or 20:1) without modifying `TestBed_Base`, `PlanetaryAccumulator_Assembly`, or `SquareGuide`, keep these datums fixed:

- **Baseplate M3 Pilot Holes on `TestBed_Base`** (`Y = -30.0 mm`, `Ø 2.6 mm`, `5.5 mm` deep):
  - Back plate: `(X = 20.0, Z = 55.0 mm)` and `(X = 44.0, Z = 55.0 mm)`
  - Front plate: `(X = 22.0, Z = 33.0 mm)` and `(X = 44.0, Z = 33.0 mm)`
- **Input Pinion Datum**: `SunInputShaft` at `(X = 0.0, Y = 0.0, Z = 52.0 → 58.0 mm)` (`14T`, `m = 0.8 mm`).
- **Cam Output Datum**: `SquareGuide`'s `CamFollowerArm` top contact surface at `Y = -22.5 mm`, `Z = 39.5 → 44.5 mm`, `X = 2.5 → 36.0 mm`.

---

## 4. Hardware & 3D-Printing Notes

- **Fasteners**:
  - `TestBed_BearingCap` (×2): 4× M3 screws (`Ø 3.2 mm` cap clearance, `Ø 2.6 mm` base pilot).
  - `CamGearbox_10_1` to `TestBed_Base`: 4× M3 screws (vertical unobstructed access).
  - `CamGearbox_FrontPlate` top tie standoff: 1× M3 screw.
  - Baseplate mounting: 4× M4 screws (`Ø 4.4 mm` corner holes).
- **Compression Spring**: `10.0 mm` OD (`~7.0 mm` installed height, compresses to `4.5 mm` when unlocked).
- **Coaxial Bearings**: 2× `688ZZ` (`8 × 16 × 5 mm`) or printed bushings.
