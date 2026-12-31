"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function ProjectDashboardImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = priorOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge dashboard image: ${alt}`}
        className="group block w-full overflow-hidden rounded-xl border border-[#354432]/[0.12] bg-[#f0f2eb] text-left shadow-[0_24px_70px_rgba(0,0,0,0.35)] focus-visible:outline-offset-4"
      >
        <Image src={src} alt={alt} width={width} height={height} priority className="h-auto w-full transition duration-500 group-hover:scale-[1.01]" />
        <span className="flex items-center justify-between border-t border-[#354432]/[0.10] px-4 py-3 text-xs text-[#657267]">
          <span>Dashboard preview</span><span className="text-[#57740e]">Click to enlarge ↗</span>
        </span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged dashboard screenshot"
          tabIndex={-1}
          onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#172019]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <button type="button" autoFocus onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full border border-[#354432]/[0.20] bg-white/90 px-4 py-2 text-sm text-[#263329] transition hover:border-[#d6ff63]/50 hover:text-[#57740e] sm:right-7 sm:top-7" aria-label="Close enlarged dashboard">
            Close <span aria-hidden="true">×</span>
          </button>
          <Image src={src} alt={alt} width={width} height={height} className="max-h-[88vh] h-auto w-auto max-w-full rounded-lg object-contain shadow-2xl" />
        </div>
      ) : null}
    </>
  );
}
