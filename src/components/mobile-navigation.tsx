"use client";

import { useState } from "react";

type NavigationItem = { label: string; href: string };

export function MobileNavigation({ items }: { items: NavigationItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
        className="rounded-full border border-[#354432]/[0.16] px-4 py-2 text-xs text-[#3f4c42] transition hover:border-[#d6ff63]/50"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute right-0 top-12 grid min-w-52 gap-1 rounded-xl border border-[#354432]/[0.12] bg-[#111216] p-2 shadow-2xl">
          {items.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm text-[#49564c] transition hover:bg-[#eef1e8] hover:text-[#57740e]">{item.label}</a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
