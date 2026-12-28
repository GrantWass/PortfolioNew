"use client";
import { useEffect, useRef, useState } from "react";

// Plays `children(t)` over and over, t in seconds, but only while it is on screen.
// Visitors who ask for less motion get the frame at `still` instead.
export default function Loop({ length, still, label, className = "", children }) {
  const box = useRef(null);
  const clock = useRef(0);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { clock.current = still; setT(still); setPaused(true); }
    const watcher = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, [still]);

  useEffect(() => {
    if (!visible || paused) return;
    let frame, last;
    const tick = (now) => {
      // A long gap means the tab was hidden, so don't skip ahead.
      clock.current = (clock.current + Math.min(0.1, (now - (last ?? now)) / 1000)) % length;
      last = now;
      setT(clock.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, paused, length]);

  return (
    <div className={`demo ${className}`} ref={box}>
      <div className="demo-view" role="img" aria-label={label}>{children(t)}</div>
      <button type="button" className="demo-pause" aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused(!paused)}>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d={paused ? "M3 1.5v9l7.5-4.5z" : "M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z"} /></svg>
      </button>
    </div>
  );
}
