"use client";

import { motion } from "framer-motion";

/**
 * Subtle fade-up on scroll. Uses opacity + a small offset only (no clipping),
 * so it never gets stuck inside overflow-hidden parents.
 * Reduced-motion users get no transform (MotionConfig in Providers).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const Cmp = motion[as];
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Cmp>
  );
}
