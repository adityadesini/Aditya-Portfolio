"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const HeroScene = dynamic(() => import("@/components/hero-scene").then((module) => module.HeroScene), {
  ssr: false,
  loading: () => <div className="hero-scene-fallback" aria-hidden="true" />,
});

export function HeroArtwork() {
  return (
    <div className="hero-artwork mx-auto w-full max-w-[27rem]" role="img" aria-label="Interactive abstract 3D sculpture">
      <div className="hero-scene-fallback" aria-hidden="true" />
      <Suspense fallback={null}>
        <div className="absolute inset-0" aria-hidden="true"><HeroScene /></div>
      </Suspense>
      <div className="hero-glass absolute bottom-2 left-1/2 w-[min(88%,22rem)] -translate-x-1/2 rounded-2xl px-4 py-3.5 sm:bottom-1" aria-hidden="true">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#657267]">Ideas, modelled with intention</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7c9c20]" />
          <span className="text-[11px] font-medium text-[#344337]">Business · Data · Creative technology</span>
        </div>
      </div>
    </div>
  );
}
