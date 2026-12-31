"use client";

import { useEffect, useState } from "react";

type NavigationItem = { label: string; href: string };

export function DesktopNavigation({ items }: { items: NavigationItem[] }) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1);
      if (items.some((item) => item.href.slice(1) === id)) setActive(id);
    };

    const updateActive = () => {
      const sections = items
        .map((item) => document.querySelector(item.href))
        .filter((section): section is Element => section !== null);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const visibleSection = atBottom
        ? sections.at(-1)
        : sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.36).at(-1);
      const id = visibleSection?.id;
      if (id) setActive(id);
    };

    if (items.some((item) => item.href.slice(1) === window.location.hash.slice(1))) syncHash();
    else updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [items]);

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-x-3 gap-y-2 xl:flex">
      {items.map((item) => {
        const isActive = item.href.slice(1) === active;
        return (
          <a key={item.href} href={item.href} aria-current={isActive ? "location" : undefined} className={`border-b py-1 text-[11px] transition ${isActive ? "border-[#d6ff63]/70 text-[#57740e]" : "border-transparent text-[#68746b] hover:text-[#263329]"}`}>
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
