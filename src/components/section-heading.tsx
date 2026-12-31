import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#657267]">{eyebrow}</p>
      <h2 className="text-3xl font-medium tracking-[-0.045em] sm:text-5xl">{title}</h2>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
