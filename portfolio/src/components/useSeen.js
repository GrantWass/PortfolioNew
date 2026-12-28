import { useEffect, useState } from "react";

// True once the element has scrolled into view.
export default function useSeen(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watcher = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); watcher.disconnect(); } }, { threshold: 0.5 });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [ref]);
  return seen;
}
