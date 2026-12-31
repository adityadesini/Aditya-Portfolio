import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDashboardImage } from "@/components/project-dashboard-image";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/portfolio-data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 pb-20 pt-8 sm:px-8 lg:px-12">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-[#68746b] transition hover:text-[#57740e]">
        <span aria-hidden="true">←</span> Back to Projects
      </Link>

      <Reveal className="mt-14">
        <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#57740e]">Project {project.number} · {project.year}</p>
        <h1 className="max-w-4xl text-4xl font-medium leading-tight tracking-[-0.05em] sm:text-6xl">{project.title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#68746b] sm:text-lg">{project.summary}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => <span key={technology} className="rounded-full border border-[#354432]/[0.12] px-3 py-2 text-xs text-[#566258]">{technology}</span>)}
        </div>
        <a href={project.repository} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d6ff63] px-5 py-3 text-sm font-medium text-[#090a0d] transition hover:bg-[#e4ffa0]">
          View repository <span aria-hidden="true">↗</span>
        </a>
      </Reveal>

      <Reveal className="mt-16">
        <ProjectDashboardImage src={project.imagePath} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} />
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <section aria-labelledby="project-overview">
            <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#647168]">Overview</p>
            <h2 id="project-overview" className="mb-6 text-2xl font-medium tracking-tight">Project overview</h2>
            <ul className="space-y-4">
              {project.description.map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-[#566258]"><span aria-hidden="true" className="mt-[0.8em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6ff63]" />{item}</li>)}
            </ul>
          </section>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-8">
            <section aria-labelledby="project-objectives" className="rounded-2xl border border-[#354432]/[0.12] bg-white/80 p-5 sm:p-6">
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#647168]">Objectives</p>
              <h2 id="project-objectives" className="mb-5 text-2xl font-medium tracking-tight">What the project examines</h2>
              <ul className="space-y-3">
                {project.objectives.map((item) => <li key={item} className="border-l border-[#d6ff63]/50 pl-4 text-sm leading-6 text-[#566258]">{item}</li>)}
              </ul>
            </section>
            <section aria-labelledby="project-methodology" className="rounded-2xl border border-[#354432]/[0.12] bg-white/80 p-5 sm:p-6">
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#647168]">Methodology</p>
              <h2 id="project-methodology" className="mb-5 text-2xl font-medium tracking-tight">Approach</h2>
              <ul className="space-y-3">
                {project.methodology.map((item) => <li key={item} className="border-l border-[#354432]/[0.20] pl-4 text-sm leading-6 text-[#566258]">{item}</li>)}
              </ul>
            </section>
            <section aria-labelledby="project-findings" className="rounded-2xl border border-[#354432]/[0.12] bg-white/80 p-5 sm:p-6">
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#647168]">Analysis</p>
              <h2 id="project-findings" className="mb-5 text-2xl font-medium tracking-tight">Key findings</h2>
              <ul className="space-y-3">
                {project.findings.map((item) => <li key={item} className="border-l border-[#d6ff63]/50 pl-4 text-sm leading-6 text-[#566258]">{item}</li>)}
              </ul>
            </section>
          </div>
        </Reveal>
      </div>

      <div className="mt-16 border-t border-[#354432]/[0.12] pt-7">
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-[#68746b] transition hover:text-[#57740e]">
          <span aria-hidden="true">←</span> Back to Projects
        </Link>
      </div>
    </main>
  );
}
