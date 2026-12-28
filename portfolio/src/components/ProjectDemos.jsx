"use client";
import { useState } from "react";

// Each `run` really throws; the message shown is the one your browser produced.
const BUGS = [
  { name: "Open an empty cart", file: "cart.js", line: "return cart.items.length;", fix: "return cart?.items?.length ?? 0;", why: "The cart is undefined until it loads, so check before reading from it.",
    run: () => { const cart = undefined; return cart.items.length; } },
  { name: "Read a bad reply", file: "api.js", line: "const user = JSON.parse(body);", fix: "if (!res.ok) throw new Error(res.status);\nconst user = await res.json();", why: "The server sent an HTML error page instead of JSON. Check the response first.",
    run: () => JSON.parse("<html>") },
  { name: "Repeat forever", file: "tree.js", line: "return depth(node.parent) + 1;", fix: "if (!node.parent) return 0;\nreturn depth(node.parent) + 1;", why: "Nothing stops the function from calling itself. Add an end case.",
    run: () => { const depth = () => depth() + 1; return depth(); } },
];
export function BreakDemo() {
  const [caught, setCaught] = useState(null);
  const trigger = (bug) => {
    try { bug.run(); } catch (e) { setCaught({ bug, message: `${e.name}: ${e.message}` }); }
  };
  return (
    <div className="break">
      <div className="picks" role="group" aria-label="Cause an error">
        {BUGS.map((b) => <button key={b.name} type="button" aria-pressed={caught?.bug === b} onClick={() => trigger(b)}>{b.name}</button>)}
      </div>
      <div className="report" aria-live="polite">
        {caught ? (
          <>
            <p className="report-msg">{caught.message}</p>
            <p className="report-file">{caught.bug.file}</p>
            <pre><del>{caught.bug.line}</del>{"\n"}<ins>{caught.bug.fix}</ins></pre>
            <p>{caught.bug.why}</p>
          </>
        ) : <p className="report-empty">All quiet. Break something above.</p>}
      </div>
      <p className="note">The errors are real and come from your browser. The fixes here are prewritten; Ultron writes its own from your code.</p>
    </div>
  );
}

const flips = (n) => Array.from({ length: n }, () => (Math.random() < 0.5 ? -1 : 1));
// Chance that coin flips alone do at least this well.
const byLuck = (wins, n) => {
  let sum = 0, ways = 1;
  for (let k = 0; k <= n; k++) { if (k >= wins) sum += ways; ways = (ways * (n - k)) / (k + 1); }
  return sum / 2 ** n;
};
export function GuessDemo() {
  const [path, setPath] = useState([0, 1, 0, -1, 0, 1, 2, 1, 2, 3, 2, 1]);
  const [score, setScore] = useState({ wins: 0, n: 0 });
  const guess = (dir) => {
    // An odd number of steps, so the price always ends up or down.
    const steps = flips(5);
    const next = [...path];
    steps.forEach((s) => next.push(next.at(-1) + s));
    const won = Math.sign(next.at(-1) - path.at(-1)) === dir;
    setPath(next.slice(-42));
    setScore({ wins: score.wins + won, n: score.n + 1 });
  };
  const low = Math.min(...path), high = Math.max(...path), span = Math.max(6, high - low);
  const points = path.map((v, i) => `${(i / (path.length - 1)) * 470 + 5},${190 - ((v - low) / span) * 170}`);
  const { wins, n } = score;
  const luck = Math.round(byLuck(wins, n) * 100);
  return (
    <div className="guess">
      <svg viewBox="0 0 480 200" aria-hidden="true"><polyline points={points.join(" ")} /><circle cx="475" cy={points.at(-1).split(",")[1]} r="6" /></svg>
      <div className="demo-foot">
        <button type="button" className="btn" onClick={() => guess(1)}>Up next</button>
        <button type="button" className="btn" onClick={() => guess(-1)}>Down next</button>
        <p className="demo-read" aria-live="polite">{n ? <><b>{wins} of {n} right.</b> {n < 5 ? "Keep going." : `Pure luck does this well ${luck < 1 ? "less than 1" : luck}% of the time.`}</> : "Which way will the price go?"}</p>
      </div>
      <p className="note">This price is random, so there is no edge to find. Telling that apart from a real one is the whole job.</p>
    </div>
  );
}
