# Prototype 2 — 20 mm OD Barrel Cam

**Saved file:** `barrel-cam-20mm.f3d`  
**Printer target:** Bambu Lab 3D printer

## Parameters
| Parameter | Value | Notes |
|---|---:|---|
| Architecture | Closed-groove barrel (cylindrical) cam | Axial translation along +Z |
| Fork stroke (`S`) | `5.0 mm` | `z_A = 6.5 mm`, `z_B = 11.5 mm` |
| Motion law | Quintic 3-4-5 | `10u^3 - 15u^4 + 6u^5` |
| Dwell ratio (`D_A : D_B`) | `70 : 30` | `D_A = 100.80°` (`2.8` input turns), `D_B = 43.20°` (`1.2` input turns) |
| Transition angles (`α`, `β`) | `108.00°` / `108.00°` | `3.0` input turns each at 10:1 |
| Cam OD / height | `20.0 mm` / `18.0 mm` | `5.0 mm` center bore |
| Groove depth / width | `3.0 mm` / `3.50 mm` | `r_f = 1.5 mm` (`3.0 mm` pin) + `c = 0.25 mm` |
| Max pressure angle | `26.44°` | `< 30°` target |
| Min radius of curvature | `12.31 mm` | `> 1.75 mm` offset |

## Fusion 360 Assembly
- `TestBase` (grounded, `4.6 mm` pivot pin, `8.5 mm` vertical guide channel)
- `TimingCam` (`CamRotation` Revolute joint about Z)
- `FollowerCarriage` (`FollowerSlide` Slider joint along Z, `3.0 mm` follower pin + `8.0 mm` slider block)
