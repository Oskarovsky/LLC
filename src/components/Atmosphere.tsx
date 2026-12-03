"use client";

import { useEffect, useRef } from "react";

/** Subtle cursor light + film grain — atmosphere without UI clutter. */
export function Atmosphere() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = spotRef.current;
    if (!spot) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let x = window.innerWidth * 0.65;
    let y = window.innerHeight * 0.25;
    let tx = x;
    let ty = y;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      spot.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="atmosphere" aria-hidden>
      <div className="atmosphere__field" />
      <div className="atmosphere__grid" />
      <div ref={spotRef} className="atmosphere__spot" />
      <div className="atmosphere__grain" />
      <div className="atmosphere__vignette" />
    </div>
  );
}
