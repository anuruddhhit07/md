# Timing Cam Mechanism

## Independent Mechanical Timing and Fork Actuation Module

**Document:** Timing Cam Design — V1.0  
**Status:** Initial Engineering Design Draft  
**Design approach:** Fully mechanical, independently testable module  
**Primary function:** Convert a predetermined number of input-shaft rotations into a timed, two-position fork movement.

---

## 1. Design Objective

The objective is to develop an independent mechanical timing module that receives rotational input and produces a controlled two-position output through a cam-operated fork.

The module must work independently of the final application. It must not depend on the planetary gear system, ring gear, or radial locking pawl during its development and testing.

The module will have two mechanical interfaces:

1. **Input interface:** Receives rotation from an external shaft.
2. **Output interface:** Produces controlled linear movement through a fork.

The input and output interfaces will be designed so that they can be connected to the main mechanical system at a later stage without changing the fundamental timing mechanism.

## 2. Fundamental Design Concept

The selected timing arrangement is:

- Every 10 rotations of the input shaft produce one complete rotation of the timing cam.
- The timing cam controls a fork with two positions.
- The fork remains in Position A for approximately 70% of the cycle.
- The fork remains in Position B for approximately 30% of the cycle.
- The transition between the two positions is mechanically controlled by the cam profile.
- At the end of one complete cycle, the fork returns to Position A and the sequence repeats.

### Initial timing parameters

| Parameter | Initial specification |
|---|---:|
| Input rotations per cycle | 10 |
| Cam rotations per cycle | 1 |
| Input-to-cam ratio | 10:1 reduction |
| Cam rotation per cycle | 360° |
| Position A target occupancy | 70% |
| Position B target occupancy | 30% |
| Position A equivalent angle | 252° |
| Position B equivalent angle | 108° |
| Output positions | 2 |
| Output movement | Linear fork movement |

The 10:1 ratio is a fundamental design requirement.

## 3. Main Mechanical Components

The independent module consists of the following components.

### 3.1 Input Shaft

The input shaft receives rotation from an external mechanical source.

Its responsibilities are:

- Transmit rotational motion to the reduction gear train.
- Provide a defined rotational direction.
- Drive the timing cam through the gear reduction.
- Provide a mechanical connection point for future integration.

The input shaft should have a standard coupling interface so that different input sources can be tested without redesigning the module.

### 3.2 Gear Reduction System

The gear train converts input rotation into slower cam rotation.

**Required ratio: Input : Cam = 10 : 1.**

For every 10 input-shaft rotations, the cam completes one rotation.

A two-stage gear train can be used.

One possible arrangement:

- First stage: 2:1 reduction.
- Second stage: 5:1 reduction.
- Overall reduction: 10:1.

The actual gear tooth counts, module, centre distances, and shaft positions will be established during detailed mechanical design.

The gear train must be supported by bearings and a rigid frame to prevent excessive backlash, shaft misalignment, or gear disengagement.

### 3.3 Timing Cam

The timing cam is the central control component.

It converts continuous rotation into two-position output movement.

The cam profile must provide:

- A dwell region for Position A.
- A controlled transition from A to B.
- A dwell region for Position B.
- A controlled transition from B to A.

The cam must complete one full revolution for every 10 input-shaft rotations.

The initial preferred concept is a **closed-groove face cam** or an equivalent positive-drive cam arrangement.

A closed groove allows a roller follower to be guided in both directions by the cam profile. This is preferable to relying exclusively on a return spring when positive movement in both directions is required.

### 3.4 Cam Follower

A roller follower contacts the cam profile and transfers its movement to the fork linkage.

Its functions are:

- Follow the cam profile.
- Convert cam geometry into controlled displacement.
- Reduce sliding friction through rolling contact.
- Transfer the required force to the output mechanism.

The follower should be mounted on a guided mechanism to prevent lateral movement and unwanted rotation.

### 3.5 Fork Mechanism

The fork is the output component.

It translates between two defined positions:

- **Position A:** First mechanical endpoint.
- **Position B:** Second mechanical endpoint.

The fork will initially be designed as a straight-line sliding mechanism.

Its functions are:

- Transfer follower movement to an external mechanism.
- Maintain the selected output position during each dwell.
- Provide repeatable movement between both endpoints.
- Provide a connection point for future integration.

The fork should be guided by two parallel surfaces or a suitable linear guide arrangement.

The output interface should include mechanical stops to define the two positions independently of minor manufacturing tolerances.

### 3.6 Frame and Bearing Supports

The frame supports:

- Input shaft.
- Reduction gear shafts.
- Cam shaft.
- Follower.
- Fork guide.

The frame must maintain gear alignment and cam-follower alignment under operating loads.

The frame can initially be manufactured as a modular prototype structure.

## 4. Operating Principle

The complete operating cycle is divided into two principal states.

### State A — Fork in Position A

During the first portion of the cam cycle:

1. The input shaft rotates.
2. The reduction gear train transfers motion to the cam.
3. The cam rotates slowly.
4. The follower remains in the cam’s Position A dwell region.
5. The fork remains at Position A.
6. Additional input rotations continue without changing the fork position.

The cam continues rotating while the fork remains stationary.

**Target occupancy:** approximately 70% of one complete cycle.

### Transition A to B

When the cam reaches the transition region:

1. The cam profile moves the follower.
2. The follower transfers displacement to the fork.
3. The fork moves from Position A to Position B.
4. The movement is controlled by the cam profile.

The transition must be sufficiently short to preserve the intended timing.

The fork must not collide with its mechanical stops at excessive speed.

### State B — Fork in Position B

After reaching Position B:

1. The follower enters the second dwell region.
2. The fork remains at Position B.
3. The input shaft continues rotating.
4. The cam continues through the remaining cycle.

**Target occupancy:** approximately 30% of one complete cycle.

### Transition B to A

At the end of the cam cycle:

1. The cam reaches the return transition.
2. The follower moves in the opposite direction.
3. The fork returns to Position A.
4. The cam completes its 360° revolution.
5. The next cycle begins.

This sequence repeats for every additional 10 input-shaft rotations.

## 5. Cam Timing and Profile Requirements

The initial timing concept is based on a 360° cam revolution.

The nominal timing targets are:

| Fork state | Target share | Equivalent angle |
|---|---:|---:|
| Position A | 70% | 252° |
| Position B | 30% | 108° |
| Total | 100% | 360° |

A real cam requires finite angular travel to move the follower.

Therefore, the final profile must distinguish between:

- Dwell angle at Position A.
- Transition angle from A to B.
- Dwell angle at Position B.
- Transition angle from B to A.

The initial 70%/30% specification represents the intended overall state occupancy. The exact dwell angles will be finalized after defining the transition durations.

The cam profile must avoid sudden displacement discontinuities, sharp corners, and excessive follower acceleration.

A smooth rise-and-return profile is preferred.

The final profile will be evaluated for:

- Maximum follower displacement.
- Maximum follower velocity.
- Maximum follower acceleration.
- Pressure angle.
- Contact stress.
- Follower contact retention.
- Required input torque.

## 6. Mechanical Synchronization

The reduction gear train establishes synchronization between input rotation and cam position.

The relationship is:

**Cam rotation = Input rotation / 10**

For example:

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

This table illustrates the ideal gear relationship. The exact fork transition positions will depend on the finalized cam profile.

The cam must have a defined reference position so that the mechanism can be assembled and tested with a known starting phase.

## 7. Output Fork Interface

The fork will be treated as an independent mechanical output.

The initial output specification will include:

- Linear movement between two endpoints.
- Defined stroke length.
- Repeatable Position A.
- Repeatable Position B.
- Mechanical travel stops.
- A rigid external connection point.

The final stroke length is not yet specified because it depends on the load and movement required by the mechanism to which the fork will eventually connect.

For initial testing, the fork should operate against an adjustable test load.

The test arrangement must allow measurement of:

- Fork displacement.
- Fork operating force.
- Transition time.
- Position repeatability.
- Mechanical backlash.

The final connection to the radial ring-gear locking pawl will be designed separately.

## 8. Reset and Repetition

The module must repeat its operating sequence without manual intervention after the initial phase has been established.

The expected sequence is:

1. Start at Position A.
2. Input shaft rotates.
3. Cam rotates through its first dwell region.
4. Fork moves to Position B.
5. Fork remains at Position B.
6. Fork returns to Position A.
7. Cam completes one revolution.
8. The next cycle starts.

The cam itself provides the timing sequence.

The design must also ensure that the fork does not become stuck between positions if the input shaft stops during a transition.

The selected closed-groove cam concept should provide positive follower positioning, subject to adequate clearances and mechanical strength.

## 9. Important Design Considerations

### 9.1 Holding the Fork

The fork must remain at its intended position during the dwell periods.

The cam geometry and follower arrangement must prevent unintended movement caused by external forces.

If the future connected mechanism applies substantial force, the final design may require an additional mechanical detent or locking arrangement.

The cam and gear train should not automatically be assumed to be suitable load-holding devices.

### 9.2 Backlash

Backlash in the reduction gears can affect the exact angular timing.

The design should minimize unnecessary gear backlash while maintaining adequate operating clearance.

### 9.3 Input Reversal

The initial design assumes rotation in one defined direction.

If the input shaft reverses, the cam will also reverse unless an independent one-way coupling is incorporated.

The need for a one-way input coupling will be evaluated separately.

### 9.4 Input Stopping

The mechanism must tolerate the input shaft stopping at any point in the cam cycle.

In particular, the follower and fork must not become mechanically unstable during a transition.

### 9.5 Mechanical Overload

The fork must not be forced beyond its designed stroke.

Mechanical stops should protect the follower, cam, and linkage from excessive displacement.

## 10. Initial Prototype and Validation Plan

The first prototype will test only the timing module.

No planetary gears, ring gear, or weight-lifting system will be included.

### Prototype components

1. Input shaft.
2. Two-stage 10:1 reduction gear train.
3. Cam shaft.
4. Timing cam.
5. Roller follower.
6. Sliding fork.
7. Linear guide.
8. Supporting frame.
9. Bearings and fasteners.
10. Adjustable test load.

### Validation tests

**Test 1 — Gear ratio**  
Verify that 10 input rotations produce exactly one cam rotation.

**Test 2 — Position A dwell**  
Verify that the fork remains at Position A during the intended portion of the cycle.

**Test 3 — Transition A to B**  
Verify that the cam moves the fork smoothly and consistently to Position B.

**Test 4 — Position B dwell**  
Verify that the fork remains at Position B during the intended portion of the cycle.

**Test 5 — Return transition**  
Verify that the fork returns to Position A without jamming or losing follower contact.

**Test 6 — Repeated operation**  
Run multiple cycles and check for timing variation, wear, backlash, and mechanical interference.

**Test 7 — Variable input speed**  
Test the module at different input speeds to evaluate follower acceleration, impact, and repeatability.

**Test 8 — Stopping during transition**  
Stop the input shaft at different cam angles and verify that the mechanism remains mechanically stable.

### Acceptance criteria

- Correct 10:1 input-to-cam ratio.
- One complete operating cycle per cam revolution.
- Repeatable two-position fork movement.
- No follower disengagement.
- No mechanical jamming.
- No excessive impact at the endpoints.
- No unacceptable timing drift.
- Reliable repeated operation.

## 11. Items to Finalize During Detailed Engineering

The following dimensions and parameters are intentionally not frozen in V1.0:

| Parameter | Status |
|---|---|
| Input shaft diameter | To be determined |
| Gear module and tooth counts | To be determined |
| Cam diameter | To be determined |
| Cam thickness | To be determined |
| Cam profile | To be calculated |
| Fork stroke | To be determined |
| Fork operating force | To be measured/defined |
| Follower roller diameter | To be determined |
| Transition angles | To be finalized |
| Bearing sizes | To be selected |
| Frame dimensions | To be determined |
| Maximum input speed | To be specified |

These parameters should be established through mechanical calculations and prototype testing rather than arbitrary assumptions.

## 12. Final Design Boundary

This document establishes the independent Timing Cam Module.

The module is responsible only for:

- Receiving rotational input.
- Reducing input speed by 10:1.
- Generating a timed cam rotation.
- Producing two-position fork movement.
- Repeating the operating sequence.

It is not responsible for:

- Lifting or lowering the weight.
- Driving the planetary gear carrier.
- Locking or releasing the planetary ring gear directly.
- Controlling the final energy-release speed.

Those functions belong to the main mechanical system and will be integrated after the timing module has been independently designed and validated.

## 13. Next Development Stage

The next stage is **Detailed Cam and Follower Design**.

It will establish:

1. Exact cam profile.
2. Dwell and transition angles.
3. Fork stroke.
4. Follower arrangement.
5. Cam and follower dimensions.
6. Gear-train tooth counts.
7. Input torque requirements.
8. Mechanical drawings for prototype fabrication.

The independent timing module must be validated before integration with the planetary gear accumulator.

**Design principle:** Develop and validate the timing mechanism independently first; integrate it with the main energy-storage mechanism only after its operation is reliable.
