"use client";

import { useEffect, useRef } from "react";

const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on touch / coarse-pointer devices where a cursor glow is meaningless.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Coalesce rapid mousemove events into a single write per animation frame
      // and update the DOM directly to avoid re-rendering React on every pixel.
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = glowRef.current;
        if (el) {
          el.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden transition duration-300 md:block"
    />
  );
};

export default CursorGlow;
