"use client";

import { useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  className?: string;
  children: React.ReactNode;
};

export default function TiltCard({ className, children }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [style, setStyle] = useState<React.CSSProperties>({});

  const maxTilt = useMemo(() => (prefersReducedMotion ? 0 : 10), [prefersReducedMotion]);

  return (
    <div
      className={cn("transition-transform duration-300 will-change-transform", className)}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        setStyle({
          transform: `perspective(900px) rotateX(${(-y * maxTilt).toFixed(
            2,
          )}deg) rotateY(${(x * maxTilt).toFixed(2)}deg) translateZ(0)`,
        });
      }}
      onPointerLeave={() => {
        setStyle({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" });
      }}
      style={style}
    >
      {children}
    </div>
  );
}
