"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useScrollProgress } from "@/lib/hooks/use-scroll-progress";
import { useParallaxTransform } from "@/lib/hooks/use-parallax-transform";

export default function ParallaxLayers() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const progress = useScrollProgress(ref);
  const slow = useParallaxTransform(progress, prefersReducedMotion ? 0 : 80);
  const mid = useParallaxTransform(progress, prefersReducedMotion ? 0 : 160);
  const fast = useParallaxTransform(progress, prefersReducedMotion ? 0 : 240);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y: slow }}
        className="absolute left-[10%] top-[10%] h-32 w-32 rounded-full bg-foreground/5 blur-2xl"
      />
      <motion.div
        style={{ y: mid }}
        className="absolute right-[20%] top-[18%] h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />
      <motion.div
        style={{ y: fast }}
        className="absolute left-[40%] bottom-[10%] h-72 w-72 rounded-full bg-foreground/5 blur-3xl"
      />
    </div>
  );
}
