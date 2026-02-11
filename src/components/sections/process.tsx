"use client";

import { motion } from "framer-motion";
import { process } from "@/data/site";
import Container from "@/components/ui/container";

export default function Process() {
  return (
    <section id="process" className="py-24">
      <Container className="space-y-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <p className="section-label text-xs uppercase tracking-[0.3em]">Process</p>
            <h2 className="section-title font-display text-3xl md:text-4xl">
              A calm, deliberate build rhythm.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            From discovery to launch, each phase is tuned for premium detail and measurable
            outcomes.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-4">
          {process.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-[22px] border border-border/60 bg-surface/70 p-6 shadow-[0_18px_50px_rgba(6,6,12,0.5)] transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-foreground/10 blur-2xl" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-lg text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm text-muted">{step.detail}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
