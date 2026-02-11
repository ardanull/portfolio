"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import Container from "@/components/ui/container";

const codeLines = [
  "const craft = (vision) => design(vision).ship();",
  "const motion = useSpring({ stiffness: 120, damping: 18 });",
  "grid: repeat(12, minmax(0, 1fr));",
  "type Launch = { impact: string; cadence: string };",
  "export const studio = { taste: true, speed: 'fast' };",
  "if (prefersReducedMotion) return 'calm';",
  "const dx = lerp(mouse.x, target.x, 0.08);",
  "const build = pipeline({ design, dev, launch });",
  "shadow: 0 24px 80px rgba(5, 5, 10, 0.55);",
  "const story = ['discover', 'design', 'ship'];",
  "const tokens = { accent: '#7de3d6', surface: '#121218' };",
  "const polish = microInteractions({ ease: 'expo' });",
];

export default function CodeLab() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [eggVisible, setEggVisible] = useState(false);
  const [lines, setLines] = useState(codeLines);
  const [isFast, setIsFast] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);

  const loopedLines = useMemo(() => [...lines, ...lines], [lines]);
  const streamStyle = useMemo(
    () => ({ "--code-speed": isFast ? "10s" : "18s" }) as React.CSSProperties,
    [isFast],
  );

  useEffect(() => {
    const sequence = ["a", "8", "8"];
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (key === sequence[index]) {
        index += 1;
        if (index === sequence.length) {
          setEggVisible(true);
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
          timeoutId = setTimeout(() => setEggVisible(false), 2400);
          index = 0;
        }
        return;
      }
      index = 0;
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--spotlight-x", `${x}px`);
    card.style.setProperty("--spotlight-y", `${y}px`);
  };

  const handleShuffle = () => {
    setLines((current) => {
      const next = [...current];
      for (let i = next.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  };

  return (
    <section id="lab" className="py-24">
      <Container className="space-y-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <p className="section-label text-xs uppercase tracking-[0.3em]">Lab</p>
            <h2 className="section-title font-display text-3xl md:text-4xl">
              Code-driven moments, always in motion.
            </h2>
            <p className="max-w-xl text-sm text-muted">
              A glimpse into how we structure systems, ship polish, and keep everything fluid.
            </p>
          </div>
          <div className="rounded-full border border-border/60 px-4 py-2 text-xs uppercase tracking-[0.24em] text-foreground/60">
            Live craft
          </div>
        </div>
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          className="spotlight relative overflow-hidden rounded-[30px] border border-border/60 bg-surface/80 p-6 shadow-[0_28px_70px_rgba(6,6,12,0.55)]"
        >
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(125,227,214,0.18),transparent_55%),radial-gradient(circle_at_80%_40%,rgba(167,186,255,0.14),transparent_55%)]" />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-foreground/60">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>System stream</span>
              </div>
              <h3 className="text-2xl text-foreground">Interactive code flow</h3>
              <p className="text-sm text-muted">
                Move your cursor for a spotlight pass. Click to pause, shuffle the feed, type a88.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.24em] text-foreground/50">
                <span className="rounded-full border border-border/60 px-3 py-1">Motion tokens</span>
                <span className="rounded-full border border-border/60 px-3 py-1">Visual rhythm</span>
                <span className="rounded-full border border-border/60 px-3 py-1">Performance</span>
              </div>
            </div>
            <div className="relative h-[320px] overflow-hidden rounded-[22px] border border-border/60 bg-surface/80 p-4 font-mono text-xs text-[color:var(--code-foreground)]">
              <div className="flex items-center justify-between pb-4 text-[10px] uppercase tracking-[0.24em] text-foreground/50">
              <span>Stream</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="rounded-full border border-border/60 px-3 py-1 transition hover:border-foreground/40 hover:text-foreground"
                >
                  Shuffle
                </button>
                <button
                  type="button"
                  onClick={() => setIsFast((current) => !current)}
                  className="rounded-full border border-border/60 px-3 py-1 transition hover:border-foreground/40 hover:text-foreground"
                >
                  {isFast ? "Calm" : "Fast"}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsFrozen((current) => !current)}
              className={`code-stream w-full text-left ${isFrozen ? "is-frozen" : ""}`}
              style={streamStyle}
            >
                <div className="code-stream-track">
                  {loopedLines.map((line, index) => (
                    <div key={`${line}-${index}`} className="flex items-center gap-3 py-1">
                      <span className="text-foreground/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
            </button>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: eggVisible ? 1 : 0 }}
                className="absolute inset-x-4 bottom-4 rounded-[16px] border border-border/60 bg-surface/80 px-4 py-3 text-xs uppercase tracking-[0.24em] text-foreground/80 backdrop-blur"
              >
                Hidden mode unlocked ✦
              </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isFrozen ? 1 : 0 }}
              className="absolute inset-x-4 top-16 rounded-[16px] border border-border/60 bg-surface/80 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-foreground/70 backdrop-blur"
            >
              Stream paused
            </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
