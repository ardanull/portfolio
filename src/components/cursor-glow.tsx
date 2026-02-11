"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;
    let frame = 0;
    const handleMove = (event: MouseEvent) => {
      const glow = glowRef.current;
      if (!glow) return;
      const x = event.clientX;
      const y = event.clientY;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glow.style.setProperty("--cursor-x", `${x}px`);
        glow.style.setProperty("--cursor-y", `${y}px`);
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  return <div ref={glowRef} className="cursor-glow pointer-events-none fixed inset-0 z-30" />;
}
