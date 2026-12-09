# Prototype 3 — 40 mm OD Minimum Feasible Face Cam

**Saved file:** `face-cam-40mm.f3d`  
**Printer target:** Bambu Lab 3D printer

## Parameters
| Parameter | Value | Notes |
|---|---:|---|
| Architecture | Closed-groove face cam (minimum feasible size for `S = 5.0 mm`) | Radial translation along +X |
| Fork stroke (`S`) | `5.0 mm` | `x_A = 11.25 mm`, `x_B = 16.25 mm` |
| Motion law | Quintic 3-4-5 | `10u^3 - 15u^4 + 6u^5` |
| Dwell ratio (`D_A : D_B`) | `70 : 30` | `D_A = 151.20°` (`4.2` input turns), `D_B = 64.80°` (`1.8` input turns) |
| Transition angles (`α`, `β`) | `72.00°` / `72.00°` | `2.0` input turns each at 10:1 |
| Guide offset (`e`) | `0.0 mm` | Radial follower |
| Cam OD / thickness | `40.0 mm` / `7.0 mm` | `5.0 mm` center bore, `2.0 mm` outer rim wall |
| Groove depth / width | `4.0 mm` / `3.50 mm` | `r_f = 1.5 mm` (`3.0 mm` pin) + `c = 0.25 mm` |
| Max pressure angle | `28.84°` | `< 30°` target |
| Min radius of curvature | `7.59 mm` | `> 1.75 mm` offset |

## Fusion 360 Assembly
- `TestBase` (grounded, `4.6 mm` pivot pin, `8.5 mm` guide channel)
- `TimingCam` (`CamRotation` Revolute joint about Z)
- `FollowerCarriage` (`FollowerSlide` Slider joint along X, `3.0 mm` follower pin + `8.0 mm` slider bar)
