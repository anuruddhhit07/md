# Prototype 1 — 96 mm Face Cam (Saved Baseline)

**Saved file:** `face-cam-96mm.f3d`  
**Printer target:** Bambu Lab 3D printer

## Parameters
| Parameter | Value | Notes |
|---|---:|---|
| Architecture | Closed-groove face cam | Radial translation along +X |
| Fork stroke (`S`) | `5.0 mm` | `x_A = 30.0 mm`, `x_B = 35.0 mm` |
| Motion law | Quintic 3-4-5 | `10u^3 - 15u^4 + 6u^5` |
| Dwell ratio (`D_A : D_B`) | `70 : 30` | `D_A = 201.60°`, `D_B = 86.40°` |
| Transition angles (`α`, `β`) | `36.00°` / `36.00°` | `1.0` input turn each at 10:1 |
| Guide offset (`e`) | `0.0 mm` | Radial follower |
| Cam OD / thickness | `96.0 mm` / `8.0 mm` | `8.0 mm` center bore |
| Groove depth / width | `5.0 mm` / `8.50 mm` | `r_f = 4.0 mm` (`8 mm` roller) + `c = 0.25 mm` |
| Max pressure angle | `24.72°` | `< 30°` target |
| Min radius of curvature | `11.49 mm` | `> 4.25 mm` offset |

## Fusion 360 Assembly
- `TestBase` (grounded, `7.6 mm` pivot pin, `12.5 mm` guide channel)
- `TimingCam` (`CamRotation` Revolute joint about Z)
- `FollowerCarriage` (`FollowerSlide` Slider joint along X)
