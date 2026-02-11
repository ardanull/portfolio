"use client";

import Image from "next/image";
import { testimonials } from "@/data/site";
import Container from "@/components/ui/container";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <Container className="space-y-10">
        <div className="space-y-4">
          <p className="section-label text-xs uppercase tracking-[0.3em]">Testimonials</p>
          <h2 className="section-title font-display text-3xl md:text-4xl">
            Trusted by studios with taste.
          </h2>
        </div>
        <div className="overflow-hidden rounded-[24px] border border-border/60 bg-surface/70">
          <div className="marquee px-6 py-8">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="group w-[340px] space-y-5 rounded-[20px] border border-border/60 bg-surface/70 p-5 shadow-[0_16px_40px_rgba(6,6,12,0.45)]"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-[18px] bg-foreground/10 blur-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={52}
                      height={52}
                      className="relative h-13 w-13 rounded-[18px] border border-border/60 object-cover"
                    />
                  </div>
                  <div className="text-xs uppercase tracking-[0.24em] text-muted">
                    <p className="text-foreground/80">{item.name}</p>
                    <p>{item.role}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-[10px] uppercase tracking-[0.3em] text-foreground/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                  </div>
                </div>
                <p className="text-sm text-foreground/70">“{item.quote}”</p>
                <div className="flex items-center justify-between border-t border-border/40 pt-3 text-[10px] uppercase tracking-[0.24em] text-foreground/40">
                  <span>Client feedback</span>
                  <span>Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
