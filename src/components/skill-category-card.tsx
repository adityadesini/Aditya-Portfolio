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
    <article className="card-3d group rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 p-5 hover:border-[#d6ff63]/40 sm:p-6">
      <div className="mb-7 flex items-center justify-between">
        <span className="grid h-11 min-w-11 place-items-center rounded-xl border border-[#d6ff63]/20 bg-[#d6ff63]/[0.06] px-2 font-mono text-xs text-[#57740e]">{icon}</span>
        <span className="text-xs text-[#647168]">{number}</span>
      </div>
      <h3 className="min-h-12 text-lg font-medium leading-6 tracking-tight text-[#243328]">{name}</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => <span key={skill} className="rounded-full border border-[#354432]/[0.12] bg-[#e8ede4]/85 px-3 py-2 text-xs leading-4 text-[#566258]">{skill}</span>)}
      </div>
    </article>
  );
}
