"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { navigation } from "@/data/site";
import { useActiveSection } from "@/lib/hooks/use-active-section";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const activeSection = useActiveSection(navigation.map((item) => item.id));
  const { scrollY } = useScroll();
  const height = useTransform(scrollY, [0, 200], [96, 72]);
  const blur = useTransform(scrollY, [0, 200], [0, 12]);
  const backdropFilter = useMotionTemplate`blur(${blur}px)`;
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const next =
      stored === "light" || stored === "dark" ? stored : prefersLight ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("theme", next);
      return next;
    });
  };

  return (
    <motion.header
      style={{ height, backdropFilter }}
      className="glass-panel sticky top-0 z-50 border-b border-border/40"
    >
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-6">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.3em]">
          Arda Yaşdiken
        </Link>
        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.22em] text-foreground/70 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "link-underline transition-colors hover:text-foreground",
                activeSection === item.id ? "text-foreground" : "text-foreground/60",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.22em] text-foreground/70 transition hover:border-foreground/30 hover:text-foreground"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <Link
            href="/contact"
            className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.22em] text-foreground/80 transition hover:border-foreground/30 hover:text-foreground"
          >
            Book a Call
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
