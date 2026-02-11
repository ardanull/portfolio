"use client";

import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import { socials } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="section-label text-xs uppercase tracking-[0.3em]">Contact</p>
          <h2 className="section-title font-display text-3xl md:text-4xl">
            Let’s build something inevitable.
          </h2>
          <p className="text-sm text-muted">
            Share your vision, timeline, and what “premium” means for your brand. We’ll respond
            within 48 hours.
          </p>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.24em] text-foreground/60">
            {socials.map((item) => (
              <a key={item.label} href={item.href} className="link-underline">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <form className="space-y-4 rounded-[28px] border border-border/60 bg-surface/70 p-6">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="w-full rounded-[16px] border border-border/60 bg-surface/80 px-4 py-3 text-sm text-foreground/80 placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
            aria-label="Your name"
          />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="w-full rounded-[16px] border border-border/60 bg-surface/80 px-4 py-3 text-sm text-foreground/80 placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
            aria-label="Email address"
          />
          <input
            type="text"
            name="company"
            placeholder="Company / Studio"
            className="w-full rounded-[16px] border border-border/60 bg-surface/80 px-4 py-3 text-sm text-foreground/80 placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
            aria-label="Company"
          />
          <textarea
            name="message"
            placeholder="Tell us about the project"
            rows={5}
            className="w-full rounded-[16px] border border-border/60 bg-surface/80 px-4 py-3 text-sm text-foreground/80 placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
            aria-label="Project details"
          />
          <Button type="submit" className="w-full">
            Send Inquiry
          </Button>
        </form>
      </Container>
    </section>
  );
}
