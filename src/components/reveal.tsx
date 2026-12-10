"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  variant = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  variant?: "up" | "fade" | "left" | "right";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const startTransform = variant === "left"
    ? "translate3d(-96px, 0, 0)"
    : variant === "right"
      ? "translate3d(96px, 0, 0)"
      : variant === "up"
        ? `translate3d(0, ${y}px, 0)`
        : "translate3d(0, 0, 0)";
  const directional = variant === "left" || variant === "right";
  const duration = directional ? 1.6 : variant === "fade" ? 0.9 : 1.15;
  return (
    <motion.div
      className={className}
      initial={{ opacity: reduce ? 1 : 0, transform: reduce ? "none" : startTransform }}
      whileInView={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduce ? 0 : duration, delay: reduce ? 0 : Math.min(delay, 0.2), ease: directional ? [0.77, 0, 0.175, 1] : [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
