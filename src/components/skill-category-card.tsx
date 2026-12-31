export function SkillCategoryCard({
  number,
  name,
  icon,
  skills,
}: {
  number: string;
  name: string;
  icon: string;
  skills: string[];
}) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.015] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6ff63]/30 sm:p-6">
      <div className="mb-7 flex items-center justify-between">
        <span className="grid h-11 min-w-11 place-items-center rounded-xl border border-[#d6ff63]/20 bg-[#d6ff63]/[0.06] px-2 font-mono text-xs text-[#d6ff63]">{icon}</span>
        <span className="text-xs text-white/35">{number}</span>
      </div>
      <h3 className="min-h-12 text-lg font-medium leading-6 tracking-tight text-white/90">{name}</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => <span key={skill} className="rounded-full border border-white/[0.09] bg-black/15 px-3 py-2 text-xs leading-4 text-white/65">{skill}</span>)}
      </div>
    </article>
  );
}
