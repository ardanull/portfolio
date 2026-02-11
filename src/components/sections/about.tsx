"use client";

import { stats } from "@/data/site";
import Container from "@/components/ui/container";
import RevealImage from "@/components/ui/reveal-image";

const portrait =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='900' height='1100'>
      <rect width='100%' height='100%' fill='#0b0b12'/>
      <rect x='80' y='80' width='740' height='940' rx='48' fill='rgba(255,255,255,0.04)' stroke='rgba(255,255,255,0.12)'/>
      <circle cx='450' cy='420' r='160' fill='rgba(125,227,214,0.2)'/>
      <text x='140' y='900' fill='rgba(255,255,255,0.5)' font-family='Arial' font-size='28'>Portrait Placeholder</text>
    </svg>`,
  );

export default function About() {
  return (
    <section id="about" className="py-24">
      <Container className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] border border-border/60 bg-surface/70 p-6 shadow-[0_24px_60px_rgba(6,6,12,0.5)]">
          <RevealImage
            src={portrait}
            alt="Studio portrait placeholder"
            width={900}
            height={1100}
            className="h-full w-full rounded-[22px] object-cover"
          />
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="section-label text-xs uppercase tracking-[0.3em]">About</p>
            <h2 className="section-title font-display text-3xl md:text-4xl">
              High-end studio sensibility with engineering rigor.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Arda Yaşdiken partners with founders and agencies to craft premium, motion-forward
              experiences. We fuse design systems, creative development, and interactive 3D to
              deliver sophisticated interfaces that feel calm, inevitable, and fast.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-[20px] border border-border/50 bg-surface/70 p-4 text-xs uppercase tracking-[0.24em] text-foreground/60"
              >
                <p className="text-2xl text-foreground">{item.value}</p>
                <p className="mt-2">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 text-xs uppercase tracking-[0.24em] text-muted">
            <p>Based in Istanbul — working worldwide</p>
            <p>Brand alt: a88digital</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
