"use client";

import { MotionConfig } from "framer-motion";

// Honours the visitor's "reduce motion" OS setting for every Framer Motion
// animation on the site (WCAG 2.3.3 / 2.2.2). Transform and layout animations
// are skipped for those visitors; opacity fades still run.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
