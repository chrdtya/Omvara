"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user" disables transform animations for prefers-reduced-motion users
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{ style: { background: "#1E1D1A", color: "#F6F2EA", border: "none", borderRadius: 0 } }}
      />
    </MotionConfig>
  );
}
