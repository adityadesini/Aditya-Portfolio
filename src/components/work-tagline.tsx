"use client";

import { motion, useReducedMotion } from "framer-motion";

export function WorkTagline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.p
      className="mt-5 max-w-3xl text-xl font-normal leading-snug tracking-[-0.035em] text-[#243328] sm:text-3xl"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      Turning complex questions into{" "}
      <span className="text-[#57740e]">meaningful insights.</span>
    </motion.p>
  );
}
