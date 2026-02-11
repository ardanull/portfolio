"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { works } from "@/data/works";
import Container from "@/components/ui/container";
import TiltCard from "@/components/ui/tilt-card";
import RevealImage from "@/components/ui/reveal-image";

export default function SelectedWork() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = works[featuredIndex % works.length];
  const rest = useMemo(() => {
    const remaining = works.filter((_, index) => index !== featuredIndex);
    return remaining.slice(0, 3);
  }, [featuredIndex]);
  return (
    <section id="work" className="py-24">
      <Container className="space-y-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <p className="section-label text-xs uppercase tracking-[0.3em]">Selected Work</p>
            <h2 className="section-title font-display text-3xl md:text-4xl">
              Work that balances calm systems and bold outcomes.
            </h2>
            <p className="max-w-xl text-sm text-muted">
              Each engagement blends strategy, design, and engineering with measurable business
              impact.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="rounded-full border border-border/60 px-4 py-2 text-xs uppercase tracking-[0.24em] text-foreground/60">
              12+ launches
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setFeaturedIndex((current) => (current - 1 + works.length) % works.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-sm text-foreground/70 transition hover:border-foreground/40 hover:text-foreground"
                aria-label="Previous project"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setFeaturedIndex((current) => (current + 1) % works.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-sm text-foreground/70 transition hover:border-foreground/40 hover:text-foreground"
                aria-label="Next project"
              >
                →
              </button>
            </div>
            <Link
              href="/work"
              className="link-underline text-xs uppercase tracking-[0.24em] text-foreground/70"
            >
              View All
            </Link>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <TiltCard className="group relative overflow-hidden rounded-[30px] border border-border/60 bg-surface/70 p-6 shadow-[0_28px_70px_rgba(6,6,12,0.55)]">
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-foreground/10 blur-3xl" />
              <div className="absolute -right-16 bottom-8 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            </div>
            <Link href={`/work/${featured.slug}`} className="relative space-y-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-foreground/60">
                <span>Featured Case Study</span>
                <span>{featured.year}</span>
              </div>
              <RevealImage
                src={featured.cover}
                alt={`${featured.title} preview`}
                width={1400}
                height={900}
                className="h-[360px] w-full rounded-[24px] object-cover transition-transform duration-700 group-hover:scale-[1.02] md:h-[420px]"
              />
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-muted">
                  <span>{featured.client}</span>
                  <span>{featured.role}</span>
                </div>
                <h3 className="text-2xl text-foreground">{featured.title}</h3>
                <p className="text-sm text-muted">{featured.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {featured.stack.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border/60 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-foreground/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-border/40 pt-4 text-xs uppercase tracking-[0.24em] text-foreground/60">
                <span>{featured.metrics[0]?.label}</span>
                <span className="text-foreground">{featured.metrics[0]?.value}</span>
              </div>
              <div className="text-xs uppercase tracking-[0.28em] text-foreground/70">
                View Case Study
              </div>
            </Link>
          </TiltCard>
          <div className="space-y-6">
            {rest.map((work) => (
              <TiltCard
                key={work.slug}
                className="group rounded-[24px] border border-border/60 bg-surface/70 p-5 shadow-[0_18px_50px_rgba(6,6,12,0.45)]"
              >
                <Link href={`/work/${work.slug}`} className="grid gap-4 md:grid-cols-[120px_1fr]">
                  <RevealImage
                    src={work.cover}
                    alt={`${work.title} preview`}
                    width={640}
                    height={420}
                    className="h-28 w-full rounded-[18px] object-cover md:h-24"
                  />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-muted">
                      <span>{work.client}</span>
                      <span>{work.year}</span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg text-foreground">{work.title}</h3>
                      <p className="text-sm text-muted">{work.description}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-foreground/60">
                      <span>{work.metrics[0]?.label}</span>
                      <span className="text-foreground">{work.metrics[0]?.value}</span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
