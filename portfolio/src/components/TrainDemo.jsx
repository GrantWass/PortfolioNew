"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import useSeen from "./useSeen";
import { LAYERS, accuracy, createNet, makeData, predict, trainEpoch } from "./tinyNet.mjs";

const SHAPES = [["spiral", "Spiral"], ["ring", "Ring"], ["corners", "Corners"]];
const GREEN = [15, 92, 67], ORANGE = [240, 122, 74];
const GRID = 64, SIZE = 440, LIMIT = 1500;
const nodeX = (l) => 12 + l * 45;
const nodeY = (l, i) => 110 + (i - (LAYERS[l] - 1) / 2) * 34;

export default function TrainDemo() {
  const canvas = useRef(null);
  const heat = useRef(null);
  const model = useRef({ net: createNet(4), data: makeData("spiral") });
  const [shape, setShape] = useState("spiral");
  const [run, setRun] = useState(0);
  const [view, setView] = useState({ epoch: 0, right: 0.5, weights: model.current.net.layers.map((l) => l.w) });
  const seen = useSeen(canvas);

  const draw = useCallback(() => {
    const { net, data } = model.current;
    const ctx = canvas.current.getContext("2d");
    // Predict on a coarse grid, then let the browser smooth it up to size.
    if (!heat.current) { heat.current = document.createElement("canvas"); heat.current.width = heat.current.height = GRID; }
    const small = heat.current.getContext("2d");
    const pixels = small.createImageData(GRID, GRID);
    for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) {
      const p = predict(net, ((i + 0.5) / GRID) * 2 - 1, ((j + 0.5) / GRID) * 2 - 1);
      const amount = Math.min(1, Math.abs(p - 0.5) * 2) * 0.42;
      const at = (j * GRID + i) * 4;
      (p > 0.5 ? GREEN : ORANGE).forEach((c, k) => { pixels.data[at + k] = 255 - (255 - c) * amount; });
      pixels.data[at + 3] = 255;
    }
    small.putImageData(pixels, 0, 0);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(heat.current, 0, 0, SIZE, SIZE);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#fff";
    for (const [x, y, label] of data) {
      ctx.beginPath();
      ctx.arc(((x + 1) / 2) * SIZE, ((y + 1) / 2) * SIZE, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${label ? GREEN : ORANGE})`;
      ctx.fill();
      ctx.stroke();
    }
    setView({ epoch: net.step, right: accuracy(net, data), weights: net.layers.map((l) => l.w.map((r) => [...r])) });
  }, []);

  useEffect(() => { draw(); }, [draw]);
  // Trains by itself when it scrolls into view, for about five seconds.
  useEffect(() => {
    if (!seen) return;
    const { net, data } = model.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      while (net.step < LIMIT) trainEpoch(net, data);
      draw();
      return;
    }
    let frame;
    const tick = () => {
      for (let i = 0; i < 5 && net.step < LIMIT; i++) trainEpoch(net, data);
      draw();
      if (net.step < LIMIT) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, run, draw]);

  const restart = (kind) => {
    model.current = { net: createNet(4), data: makeData(kind) };
    setShape(kind);
    setRun((n) => n + 1);
  };

  return (
    <div className="demo">
      <div className="demo-view train">
        <canvas ref={canvas} width={SIZE} height={SIZE} role="img" aria-label="Green and orange points, with the background showing which color the network predicts at each spot" />
        <svg viewBox="0 0 160 220" aria-hidden="true">
          {view.weights.flatMap((layer, l) => layer.flatMap((row, j) => row.slice(0, -1).map((w, i) => (
            <line key={`${l}-${j}-${i}`} x1={nodeX(l)} y1={nodeY(l, i)} x2={nodeX(l + 1)} y2={nodeY(l + 1, j)} stroke={w > 0 ? "#0f5c43" : "#f07a4a"} strokeOpacity={Math.min(0.9, 0.15 + Math.abs(w) * 0.3).toFixed(2)} strokeWidth={Math.min(3.5, 0.5 + Math.abs(w) * 0.8).toFixed(2)} />
          ))))}
          {LAYERS.flatMap((n, l) => Array.from({ length: n }, (_, i) => <circle key={`${l}-${i}`} cx={nodeX(l)} cy={nodeY(l, i)} r="7" />))}
        </svg>
      </div>
      <div className="demo-bar">
        <div className="picks" role="group" aria-label="Train on a pattern">
          {SHAPES.map(([id, name]) => <button key={id} type="button" aria-pressed={shape === id} onClick={() => restart(id)}>{name}</button>)}
        </div>
        <p><b>{Math.round(view.right * 100)}%</b> correct</p>
      </div>
    </div>
  );
}
