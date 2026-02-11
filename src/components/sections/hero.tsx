"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import ParallaxLayers from "@/components/sections/parallax-layers";
import HeroVisual from "@/components/sections/hero-visual";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_0%,rgba(125,227,214,0.2),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(167,186,255,0.18),transparent_50%),radial-gradient(circle_at_50%_90%,rgba(255,255,255,0.08),transparent_55%)]" />
      <ParallaxLayers />
      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="section-label text-xs uppercase tracking-[0.35em]"
          >
            Creative- Full Stack Developer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            className="section-title text-balance font-display text-4xl font-medium leading-tight tracking-tight md:text-6xl"
          >
            We build digital experiences that feel inevitable.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            Arda Yaşdiken blends cinematic motion, tactile 3D, and disciplined systems to craft
            premium web experiences for ambitious studios and founders.
          </motion.p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/work" variant="hero" className="px-8">
              View Work ↗
            </Button>
            <Button href="/contact" variant="ghost">
              Book a Call
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs uppercase tracking-[0.24em] text-foreground/60 md:gap-6">
            <div className="rounded-[18px] border border-border/50 bg-surface/70 p-4 transition-transform duration-500 hover:-translate-y-1">
              <p className="text-2xl text-foreground">12+</p>
              <p>Global Awards</p>
            </div>
            <div className="rounded-[18px] border border-border/50 bg-surface/70 p-4 transition-transform duration-500 hover:-translate-y-1">
              <p className="text-2xl text-foreground">48</p>
              <p>Premium Launches</p>
            </div>
            <div className="rounded-[18px] border border-border/50 bg-surface/70 p-4 transition-transform duration-500 hover:-translate-y-1">
              <p className="text-2xl text-foreground">98</p>
              <p>Lighthouse Avg</p>
            </div>
          </div>
        </div>
        <div className="relative h-[360px] w-full overflow-hidden rounded-[36px] border border-border/60 bg-surface/70 shadow-[0_30px_90px_rgba(6,6,12,0.6)] md:h-[520px]">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
