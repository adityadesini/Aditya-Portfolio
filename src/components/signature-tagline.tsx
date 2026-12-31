"use client";

import { motion, useReducedMotion } from "framer-motion";

export function SignatureTagline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Personal philosophy"
      className="relative overflow-hidden rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:p-7"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1], delay: shouldReduceMotion ? 0 : 0.15 }}
    >
      <span className="mb-5 block text-[10px] font-medium uppercase tracking-[0.22em] text-[#657267]">A personal principle</span>
      <span className="block text-lg font-normal leading-relaxed tracking-[-0.025em] text-[#263329] sm:text-xl">
        I don&apos;t just think outside the box —{" "}
        <span className="text-[#57740e]">I first understand the box.</span>
      </span>
      <span aria-hidden="true" className="absolute right-0 top-0 h-24 w-24 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#d6ff63]/10 blur-2xl" />
    </motion.aside>
  );
}
