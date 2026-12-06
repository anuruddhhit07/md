import {
  DESIGN_BASELINE, calculateTiming, calculatePeakKinematics, calculateTimeDomain,
  calculateInputSynchronization, generateProfile, validateGeometryInputs
} from "./calculator-core.js";

const $ = id => document.getElementById(id);
let latestProfile = [];

function fmt(value, digits = 3) {
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}
function cell(label, value) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`;
}
function setMessage(message, type = "") {
  $("message").textContent = message;
  $("message").className = `message ${type}`;
}
function svgChart(svg, rows, key, title, unit) {
  const W=900,H=300,L=70,R=20,T=18,B=42, plotW=W-L-R, plotH=H-T-B;
  const values=rows.map(r=>r[key]);
  const min=Math.min(0,...values), max=Math.max(0,...values);
  const pad=(max-min || 1)*0.08, lo=min-pad, hi=max+pad;
  const x=v=>L+(v/360)*plotW, y=v=>T+(hi-v)/(hi-lo)*plotH;
  const path=rows.map((r,i)=>`${i?"L":"M"}${x(r.thetaDeg).toFixed(2)},${y(r[key]).toFixed(2)}`).join(" ");
  const yTicks=Array.from({length:5},(_,i)=>lo+(hi-lo)*i/4);
  const xTicks=[0,90,180,270,360];
  svg.innerHTML=`
    <text x="${L}" y="12" class="chart-title">${title} (${unit})</text>
    ${yTicks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" class="gridline"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end" class="tick">${fmt(v,2)}</text>`).join("")}
    ${xTicks.map(v=>`<line x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${H-B}" class="gridline"/><text x="${x(v)}" y="${H-15}" text-anchor="middle" class="tick">${v}°</text>`).join("")}
    <path d="${path}" class="plot-line"/>
    <text x="${W/2}" y="${H-1}" text-anchor="middle" class="axis-label">Cam angle (degrees)</text>`;
}
function calculate() {
  try {
    const alphaDeg=Number($("alpha").value), betaDeg=Number($("beta").value);
    if (!$("alpha").value || !$("beta").value) throw new Error("Enter both α and β. The calculator will not select transition angles on your behalf.");
    const motionLaw=$("motionLaw").value;
    const timing=calculateTiming({alphaDeg,betaDeg});
    const peaks=calculatePeakKinematics({alphaDeg,betaDeg,strokeMm:DESIGN_BASELINE.forkStrokeMm,motionLaw});
    latestProfile=generateProfile({alphaDeg,betaDeg,strokeMm:DESIGN_BASELINE.forkStrokeMm,positionAMm:DESIGN_BASELINE.forkPositionAMm,motionLaw});
    const checks= Math.abs(timing.cycleCheckDeg-360)<1e-9 && Math.abs(timing.dwellRatio-7/3)<1e-9;
    $("checkStatus").textContent=checks?"Timing checks passed":"Timing check failed";
    $("timingResults").innerHTML=[
      cell("Total transition angle",fmt(timing.transitionTotalDeg)+"°"),
      cell("Total stationary dwell",fmt(timing.totalDwellDeg)+"°"),
      cell("A dwell (70%)",fmt(timing.dwellADeg)+"°"),
      cell("B dwell (30%)",fmt(timing.dwellBDeg)+"°"),
      cell("A→B ends",fmt(timing.riseEndDeg)+"°"),
      cell("B→A begins",fmt(timing.returnStartDeg)+"°")
    ].join("");
    $("segments").innerHTML=[
      ["A dwell",0,timing.riseStartDeg,"0 mm"],
      ["A→B",timing.riseStartDeg,timing.riseEndDeg,"0 → 5 mm"],
      ["B dwell",timing.riseEndDeg,timing.returnStartDeg,"5 mm"],
      ["B→A",timing.returnStartDeg,360,"5 → 0 mm"]
    ].map(r=>`<tr><td>${r[0]}</td><td>${fmt(r[1])}</td><td>${fmt(r[2])}</td><td>${r[3]}</td></tr>`).join("");
    $("peaks").innerHTML=[["A→B",peaks.rise],["B→A",peaks.return]].map(([name,p])=>`<tr><td>${name}</td><td>${fmt(p.maxAbsDxDTheta)}</td><td>${fmt(p.maxAbsD2xDTheta2)}</td><td>${fmt(p.maxAbsD3xDTheta3)}</td></tr>`).join("");
    const boundaries=[["Start A dwell",0],["End A dwell",timing.riseStartDeg],["End A→B",timing.riseEndDeg],["End B dwell",timing.returnStartDeg],["End cycle",360]];
    $("sync").innerHTML=boundaries.map(([name,angle])=>`<tr><td>${name}</td><td>${fmt(angle)}°</td><td>${fmt(calculateInputSynchronization(angle).inputRotations,4)}</td></tr>`).join("");
    const rpm=$("inputRpm").value;
    const time=calculateTimeDomain({peakKinematics:peaks,inputRpm:rpm});
    $("timeResults").innerHTML=time
      ? `<h3>Optional time-domain results</h3><div class="result-grid">${cell("Input speed",fmt(Number(rpm))+" RPM")}${cell("Cam speed",fmt(time.camRpm)+" RPM")}${cell("Cam cycle time",fmt(time.camCycleSeconds)+" s")}${cell("Peak fork speed",fmt(Math.max(time.rise.maxForkSpeedMmPerSec,time.return.maxForkSpeedMmPerSec))+" mm/s")}${cell("Peak fork acceleration",fmt(Math.max(time.rise.maxForkAccelerationMmPerSec2,time.return.maxForkAccelerationMmPerSec2))+" mm/s²")}</div>`
      : "";
    svgChart($("displacementChart"),latestProfile,"positionMm","Fork displacement","mm");
    svgChart($("velocityChart"),latestProfile,"dxdTheta","Angular derivative of displacement","mm/rad");
    svgChart($("accelerationChart"),latestProfile,"d2xdTheta2","Angular second derivative","mm/rad²");
    $("results").hidden=false;
    setMessage("Profile calculated. Timing closure, dwell ratio and endpoint schedule are checked. Geometry and load validation remain separate.","success");
  } catch (error) {
    $("results").hidden=true;
    setMessage(error.message,"error");
  }
}
$("calculate").addEventListener("click",calculate);
$("reset").addEventListener("click",()=>{
  ["alpha","beta","inputRpm"].forEach(id=>$(id).value="");
  $("motionLaw").value=DESIGN_BASELINE.motionLaw;
  $("results").hidden=true;
  latestProfile=[];
  setMessage("Inputs reset. The approved baseline remains loaded; transition angles are not assumed.");
});
$("downloadCsv").addEventListener("click",()=>{
  if(!latestProfile.length)return;
  const headers=["cam_angle_deg","fork_position_mm","normalized_displacement","dx_dtheta_mm_per_rad","d2x_dtheta2_mm_per_rad2","d3x_dtheta3_mm_per_rad3","segment","input_rotations","input_angle_deg"];
  const lines=[headers.join(","),...latestProfile.map(r=>[
    r.thetaDeg,r.positionMm,r.normalized,r.dxdTheta,r.d2xdTheta2,r.d3xdTheta3,`"${r.segment}"`,r.inputRotations,r.inputAngleDeg
  ].join(","))];
  const blob=new Blob([lines.join("\n")],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="timing-cam-profile.csv";a.click();URL.revokeObjectURL(url);
});
["guideOffset","rollerRadius","clearance"].forEach(id=>$(id).addEventListener("input",()=>{
  const vals={guideOffsetMm:$("guideOffset").value===""?NaN:Number($("guideOffset").value),rollerRadiusMm:$("rollerRadius").value===""?NaN:Number($("rollerRadius").value),clearanceMm:$("clearance").value===""?NaN:Number($("clearance").value)};
  try {
    if(Object.values(vals).some(v=>!Number.isFinite(v))) throw new Error("Enter guide offset, roller radius and clearance to calculate the centreline-to-wall offset.");
    const result=validateGeometryInputs(vals);
    $("geometryMessage").textContent=`Inputs accepted for the next geometry step. Nominal centreline-to-wall offset ρ = r_f + c = ${fmt(result.centrelineOffsetMm)} mm. This does not yet validate curvature, pressure angle or groove-wall self-intersection.`;
    $("geometryMessage").className="message success";
  } catch(e) {
    $("geometryMessage").textContent=e.message;
    $("geometryMessage").className="message";
  }
}));
