'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

// Three.js chunk is only fetched on desktop viewports. Mobile visitors
// never request it: this gate renders null (no dynamic import) below 768px,
// matching the `.hideOnMobile` CSS breakpoint and DeskModel's own gate.
const DeskModel = dynamic(() => import('./DeskModel'), {
  ssr: false,
  loading: () => null,
});

// Without WebGL, three.js throws and takes the whole page down. Search crawlers have no WebGL.
function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function DeskSection() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!hasWebGL()) return;
    const mq = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mq.matches);
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Starting the 3D scene blocks the page, so wait until it is about to scroll into view.
  useEffect(() => {
    if (!isDesktop) return;
    const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsNear(true), { rootMargin: '300px' });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, [isDesktop]);

  if (!isDesktop) return null;
  // 436px: the scene's height and margins in model.module.css, so nothing jumps when it loads.
  return <div ref={box} style={{ minHeight: 436 }}>{isNear && <DeskModel />}</div>;
}
