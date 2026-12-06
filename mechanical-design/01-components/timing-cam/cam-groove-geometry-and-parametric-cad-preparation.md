# Stage 4 — Cam Groove Geometry and Parametric CAD Preparation

**Document:** Cam Groove Geometry and Parametric CAD Preparation — Stage 4  
**Revision:** 0.1  
**Status:** Geometry definition and CAD preparation — physical inputs remain TBD  
**Parent:** [Stage 3 Timing Schedule and Cam Motion Calculation](timing-schedule-and-motion-calculation.md)  
**Architecture basis:** [Stage 2 Timing Cam and Follower Engineering Plan](timing-cam-follower-design-plan.md)  
**Parameter register:** [Design Parameters](../../00-requirements/design-parameters.md)

---

## 1. Purpose and Scope

Stage 4 converts the approved timing and normalized motion model into a geometric construction method for the closed-groove face cam.

It defines the coordinate transformations, roller-centre groove path, physical groove-wall offsets, geometric feasibility checks, parametric CAD input structure, and remaining approval gates.

This is a geometry-generation specification, not a dimensioned manufacturing drawing. No physical cam diameter, stroke, groove width, roller size, transition angle, material or tolerance is selected here. The planetary system, ring gear, radial locking pawl and weight-lifting mechanism remain outside the timing-module boundary.

## 2. Design Basis and Controlled Decisions

| Item | Current basis | Status |
|---|---|---|
| Input-to-cam reduction | 10:1 | Fixed requirement |
| Cam cycle | 360° per cycle | Fixed requirement |
| Fork sequence | A → B → A | Fixed requirement |
| Output | Linear fork translation | Fixed requirement |
| Cam concept | Rotating face cam with closed groove | Preferred architecture |
| Follower | Roller follower | Preferred architecture |
| Follower guide | Straight guide, independent of cam | Architecture basis |
| Dwell allocation | A:B = 70:30 ratio of stationary dwell periods | Approved interpretation |
| Motion law | Quintic 3-4-5 initial candidate; cycloidal comparison retained | Not finally selected |
| Transition angles | α and β | TBD |
| Physical stroke | S | TBD |
| Guide offset | e | TBD |
| Roller radius | r_f | TBD |

### 2.1 Timing-register reconciliation

The Stage 3 calculation document records the approved interpretation that 70:30 is the ratio of the two stationary dwell periods. The existing design-parameter register still contains earlier wording describing 70% and 30% as shares of the complete cycle.

For this Stage 4 geometry definition, the latest approved Stage 3 interpretation governs: the two dwell periods have a 7:3 ratio and the transitions occupy the remaining cycle angle.

Before numerical geometry or manufacturing release, the parameter register and any requirement wording that still implies exact full-cycle occupancy must be reconciled through an explicit document revision. This document does not silently rewrite the baseline register.

## 3. Coordinate System

Use a right-handed coordinate system:

- Cam rotation axis: global Z-axis.
- Cam reference plane: global XY plane.
- Cam angular position: θ, measured about +Z from the selected phase datum.
- Follower translation: global X-axis.
- Follower guide line: y = e.
- Roller axis: parallel to global Z-axis.
- Cam-local coordinates: fixed to the cam and rotating with it.

The roller centre in the stationary/global frame is:

\[
\mathbf{P}_g(\theta)=
\begin{bmatrix}
x(\theta)\\
e
\end{bmatrix}
\]

where:

\[
x(\theta)=x_A+S q(\theta)
\]

and q(θ) is the normalized displacement function defined in Stage 3. The quantities x_A, S and e remain unresolved physical inputs.

## 4. Transforming the Follower Path into Cam Coordinates

The groove must be constructed from the follower-centre positions expressed in the rotating cam's local coordinate frame.

For cam angle θ, the global-to-cam-local transformation is a rotation by −θ:

\[
\mathbf{P}_c(\theta)=
\mathbf{R}(-\theta)\mathbf{P}_g(\theta)
\]

with:

\[
\mathbf{R}(-\theta)=
\begin{bmatrix}
\cos\theta & \sin\theta\\
-\sin\theta & \cos\theta
\end{bmatrix}
\]

Therefore, the roller-centre groove path is:

\[
X_c(\theta)=x(\theta)\cos\theta+e\sin\theta
\]

\[
Y_c(\theta)=-x(\theta)\sin\theta+e\cos\theta
\]

These equations define the ideal groove-centre path in the cam's own XY plane.

**Angle convention:** θ must be evaluated consistently in radians in trigonometric calculations. If the timing schedule is stored in degrees, convert at the geometry-calculation boundary.

The path is periodic. The point at 360° must coincide with the point at 0°, and tangent continuity must be checked across the cycle boundary.

## 5. Timing Function Used by Geometry

Use the Stage 3 schedule:

\[
D=360^\circ-(\alpha+\beta)
\]

\[
D_A=0.70D, \qquad D_B=0.30D
\]

The segments are:

1. A dwell: 0° to D_A.
2. A-to-B transition: D_A to D_A + α.
3. B dwell: D_A + α to D_A + α + D_B.
4. B-to-A transition: D_A + α + D_B to 360°.

For the current quintic candidate:

\[
s(u)=10u^3-15u^4+6u^5
\]

Use q = 0 during A dwell, q = s(u) during A-to-B, q = 1 during B dwell, and q = 1 − s(u) during B-to-A.

The exact piecewise function and endpoint conditions remain governed by Stage 3. CAD must not implement a different timing interpretation. Angle normalization and boundary handling must ensure continuity immediately before and after 0°/360°.

## 6. Roller-Centre Path Versus Physical Groove

The parametric path in Section 4 is the path of the roller centre. It is not either physical groove wall.

Let:

- r_f = roller radius.
- c = required radial running clearance, to be established by tolerance and manufacturing analysis.
- ρ = r_f + c = nominal centreline-to-wall offset distance.

The two groove walls are signed normal offsets from the roller-centre path:

\[
\mathbf{G}_{+}(\theta)=\mathbf{P}_c(\theta)+\rho\,\mathbf{n}(\theta)
\]

\[
\mathbf{G}_{-}(\theta)=\mathbf{P}_c(\theta)-\rho\,\mathbf{n}(\theta)
\]

where n(θ) is the unit normal to the centreline tangent.

For a differentiable centreline:

\[
\mathbf{t}(\theta)=
\frac{d\mathbf{P}_c/d\theta}
{\left\|d\mathbf{P}_c/d\theta\right\|}
\]

A planar unit normal is obtained by rotating t by 90°. The sign convention must remain consistent around the complete closed curve. Independently choosing a normal direction at each sample can cause the groove walls to cross or swap.

The nominal wall-to-wall width is approximately 2ρ, subject to the defined clearance and actual manufacturing/tolerance scheme. Final groove width and clearance remain TBD.

### 6.1 Offset-curve limitations

A constant-distance offset is valid only when local curvature and offset distance are compatible. Check:

- No offset cusp or singularity.
- No local offset reversal.
- No self-intersection of either groove wall.
- No crossing between the two walls.
- No local narrowing that violates roller clearance.
- No sharp corner that the selected roller cannot traverse.
- Adequate material between the groove and cam perimeter or mounting features.

A successful mathematical offset is not proof that the groove is manufacturable or mechanically sound.

## 7. Geometric and Kinematic Validation

Evaluate the complete 0°–360° path before generating a production-intent solid.

### 7.1 Closure and continuity

- Centreline start and end positions coincide within the selected numerical tolerance.
- Tangent direction is continuous at the cycle boundary.
- Groove walls close without a gap or overlap.
- Dwell-to-transition joins preserve Stage 3 displacement, velocity and acceleration boundary conditions.
- Angle wrapping and sample ordering introduce no discontinuity.

### 7.2 Curvature and roller compatibility

For a planar parametric curve X(θ), Y(θ), calculate:

\[
\kappa(\theta)=
\frac{|X'Y''-Y'X''|}
{(X'^2+Y'^2)^{3/2}}
\]

where derivatives use the same parameter θ. Where curvature is non-zero, the local radius is:

\[
R_c(\theta)=1/\kappa(\theta)
\]

Compare the local curvature with offset distance ρ. Signed curvature and the chosen normal convention matter; a simple minimum-radius comparison is only a screening check, not a complete proof against offset singularities.

### 7.3 Pressure angle

Determine the local groove normal and compare its direction with the follower's permitted translation direction. Evaluate pressure angle throughout both transitions and any loaded dwell condition.

The allowable pressure-angle limit is not yet specified. Do not claim the geometry passes until load, speed, dimensions and an allowable limit have been established.

### 7.4 Packaging and strength

The cam outline and thickness cannot be finalized until the following are known:

- Cam mounting and shaft interface.
- Required outside diameter and available envelope.
- Groove depth and roller axial engagement.
- Material thickness below and around the groove.
- Fastener, hub and bearing clearances.
- Fork guide and carriage packaging.
- Manufacturing process and achievable tolerances.

Contact stress, cam bending, shaft torque, bearing reactions, wear and fatigue remain separate engineering checks. A visually valid groove is not evidence of adequate strength.

## 8. Parametric CAD Input Contract

The first CAD source must use named parameters grouped by status. The following names are proposed; no numerical values are assigned here.

### 8.1 Fixed or approved inputs

| Parameter | Meaning | Status |
|---|---|---|
| input_to_cam_ratio | 10:1 reduction | Fixed |
| cam_cycle_deg | 360° | Fixed |
| dwell_ratio_A | 0.70 of total dwell | Approved interpretation |
| dwell_ratio_B | 0.30 of total dwell | Approved interpretation |

### 8.2 Engineering inputs still required

| Parameter | Meaning | Status |
|---|---|---|
| transition_AB_deg | α | TBD |
| transition_BA_deg | β | TBD |
| fork_position_A | x_A | TBD |
| fork_stroke | S | TBD |
| guide_offset | e | TBD |
| follower_roller_radius | r_f | TBD |
| running_clearance | c | TBD |
| cam_thickness | — | TBD |
| groove_depth | — | TBD |
| cam_outer_radius | — | TBD |
| centreline_sampling_step | Numerical discretization setting | To be selected and convergence-tested |
| geometry_tolerance | Numerical closure/check tolerance | To be selected and documented |

### 8.3 Derived values

CAD should calculate, rather than separately hardcode:

- Total transition angle.
- Total dwell angle.
- A dwell angle and B dwell angle.
- Piecewise q(θ).
- Physical follower coordinate x(θ).
- Cam-local roller-centre path X_c(θ), Y_c(θ).
- Centreline tangent and normal.
- Positive and negative groove-wall offsets.
- Bounding dimensions and geometric validation outputs.

Each derived value must have one authoritative calculation path.

## 9. OpenSCAD Implementation Structure

Organize the initial OpenSCAD model into logically separate layers or source files:

1. **Parameter layer:** Fixed inputs, approved values, TBD declarations and derived values.
2. **Timing layer:** Piecewise timing schedule and normalized motion function.
3. **Path layer:** Cam-local roller-centre coordinates.
4. **Offset layer:** Tangent, normal and groove-wall construction.
5. **Validation layer:** Closure, curvature, self-intersection and clearance diagnostics.
6. **Visualization layer:** Centreline, groove boundaries, cam blank and follower/roller preview.
7. **Assembly preview:** Cam, roller, follower carriage, guide and fork in a clearly labelled illustrative arrangement if packaging dimensions are unavailable.

Do not disguise missing inputs with arbitrary defaults. If temporary values are needed to render a preview, label them visualization-only, isolate them from the approved parameter set, and do not treat them as engineering results.

The editable .scad source remains authoritative for the initial parametric model. STL is a mesh export only. STEP and native FreeCAD files require a later CAD conversion workflow.

## 10. Numerical Sampling and CAD Accuracy

The parametric path will normally be evaluated numerically. The sampling interval must represent the highest-curvature regions and transition boundaries.

Use a convergence check:

1. Generate the path at an initial angular sampling interval.
2. Reduce the interval.
3. Compare closure, minimum curvature, offset-wall geometry and resulting dimensions.
4. Refine until changes are below a documented geometric tolerance.
5. Record the selected sampling interval and tolerance with the model revision.

Explicitly include all timing segment boundaries. A coarse sample grid must not skip or smear a dwell-to-transition boundary.

## 11. Stage 4 Deliverables

| Deliverable | Stage 4 definition |
|---|---|
| Coordinate transformation | Defined |
| Roller-centre groove equations | Defined symbolically |
| Groove-wall offset method | Defined symbolically |
| Timing-to-geometry connection | Defined using Stage 3 piecewise q(θ) |
| Geometry validation checklist | Defined |
| Parametric CAD input contract | Defined |
| OpenSCAD source structure | Defined |
| Numerical cam dimensions | Not released; inputs remain TBD |
| Production-intent solid | Not released |
| Manufacturing drawing | Not released |

## 12. Inputs Required Before Numerical CAD

The next numerical geometry pass requires:

1. Physical fork stroke S, measured between the required A and B output positions.
2. A defined guide offset or packaging envelope from which e can be selected.
3. Roller radius or a candidate roller size to evaluate.
4. A-to-B and B-to-A transition-angle basis, justified using required stroke, speed and load.
5. Cam mounting/shaft reference and available cam envelope.

Operating speed and fork load are also required before dynamic, pressure-angle and contact-load acceptance can be completed. These may be established in parallel with geometry packaging, but they must not be omitted from final validation.

If the fork stroke is not yet known, define it from the mechanical interface that the fork must engage. Do not choose it solely to make the cam easier to draw.

## 13. Stage 4 Review and Approval Gate

Review and approve:

- [ ] Cam-local coordinate transformation and sign convention.
- [ ] Roller-centre path equations.
- [ ] Normal-offset method for the two groove walls.
- [ ] Treatment of curvature, offset singularities and self-intersections.
- [ ] Parametric input names and fixed/TBD separation.
- [ ] OpenSCAD-first source strategy.
- [ ] Timing-register reconciliation requirement.
- [ ] Required physical inputs and validation limits.

**Stage 4 outcome:** The geometry-generation method is defined, but no physical cam dimensions or manufacturable groove are approved.

**Next stage after approval and receipt of the necessary physical inputs:** Numerical Cam Profile Calculation and Parametric CAD Prototype.

**Design control principle:** Generate the groove from roller-centre kinematics in the rotating cam frame; never treat the follower's stationary-frame path as the cam groove directly.
