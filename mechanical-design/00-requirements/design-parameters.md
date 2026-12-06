# Timing Cam Mechanism — Design Parameter Register

**Document:** Timing Cam Design Parameters — V1.0  
**Status:** Initial register; values are not manufacturing release dimensions  
**Parent specification:** [Mechanism Requirements](mechanism-requirements.md)  
**Units convention:** Millimetres (mm), degrees (°), revolutions and newtons (N) where applicable. Units for every future numeric parameter must be stated explicitly.

---

## 1. Purpose and Use

This register separates the timing module's design information into three categories:

1. **Fixed requirements:** Requirements established by the V1.0 mechanism specification. These are not to be changed during CAD development without an explicit design decision and a corresponding requirements revision.
2. **Calculated values:** Values derived directly from fixed requirements or from subsequently approved engineering inputs. The calculation basis must be recorded.
3. **TBD / to be finalized:** Dimensions and operating values that remain open and must be established through engineering calculations, interface definition, or prototype testing.

A value listed as calculated is not automatically a manufacturing dimension. It remains subject to verification where noted.

## 2. Fixed Requirements

| ID | Parameter | Value | Unit | Definition / constraint |
|---|---|---:|---|---|
| FR-001 | Input rotations per cycle | 10 | input rev | One complete timing cycle requires ten input-shaft revolutions. |
| FR-002 | Cam rotations per cycle | 1 | cam rev | One complete timing cycle corresponds to one cam revolution. |
| FR-003 | Input-to-cam reduction | 10:1 | ratio | Input : cam speed/rotation ratio is 10:1 reduction. |
| FR-004 | Cam cycle angle | 360 | ° | One complete cam revolution. |
| FR-005 | Position A target occupancy | 70 | % | Target share of the cycle for which the fork is in Position A. |
| FR-006 | Position B target occupancy | 30 | % | Target share of the cycle for which the fork is in Position B. |
| FR-007 | Output states | 2 | positions | The fork has Position A and Position B. |
| FR-008 | Output motion | Linear | — | The fork translates between two endpoints. |
| FR-009 | Operating sequence | A → B → A | — | The sequence repeats once per cam revolution. |
| FR-010 | Input direction assumption | One defined direction | — | Initial design assumes one direction; reversal handling is not yet specified. |
| FR-011 | Preferred cam concept | Closed-groove face cam or equivalent positive-drive arrangement | — | Must positively guide the follower in both directions, subject to detailed design verification. |
| FR-012 | Follower concept | Roller follower | — | Roller follower transfers cam motion to the fork linkage. |
| FR-013 | Development boundary | Independent timing module | — | Planetary gear system, ring gear, radial locking pawl and weight-lifting system are excluded from the initial module. |

## 3. Calculated Values

These values follow mathematically from the fixed timing requirements. They do not establish the final physical cam profile.

| ID | Parameter | Calculation | Value | Unit | Status / note |
|---|---|---|---:|---|---|
| CV-001 | Cam angle per input revolution | 360° ÷ 10 | 36 | °/input rev | Ideal ratio relationship. |
| CV-002 | Cam revolutions per input revolution | 1 ÷ 10 | 0.1 | cam rev/input rev | Ideal ratio relationship. |
| CV-003 | Position A target equivalent angle | 360° × 0.70 | 252 | ° | Target state-occupancy equivalent; not final A dwell angle. |
| CV-004 | Position B target equivalent angle | 360° × 0.30 | 108 | ° | Target state-occupancy equivalent; not final B dwell angle. |
| CV-005 | Total target occupancy | 70% + 30% | 100 | % | Covers the complete cycle. |
| CV-006 | Total cycle angle | 252° + 108° | 360 | ° | Equivalent occupancy-angle accounting only. |

### 3.1 Ideal synchronization reference

| Input rotations | Cam rotations | Cam angle |
|---:|---:|---:|
| 0 | 0.0 | 0° |
| 1 | 0.1 | 36° |
| 2 | 0.2 | 72° |
| 3 | 0.3 | 108° |
| 4 | 0.4 | 144° |
| 5 | 0.5 | 180° |
| 6 | 0.6 | 216° |
| 7 | 0.7 | 252° |
| 8 | 0.8 | 288° |
| 9 | 0.9 | 324° |
| 10 | 1.0 | 360° |

This table describes the ideal reduction relationship only. It does not assign fork states or transition locations to these input-rotation counts.

## 4. TBD — Mechanical Dimensions and Geometry

The following values must remain unset until the relevant interfaces and engineering calculations are completed.

| ID | Parameter | Current status | Required basis / decision |
|---|---|---|---|
| TBD-001 | Input shaft diameter | To be determined | Input coupling, torque, material and shaft-strength requirements. |
| TBD-002 | Input shaft coupling geometry | To be determined | External drive interface and alignment requirements. |
| TBD-003 | Gear module | To be determined | Gear tooth strength, size and manufacturing method. |
| TBD-004 | Gear tooth counts | To be determined | Must produce the exact overall 10:1 ratio with practical geometry. |
| TBD-005 | Gear centre distances | To be calculated | Derived from selected gear geometry and layout. |
| TBD-006 | Gear stage arrangement | Candidate only | Two stages of 2:1 and 5:1 are one possible arrangement, not an approved final selection. |
| TBD-007 | Gear backlash target | To be determined | Timing accuracy, manufacturing capability and operating clearance. |
| TBD-008 | Cam outside diameter | To be determined | Cam profile, follower geometry, pressure angle and packaging. |
| TBD-009 | Cam thickness | To be determined | Groove geometry, stiffness, contact loading and manufacturing method. |
| TBD-010 | Cam groove centreline/profile | To be calculated | Required displacement law, dwell and transition design. |
| TBD-011 | Groove width and depth | To be calculated | Roller diameter, running clearance, retention and contact strength. |
| TBD-012 | Cam shaft diameter | To be determined | Torque, bearing arrangement and shaft strength. |
| TBD-013 | Fork stroke | **5 mm provisional prototype baseline (approved); final value adjustable** | Use 5 mm for the first numerical cam-profile calculation and parametric CAD prototype. Revisit against the external lever/pawl interface before final integration or manufacturing release. |
| TBD-014 | Fork dimensions | To be determined | Stroke, stiffness, guidance and connection interface. |
| TBD-015 | Follower roller diameter | To be selected | Groove curvature, contact stress and packaging. |
| TBD-016 | Follower pin diameter | To be determined | Follower load and bearing/contact arrangement. |
| TBD-017 | Follower offset / location | To be calculated | Cam geometry, pressure angle and fork guidance. |
| TBD-018 | Bearing types and sizes | To be selected | Shaft loads, speed, life and available space. |
| TBD-019 | Frame dimensions | To be determined | Component layout, stiffness, assembly and access. |
| TBD-020 | Fastener sizes and locations | To be determined | Frame and component mounting loads. |
| TBD-021 | Manufacturing tolerances | To be specified | Selected manufacturing process and required repeatability. |
| TBD-022 | Running clearances | To be calculated | Materials, tolerances, alignment and operating conditions. |

## 5. TBD — Timing and Motion Parameters

| ID | Parameter | Current status | Required basis / decision |
|---|---|---|---|
| TBD-023 | A-to-B transition angle | To be finalized | Motion law, target occupancy and acceleration limits. |
| TBD-024 | B-to-A transition angle | To be finalized | Motion law, target occupancy and acceleration limits. |
| TBD-025 | Position A actual dwell angle | To be calculated | Must be coordinated with both transition angles and the 70% occupancy target. |
| TBD-026 | Position B actual dwell angle | To be calculated | Must be coordinated with both transition angles and the 30% occupancy target. |
| TBD-027 | Fork displacement law | To be selected | Smooth motion and acceptable velocity/acceleration. |
| TBD-028 | Maximum follower velocity | To be calculated | Cam speed and selected displacement law. |
| TBD-029 | Maximum follower acceleration | To be calculated | Cam speed and selected displacement law. |
| TBD-030 | Maximum pressure angle | To be evaluated | Cam geometry, follower location and load. |
| TBD-031 | Cam reference phase | To be defined | Assembly datum and Position A starting condition. |
| TBD-032 | Transition endpoint behaviour | To be designed | Avoid excessive impact at mechanical stops. |

**Timing interpretation rule:** The 70% and 30% values describe the target proportion of the complete cycle spent in Position A and Position B. They must not be treated as final dwell angles of 252° and 108° while finite transition intervals also exist. The final angular schedule must account for both transitions and meet the intended state-occupancy targets.

## 6. TBD — Loads and Operating Conditions

| ID | Parameter | Current status | Required basis / decision |
|---|---|---|---|
| TBD-033 | Maximum input speed | To be specified | Intended drive source and operating envelope. |
| TBD-034 | Input torque | To be calculated/measured | Gear losses, cam load, follower force and acceleration. |
| TBD-035 | Fork operating force | To be measured/defined | External mechanism interface and adjustable test load. |
| TBD-036 | Test load range | To be defined | Prototype validation plan. |
| TBD-037 | Material for cam | To be selected | Contact stress, wear, manufacturing and cost. |
| TBD-038 | Material for follower roller | To be selected | Contact stress, wear and compatibility with cam. |
| TBD-039 | Shaft and gear materials | To be selected | Strength, wear and manufacturing requirements. |
| TBD-040 | Lubrication method | To be selected | Contact type, speed, material and maintenance needs. |
| TBD-041 | Expected operating life | To be specified | Duty cycle and reliability target. |
| TBD-042 | Environmental conditions | To be specified | Temperature, dust and exposure conditions. |

## 7. Design Decisions Not Yet Frozen

The following are candidates or open decisions, not fixed design facts:

1. **Two-stage reduction:** A 2:1 first stage and 5:1 second stage is a candidate arrangement only. Tooth counts and geometry must be calculated before selection.
2. **Cam type:** A closed-groove face cam is the preferred initial concept. An equivalent positive-drive arrangement remains acceptable if justified.
3. **Fork guidance:** Two parallel guide surfaces or a suitable linear guide arrangement are both open options.
4. **Fork holding:** The dwell geometry must be assessed against expected external force. A separate detent or locking arrangement may be needed.
5. **Input reversal:** Initial operation assumes one direction. A one-way coupling is not yet selected.
6. **Materials and manufacturing:** No material, process or tolerance is frozen in this register.

## 8. CAD Modelling Rules for the Initial iPad Workflow

The initial CAD source will use OpenSCAD.

- Use millimetres for all linear dimensions.
- Use degrees for angular parameters.
- Keep design inputs in a clearly identified parameter section.
- Calculate derived dimensions from named parameters wherever practical.
- Do not invent values for TBD parameters.
- Where a visual placeholder is needed, label it clearly as illustrative and keep it separate from approved engineering parameters.
- Keep each component in its own source file when component modelling begins.
- Record the source specification and parameter-register revision used for each model.
- Exported STL files are visualization/manufacturing mesh outputs; they do not replace the editable .scad source.
- STEP and native FreeCAD files may be generated later through a suitable CAD conversion workflow; they are not direct OpenSCAD source outputs.

## 9. Change Control

Any change to a fixed requirement must be explicitly reviewed and reflected in the mechanism requirements document.

When a TBD value is resolved:

1. Record the selected value and unit.
2. Record its calculation, measurement or decision basis.
3. Identify the related component and interface.
4. Update this register.
5. Update affected CAD parameters and documentation.
6. Preserve the prior revision history.

A parameter is not considered approved for manufacturing merely because it has been entered into a CAD model.

---

**Design control principle:** Keep fixed requirements, calculated results, candidate concepts and unresolved parameters visibly separate. Do not convert an assumption into a design requirement without an explicit decision.
