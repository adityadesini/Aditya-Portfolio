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
    <article className="card-3d rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 p-5 hover:border-[#d6ff63]/40 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#57740e]">Virtual experience · {platform}</p>
          <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{role}</h3>
          <p className="mt-2 text-sm text-[#657267]">{organisation} · {year}</p>
        </div>
        <span className="rounded-full border border-[#354432]/[0.12] px-3 py-1.5 text-xs text-[#647168]">{number} / 02</span>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-7 text-[#566258]">{description}</p>
      <p className="mt-5 border-t border-[#354432]/[0.10] pt-4 text-[11px] text-[#647168]">Virtual experience programme; not full-time employment or a conventional internship.</p>
    </article>
  );
}
