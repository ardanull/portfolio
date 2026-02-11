"use client";

import { motion } from "framer-motion";
import { services } from "@/data/site";
import Container from "@/components/ui/container";

export default function Services() {
  return (
    <section id="services" className="py-24">
      <Container className="space-y-12">
        <div className="space-y-4">
          <p className="section-label text-xs uppercase tracking-[0.3em]">Services</p>
          <h2 className="section-title font-display text-3xl md:text-4xl">
            Strategy, design, and engineering in one flow.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-[26px] border border-border/60 bg-surface/70 p-6 shadow-[0_18px_50px_rgba(6,6,12,0.5)] transition-transform duration-500 hover:-translate-y-1"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at top left, ${service.accent}22, transparent 60%)`,
                }}
              />
              <div className="pointer-events-none absolute -right-10 top-6 text-5xl font-display text-foreground/5">
                0{index + 1}
              </div>
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-10 w-10 rounded-full border border-border/60"
                      style={{ background: `${service.accent}30` }}
                    />
                    <h3 className="text-lg text-foreground">{service.title}</h3>
                  </div>
                  <span className="rounded-full border border-border/60 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-muted">
                    {service.highlight}
                  </span>
                </div>
                <p className="text-sm text-muted">{service.description}</p>
                <div className="grid gap-2 text-xs uppercase tracking-[0.24em] text-muted">
                  {service.points.map((point) => (
                    <div key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-4 text-xs uppercase tracking-[0.24em] text-muted">
                  <span>Deliverable</span>
                  <span className="text-foreground/70">{service.deliverable}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
