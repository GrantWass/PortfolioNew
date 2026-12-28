"use client";
import { useEffect, useState } from "react";

// Google: only steps on the critical path (blue) change how long the build takes.
const STEPS = [
  { name: "Generate code", time: 2, after: [] },
  { name: "Compile library", time: 4, after: [] },
  { name: "Compile app", time: 5, after: [0, 1] },
  { name: "Run tests", time: 3, after: [0] },
  { name: "Link", time: 2, after: [2, 3] },
];
function Build() {
  const [fast, setFast] = useState([]);
  const times = STEPS.map((s, i) => (fast.includes(i) ? s.time / 2 : s.time));
  const start = [];
  STEPS.forEach((s, i) => { start[i] = Math.max(0, ...s.after.map((j) => start[j] + times[j])); });
  const total = start[4] + times[4];
  const critical = new Set([4]);
  for (let i = 4; i >= 0; i--) if (critical.has(i)) STEPS[i].after.forEach((j) => start[j] + times[j] === start[i] && critical.add(j));
  return (
    <>
      <p className="demo-hint">Click a step to make it twice as fast. Only the blue ones shorten the build.</p>
      <div className="build">
        {STEPS.map((s, i) => (
          <button key={s.name} type="button" aria-pressed={fast.includes(i)} className={critical.has(i) ? "critical" : ""}
            onClick={() => setFast(fast.includes(i) ? fast.filter((j) => j !== i) : [...fast, i])}>
            <span>{s.name}</span>
            <span className="build-row"><i style={{ marginLeft: `${(start[i] / 11) * 100}%`, width: `${(times[i] / 11) * 100}%` }} /></span>
          </button>
        ))}
      </div>
      <p className="demo-read" aria-live="polite"><b>{total} min</b> build{total < 11 ? `, down from 11` : ""}</p>
    </>
  );
}

// Signature Performance: an agent finds its way through a made-up portal.
const AGENT = [
  { x: 88, y: 90, say: "Ready." },
  { x: 24, y: 17, say: "I see a search box. I'll look up the claim." },
  { x: 40, y: 70, say: "Two results. The second one matches." },
  { x: 74, y: 74, say: "Found the status: Approved. Saving it." },
];
function Portal() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    if (step === AGENT.length - 1) { setRunning(false); return; }
    const t = setTimeout(() => setStep(step + 1), step === 0 ? 250 : 1700);
    return () => clearTimeout(t);
  }, [running, step]);
  return (
    <>
      <p className="demo-hint">The real agent reads the screen and decides where to go next. This is a short replay of the idea.</p>
      <div className="portal">
        <div className={`field ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "Claim 2041" : "Search claims"}</div>
        <div className="result">Claim 2014</div>
        <div className={`result ${step >= 2 ? "on" : ""}`}>Claim 2041</div>
        <div className={`status ${step >= 3 ? "on" : ""}`}>{step >= 2 ? "Status: Approved" : "Select a claim"}</div>
        <svg className="cursor" viewBox="0 0 24 24" style={{ left: `${AGENT[step].x}%`, top: `${AGENT[step].y}%` }} aria-hidden="true"><path d="M4 2l15 11-7 1 4 7-3 1.5-4-7-5 5z" /></svg>
      </div>
      <div className="demo-foot">
        <button type="button" className="btn" disabled={running} onClick={() => { setStep(0); setRunning(true); }}>Run the agent</button>
        <p className="demo-read" aria-live="polite">{AGENT[step].say}</p>
      </div>
    </>
  );
}

// Learning Assistant: a derivative is the slope where you're standing.
function Slope() {
  const [x, setX] = useState(-1.4);
  const f = (t) => (t * t * t) / 3 - t;
  const px = (t) => 240 + t * 95, py = (v) => 120 - v * 75;
  const slope = x * x - 1;
  const curve = Array.from({ length: 81 }, (_, i) => -2.3 + i * 0.0575).map((t) => `${px(t)},${py(f(t))}`).join(" ");
  const words = Math.abs(slope) < 0.08 ? "Flat: a peak or a valley." : slope > 0 ? "Going uphill." : "Going downhill.";
  return (
    <>
      <p className="demo-hint">Slide along the curve. The derivative is how steep it is right where you are.</p>
      <svg viewBox="0 0 480 240" className="plot" aria-hidden="true">
        <line x1="10" x2="470" y1="120" y2="120" className="axis" />
        <polyline points={curve} className="curve" />
        <line x1={px(x - 0.8)} y1={py(f(x) - 0.8 * slope)} x2={px(x + 0.8)} y2={py(f(x) + 0.8 * slope)} className="tangent" />
        <circle cx={px(x)} cy={py(f(x))} r="8" />
      </svg>
      <input type="range" min="-2.1" max="2.1" step="0.05" value={x} aria-label="Position on the curve" onChange={(e) => setX(Number(e.target.value))} />
      <p className="demo-read"><b>Slope {slope.toFixed(1)}</b> {words}</p>
    </>
  );
}

// Garmin: trace shapes by hand, or let the model do all of them.
const SHAPES = [
  { name: "Lake", d: "M40 40Q90 10 140 45T170 110Q120 150 70 120T40 40Z", tone: "#8d979c", color: "#5b9bf0" },
  { name: "Woods", d: "M300 20L455 15L460 105L385 120L310 85Z", tone: "#7d857c", color: "#4fa36a" },
  { name: "Field", d: "M30 170L190 160L205 225L25 228Z", tone: "#b4b3a5", color: "#ffc933" },
  { name: "Building", d: "M330 155H395V180H430V215H330Z", tone: "#c9c9c7", color: "#ee7b52" },
  { name: "Road", d: "M215 0H245L275 240H240Z", tone: "#989a9d", color: "#ffffff" },
];
function MapDemo() {
  const [traced, setTraced] = useState([]);
  const [byModel, setByModel] = useState(false);
  const done = traced.length === SHAPES.length;
  const add = (name) => setTraced((t) => (t.includes(name) ? t : [...t, name]));
  return (
    <>
      <p className="demo-hint">Click shapes to trace them one at a time, or let the model trace them all.</p>
      <svg viewBox="0 0 480 240" className="map">
        <rect width="480" height="240" fill="#a4a99f" />
        {SHAPES.map((s) => {
          const on = traced.includes(s.name);
          return <path key={s.name} d={s.d} fill={on ? s.color : s.tone} stroke={on ? "#15171c" : "none"} strokeWidth="3" onClick={() => add(s.name)}><title>{s.name}</title></path>;
        })}
      </svg>
      <div className="demo-foot">
        <button type="button" className="btn" onClick={() => { if (done) { setTraced([]); setByModel(false); } else { setByModel(true); setTraced(SHAPES.map((s) => s.name)); } }}>{done ? "Clear the map" : "Trace them all"}</button>
        <p className="demo-read" aria-live="polite">{done ? (byModel ? "All 5, in one step." : "All 5, by hand.") : `${traced.length} of 5 traced`}</p>
      </div>
    </>
  );
}

// Kiewit: turn a building frame around, as you would in a headset.
function Frame() {
  const [turn, setTurn] = useState(28);
  const a = (turn * Math.PI) / 180;
  const point = (x, y, z) => {
    const rx = x * Math.cos(a) - z * Math.sin(a), rz = x * Math.sin(a) + z * Math.cos(a) + 7.2;
    return [240 + (rx / rz) * 420, 150 - ((y - 1.1) / rz) * 420];
  };
  const lines = [];
  const add = (p, q) => lines.push([...point(...p), ...point(...q)]);
  const xs = [-2, -0.67, 0.67, 2], zs = [-1.2, 1.2];
  xs.forEach((x) => zs.forEach((z) => add([x, 0, z], [x, 2.7, z])));
  [0, 0.9, 1.8, 2.7].forEach((y) => { zs.forEach((z) => add([-2, y, z], [2, y, z])); xs.forEach((x) => add([x, y, -1.2], [x, y, 1.2])); });
  return (
    <>
      <p className="demo-hint">Turn the building around. The real environment was made for a headset.</p>
      <svg viewBox="0 0 480 240" className="frame" aria-hidden="true">{lines.map((l, i) => <line key={i} x1={l[0].toFixed(1)} y1={l[1].toFixed(1)} x2={l[2].toFixed(1)} y2={l[3].toFixed(1)} />)}</svg>
      <input type="range" min="-180" max="180" value={turn} aria-label="Turn the building" onChange={(e) => setTurn(Number(e.target.value))} />
    </>
  );
}

// Speedway Motors: the first request for a part is paid for, repeats are free.
const PARTS = ["Carburetor", "Brake kit", "Wheels"];
function Cache() {
  const [log, setLog] = useState([]);
  const paid = new Set(log).size;
  const last = log.at(-1);
  const repeat = log.indexOf(last) !== log.length - 1;
  return (
    <>
      <p className="demo-hint">Look up some parts, then look them up again.</p>
      <div className="parts">
        {PARTS.map((p) => <button key={p} type="button" className="btn" onClick={() => setLog([...log, p])}>{p}</button>)}
      </div>
      <div className="dots" aria-hidden="true">{log.slice(-60).map((p, i) => <i key={i} className={log.indexOf(p) === i + Math.max(0, log.length - 60) ? "paid" : ""} />)}</div>
      <p className="demo-read" aria-live="polite">
        {last ? <><b>{paid} paid</b> of {log.length} lookups. {repeat ? `${last} came from the cache.` : `${last} came from the API.`}</> : "No lookups yet."}
      </p>
    </>
  );
}

const DEMOS = { build: Build, portal: Portal, slope: Slope, map: MapDemo, frame: Frame, cache: Cache };
export default function WorkDemo({ name }) {
  const Demo = DEMOS[name];
  return <div className="demo"><Demo /></div>;
}
