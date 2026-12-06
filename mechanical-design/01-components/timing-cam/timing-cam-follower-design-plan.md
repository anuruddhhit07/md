# Stage 2 — Timing Cam and Follower Engineering Plan

**Document:** Timing Cam and Follower Design Plan — Stage 2  
**Revision:** 0.1  
**Status:** Engineering planning draft — review required before detailed CAD  
**Parent specification:** `../00-requirements/mechanism-requirements.md`  
**Parameter register:** `../00-requirements/design-parameters.md`  
**Design boundary:** Independent timing module only

---

## 1. Purpose and Stage Boundary

Stage 2 converts the approved V1.0 requirements into an engineering definition suitable for subsequent calculations and parametric CAD.

This stage establishes:

- A proposed cam/follower architecture and coordinate system.
- The way the closed groove positively drives the translating fork.
- The displacement and timing variables that must be resolved.
- A mathematically consistent timing schedule.
- Candidate motion laws and the checks required before geometry is released.

This is not a manufacturing drawing or a final dimensioned design. No TBD dimension is silently converted into an assumed value. The planetary gear system, ring gear, radial locking pawl and weight-lifting system remain outside the module boundary.

## 2. Requirements Carried Forward

The following are inherited requirements and remain unchanged:

| Item | Requirement |
|---|---|
| Input-to-cam ratio | 10:1 reduction |
| Cam cycle | One revolution (360°) |
| Input rotations per cam cycle | 10 |
| Fork states | Position A and Position B |
| Output movement | Linear |
| Sequence | A → B → A, repeating |
| Preferred cam | Closed-groove face cam or equivalent positive-drive arrangement |
| Follower | Roller follower |
| Initial input assumption | One defined direction |
| Development | Independently design and validate the timing module |

The ideal kinematic relationship remains:

`θ_cam = θ_input / 10`

Therefore, one input-shaft revolution advances the cam by 36° in the ideal, no-backlash relationship.

## 3. Proposed Mechanical Architecture

### 3.1 Recommended arrangement

Use a **rotating face cam with a closed groove**, a roller follower captured in that groove, and a guided translating follower carriage connected to the fork.

The intended motion chain is:

1. Input shaft drives the reduction train.
2. The reduction train rotates the cam shaft at one tenth of input speed.
3. The face cam rotates about its central shaft.
4. The closed groove constrains the follower roller.
5. The follower carriage translates along a fixed straight guide.
6. The carriage drives the fork between its two defined endpoints.

This architecture is consistent with the V1.0 preference for positive drive in both directions. It avoids depending on a return spring as the only means of producing the return stroke.

### 3.2 Proposed coordinate system

Use a right-handed coordinate system for the initial design definition:

- **Cam axis:** Z-axis.
- **Cam reference face:** XY plane.
- **Cam rotation:** About the Z-axis.
- **Fork/follower translation:** Along the X-axis.
- **Follower guide offset:** A fixed Y-coordinate, represented by parameter (e).
- **Cam angular datum:** (	heta=0°) at the selected reference phase.

The follower roller axis is parallel to the cam axis (Z) for the proposed face-groove arrangement. The roller centre moves along the follower guide line in the XY plane.

The guide offset (e), base radial location, cam diameter and all physical dimensions remain TBD. The coordinate system is a design convention, not a dimension selection.

### 3.3 Follower and groove relationship

The groove centreline is the geometric path followed by the roller centre after accounting for the roller and groove geometry.

The physical groove walls must be generated as offsets from the roller-centre path. The roller radius must not be ignored when constructing the groove.

The design must check:

- Adequate clearance between roller and both groove flanks.
- No self-intersection or locally impossible groove geometry.
- No sharp internal corners that prevent the roller from passing.
- Adequate material thickness around the groove.
- Retention of the roller under the expected load.
- Contact stress and wear at both driving flanks.

The closed groove provides geometric capture, but it does not automatically guarantee adequate strength, low friction or safe load holding. Those require calculation and testing.

## 4. Fork Stroke and Output Definition

The fork has two reference positions:

- **Position A:** (x=x_A)
- **Position B:** (x=x_B)

Define the stroke as:

`S = |x_B - x_A|`

The actual values of (x_A), (x_B) and (S) remain TBD until the external output interface is defined.

For the initial kinematic model, use a normalized displacement:

`q(θ) = (x(θ) - x_A) / S`

where:

- (q=0) represents Position A.
- (q=1) represents Position B.
- (0<q<1) represents a transition.

This normalized model allows the cam timing and motion law to be studied without inventing a physical stroke.

The follower carriage should be guided independently of the cam. The guide carries lateral reactions and prevents the fork from tilting or rotating. The cam follower should transmit the intended displacement, not act as the sole linear guide.

Mechanical end stops may be included as overload protection and assembly references. They must not be used to forcibly correct an inaccurate cam profile during normal operation.

## 5. Timing Schedule — Important Interpretation to Resolve

### 5.1 The timing constraint

The inherited targets are:

- Position A target: 70%.
- Position B target: 30%.
- Total cycle: 360°.

If these percentages mean the exact fractions of the complete cycle during which the fork is stationary at A and B, they consume all 360°. There is then no angular interval left for finite A-to-B and B-to-A transitions.

A real mechanism requires non-zero transition intervals. Consequently, the wording must be interpreted consistently before the final angular schedule is approved.

### 5.2 Two mathematically consistent interpretations

**Interpretation 1 — 70:30 ratio of total dwell time (recommended for the next design calculation)**

The two dwell periods are in a 70:30 ratio, and the transitions occupy the remaining cam angle.

Let:

- (alpha) = A-to-B transition angle.
- (eta) = B-to-A transition angle.
- (T = alpha+eta) = total transition angle.

Then:

`D = 360° - T`

`D_A = 0.70D`

`D_B = 0.30D`

This preserves the 70:30 relationship between the two stationary dwell periods while allowing finite transitions. Under this interpretation, the actual fractions of the complete cycle spent stationary at A and B are less than 70% and 30%.

**Interpretation 2 — Exact 70% and 30% of the complete cycle**

If A must occupy exactly 252° of the full cycle and B exactly 108° of the full cycle, the transition intervals cannot be additional time. The specification would need to define how transition time is counted or revise the occupancy targets. It is not physically consistent to add two finite transitions on top of 252° and 108°.

### 5.3 Recommendation and approval gate

For detailed engineering, use Interpretation 1 as the **working calculation method**, because it gives the cam finite transition intervals and preserves the intended 70:30 dwell relationship.

This is a recommendation, not a change to the fixed V1.0 requirement. The occupancy interpretation must be explicitly approved before the timing angles are frozen or the final groove is generated.

No numerical transition angles are assigned in this plan.

### 5.4 Angular sequence

Once the transition angles and dwell allocation are approved, define the sequence from a reference phase:

| Segment | Cam-angle interval | Fork behaviour |
|---|---|---|
| A dwell | (0°) to (D_A) | Stationary at A |
| A-to-B transition | (D_A) to (D_A+alpha) | Moves from A to B |
| B dwell | (D_A+alpha) to (D_A+alpha+D_B) | Stationary at B |
| B-to-A transition | Remaining angle to 360° | Returns from B to A |

The schedule must satisfy:

`D_A + α + D_B + β = 360°`

The cam phase datum can be shifted for packaging and assembly, but the complete sequence and angular spans must remain unchanged.

## 6. Candidate Displacement Law

The displacement law must define how the follower moves during each transition, not merely the start and end angles.

A suitable initial analytical candidate is the quintic 3-4-5 polynomial:

`s(u) = 10u³ - 15u⁴ + 6u⁵`

where:

`u = (θ - θ_start) / Δθ`

and (u) is limited to the interval from 0 to 1 during a transition.

For the A-to-B transition:

`q(θ) = s(u)`

For the B-to-A transition:

`q(θ) = 1 - s(u)`

During the dwell intervals, (q) remains exactly 0 or 1.

This candidate has zero displacement slope and zero second derivative at both ends of a transition, which helps avoid an abrupt velocity or acceleration change at the dwell boundaries.

It is a starting candidate, not a final selection. A cycloidal law or a higher-order polynomial may be compared if the speed, load, vibration or jerk requirements justify it.

The final choice must be evaluated using the actual cam speed and fork load.

## 7. Kinematic and Dynamic Checks Required

Before detailed CAD release, calculate or evaluate:

1. Fork displacement (x(θ)).
2. Follower velocity at the specified cam speed.
3. Follower acceleration at the specified cam speed.
4. Jerk or other motion-smoothness measure if operating speed makes it relevant.
5. Pressure angle throughout both transitions.
6. Groove curvature and minimum radius.
7. Roller/groove contact geometry and contact stress.
8. Cam shaft torque, including follower load and acceleration.
9. Gear-train torque and bearing reactions.
10. Sensitivity to backlash, clearance and manufacturing tolerance.

For a constant cam angular speed (omega), the displacement derivatives with respect to time follow from the angular derivatives:

`v = (dx/dθ)ω`

`a = (d²x/dθ²)ω²`

These relationships show why maximum input speed must be specified before physical velocity and acceleration limits can be verified.

The input speed, fork force and load envelope remain TBD. No numerical stress or torque claim can be made until those inputs are supplied.

## 8. Gear-Train Design Boundary

The overall ratio must remain exactly 10:1.

A two-stage 2:1 × 5:1 arrangement remains a candidate only. It is not frozen.

The next gear-design calculation must determine:

- Integer tooth counts for each stage.
- Exact overall ratio.
- Gear module and pressure angle.
- Centre distances.
- Gear interference and undercut risk.
- Shaft locations and bearing support.
- Backlash and its effect on timing repeatability.
- Gear and shaft strength under the calculated torque.

The selected gear layout must fit the cam/follower architecture without compromising the independent module boundary.

## 9. Holding, Stopping and Reversal

### 9.1 Dwell holding

A dwell region means the ideal cam displacement is constant with cam angle. It does not, by itself, prove that the fork can safely resist every external load.

Evaluate the force path through the follower, groove flanks, cam shaft, gears and frame. If the connected system can apply significant force, assess a separate detent or positive lock.

### 9.2 Stopping during a transition

The mechanism should remain geometrically constrained when the input stops at an arbitrary cam angle. The closed groove is intended to retain the follower, subject to adequate groove engagement, clearance and strength.

Test stopping at multiple points through both transitions. Also check whether an external load can cause movement or excessive contact force while stopped.

### 9.3 Input reversal

The initial design remains one-directional. Reversal behaviour and any one-way coupling are not selected in this stage.

## 10. CAD Modelling Strategy

When the engineering variables are approved, create the first parametric OpenSCAD model using named parameters.

The initial model should be split into separately understandable components:

1. Face cam blank and groove representation.
2. Roller follower.
3. Follower carriage.
4. Linear guide representation.
5. Fork.
6. Cam shaft and simple support representation.
7. Assembly layout.

The first model is a kinematic/packaging model, not a validated strength model.

CAD inputs must distinguish:

- Approved fixed requirements.
- Approved calculated values.
- Candidate values used only for visualization.
- Unresolved TBD values.

Do not create a manufacturing-looking model using arbitrary dimensions without clearly labelling those dimensions as illustrative.

## 11. Stage 2 Deliverables

| Deliverable | Stage 2 outcome |
|---|---|
| Architecture definition | Proposed rotating face cam, closed groove and translating roller carriage |
| Coordinate system | Defined as a modelling convention |
| Fork displacement definition | Normalized stroke model established; physical stroke remains TBD |
| Timing model | Equations and timing sequence established; occupancy interpretation awaits approval |
| Motion-law candidate | Quintic 3-4-5 polynomial proposed for comparison |
| Engineering checks | Calculation and validation list established |
| Gear-train boundary | Exact 10:1 retained; tooth counts and geometry remain TBD |
| CAD readiness | Not yet released for final geometry |

## 12. Decisions Required Before Final Profile and CAD

The following decisions are explicit gates:

1. **Occupancy meaning:** Approve 70:30 as the ratio of the two stationary dwell periods (recommended working interpretation), or clarify another intended definition.
2. **Transition allocation:** Select or calculate A-to-B and B-to-A transition angles after the occupancy interpretation is approved.
3. **Fork stroke:** Define the required physical distance between A and B from the external interface.
4. **Operating envelope:** Define or measure the intended input speed and fork load range.
5. **Follower layout:** Confirm the proposed face-cam arrangement and translating follower guide line after packaging review.

Until these are resolved, the cam profile, groove dimensions and manufacturing geometry remain open.

## 13. Next Stage

After review and approval of this plan, proceed to **Stage 3 — Timing Schedule and Cam Motion Calculation**.

Stage 3 will calculate the angular schedule from the approved occupancy interpretation, define the transition intervals, compare candidate motion laws, and produce the normalized displacement function that will drive the parametric cam geometry.

**Design control principle:** Preserve the approved requirements, expose unresolved interpretations, and calculate geometry only from approved inputs.
