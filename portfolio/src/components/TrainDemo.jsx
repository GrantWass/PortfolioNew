"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { LAYERS, accuracy, createNet, makeData, predict, trainEpoch } from "./tinyNet.mjs";

const SHAPES = [["ring", "Ring"], ["corners", "Corners"], ["spiral", "Spiral"]];
const BLUE = [36, 80, 216], YELLOW = [255, 201, 51];
const GRID = 56, SIZE = 400, LIMIT = 1500;
const nodeX = (l) => 24 + l * 84;
const nodeY = (l, i) => 110 + (i - (LAYERS[l] - 1) / 2) * 34;

export default function TrainDemo() {
  const canvas = useRef(null);
  const model = useRef({ net: createNet(4), data: makeData("ring") });
  const [shape, setShape] = useState("ring");
  const [running, setRunning] = useState(false);
  const [view, setView] = useState({ epoch: 0, right: 0.5, weights: model.current.net.layers.map((l) => l.w) });

  const draw = useCallback(() => {
    const { net, data } = model.current;
    const ctx = canvas.current.getContext("2d");
    const cell = SIZE / GRID;
    for (let i = 0; i < GRID; i++) for (let j = 0; j < GRID; j++) {
      const p = predict(net, ((i + 0.5) / GRID) * 2 - 1, ((j + 0.5) / GRID) * 2 - 1);
      const mix = BLUE.map((b, k) => Math.round(255 - (255 - (p > 0.5 ? b : YELLOW[k])) * Math.min(1, Math.abs(p - 0.5) * 2) * 0.5));
      ctx.fillStyle = `rgb(${mix})`;
      ctx.fillRect(i * cell, j * cell, cell + 1, cell + 1);
    }
    for (const [x, y, label] of data) {
      ctx.beginPath();
      ctx.arc(((x + 1) / 2) * SIZE, ((y + 1) / 2) * SIZE, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${label ? BLUE : YELLOW})`;
      ctx.fill();
      ctx.strokeStyle = "#15171c";
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
    setView({ epoch: net.step, right: accuracy(net, data), weights: net.layers.map((l) => l.w.map((r) => [...r])) });
  }, []);

  useEffect(() => { draw(); }, [draw]);
  useEffect(() => {
    if (!running) return;
    let frame;
    const tick = () => {
      const { net, data } = model.current;
      for (let i = 0; i < 4; i++) trainEpoch(net, data);
      draw();
      if (net.step >= LIMIT) setRunning(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, draw]);

  const reset = (kind) => {
    model.current = { net: createNet(Math.floor(Math.random() * 1e6)), data: makeData(kind) };
    setShape(kind);
    setRunning(false);
    draw();
  };

  return (
    <div className="train">
      <canvas ref={canvas} width={SIZE} height={SIZE} role="img" aria-label="Blue and yellow points, with the background showing which color the network predicts at each spot" />
      <div className="train-side">
        <svg viewBox="0 0 300 220" aria-hidden="true">
          {view.weights.flatMap((layer, l) => layer.flatMap((row, j) => row.slice(0, -1).map((w, i) => (
            <line key={`${l}-${j}-${i}`} x1={nodeX(l)} y1={nodeY(l, i)} x2={nodeX(l + 1)} y2={nodeY(l + 1, j)} stroke={w > 0 ? "#2450d8" : "#e0a500"} strokeWidth={Math.min(6, 0.4 + Math.abs(w) * 1.3).toFixed(2)} />
          ))))}
          {LAYERS.flatMap((n, l) => Array.from({ length: n }, (_, i) => <circle key={`${l}-${i}`} cx={nodeX(l)} cy={nodeY(l, i)} r="9" />))}
        </svg>
        <div className="picks" role="group" aria-label="Pattern to learn">
          {SHAPES.map(([id, name]) => <button key={id} type="button" aria-pressed={shape === id} onClick={() => reset(id)}>{name}</button>)}
        </div>
        <div className="demo-foot">
          <button type="button" className="btn" disabled={view.epoch >= LIMIT} onClick={() => setRunning(!running)}>{running ? "Pause" : "Train it"}</button>
          <button type="button" className="btn quiet" onClick={() => reset(shape)}>Start over</button>
        </div>
        <p className="demo-read"><b>{Math.round(view.right * 100)}% correct</b> after {view.epoch} rounds</p>
      </div>
    </div>
  );
}
