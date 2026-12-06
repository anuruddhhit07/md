/**
 * Timing-cam calculation core.
 * Units: angles in degrees at the API boundary; angular derivatives use radians.
 * No physical groove is generated unless its independent geometry inputs are supplied.
 */

export const DESIGN_BASELINE = Object.freeze({
  camCycleDeg: 360,
  inputToCamRatio: 10,
  inputRotationsPerCamCycle: 10,
  forkPositionAMm: 0,
  forkPositionBMm: 5,
  forkStrokeMm: 5,
  dwellRatioA: 0.7,
  dwellRatioB: 0.3,
  motionLaw: "quintic"
});

const DEG = Math.PI / 180;

function finitePositive(value, name) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a finite number greater than zero.`);
  }
}

export function calculateTiming({ alphaDeg, betaDeg }) {
  finitePositive(alphaDeg, "A-to-B transition angle α");
  finitePositive(betaDeg, "B-to-A transition angle β");
  const transitionTotalDeg = alphaDeg + betaDeg;
  if (transitionTotalDeg >= DESIGN_BASELINE.camCycleDeg) {
    throw new RangeError("The sum of transition angles must be less than 360°.");
  }

  const totalDwellDeg = DESIGN_BASELINE.camCycleDeg - transitionTotalDeg;
  const dwellADeg = totalDwellDeg * DESIGN_BASELINE.dwellRatioA;
  const dwellBDeg = totalDwellDeg * DESIGN_BASELINE.dwellRatioB;
  const riseEndDeg = dwellADeg + alphaDeg;
  const returnStartDeg = riseEndDeg + dwellBDeg;

  return Object.freeze({
    alphaDeg, betaDeg, transitionTotalDeg, totalDwellDeg,
    dwellADeg, dwellBDeg, riseStartDeg: dwellADeg,
    riseEndDeg, returnStartDeg, cycleEndDeg: 360,
    dwellRatio: dwellADeg / dwellBDeg,
    cycleCheckDeg: dwellADeg + alphaDeg + dwellBDeg + betaDeg
  });
}

export function normalizedMotion(u, law = "quintic") {
  const t = Math.min(1, Math.max(0, u));
  if (law === "quintic") {
    return {
      s: 10*t**3 - 15*t**4 + 6*t**5,
      ds: 30*t**2*(1-t)**2,
      d2s: 60*t - 180*t**2 + 120*t**3,
      d3s: 60 - 360*t + 360*t**2
    };
  }
  if (law === "cycloidal") {
    const a = 2 * Math.PI * t;
    return {
      s: t - Math.sin(a)/(2*Math.PI),
      ds: 1 - Math.cos(a),
      d2s: 2*Math.PI*Math.sin(a),
      d3s: 4*Math.PI**2*Math.cos(a)
    };
  }
  throw new RangeError(`Unsupported motion law: ${law}`);
}

export function evaluateForkAtAngle(thetaDeg, timing, {
  strokeMm = DESIGN_BASELINE.forkStrokeMm,
  positionAMm = DESIGN_BASELINE.forkPositionAMm,
  motionLaw = DESIGN_BASELINE.motionLaw
} = {}) {
  if (!Number.isFinite(thetaDeg)) throw new TypeError("Cam angle must be finite.");
  finitePositive(strokeMm, "Fork stroke");
  const theta = ((thetaDeg % 360) + 360) % 360;
  let segment, u, widthDeg, direction, motion;

  if (theta <= timing.riseStartDeg || theta >= 360 - 1e-12) {
    return { thetaDeg, normalized: 0, positionMm: positionAMm, dxdTheta: 0, d2xdTheta2: 0, d3xdTheta3: 0, segment: "A dwell" };
  }
  if (theta < timing.riseEndDeg) {
    segment = "A→B"; widthDeg = timing.alphaDeg;
    u = (theta - timing.riseStartDeg) / widthDeg;
    direction = 1;
  } else if (theta <= timing.returnStartDeg) {
    return { thetaDeg, normalized: 1, positionMm: positionAMm + strokeMm, dxdTheta: 0, d2xdTheta2: 0, d3xdTheta3: 0, segment: "B dwell" };
  } else {
    segment = "B→A"; widthDeg = timing.betaDeg;
    u = (theta - timing.returnStartDeg) / widthDeg;
    direction = -1;
  }

  motion = normalizedMotion(u, motionLaw);
  const delta = widthDeg * DEG;
  const q = direction === 1 ? motion.s : 1 - motion.s;
  const sign = direction;
  return {
    thetaDeg,
    normalized: q,
    positionMm: positionAMm + strokeMm*q,
    dxdTheta: sign * strokeMm * motion.ds / delta,
    d2xdTheta2: sign * strokeMm * motion.d2s / (delta**2),
    d3xdTheta3: sign * strokeMm * motion.d3s / (delta**3),
    segment
  };
}

export function calculatePeakKinematics({ alphaDeg, betaDeg, strokeMm = 5, motionLaw = "quintic" }) {
  finitePositive(strokeMm, "Fork stroke");
  const constants = motionLaw === "quintic"
    ? { maxDs: 1.875, maxD2s: 10/Math.sqrt(3), maxD3s: 60 }
    : motionLaw === "cycloidal"
      ? { maxDs: 2, maxD2s: 2*Math.PI, maxD3s: 4*Math.PI**2 }
      : null;
  if (!constants) throw new RangeError(`Unsupported motion law: ${motionLaw}`);
  const forWidth = widthDeg => {
    const d = widthDeg * DEG;
    return {
      maxAbsDxDTheta: constants.maxDs*strokeMm/d,
      maxAbsD2xDTheta2: constants.maxD2s*strokeMm/d**2,
      maxAbsD3xDTheta3: constants.maxD3s*strokeMm/d**3
    };
  };
  return { rise: forWidth(alphaDeg), return: forWidth(betaDeg) };
}

export function calculateTimeDomain({ peakKinematics, inputRpm, inputToCamRatio = DESIGN_BASELINE.inputToCamRatio }) {
  if (inputRpm === null || inputRpm === undefined || inputRpm === "") return null;
  finitePositive(inputRpm, "Input speed");
  finitePositive(inputToCamRatio, "Input-to-cam ratio");
  const camRpm = inputRpm / inputToCamRatio;
  const omega = camRpm * 2*Math.PI/60;
  const convert = p => ({
    maxForkSpeedMmPerSec: p.maxAbsDxDTheta*omega,
    maxForkAccelerationMmPerSec2: p.maxAbsD2xDTheta2*omega**2
  });
  return { camRpm, camCycleSeconds: 60/camRpm, rise: convert(peakKinematics.rise), return: convert(peakKinematics.return) };
}

export function calculateInputSynchronization(camAngleDeg) {
  if (!Number.isFinite(camAngleDeg)) throw new TypeError("Cam angle must be finite.");
  return {
    inputAngleDeg: camAngleDeg * DESIGN_BASELINE.inputToCamRatio,
    inputRotations: camAngleDeg / 360 * DESIGN_BASELINE.inputRotationsPerCamCycle
  };
}

export function generateProfile({ alphaDeg, betaDeg, strokeMm = 5, positionAMm = 0, motionLaw = "quintic", samplesPerDegree = 2 }) {
  finitePositive(samplesPerDegree, "Samples per degree");
  const timing = calculateTiming({ alphaDeg, betaDeg });
  const count = Math.max(360, Math.ceil(360*samplesPerDegree));
  const angles = new Set(Array.from({ length: count + 1 }, (_, i) => i*360/count));
  [0, timing.riseStartDeg, timing.riseEndDeg, timing.returnStartDeg, 360].forEach(a => angles.add(a));
  return [...angles].sort((a,b)=>a-b).map(thetaDeg => {
    const p = evaluateForkAtAngle(thetaDeg, timing, { strokeMm, positionAMm, motionLaw });
    const sync = calculateInputSynchronization(thetaDeg);
    return { ...p, inputRotations: sync.inputRotations, inputAngleDeg: sync.inputAngleDeg };
  });
}

export function calculateRollerCentrePoint({ thetaDeg, forkPositionMm, guideOffsetMm }) {
  if (![thetaDeg, forkPositionMm, guideOffsetMm].every(Number.isFinite)) {
    throw new TypeError("Cam angle, fork position and guide offset must be finite.");
  }
  const theta = thetaDeg*DEG;
  return {
    xMm: forkPositionMm*Math.cos(theta) + guideOffsetMm*Math.sin(theta),
    yMm: -forkPositionMm*Math.sin(theta) + guideOffsetMm*Math.cos(theta)
  };
}

export function validateGeometryInputs({ guideOffsetMm, rollerRadiusMm, clearanceMm }) {
  const values = { guideOffsetMm, rollerRadiusMm, clearanceMm };
  for (const [name, value] of Object.entries(values)) {
    if (!Number.isFinite(value)) throw new TypeError(`${name} is required for groove geometry.`);
  }
  finitePositive(rollerRadiusMm, "Roller radius");
  if (clearanceMm < 0) throw new RangeError("Clearance cannot be negative.");
  return { centrelineOffsetMm: rollerRadiusMm + clearanceMm };
}
