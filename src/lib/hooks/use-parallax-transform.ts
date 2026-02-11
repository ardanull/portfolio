"use client";

import { MotionValue, useTransform } from "framer-motion";

export function useParallaxTransform(
  progress: MotionValue<number>,
  distance: number,
) {
  return useTransform(progress, [0, 1], [distance, -distance]);
}
