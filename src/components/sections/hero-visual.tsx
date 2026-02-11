"use client";

import { motion } from "framer-motion";

export default function HeroVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-border/60 bg-surface/80">
      <div className="absolute inset-0">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#7de3d6]/20 blur-3xl" />
        <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-[#8ba9ff]/20 blur-3xl" />
        <div className="absolute bottom-0 left-16 h-80 w-80 rounded-full bg-foreground/10 blur-[80px]" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] bg-[size:120px_120px] opacity-30" />
      <motion.div
        initial={{ opacity: 0.6, y: 0 }}
        animate={{ opacity: [0.6, 1, 0.6], y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-10 top-10 h-48 w-48 rounded-full border border-border/60 bg-foreground/5 backdrop-blur"
      />
      <motion.div
        initial={{ opacity: 0.5, y: 0 }}
        animate={{ opacity: [0.5, 0.9, 0.5], y: [0, 16, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 right-10 h-56 w-56 rounded-[28px] border border-border/60 bg-gradient-to-br from-foreground/10 to-foreground/5 backdrop-blur"
      />
      <motion.div
        initial={{ opacity: 0.5, rotate: 0 }}
        animate={{ opacity: [0.5, 0.7, 0.5], rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/60"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(125,227,214,0.12),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(167,186,255,0.18),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(255,255,255,0.1),transparent_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
      <div className="absolute bottom-8 left-8 space-y-2 text-xs uppercase tracking-[0.3em] text-foreground/60">
        <p>Immersive Visual</p>
        <p className="text-foreground/40">Gradient + Motion</p>
      </div>
    </div>
  );
}
