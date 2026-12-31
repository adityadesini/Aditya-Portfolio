import Link from "next/link";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-3d group block rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 p-5 shadow-[0_18px_60px_rgba(56,65,41,0.10)] hover:border-[#d6ff63]/45 hover:shadow-[0_28px_70px_rgba(56,65,41,0.16)] sm:p-7"
    >
      <div className="mb-6 overflow-hidden rounded-xl border border-[#354432]/[0.10] bg-[#f0f2eb]">
        <Image src={project.imagePath} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} className="h-auto w-full transition duration-500 group-hover:scale-[1.025]" />
      </div>
      <div className="mb-10 flex items-center justify-between text-xs text-[#647168]">
        <span>{project.number} / 02</span>
        <span>{project.year}</span>
      </div>
      <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#57740e]">{project.shortTitle}</p>
      <h3 className="max-w-xl text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-3xl">{project.title}</h3>
      <p className="mt-4 max-w-xl text-sm leading-6 text-[#68746b]">{project.summary}</p>
      <div className="mt-7 flex flex-wrap gap-2">
        {project.technologies.map((technology) => <span key={technology} className="rounded-full border border-[#354432]/[0.12] px-3 py-1.5 text-[11px] text-[#5e6a61]">{technology}</span>)}
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-[#354432]/[0.10] pt-5 text-sm">
        <span className="text-[#68746b]">View project</span>
        <span aria-hidden="true" className="text-[#57740e] transition-transform group-hover:translate-x-1">↗</span>
      </div>
    </Link>
  );
}
