# Stage 5 — Fork Output Interface and Stroke Definition

**Document:** Fork Output Interface and Stroke Definition — Stage 5  
**Revision:** 0.2  
**Status:** Functional interface concept clarified — detailed geometry and numerical stroke remain TBD  
**Parent:** [Stage 4 Cam Groove Geometry and Parametric CAD Preparation](cam-groove-geometry-and-parametric-cad-preparation.md)  
**Timing basis:** [Stage 3 Timing Schedule and Cam Motion Calculation](timing-schedule-and-motion-calculation.md)  
**Architecture basis:** [Stage 2 Timing Cam and Follower Engineering Plan](timing-cam-follower-design-plan.md)  
**Parameter register:** [Design Parameters](../../00-requirements/design-parameters.md)

---

## 1. Purpose

The purpose of Stage 5 is to establish the mechanical output interface of the independent timing-cam module and derive the required fork travel from that interface.

The cam cannot be dimensioned correctly until the physical fork stroke is known. The stroke must come from the required external movement between Position A and Position B, not from a convenient or arbitrary cam dimension.

This stage defines the information required to establish:

- What the fork engages.
- What Position A and Position B mean mechanically.
- The reference datum for measuring fork travel.
- The required linear displacement.
- The operating force and reaction path that the fork interface must transmit.
- The interface information needed by the subsequent numerical cam-profile calculation.

This document does not design the external mechanism or integrate the timing module with the planetary system, ring gear, radial locking pawl or weight-lifting system.

## 2. Preserved Module Boundary

The timing-cam module remains an independent mechanism with:

- A rotating input interface.
- A 10:1 reduction from input shaft to timing cam.
- One cam revolution per ten input-shaft revolutions.
- A closed-groove face cam and roller-follower architecture as the preferred concept.
- A linearly translating fork with two defined positions.
- A repeating A → B → A sequence.

The fork transfers movement to an external mechanism. The interface concept has now been clarified: the fork pushes a spring-loaded pivoting lever that carries a ratchet-style locking pawl. The pawl remains mechanically connected to the lever throughout its movement. The spring biases the lever and pawl toward the default engaged condition; the fork actively pushes the lever against the spring to release the pawl.

The external mechanism remains outside the timing-cam module boundary. Stage 5 defines only the mating interface and movement required at the fork output. It does not dimension or fully design the ring gear, pawl, lever, spring, pivot or their supporting base.

## 3. Position A and Position B Must Be Defined as Physical Interfaces

Position A and Position B must be described by the actual mechanical relationship at the fork output, not only by abstract labels or cam angles.

For each position, the interface definition must identify:

| Definition item | Position A | Position B |
|---|---|---|
| Fork reference coordinate | TBD | TBD |
| Engaged or selected external feature | TBD | TBD |
| Required engagement condition | TBD | TBD |
| Required disengagement condition | TBD | TBD |
| Contact face or connection datum | TBD | TBD |
| Permitted clearance or free play | TBD | TBD |
| External mechanism state | TBD | TBD |

Do not infer the meaning of A or B from the dwell ratio. The 70:30 ratio determines the relative stationary dwell periods; it does not define the physical engagement geometry.

### 3.1 Agreed external actuation concept

The current conceptual control chain is:

**Timing cam → roller follower → translating fork → pivoting spring-loaded lever → attached locking pawl → ring-gear teeth.**

The operating sequence is:

1. **Position A / default locked:** The fork is away from the lever's release contact (or otherwise does not apply release displacement). The spring biases the lever and its attached pawl into engagement with the ring-gear teeth. The engaged locking geometry must prevent ring-gear rotation in both clockwise and counterclockwise directions.
2. **A-to-B actuation:** The cam drives the fork toward the lever. The fork pushes the lever against the spring force. The lever and pawl move together because the pawl remains mechanically connected to the lever.
3. **Position B / controlled released:** The pawl clears the ring-gear teeth sufficiently to permit rotation in either direction. The cam/follower/fork system maintains the commanded released position during the relevant dwell, subject to the final cam and interface design.
4. **B-to-A return:** The cam moves the fork away from the lever. The spring returns the lever and attached pawl toward engagement. The pawl re-engages when the tooth geometry and relative angular alignment permit safe engagement.

The spring establishes the default locked bias; it is not itself the positive locking feature. Bidirectional restraint must come from the engaged pawl/tooth geometry and its supporting structure, not friction or spring pressure alone.

**Important design verification:** A conventional one-way ratchet profile is not acceptable. The eventual locking geometry must provide positive restraint in both rotational directions. Whether this is achieved by one specially shaped pawl, a paired-pawl arrangement or another positive-lock geometry remains open for the external locking-mechanism design. Stage 5 does not select that detailed geometry.

The timing cam module is responsible for commanded fork position and travel. The external locking mechanism is responsible for converting that travel into reliable bidirectional locking and release. Tooth alignment, engagement impact, torque-loaded release force, spring sizing and safe re-engagement require separate analysis.

## 4. Fork Stroke Definition

Define the fork's linear reference coordinate along its guide axis as x.

Let:

- x_A = fork reference coordinate at Position A.
- x_B = fork reference coordinate at Position B.
- S = absolute fork travel between the two positions.

Then:

\[
S=|x_B-x_A|
\]

The sign of the movement must also be recorded so that the positive coordinate direction is consistent in the interface drawing and CAD model.

The reference point used to measure x must be a repeatable feature on the fork carriage, such as a defined datum face or pin centre. The exact feature remains to be selected from the actual fork design.

**No numerical value for x_A, x_B or S is assigned in this stage.**

## 5. Method for Deriving the Required Stroke

Derive the stroke from the external interface in the following order:

1. Identify the external component or feature that the fork must move, select, engage or disengage.
2. Define the required mechanical state at Position A.
3. Define the required mechanical state at Position B.
4. Identify the actual contact or coupling geometry between the fork and the external feature.
5. Establish the minimum movement needed to move reliably between those two states.
6. Account for required engagement depth, release clearance, operating clearance and the tolerance stack.
7. Determine the resulting fork reference coordinates x_A and x_B.
8. Calculate S = |x_B − x_A|.
9. Verify that the resulting stroke is compatible with the available module envelope and the proposed follower guide arrangement.

The stroke must not be selected solely to simplify the cam profile, reduce cam diameter or make an illustrative CAD model easier to render.

If the external mechanism has overtravel, lost motion or a separate compliant connection, document it explicitly. Do not silently include such movement in the cam stroke.

## 6. Output Interface Geometry to Be Documented

The interface drawing or sketch should show:

- Fork body and reference datum.
- Fork contact faces, slots, pins or other actual connection features.
- Direction of linear translation.
- Position A geometry.
- Position B geometry.
- External mating feature in both states.
- Required engagement and release clearances.
- Guide direction and available travel envelope.
- Mechanical stop locations, if applicable.
- Any intentional free play, lost motion or compliance.

The interface must distinguish the fork's commanded travel from any movement that occurs in the external mechanism after contact.

No specific slot, pin, hook, jaw, groove or coupling shape is selected by this document. The correct interface must follow the actual external mechanism design.

## 7. Force and Reaction Information

The fork interface must be assessed for the force it transmits in both directions.

Record or determine:

| Parameter | Symbol | Status |
|---|---|---|
| External force during A-to-B movement | F_AB | TBD |
| External force during B-to-A movement | F_BA | TBD |
| Force direction relative to fork axis | — | TBD |
| Maximum static holding force at A | F_A | TBD |
| Maximum static holding force at B | F_B | TBD |
| Impact or transient force | — | TBD |
| Duty cycle / expected number of operations | — | TBD |

The load path must be identified from the external contact feature through the fork, carriage, roller follower, groove, cam shaft, reduction train and supporting frame as applicable.

The closed groove provides positive geometric guidance of the roller, but it does not by itself establish the strength or safe holding capacity of the complete mechanism.

The fork guide should carry lateral reactions and prevent unwanted rotation or tilting. The follower roller should transmit the intended cam motion, not serve as the only structural guide for the fork.

## 8. Stops, Dwell and Position Repeatability

Mechanical end stops may provide assembly references or overload protection. They must not be used to correct an incorrectly calculated cam stroke during normal operation.

At each dwell position, verify:

- The fork reaches the intended interface state.
- The cam profile provides the required stationary dwell.
- External load cannot cause unacceptable movement.
- The fork does not rely on impact against a stop to establish its normal position.
- Tolerance, backlash and elastic deflection do not defeat engagement or release.

If the external mechanism requires a positive lock or detent to hold its state, that requirement must be identified at the interface. It must not be assumed that the cam dwell alone supplies the required locking function.

## 9. Required Interface Evidence

Before the fork stroke can be approved, prepare at least one of the following based on the actual mechanism:

- A dimensioned interface drawing.
- A dimensioned mechanical sketch showing both fork positions.
- A CAD assembly or section view showing the fork and the mating external feature in both states.

The evidence must include enough dimensions to establish the two fork positions and their required clearance or engagement conditions.

A conceptual sketch without a scale or dimensional reference may help explain the mechanism, but it is not sufficient to freeze the stroke.

## 10. Parameter Register Updates

Once the interface has been defined and reviewed, update the design-parameter register with:

| Parameter | Required update |
|---|---|
| Fork stroke S | Approved measured or derived value, with units |
| Fork coordinate x_A | Approved datum coordinate |
| Fork coordinate x_B | Approved datum coordinate |
| Fork interface geometry | Drawing or CAD reference |
| Required engagement clearance | Value and derivation |
| Required release clearance | Value and derivation |
| Fork operating force | Defined or measured load envelope |
| Position repeatability | Required tolerance or acceptance criterion |

Each value must include its source: measurement, interface drawing, calculation or explicit design decision. Do not mark a value approved merely because it has been entered into a CAD parameter file.

## 11. Inputs Still Needed

The functional external feature and the two operating states are now identified at concept level: the fork pushes a spring-loaded pivoting lever carrying a pawl; the spring-biased default state locks the ring gear in both directions, and fork actuation releases it. The detailed geometry and numerical separation between these states remain undefined.

The remaining interface-definition inputs are:

1. A sketch, drawing or CAD view showing the fork contact point on the lever and the lever pivot.
2. The lever's angular positions in the engaged and released states, or enough dimensions to derive them.
3. Pawl engagement depth and the minimum clearance required to clear the ring-gear teeth, including tolerance and deflection allowances.
4. The fork's intended contact feature (for example, a pad, pin, slot or clevis) and its datum.
5. The spring arrangement and force direction, at least conceptually; spring rate and preload may remain TBD pending load analysis.
6. The expected ring-gear torque/load conditions during locking and release, including whether release may be commanded while the pawl is torque-loaded.

The external locking mechanism remains outside the timing-cam module. Only its fork mating interface and required linear movement are used to derive the timing module's output stroke.

## 12. Stage 5 Review and Approval Gate

Before freezing the fork stroke, review and approve:

- [x] The external feature controlled by the fork is identified at concept level: a spring-loaded pivoting lever carrying a ring-gear locking pawl.
- [x] The default condition is spring-biased pawl engagement, locking the ring gear in both rotational directions.
- [x] The commanded condition is fork-driven lever movement that clears the pawl from the ring-gear teeth.
- [x] The pawl remains mechanically connected to the lever throughout its movement.
- [ ] The detailed pawl/tooth geometry is demonstrated to provide positive bidirectional locking.
- [ ] Position A is defined as a physical interface condition.
- [ ] Position B is defined as a physical interface condition.
- [ ] A repeatable fork measurement datum is identified.
- [ ] The required travel S is derived from the two interface states.
- [ ] Engagement and release clearances are accounted for.
- [ ] Force directions and load envelope are identified or explicitly left TBD.
- [ ] Guide reactions and the intended load path are understood.
- [ ] The stroke fits the proposed independent module envelope.

**Stage 5 outcome:** The fork's external actuation concept and functional states are now established. The fork pushes a spring-loaded pivoting lever carrying a pawl; spring bias provides the default engaged state, and fork actuation produces release. The engaged locking geometry must restrain the ring gear in both directions. The detailed fork-to-lever contact geometry, lever pivot geometry, engagement depth, release clearance, force envelope and numerical fork stroke remain TBD. Stage 5 is therefore functionally clarified but the numerical stroke is not yet approved.

**Next action:** Complete the interface sketch or drawing showing the fork, lever pivot, lever contact point and pawl positions in both states. Derive the required fork stroke from the lever movement and required pawl engagement/release clearances. Once the stroke and remaining numerical inputs are approved, proceed to Numerical Cam Profile Calculation and Parametric CAD Prototype. That work will also require transition-angle, speed, load and follower-geometry inputs.

**Design control principle:** The fork stroke is an output-interface requirement. Derive it from the two required mechanical states; do not invent it from the cam.
