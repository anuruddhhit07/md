import test from "node:test";
import assert from "node:assert/strict";
import {
  DESIGN_BASELINE, calculateTiming, evaluateForkAtAngle, generateProfile,
  calculateInputSynchronization, calculatePeakKinematics, calculateTimeDomain,
  calculateRollerCentrePoint, validateGeometryInputs
} from "./calculator-core.js";

test("controlled baseline remains aligned with Stage 6", () => {
  assert.equal(DESIGN_BASELINE.forkStrokeMm, 5);
  assert.equal(DESIGN_BASELINE.inputToCamRatio, 10);
  assert.equal(DESIGN_BASELINE.camCycleDeg, 360);
  assert.equal(DESIGN_BASELINE.dwellRatioA, 0.7);
  assert.equal(DESIGN_BASELINE.dwellRatioB, 0.3);
});

test("timing schedule preserves 70:30 stationary dwell ratio", () => {
  const t = calculateTiming({ alphaDeg: 60, betaDeg: 40 });
  assert.ok(Math.abs(t.cycleCheckDeg - 360) < 1e-10);
  assert.ok(Math.abs(t.dwellRatio - 7/3) < 1e-10);
  assert.equal(t.totalDwellDeg, 260);
  assert.equal(t.dwellADeg, 182);
  assert.equal(t.dwellBDeg, 78);
});

test("invalid transition angles are rejected", () => {
  assert.throws(() => calculateTiming({ alphaDeg: 0, betaDeg: 20 }), /greater than zero/);
  assert.throws(() => calculateTiming({ alphaDeg: 180, betaDeg: 180 }), /less than 360/);
});

test("quintic motion joins dwell at displacement, velocity and acceleration", () => {
  const t = calculateTiming({ alphaDeg: 60, betaDeg: 40 });
  const start = evaluateForkAtAngle(t.riseStartDeg, t);
  const end = evaluateForkAtAngle(t.riseEndDeg, t);
  assert.equal(start.positionMm, 0);
  assert.equal(end.positionMm, 5);
  assert.equal(start.dxdTheta, 0);
  assert.equal(end.dxdTheta, 0);
  assert.equal(start.d2xdTheta2, 0);
  assert.equal(end.d2xdTheta2, 0);
});

test("return transition closes at Position A and profile includes exact boundaries", () => {
  const rows = generateProfile({ alphaDeg: 60, betaDeg: 40 });
  assert.equal(rows[0].thetaDeg, 0);
  assert.equal(rows.at(-1).thetaDeg, 360);
  assert.equal(rows.at(-1).positionMm, 0);
  assert.ok(rows.some(r => Math.abs(r.thetaDeg - 182) < 1e-10));
  assert.ok(rows.some(r => Math.abs(r.thetaDeg - 242) < 1e-10));
});

test("input synchronization follows 10:1 ratio", () => {
  assert.equal(calculateInputSynchronization(36).inputRotations, 1);
  assert.equal(calculateInputSynchronization(360).inputRotations, 10);
  assert.equal(calculateInputSynchronization(90).inputAngleDeg, 900);
});

test("peak quintic angular derivatives use radians", () => {
  const p = calculatePeakKinematics({ alphaDeg: 90, betaDeg: 90 });
  const delta = Math.PI/2;
  assert.ok(Math.abs(p.rise.maxAbsDxDTheta - 9.375/delta) < 1e-10);
  assert.ok(Math.abs(p.rise.maxAbsD2xDTheta2 - 28.8675134595/delta**2) < 1e-8);
});

test("time-domain calculations are optional and use cam speed after reduction", () => {
  const peaks = calculatePeakKinematics({ alphaDeg: 90, betaDeg: 90 });
  assert.equal(calculateTimeDomain({ peakKinematics: peaks, inputRpm: "" }), null);
  const result = calculateTimeDomain({ peakKinematics: peaks, inputRpm: 60 });
  assert.equal(result.camRpm, 6);
  assert.equal(result.camCycleSeconds, 10);
});

test("roller centre coordinate transform follows Stage 4", () => {
  const p = calculateRollerCentrePoint({ thetaDeg: 90, forkPositionMm: 5, guideOffsetMm: 2 });
  assert.ok(Math.abs(p.xMm - 2) < 1e-10);
  assert.ok(Math.abs(p.yMm + 5) < 1e-10);
});

test("geometry offset input requires actual values and validates clearance", () => {
  assert.throws(() => validateGeometryInputs({ guideOffsetMm: NaN, rollerRadiusMm: 2, clearanceMm: 0.1 }), /required/);
  assert.throws(() => validateGeometryInputs({ guideOffsetMm: 0, rollerRadiusMm: 2, clearanceMm: -0.1 }), /negative/);
  assert.equal(validateGeometryInputs({ guideOffsetMm: 0, rollerRadiusMm: 2, clearanceMm: 0.2 }).centrelineOffsetMm, 2.2);
});
