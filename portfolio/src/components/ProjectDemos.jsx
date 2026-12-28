"use client";
import { useEffect, useState } from "react";

// Each `run` really throws; the message shown is the one your browser produced.
const BUGS = [
  { name: "Empty cart", file: "cart.js", line: "return cart.items.length;", fix: "return cart?.items?.length ?? 0;", why: "The cart is undefined until it loads, so check before reading from it.",
    run: () => { const cart = undefined; return cart.items.length; } },
  { name: "Bad reply", file: "api.js", line: "const user = JSON.parse(body);", fix: "if (!res.ok) throw new Error(res.status);\nconst user = await res.json();", why: "The server sent an HTML error page instead of JSON. Check the response first.",
    run: () => JSON.parse("<html>") },
  { name: "Endless loop", file: "tree.js", line: "return depth(node.parent) + 1;", fix: "if (!node.parent) return 0;\nreturn depth(node.parent) + 1;", why: "Nothing stops the function from calling itself. Add an end case.",
    run: () => { const depth = () => depth() + 1; return depth(); } },
];
export function BreakDemo() {
  const [caught, setCaught] = useState(null);
  const trigger = (bug) => {
    try { bug.run(); } catch (e) { setCaught({ bug, message: `${e.name}: ${e.message}` }); }
  };
  useEffect(() => { trigger(BUGS[0]); }, []);
  return (
    <div className="demo">
      <div className="demo-view report" aria-live="polite">
        {caught && (
          <>
            <p className="report-msg">{caught.message}</p>
            <pre><span>{caught.bug.file}</span>{"\n"}<del>{caught.bug.line}</del>{"\n"}<ins>{caught.bug.fix}</ins></pre>
            <p>{caught.bug.why}</p>
          </>
        )}
      </div>
      <div className="demo-bar">
        <div className="picks" role="group" aria-label="Cause an error">
          {BUGS.map((b) => <button key={b.name} type="button" aria-pressed={caught?.bug === b} onClick={() => trigger(b)}>{b.name}</button>)}
        </div>
      </div>
    </div>
  );
}

// Chance that coin flips alone do at least this well.
const byLuck = (wins, n) => {
  let sum = 0, ways = 1;
  for (let k = 0; k <= n; k++) { if (k >= wins) sum += ways; ways = (ways * (n - k)) / (k + 1); }
  return sum / 2 ** n;
};
// The opening line is fixed so the server and browser draw the same thing.
const START = [0, 0.6, 0.2, -0.5, -0.1, 0.7, 1.3, 0.9, 1.6, 1.2, 0.5, 0.8, 0.1, -0.6, -0.2, -0.9, -0.4, 0.3, 1.0, 0.6, 1.4, 2.1, 1.7, 1.1, 1.5, 0.9, 1.8, 2.4, 2.0, 2.6];
const STEPS = 10, W = 370, H = 236;
export function GuessDemo() {
  const [path, setPath] = useState(START);
  const [score, setScore] = useState({ wins: 0, n: 0, won: null });
  const guess = (dir) => {
    const next = [...path];
    for (let i = 0; i < STEPS; i++) next.push(next.at(-1) + (Math.random() + Math.random() - 1) * 1.3);
    const won = Math.sign(next.at(-1) - path.at(-1)) === dir;
    setPath(next.slice(-(START.length + STEPS)));
    setScore({ wins: score.wins + won, n: score.n + 1, won });
  };
  const { wins, n, won } = score;
  const low = Math.min(...path), high = Math.max(...path), span = Math.max(3, high - low);
  const points = path.map((v, i) => [(i / (START.length + STEPS - 1)) * W, H - 34 - ((v - low) / span) * (H - 74)]);
  const line = (list) => list.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const last = points.at(-1);
  const luck = Math.round(byLuck(wins, n) * 100);
  return (
    <div className="demo">
      <div className="demo-view guess">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f5c43" stopOpacity="0.22" /><stop offset="1" stopColor="#0f5c43" stopOpacity="0" /></linearGradient></defs>
          {[1, 2, 3].map((i) => <line key={i} x1="0" x2={W} y1={(H / 4) * i} y2={(H / 4) * i} className="grid" />)}
          <path d={`${line(points)}L${last[0].toFixed(1)} ${H}L0 ${H}Z`} fill="url(#fade)" />
          <path d={line(points)} className="price" />
          {n > 0 && <path d={line(points.slice(-STEPS - 1))} className={won ? "price won" : "price lost"} />}
          {n === 0 && <line x1={last[0]} x2={last[0]} y1="0" y2={H} className="now" />}
        </svg>
        <p aria-live="polite">{n === 0 ? "Where does the price go next?" : <><b>{wins} of {n} right.</b> {n < 5 ? "Keep going." : `Luck alone does this well ${luck < 1 ? "less than 1" : luck}% of the time.`}</>}</p>
      </div>
      <div className="demo-bar">
        <div className="picks" role="group" aria-label="Guess the price">
          <button type="button" onClick={() => guess(1)}>Up</button>
          <button type="button" onClick={() => guess(-1)}>Down</button>
        </div>
      </div>
    </div>
  );
}
