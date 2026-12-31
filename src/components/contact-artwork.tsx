"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { useReducedMotion } from "framer-motion";

const ContactScene = dynamic(() => import("@/components/contact-scene").then((module) => module.ContactScene), {
  ssr: false,
  loading: () => null,
});

export function ContactArtwork() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;

  return (
    <div className="contact-artwork relative isolate h-[18rem] overflow-hidden rounded-[1.6rem] border border-[#354432]/[0.12] bg-[linear-gradient(135deg,rgba(255,255,252,0.92),rgba(239,242,231,0.78)_54%,rgba(230,235,231,0.8))] shadow-[0_28px_80px_rgba(56,65,41,0.09)] sm:h-[23rem] lg:h-[27rem]" role="img" aria-label="Interactive abstract sculpture with orbiting glass forms, metallic rings and a small data sculpture">
      <div className="contact-artwork-fallback absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true">
        <Suspense fallback={null}><ContactScene reduceMotion={reduceMotion} /></Suspense>
      </div>
      <div className="pointer-events-none absolute left-5 top-5 z-10 sm:left-8 sm:top-7">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#657267]">A meeting of ideas</p>
        <p className="mt-2 max-w-48 text-xs leading-5 text-[#4f5d51] sm:text-sm">Business insight, research and technology in motion.</p>
      </div>
      <div className="pointer-events-none absolute bottom-5 right-5 z-10 flex items-center gap-2 rounded-full border border-[#354432]/[0.10] bg-white/65 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-[#657267] shadow-sm backdrop-blur-md sm:bottom-7 sm:right-8">
        <span className="h-1.5 w-1.5 rounded-full bg-[#91ad39]" /> Ideas · Analysis · Growth
      </div>
    </div>
  );
}
