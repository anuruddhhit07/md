# Stage 6 — Numerical Cam-Profile Calculation and Parametric CAD Basis

**Document:** Numerical Cam-Profile Calculation and Parametric CAD Basis — Stage 6  
**Revision:** 0.1  
**Status:** Provisional 5 mm output baseline applied; angular and physical geometry inputs remain open  
**Parent:** [Stage 5 Fork Output Interface and Stroke Definition](fork-output-interface-and-stroke-definition.md)  
**Timing basis:** [Stage 3 Timing Schedule and Cam Motion Calculation](timing-schedule-and-cam-motion-calculation.md)  
**Geometry basis:** [Stage 4 Cam Groove Geometry and Parametric CAD Preparation](cam-groove-geometry-and-parametric-cad-preparation.md)  
**Parameter register:** [Design Parameters](../../00-requirements/design-parameters.md)

---

## 1. Purpose and Scope

Stage 6 applies the approved provisional fork stroke to the timing equations and establishes the calculation basis for the first parametric cam-profile prototype.

The independent timing module is the scope of this stage. The external spring-loaded lever, pawl and ring-gear locking mechanism remain outside the CAD model. The fork is represented as a guided linear output with two commanded positions.

This stage:

- Applies a provisional 5 mm fork stroke.
- Defines the complete piecewise fork-displacement function over one cam revolution.
- Retains the approved 70:30 ratio between the two stationary dwell periods.
- Compares the quintic 3-4-5 and cycloidal transition laws.
- Applies the Stage 4 transformation to obtain the roller-centre path in cam-local coordinates.
- Identifies the missing inputs that prevent a unique numerical groove and manufacturable CAD model.
- Defines the parametric CAD input structure and validation requirements.

This document does not release a manufacturing design.

## 2. Controlled Design Inputs

| Parameter | Symbol | Value / status | Classification |
|---|---|---:|---|
| Input rotations per cam cycle | — | 10 | Fixed |
| Cam rotation per cycle | — | 360° | Fixed |
| Input-to-cam reduction | — | 10:1 | Fixed |
| A-to-B-to-A sequence | — | A → B → A | Fixed |
| Stationary dwell ratio | D_A:D_B | 70:30 = 7:3 | Approved interpretation |
| Fork Position A | x_A | 0 mm | Provisional local datum |
| Fork Position B | x_B | +5 mm | Provisional local datum |
| Fork stroke | S | 5 mm | Approved provisional prototype baseline |
| A-to-B transition angle | α | TBD | Open input |
| B-to-A transition angle | β | TBD | Open input |
| Cam angular speed | ω | TBD | Open input |
| Follower guide offset | e | TBD | Open geometry input |
| Roller radius | r_f | TBD | Open geometry input |
| Groove running clearance | c | TBD | Open geometry input |
| Fork load | F | TBD | Open load input |
| Cam outside diameter / packaging | — | TBD | Open geometry input |

**Stroke convention:** The initial prototype uses x_A = 0 mm and x_B = +5 mm. Positive fork displacement is from A toward B. This is a local coordinate convention, not a final assembly datum.

The 5 mm stroke is adjustable after the external lever/pawl mechanism is designed. Any later stroke change requires recalculation of the physical cam path.

## 3. Timing Schedule

Let α and β be expressed in cam degrees. They must satisfy:

- α > 0°
- β > 0°
- α + β < 360°

Total transition angle:

\[
T=\alpha+\beta
\]

Total stationary dwell angle:

\[
D=360^\circ-(\alpha+\beta)
\]

Apply the approved dwell ratio:

\[
D_A=0.70D,\qquad D_B=0.30D
\]

The segment boundaries are:

| Segment | Start | End | Fork state |
|---|---:|---:|---|
| A dwell | 0° | D_A | x = 0 mm |
| A-to-B transition | D_A | D_A + α | 0 to 5 mm |
| B dwell | D_A + α | D_A + α + D_B | x = 5 mm |
| B-to-A transition | D_A + α + D_B | 360° | 5 to 0 mm |

The complete-cycle check is:

\[
D_A+\alpha+D_B+\beta=360^\circ
\]

The dwell ratio check is:

\[
\frac{D_A}{D_B}=\frac{7}{3}
\]

No numerical transition angle is selected in this stage. Therefore, numerical dwell angles and numerical segment boundaries are not yet available.

## 4. Piecewise Fork Displacement

For calculation and geometry generation, convert cam angle to radians. Define:

\[
\theta_r=\theta_d\frac{\pi}{180}
\]

where θ_d is the cam angle in degrees and θ_r is the same angle in radians.

Define transition widths in radians:

\[
\delta_A=\alpha\frac{\pi}{180},\qquad
\delta_B=\beta\frac{\pi}{180}
\]

The quintic normalized transition function is:

\[
s(u)=10u^3-15u^4+6u^5
\]

For A-to-B:

\[
u_A=\frac{\theta_d-D_A}{\alpha}
\]

\[
x(\theta)=5s(u_A)\quad \text{mm}
\]

For B-to-A, define the start of return:

\[
\theta_R=D_A+\alpha+D_B
\]

\[
u_B=\frac{\theta_d-\theta_R}{\beta}
\]

\[
x(\theta)=5[1-s(u_B)]\quad \text{mm}
\]

The complete piecewise definition is:

\[
x(\theta_d)=
\begin{cases}
0, & 0\leq\theta_d\leq D_A\\
5s(u_A), & D_A<\theta_d<D_A+\alpha\\
5, & D_A+\alpha\leq\theta_d\leq\theta_R\\
5[1-s(u_B)], & \theta_R<\theta_d<360^\circ
\end{cases}
\]

At the cycle boundary, x(0) = x(360°) = 0 mm. The displacement, velocity and acceleration boundary conditions must be checked numerically in the implementation.

## 5. Quintic Motion Law — 5 mm Baseline Derivatives

For the quintic law:

\[
s'(u)=30u^2(1-u)^2
\]

\[
s''(u)=60u-180u^2+120u^3
\]

\[
s'''(u)=60-360u+360u^2
\]

For the A-to-B transition, with δ_A in radians:

\[
\left|\frac{dx}{d\theta}\right|_{max}
=\frac{1.875(5)}{\delta_A}
=\frac{9.375}{\delta_A}\;\text{mm/rad}
\]

\[
\left|\frac{d^2x}{d\theta^2}\right|_{max}
=\frac{(10/\sqrt{3})(5)}{\delta_A^2}
=\frac{28.8675}{\delta_A^2}\;\text{mm/rad}^2
\]

\[
\left|\frac{d^3x}{d\theta^3}\right|_{max}
=\frac{60(5)}{\delta_A^3}
=\frac{300}{\delta_A^3}\;\text{mm/rad}^3
\]

For the B-to-A transition, use δ_B in the same expressions. The derivative signs differ for the return direction, while the peak magnitudes follow the same formulas.

These equations show that the transition angles strongly affect peak kinematic demand. They do not justify selecting α or β without speed, load, geometry and feasibility checks.

## 6. Cycloidal Comparison — 5 mm Baseline

The comparison rise law is:

\[
s(u)=u-\frac{\sin(2\pi u)}{2\pi}
\]

Its derivatives are:

\[
s'(u)=1-\cos(2\pi u)
\]

\[
s''(u)=2\pi\sin(2\pi u)
\]

For a transition width δ in radians and S = 5 mm:

\[
\left|\frac{dx}{d\theta}\right|_{max}
=\frac{2(5)}{\delta}
=\frac{10}{\delta}\;\text{mm/rad}
\]

\[
\left|\frac{d^2x}{d\theta^2}\right|_{max}
=\frac{2\pi(5)}{\delta^2}
=\frac{10\pi}{\delta^2}\;\text{mm/rad}^2
\]

The quintic remains the working candidate for the first calculation; the cycloidal law remains the comparison. Final selection requires evaluation with actual transition angles, speed, load and cam geometry.

## 7. Time-Domain Motion

For constant cam speed ω in radians per second:

\[
v_{max}=\left|\frac{dx}{d\theta}\right|_{max}\omega
\]

\[
a_{max}=\left|\frac{d^2x}{d\theta^2}\right|_{max}\omega^2
\]

For variable cam speed:

\[
a=\frac{d^2x}{d\theta^2}\omega^2+
\frac{dx}{d\theta}\frac{d\omega}{dt}
\]

Input speed is not specified, so time-domain velocity, acceleration, inertial force and torque cannot yet be assigned numerical values.

## 8. Roller-Centre Groove Path

Use the Stage 4 coordinate convention:

- Cam axis: global Z.
- Cam reference plane: XY.
- Fork translation: global X.
- Follower guide line: y = e.
- Roller axis: parallel to Z.

The roller centre in the stationary frame is:

\[
\mathbf P_g(\theta)=
\begin{bmatrix}
x(\theta)\\e
\end{bmatrix}
\]

Transform into cam-local coordinates:

\[
X_c=x(\theta)\cos\theta_r+e\sin\theta_r
\]

\[
Y_c=-x(\theta)\sin\theta_r+e\cos\theta_r
\]

This is the roller-centre path only. It is not the physical groove wall.

The physical groove walls require normal offsets based on:

\[
\rho=r_f+c
\]

where r_f is roller radius and c is the running-clearance allowance. Neither value is selected yet.

## 9. Required Geometry Checks

Before accepting any generated groove, evaluate the complete 360° path for:

1. Position closure at 0°/360°.
2. Tangent continuity at the cycle boundary.
3. Displacement, velocity and acceleration continuity at all dwell/transition boundaries.
4. Normalized displacement bounded by 0 ≤ x/S ≤ 1.
5. No groove-wall self-intersection.
6. No offset cusp or local singularity.
7. No local groove narrowing below the required roller clearance.
8. Acceptable pressure angle throughout both transitions.
9. Compatible local curvature for the selected roller radius.
10. Adequate cam material around the groove and mounting features.
11. Manufacturable groove depth, width and retention.
12. Acceptable contact stress, shaft torque and bearing reactions once loads are supplied.

A mathematically closed curve is not, by itself, proof of a safe or manufacturable cam.

## 10. Parametric CAD Input Structure

The initial OpenSCAD source should separate inputs from derived values. The source must not silently invent values for unresolved geometry inputs.

Suggested input groups:

**Approved / fixed prototype inputs**
- stroke = 5 mm
- x_A = 0 mm
- x_B = 5 mm
- input-to-cam ratio = 10:1
- cam cycle = 360°
- dwell ratio = 70:30

**Required user-approved inputs before a numerical groove is generated**
- α and β
- guide offset e
- roller radius r_f
- running clearance c
- cam thickness and mounting/hub geometry
- selected motion law

**Calculated from inputs**
- D_A and D_B
- segment boundaries
- x(θ)
- roller-centre path coordinates
- tangent, normal and curvature
- groove-wall offsets
- validation flags

The CAD source should provide a calculation/preview mode that can plot the roller-centre path and fork displacement once the required parameters are supplied. It must clearly label any visualization-only placeholder values and must not present them as approved dimensions.

## 11. Inputs Blocking a Unique Numerical Groove

The 5 mm stroke is now available, but the following remain open:

| Input | Symbol | Why needed |
|---|---|---|
| A-to-B transition angle | α | Timing schedule and rise derivatives |
| B-to-A transition angle | β | Timing schedule and return derivatives |
| Cam/input operating speed | ω / n_input | Time-domain velocity, acceleration and dynamics |
| Guide offset | e | Actual roller-centre path and pressure angle |
| Roller radius | r_f | Groove offset and curvature compatibility |
| Running clearance | c | Physical groove width |
| Fork load | F | Contact stress, drive torque and structural checks |
| Cam envelope / packaging | — | Cam size, material and assembly feasibility |

No unique numerical groove profile or manufacturable solid can be released until the geometric inputs are supplied. The next work should therefore resolve transition angles and the cam/follower layout inputs, then generate and validate the first numerical profile.

## 12. Stage 6 Review Checklist

- [x] Apply 5 mm as the provisional prototype stroke.
- [x] Define Position A = 0 mm and Position B = +5 mm in the local fork coordinate.
- [x] Preserve the 10:1 input-to-cam relationship.
- [x] Preserve the 70:30 stationary dwell ratio.
- [x] Define the piecewise quintic displacement function.
- [x] Apply the 5 mm stroke to the normalized derivative equations.
- [x] Retain cycloidal comparison equations.
- [x] Define the roller-centre path using the Stage 4 coordinate transform.
- [ ] Select α and β using an engineering basis.
- [ ] Select cam speed and load envelope.
- [ ] Define guide offset and follower roller size.
- [ ] Generate a numerical groove-centre path.
- [ ] Validate groove offsets, pressure angle, curvature and clearances.
- [ ] Create and inspect the first parametric OpenSCAD prototype.


## 14. JavaScript Design Calculator

A browser-based JavaScript calculator is maintained in the adjacent `calculator/` directory:

- [Open calculator](./calculator/index.html)
- [Calculator README](./calculator/README.md)
- [Calculation core](./calculator/calculator-core.js)
- [Automated core tests](./calculator/calculator-core.test.js)

The calculator uses the controlled baseline from this document: 360° cam cycle, 10:1 input-to-cam ratio, Position A = 0 mm, Position B = +5 mm, 5 mm provisional stroke, and 70:30 stationary dwell ratio. The quintic 3-4-5 law is the initial working candidate; cycloidal motion remains available for comparison.

The user supplies α and β. The calculator does not invent transition angles. It derives the total transition angle, remaining dwell, A/B dwell angles, segment boundaries, sampled fork displacement, angular derivative peaks, and input-shaft synchronization. Input RPM is optional and is used only for time-domain speed and acceleration calculations; it does not define the angular cam profile.

The geometry input area keeps guide offset, roller radius and running clearance separate from the timing calculation. It reports the nominal offset `ρ = r_f + c` only when those inputs are supplied. It does not claim to validate pressure angle, curvature, groove-wall self-intersection, contact stress or manufacturability, and it does not generate a physical groove or CAD solid.

The calculator core is independent of the browser UI and has Node.js built-in test coverage. The CSV export contains sampled fork motion and input synchronization, not manufacturing geometry.

## 13. Stage 6 Outcome and Next Gate

Stage 6 has converted the provisional 5 mm stroke into an explicit piecewise displacement model and applied it to the quintic and cycloidal kinematic relationships. It has also defined how the resulting fork motion maps into the cam-local roller-centre path.

**The result is a parameterized calculation basis with a browser-based JavaScript timing/kinematics calculator; it is not yet a validated numerical groove or CAD geometry.** Transition angles, speed, guide offset, roller radius, clearance and loads remain necessary to produce and validate a unique groove.

**Next action:** Establish the transition-angle selection basis and follower/cam layout inputs. Then generate the numerical roller-centre path, perform geometry checks, and build the first parametric OpenSCAD prototype.

**Design control principle:** Use the approved 5 mm stroke as a provisional output baseline; do not invent the remaining timing or geometry inputs merely to produce a visually complete CAD model.
