"use client";
import Loop from "./Loop";
import { random } from "./tinyNet.mjs";

// Ultron: an error arrives, the right file is found, and a fix is written.
const FILES = ["nav.js", "api.js", "user.js", "cart.js"];
const FIX = "return cart?.items?.length ?? 0;";
export function FixDemo() {
  return (
    <Loop length={10.5} still={8} className="dark" label="Ultron catches an error, finds the file it came from, and suggests a one-line fix">
      {(t) => {
        const looking = Math.floor((t - 2.3) / 0.4);
        const found = looking >= FILES.length - 1;
        return (
          <div className="fix">
            <div className={t > 0.4 && t < 10.1 ? "" : "off"}><h4>Error caught</h4><p className="error">Cannot read properties of undefined (reading &apos;items&apos;)</p></div>
            <div className={t > 2 && t < 10.1 ? "" : "off"}>
              <h4>{found ? "Found it in your code" : "Looking through your code"}</h4>
              <p className="files">{FILES.map((f, i) => <span key={f} className={found && i === FILES.length - 1 ? "found" : i === looking ? "look" : ""}>{f}</span>)}</p>
            </div>
            <div className={t > 4.4 && t < 10.1 ? "" : "off"}>
              <h4>Suggested fix</h4>
              <pre><del>return cart.items.length;</del><ins>{FIX.slice(0, Math.max(0, Math.floor((t - 5.1) * 22)))}</ins></pre>
            </div>
          </div>
        );
      }}
    </Loop>
  );
}

// Skeptic: of many random strategies one always looks good, until it meets new data.
const COUNT = 16, OLD = 44, NEW = 34, W = 370, H = 264, SPLIT = 208;
function simulate(seed) {
  const r = random(seed);
  const walk = (from, n) => { const out = [from]; for (let i = 0; i < n; i++) out.push(out.at(-1) + r() + r() - 1); return out; };
  const all = Array.from({ length: COUNT }, () => walk(0, OLD)).sort((a, b) => b.at(-1) - a.at(-1));
  return { best: all[0], rest: all.slice(1), after: walk(all[0].at(-1), NEW) };
}
// Use the first run where the winner clearly fails, which is the case worth showing.
const RUN = (() => { for (let seed = 1; ; seed++) { const s = simulate(seed); if (s.best.at(-1) > 5 && s.after.at(-1) < s.best.at(-1) - 4) return s; } })();
const every = [...RUN.best, ...RUN.after, ...RUN.rest.flat()];
const low = Math.min(...every), high = Math.max(...every);
const y = (v) => H - 40 - ((v - low) / (high - low)) * (H - 90);
const path = (values, from, width, part) => values.slice(0, Math.max(1, Math.ceil(values.length * part))).map((v, i) => `${i ? "L" : "M"}${(from + (i / (values.length - 1)) * width).toFixed(1)} ${y(v).toFixed(1)}`).join("");
const between = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export function EdgeDemo() {
  return (
    <Loop length={11.5} still={9.5} label="Sixteen random strategies are tested on old data. The best one looks great, then loses on new data and is rejected">
      {(t) => {
        const draw = between(t, 0.3, 2.8), picked = t > 3.2, after = between(t, 5, 7.6);
        return (
          <div className="edge">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
              <rect x={SPLIT} width={W - SPLIT} height={H} className="new" />
              <line x1="0" x2={W} y1={y(0)} y2={y(0)} className="base" />
              {RUN.rest.map((s, i) => <path key={i} d={path(s, 0, SPLIT, draw)} opacity={picked ? 0.35 : 1} />)}
              <path d={path(RUN.best, 0, SPLIT, draw)} className={picked ? "best" : ""} />
              {after > 0 && <path d={path(RUN.after, SPLIT, W - SPLIT - 12, after)} className="after" />}
            </svg>
            <p aria-hidden="true">{!picked ? `Try ${COUNT} strategies` : t < 5 ? "One looks great" : t < 7.8 ? "Now test it on new data" : "It was luck. Rejected."}</p>
            <span style={{ left: "1rem" }}>Old data</span><span style={{ left: `${(SPLIT / W) * 100 + 3}%` }}>New data</span>
          </div>
        );
      }}
    </Loop>
  );
}
