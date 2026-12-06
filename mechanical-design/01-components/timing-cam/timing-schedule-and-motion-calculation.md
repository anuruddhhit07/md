# Stage 3 — Timing Schedule and Cam Motion Calculation

**Document:** Timing Schedule and Cam Motion Calculation — Stage 3  
**Revision:** 0.1  
**Status:** Calculation basis — transition angles and physical inputs remain TBD  
**Parent:** [Stage 2 Timing Cam and Follower Engineering Plan](timing-cam-follower-design-plan.md)  
**Requirements:** [Mechanism Requirements](../../00-requirements/mechanism-requirements.md)  
**Parameter register:** [Design Parameters](../../00-requirements/design-parameters.md)

---

## 1. Approved Timing Interpretation

The approved interpretation is:

**The 70:30 target is the ratio of the two stationary dwell periods.** The A-to-B and B-to-A transitions occupy the remaining cam angle.

This preserves the intended relative dwell allocation while allowing finite motion intervals.

It does not mean that Position A occupies exactly 70% of the full 360° cycle and Position B exactly 30% of the full cycle. The full cycle also contains the two transitions.

No change is made to the fixed 10:1 input-to-cam reduction, the one-revolution cam cycle, the two fork positions, or the independent timing-module boundary.

## 2. Variables and Definitions

Use the following angular variables, measured in cam degrees for the timing schedule:

| Symbol | Definition | Status |
|---|---|---|
| `α` | A-to-B transition angle | TBD |
| `β` | B-to-A transition angle | TBD |
| `T` | Total transition angle, `α + β` | Derived |
| `D` | Total stationary dwell angle | Derived |
| `D_A` | Position A dwell angle | Derived |
| `D_B` | Position B dwell angle | Derived |
| `θ` | Cam angular position from reference phase | Independent variable |
| `S` | Physical fork stroke | TBD |
| `x_A` | Fork coordinate at Position A | TBD |
| `x_B` | Fork coordinate at Position B | TBD |

The transition angles must be positive and leave a positive total dwell:

`α > 0`, `β > 0`, and `α + β < 360°`.

These are mathematical feasibility conditions, not selected numerical values.

## 3. Timing Schedule Equations

The total transition angle is:

`T = α + β`

The remaining angle available for the two stationary dwell periods is:

`D = 360° - (α + β)`

Apply the approved 70:30 dwell ratio:

`D_A = 0.70D`

`D_B = 0.30D`

Therefore:

`D_A = 0.70[360° - (α + β)]`

`D_B = 0.30[360° - (α + β)]`

The complete-cycle check is:

`D_A + α + D_B + β = 360°`

The dwell ratio check is:

`D_A / D_B = 7 / 3`

These equations define the timing schedule for any subsequently approved pair of transition angles.

### 3.1 Segment boundaries

Set the reference phase to `θ = 0°) at the beginning of Position A dwell.

| Segment | Start angle | End angle | Fork state |
|---|---:|---:|---|
| A dwell | `0°` | `D_A` | Stationary at A |
| A-to-B | `D_A` | `D_A + α` | Moves A → B |
| B dwell | `D_A + α` | `D_A + α + D_B` | Stationary at B |
| B-to-A | `D_A + α + D_B` | `360°` | Moves B → A |

The last segment has width `β`, because the cycle equation requires:

`360° - (D_A + α + D_B) = β`

At `360°), the fork must return to Position A and the cycle repeats.

## 4. Input-Rotation Synchronization

The approved reduction is:

`θ_cam = θ_input / 10`

Consequently:

`1° cam rotation = 10° input rotation`

`1° cam rotation = 1/36 input revolution`

For any cam boundary `θ_c` in degrees, the corresponding input-shaft rotation count from the cycle reference is:

`N_input = θ_c / 36°`

The segment boundaries therefore map to the input shaft as follows:

| Boundary | Cam angle | Input rotations from cycle reference |
|---|---:|---:|
| Start of A dwell | `0°` | `0` |
| End of A dwell | `D_A` | `D_A / 36°` |
| End of A-to-B | `D_A + α` | `(D_A + α) / 36°` |
| End of B dwell | `D_A + α + D_B` | `(D_A + α + D_B) / 36°` |
| End of B-to-A | `360°` | `10` |

The ratio is ideal. Actual phase error from gear backlash, elastic deflection and manufacturing tolerances must be evaluated separately.

## 5. Normalized Fork Displacement

Use the normalized output coordinate:

`q(θ) = [x(θ) - x_A] / S`

where `S = |x_B - x_A|`.

The physical fork coordinate is:

`x(θ) = x_A + S q(θ)`

The required normalized endpoint values are:

- Position A: `q = 0`
- Position B: `q = 1`

The physical stroke `S) remains TBD. This normalized function can be completed and reviewed before a physical stroke is selected.

## 6. Candidate Motion Law A — Quintic 3-4-5 Polynomial

Retain the Stage 2 candidate for the initial calculation.

For a transition beginning at `θ_s` and having angular width `Δθ`, define:

`u = (θ - θ_s) / Δθ`

with `0 ≤ u ≤ 1`.

The normalized rise function is:

`s(u) = 10u³ - 15u⁴ + 6u⁵`

For the A-to-B transition:

`q(θ) = s(u)`

For the B-to-A transition:

`q(θ) = 1 - s(u)`

During A dwell, `q=0). During B dwell, `q=1).

### 6.1 Endpoint properties

The function satisfies:

- `s(0)=0`, `s(1)=1`.
- `s'(0)=s'(1)=0`.
- `s''(0)=s''(1)=0`.

Thus displacement, velocity and acceleration connect continuously to stationary dwell regions under the ideal schedule.

The third derivative is not zero at the transition endpoints. Jerk therefore changes at the dwell-to-transition boundaries; this must be considered if high operating speed or vibration sensitivity makes jerk important.

### 6.2 Derivatives

Derivatives with respect to normalized transition coordinate `u`:

`s'(u) = 30u²(1-u)²`

`s''(u) = 60u - 180u² + 120u³`

`s'''(u) = 60 - 360u + 360u²`

For angular derivatives, use cam angle in radians. If transition width is `δ` radians:

`dq/dθ = s'(u)/δ`

`d²q/dθ² = s''(u)/δ²`

`d³q/dθ³ = s'''(u)/δ³`

For the reverse transition, the signs reverse as appropriate; the magnitudes are unchanged.

### 6.3 Peak normalized derivatives

For this polynomial:

| Quantity | Maximum absolute value with respect to normalized transition |
|---|---:|
| `s'` | `1.875` |
| `s''` | `10/√3 ≈ 5.7735` |
| `s'''` | `60` |

Therefore, for physical stroke `S) and transition width `δ) radians:

`|dx/dθ|_max = 1.875 S / δ`

`|d²x/dθ²|_max = (10/√3) S / δ²`

`|d³x/dθ³|_max = 60 S / δ³`

These expressions show that reducing a transition angle increases peak velocity, acceleration and jerk for a fixed stroke and cam speed. They are calculation relationships, not a recommendation for any specific transition angle.

## 7. Candidate Motion Law B — Cycloidal

For comparison, the cycloidal rise law is:

`s(u) = u - sin(2πu)/(2π)`

Its first and second derivatives are:

`s'(u) = 1 - cos(2πu)`

`s''(u) = 2π sin(2πu)`

Endpoint displacement, velocity and acceleration conditions are also satisfied.

Its peak normalized derivatives are:

| Quantity | Maximum absolute value |
|---|---:|
| `s'` | `2` |
| `s''` | `2π ≈ 6.2832` |

For transition width `δ) radians:

`|dx/dθ|_max = 2S/δ`

`|d²x/dθ²|_max = 2πS/δ²`

The cycloidal law has a different acceleration distribution from the quintic law. The two candidates should be compared using the actual transition angles, speed, stroke and load rather than selecting from the normalized peak values alone.

## 8. Motion-Law Comparison

| Criterion | Quintic 3-4-5 | Cycloidal |
|---|---|---|
| Zero endpoint velocity | Yes | Yes |
| Zero endpoint acceleration | Yes | Yes |
| Continuous acceleration into dwell | Yes | Yes |
| Endpoint jerk equal to zero | No | No |
| Peak normalized first derivative | 1.875 | 2 |
| Peak normalized second derivative | `10/√3` | `2π` |
| Design status | Initial candidate | Comparison candidate |

**Stage 3 working candidate:** Continue calculations with the quintic 3-4-5 law first, while retaining the cycloidal law as the comparison case. This is not a final motion-law approval for manufacture.

## 9. Time-Domain Velocity and Acceleration

For constant cam angular speed `ω` in radians per second:

`v = dx/dt = (dx/dθ)ω`

`a = d²x/dt² = (d²x/dθ²)ω²`

For a variable cam speed:

`v = (dx/dθ)ω`

`a = (d²x/dθ²)ω² + (dx/dθ)(dω/dt)`

The variable-speed term must not be omitted if the input drive accelerates or decelerates appreciably during a transition.

The input speed is not yet specified. Therefore, numerical velocity, acceleration, jerk, dynamic force and torque values cannot yet be finalized.

## 10. Transition-Angle Selection Method

Do not assign transition angles arbitrarily.

Select `α` and `β` only after considering:

1. Required fork stroke.
2. Maximum intended cam speed.
3. Allowable follower velocity and acceleration.
4. Allowable pressure angle.
5. Available cam diameter and follower guide offset.
6. Groove curvature and roller radius.
7. Contact stress and material limits.
8. Available input torque and gear-train capacity.
9. External fork force and load direction.
10. Desired impact, vibration and service-life limits.

The A-to-B and B-to-A transition angles do not have to be equal. They may be different if the load, required movement, or available torque differs by direction. Any asymmetry must be justified by the operating requirements.

## 11. Numerical Calculation Inputs Still Required

| Input | Symbol | Status | Why required |
|---|---|---|---|
| A-to-B transition angle | `α` | TBD | Defines first transition duration |
| B-to-A transition angle | `β` | TBD | Defines return transition duration |
| Physical fork stroke | `S` | TBD | Converts normalized motion to millimetres |
| Cam speed / input speed | `ω` / `n_input` | TBD | Converts angular derivatives to time-domain motion |
| Fork load | `F` | TBD | Dynamic and contact-force calculations |
| Cam/follower geometry | — | TBD | Pressure angle, curvature and groove checks |
| Roller radius | `r_f` | TBD | Groove offset and contact geometry |

Until these values are available, the schedule remains symbolic and the motion laws remain normalized.

## 12. Stage 3 Verification Checks

The calculation must pass the following checks before it can be used to generate the cam groove:

- [ ] `α > 0` and `β > 0`.
- [ ] `α + β < 360°`.
- [ ] `D_A = 0.70[360°-(α+β)]`.
- [ ] `D_B = 0.30[360°-(α+β)]`.
- [ ] `D_A + α + D_B + β = 360°`.
- [ ] `D_A / D_B = 7/3`.
- [ ] Fork starts at A and returns to A at the cycle boundary.
- [ ] Fork reaches B exactly at the end of the A-to-B transition.
- [ ] Displacement, velocity and acceleration satisfy the intended dwell boundary conditions.
- [ ] The normalized function remains within `0 ≤ q ≤ 1`.
- [ ] The input/cam relationship remains 10:1.
- [ ] No physical dimensions or load limits have been invented.

## 13. Stage 3 Outcome and Next Gate

This document establishes the complete symbolic timing calculation and two candidate normalized motion laws.

**Not yet finalized:**

- Numerical A-to-B and B-to-A transition angles.
- Numerical dwell angles.
- Physical fork stroke.
- Operating speed and load.
- Final motion-law selection.
- Cam diameter, groove geometry and roller size.

After the required inputs and transition-angle basis are agreed, the next work is to calculate and review a numerical timing schedule and then generate the parametric groove centreline.

**Next stage:** Stage 4 — Cam Groove Geometry and Parametric CAD Preparation.

**Design control principle:** The timing equations are fixed by the approved interpretation; numerical geometry is only fixed when its engineering inputs and feasibility checks are established.
