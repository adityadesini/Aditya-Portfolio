import Link from "next/link";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.055] to-white/[0.018] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#d6ff63]/35 hover:shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-7"
    >
      <div className="mb-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080a]">
        <Image src={project.imagePath} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} className="h-auto w-full" />
      </div>
      <div className="mb-10 flex items-center justify-between text-xs text-white/40">
        <span>{project.number} / 02</span>
        <span>{project.year}</span>
      </div>
      <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#d6ff63]/80">{project.shortTitle}</p>
      <h3 className="max-w-xl text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-3xl">{project.title}</h3>
      <p className="mt-4 max-w-xl text-sm leading-6 text-white/55">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-2">
        {project.technologies.map((technology) => <span key={technology} className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/60">{technology}</span>)}
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5 text-sm">
        <span className="text-white/55">View project</span>
        <span aria-hidden="true" className="text-[#d6ff63] transition-transform group-hover:translate-x-1">↗</span>
      </div>
    </Link>
  );
}
