"use client";

import { useEffect, useRef } from "react";

/** Quiet atmosphere — no content occlusion, soft spotlight only. */
export function Atmosphere() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = spotRef.current;
    if (!spot) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      spot.style.opacity = "0";
      return;
    }

    let raf = 0;
    let x = window.innerWidth * 0.62;
    let y = window.innerHeight * 0.22;
    let tx = x;
    let ty = y;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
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
