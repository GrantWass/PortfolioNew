"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import poster from "/public/desk.webp";

// `at` is where the spot sits on the still picture, in percent. The 3D version moves it.
const SPOTS = [
  { id: "screen", name: "Computer", at: [37.2, 31],
    text: "I started coding my senior year of high school, because I was curious and liked solving problems with logic. I've loved building things ever since." },
  { id: "globe", name: "Globe", at: [56.4, 33.8], image: "/travel3.jpeg",
    text: "I love planning trips, from mapping the route to finding places most people miss. Plenty of those trips will never happen." },
  { id: "plant", name: "Plant", at: [78.6, 44.3], image: "/nature3.jpeg",
    text: "I spend as much time outside as I can, mostly hiking with friends and family and taking pictures along the way." },
  { id: "shoes", name: "Running shoes", at: [8.4, 77.7], image: "/xc1.png",
    text: "I ran cross country and track for Nebraska. It taught me patience, and how to fit training around school and side projects." },
];

function canShow3D() {
  if (!window.matchMedia("(min-width: 768px)").matches || navigator.connection?.saveData) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function Desk() {
  const canvas = useRef(null);
  const spots = useRef({});
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    if (!canShow3D()) return;
    let stop, gone = false;
    const begin = async () => {
      try {
        const { startDesk } = await import("./deskScene");
        if (gone) return;
        const end = await startDesk({
          canvas: canvas.current,
          onPick: setOpen,
          onHover: setHover,
          onMove: (places) => {
            for (const [id, [x, y]] of Object.entries(places)) {
              const el = spots.current[id];
              if (el) { el.style.left = `${x}%`; el.style.top = `${y}%`; }
            }
          },
        });
        if (gone) end(); else { stop = end; setLive(true); }
      } catch {
        // The still picture stays.
      }
    };
    // Let the page finish first; the still picture is already there.
    const wait = window.requestIdleCallback ? requestIdleCallback(begin, { timeout: 2500 }) : setTimeout(begin, 600);
    return () => { gone = true; window.cancelIdleCallback ? cancelIdleCallback(wait) : clearTimeout(wait); stop?.(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const spot = SPOTS.find((s) => s.id === open);
  return (
    <div className={live ? "desk live" : "desk"}>
      <Image src={poster} alt="A desk with a computer, a globe, a framed photo of Grant, a large plant, and running shoes on the floor" className="desk-still" priority sizes="(max-width: 900px) 100vw, 760px" />
      <div className="desk-canvas"><canvas ref={canvas} aria-hidden="true" style={{ cursor: hover ? "pointer" : live ? "grab" : "default" }} /></div>
      {SPOTS.map((s) => (
        <button key={s.id} type="button" ref={(el) => { spots.current[s.id] = el; }} className={hover === s.id ? "spot hot" : "spot"}
          style={{ left: `${s.at[0]}%`, top: `${s.at[1]}%` }} aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}>
          <span>{s.name}</span>
        </button>
      ))}
      {spot && (
        <div className={spot.image ? "desk-card" : "desk-card plain"} role="status">
          {spot.image && <Image src={spot.image} alt="" width={240} height={300} />}
          <p>{spot.text}</p>
          <button type="button" aria-label="Close" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </div>
  );
}
