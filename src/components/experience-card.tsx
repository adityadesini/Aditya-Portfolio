export function ExperienceCard({
  number,
  role,
  organisation,
  platform,
  year,
  description,
}: {
  number: string;
  role: string;
  organisation: string;
  platform: string;
  year: string;
  description: string;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-white/[0.012] p-5 transition duration-300 hover:border-[#d6ff63]/30 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#d6ff63]/70">Virtual experience · {platform}</p>
          <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{role}</h3>
          <p className="mt-2 text-sm text-white/50">{organisation} · {year}</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/40">{number} / 02</span>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-7 text-white/65">{description}</p>
      <p className="mt-5 border-t border-white/[0.08] pt-4 text-[11px] text-white/40">Virtual experience programme; not full-time employment or a conventional internship.</p>
    </article>
  );
}
