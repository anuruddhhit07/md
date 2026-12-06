# Stage 5 — Fork Output Interface and Stroke Definition

**Document:** Fork Output Interface and Stroke Definition — Stage 5  
**Revision:** 0.1  
**Status:** Interface-definition plan — physical interface and stroke remain TBD  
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

The fork transfers movement to an external mechanism. The exact external connection has not yet been defined in the available design baseline. In particular, this stage does not assume that the fork directly engages the radial ring-gear locking pawl.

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

The current design record does not yet identify the exact external feature engaged by the fork or the physical separation between its two required states.

The next interface-definition action therefore requires the actual external mechanism arrangement, specifically:

1. The component or feature the fork must engage or move.
2. What the fork must do in Position A.
3. What the fork must do in Position B.
4. A sketch, drawing or dimensions showing the two positions, if available.

The external mechanism can remain outside the timing-cam module. Only its mating interface and required movement need to be defined here.

## 12. Stage 5 Review and Approval Gate

Before freezing the fork stroke, review and approve:

- [ ] The actual external feature controlled by the fork is identified.
- [ ] Position A is defined as a physical interface condition.
- [ ] Position B is defined as a physical interface condition.
- [ ] A repeatable fork measurement datum is identified.
- [ ] The required travel S is derived from the two interface states.
- [ ] Engagement and release clearances are accounted for.
- [ ] Force directions and load envelope are identified or explicitly left TBD.
- [ ] Guide reactions and the intended load path are understood.
- [ ] The stroke fits the proposed independent module envelope.

**Stage 5 outcome:** The method for defining the fork stroke and output interface is established. The actual interface geometry and numerical stroke remain TBD until the external mating mechanism is defined.

**Next stage after interface approval:** Numerical Cam Profile Calculation and Parametric CAD Prototype. This will use the approved fork stroke and interface coordinates, together with transition-angle, speed, load and follower-geometry inputs, to calculate and validate a numerical groove profile.

**Design control principle:** The fork stroke is an output-interface requirement. Derive it from the two required mechanical states; do not invent it from the cam.
