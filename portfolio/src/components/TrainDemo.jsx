"use client";
import { useEffect, useRef } from "react";
import Loop from "./Loop";
import { LAYERS, accuracy, createNet, makeData, predict, trainEpoch } from "./tinyNet.mjs";

// Each pattern gets SECONDS: training for the first part, then a pause on the result.
const SHAPES = [["spiral", 800], ["ring", 260], ["corners", 420]];
const SECONDS = 7, TRAINING = 5;
const GREEN = [15, 92, 67], ORANGE = [240, 122, 74];
const GRID = 64, SIZE = 440;
const nodeX = (l) => 12 + l * 45;
const nodeY = (l, i) => 110 + (i - (LAYERS[l] - 1) / 2) * 34;
const fresh = (kind) => ({ kind, net: createNet(4), data: makeData(kind) });

function Network({ t }) {
  const canvas = useRef(null);
  const heat = useRef(null);
  const model = useRef(null);
  const [kind, rounds] = SHAPES[Math.floor(t / SECONDS) % SHAPES.length];
  const target = Math.round(Math.min(1, Math.max(0, (t % SECONDS) - 0.4) / TRAINING) * rounds);
  if (model.current?.kind !== kind || model.current.net.step > target) model.current = fresh(kind);
  const { net, data } = model.current;
  while (net.step < target) trainEpoch(net, data);
  const step = net.step;

  useEffect(() => {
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
  }, [net, data, step]);

  return (
    <div className="train">
      <canvas ref={canvas} width={SIZE} height={SIZE} />
      <div>
        <svg viewBox="0 0 160 220">
          {net.layers.flatMap(({ w: layer }, l) => layer.flatMap((row, j) => row.slice(0, -1).map((w, i) => (
            <line key={`${l}-${j}-${i}`} x1={nodeX(l)} y1={nodeY(l, i)} x2={nodeX(l + 1)} y2={nodeY(l + 1, j)} stroke={w > 0 ? "#0f5c43" : "#f07a4a"} strokeOpacity={Math.min(0.9, 0.15 + Math.abs(w) * 0.3).toFixed(2)} strokeWidth={Math.min(3.5, 0.5 + Math.abs(w) * 0.8).toFixed(2)} />
          ))))}
          {LAYERS.flatMap((n, l) => Array.from({ length: n }, (_, i) => <circle key={`${l}-${i}`} cx={nodeX(l)} cy={nodeY(l, i)} r="7" />))}
        </svg>
        <p><b>{Math.round(accuracy(net, data) * 100)}%</b> correct</p>
      </div>
    </div>
  );
}

export default function TrainDemo() {
  return (
    <Loop length={SECONDS * SHAPES.length} still={SECONDS - 0.5} label="A small neural network learning to separate green points from orange ones, with its connections changing as it trains">
      {(t) => <Network t={t} />}
    </Loop>
  );
}
