import { CertificateCard } from "@/components/certificate-card";
import { ContactArtwork } from "@/components/contact-artwork";
import { ExperienceCard } from "@/components/experience-card";
import { HeroArtwork } from "@/components/hero-artwork";
import { PortfolioAssistant } from "@/components/portfolio-assistant";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillCategoryCard } from "@/components/skill-category-card";
import { SignatureTagline } from "@/components/signature-tagline";
import { SiteHeader } from "@/components/site-header";
import { WorkTagline } from "@/components/work-tagline";
import { aboutParagraphs, certificationCategories, certifications, profile, projects, researchInterests, skillCategories, virtualExperiences } from "@/lib/portfolio-data";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <section id="top" className="grid min-h-[84vh] scroll-mt-20 items-center gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,25rem)] lg:gap-12">
          <div className="relative z-10">
            <p className="mb-7 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#657267]">
              <span className="h-px w-8 bg-[#d6ff63]" /> Personal portfolio
            </p>
            <h1 className="text-5xl font-medium leading-[1.04] tracking-[-0.06em] sm:text-7xl lg:text-8xl">Aditya Desini</h1>
            <p className="mt-4 text-sm font-medium tracking-wide text-[#57740e] sm:text-base">{profile.professionalIdentity}</p>
            <p className="mt-2 max-w-3xl text-xs leading-6 text-[#657267] sm:text-sm">
              {profile.academicStatus} · {profile.degree} · {profile.institution}, affiliated with {profile.university} · Expected graduation {profile.expectedGraduation}
            </p>
            <h2 className="mt-7 max-w-4xl text-4xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              A home for my work, ideas, and experiments.
            </h2>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-3 rounded-full border border-[#d6ff63]/45 bg-[#d6ff63] px-5 py-3 text-sm font-medium text-[#090a0d] transition hover:bg-[#e3ff9b]">
                Explore Projects <span aria-hidden="true">↘</span>
              </a>
              <a href="#about" className="inline-flex items-center rounded-full border border-[#354432]/[0.20] px-5 py-3 text-sm text-[#3f4c42] transition hover:border-[#354432]/[0.35] hover:text-[#263329]">About Me</a>
              <a href="#contact" className="inline-flex items-center rounded-full border border-[#354432]/[0.20] px-5 py-3 text-sm text-[#3f4c42] transition hover:border-[#354432]/[0.35] hover:text-[#263329]">Contact</a>
            </div>
          </div>
          <div className="relative flex flex-col items-center">
            <HeroArtwork />
            <SignatureTagline />
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="About me" title="Curiosity, grounded in analysis." />
          <div className="grid gap-5 lg:grid-cols-2">
            {aboutParagraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.06} className="rounded-xl border border-[#354432]/[0.10] bg-white/75 p-5 text-sm leading-7 text-[#566258] sm:p-6 sm:text-base">
                {paragraph}
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Technical skills" title="A broad toolkit for complex questions." />
          <div className="grid gap-4 sm:grid-cols-2">
            {skillCategories.map((category) => <Reveal key={category.number}><SkillCategoryCard {...category} /></Reveal>)}
          </div>
        </section>

        <section id="work" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Selected work" title="Projects">
            <WorkTagline />
          </SectionHeading>
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => <Reveal key={project.slug}><ProjectCard project={project} /></Reveal>)}
          </div>
        </section>

        <section id="research" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Research interests" title="Systems, markets, and the forces shaping them." />
          <div className="flex flex-wrap gap-2.5">
            {researchInterests.map((interest) => <span key={interest} className="rounded-full border border-[#354432]/[0.12] bg-white/80 px-4 py-2.5 text-xs text-[#566258] sm:text-sm">{interest}</span>)}
          </div>
          <div className="mt-8 rounded-2xl border border-dashed border-[#354432]/[0.16] bg-white/75 p-6">
            <p className="text-sm font-medium text-[#566258]">Research articles and reports</p>
            <p className="mt-2 text-sm leading-6 text-[#647168]">No publications have been provided. This space is ready for future research, reports, and insights.</p>
          </div>
        </section>

        <section id="achievements" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Milestones" title="Achievements" />
          <div className="rounded-2xl border border-dashed border-[#354432]/[0.16] bg-white/75 p-6 text-sm leading-6 text-[#657267]">Achievements and awards have not been provided yet.</div>
        </section>

        <section id="certifications" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Learning" title="Certifications" />
          <nav aria-label="Certification categories" className="mb-10 flex flex-wrap gap-2">
            {certificationCategories.map((category) => (
              <a key={category} href={`#cert-category-${category.toLowerCase().replaceAll(" ", "-")}`} className="rounded-full border border-[#354432]/[0.12] px-3.5 py-2 text-[11px] text-[#68746b] transition hover:border-[#d6ff63]/35 hover:text-[#57740e]">{category}</a>
            ))}
          </nav>
          <div className="space-y-12">
            {certificationCategories.map((category) => (
              <section key={category} id={`cert-category-${category.toLowerCase().replaceAll(" ", "-")}`} aria-labelledby={`heading-${category.toLowerCase().replaceAll(" ", "-")}`} className="scroll-mt-20">
                <div className="mb-5 flex items-center gap-4">
                  <h3 id={`heading-${category.toLowerCase().replaceAll(" ", "-")}`} className="text-lg font-medium tracking-tight text-[#2d3a30]">{category}</h3>
                  <span className="h-px flex-1 bg-[#eef1e8]" />
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#647168]">{certifications.filter((certificate) => certificate.category === category).length.toString().padStart(2, "0")}</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {certifications.filter((certificate) => certificate.category === category).map((certificate) => (
                    <Reveal key={certificate.id}><CertificateCard certification={certificate} /></Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Virtual experience programmes" title="Applied projects with Forage." />
          <div className="grid gap-4">
            {virtualExperiences.map((experience) => <Reveal key={experience.number}><ExperienceCard {...experience} /></Reveal>)}
          </div>
        </section>

        <section id="resume" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <div className="grid gap-7 rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div role="img" aria-label="Resume PDF" className="grid h-36 w-28 shrink-0 place-items-center rounded-lg border border-[#354432]/[0.16] bg-[#e8ede4]/85 text-xs font-medium tracking-[0.18em] text-[#57740e]">PDF</div>
              <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#647168]">Resume</p>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Aditya Desini · Resume</h2>
              <p className="mt-3 text-sm text-[#657267]">View or download the current resume PDF.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className="w-fit rounded-full border border-[#354432]/[0.16] px-5 py-3 text-sm text-[#3f4c42] transition hover:border-[#d6ff63]/35 hover:text-[#57740e]">View Resume ↗</a>
              <a href={profile.resumePath} download="Aditya-Desini-Resume.pdf" className="w-fit rounded-full bg-[#d6ff63] px-5 py-3 text-sm font-medium text-[#090a0d] transition hover:bg-[#e3ff9b]">Download PDF ↓</a>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <SectionHeading eyebrow="Contact" title="Start a conversation." />
          <p className="-mt-5 mb-7 max-w-2xl text-sm leading-6 text-[#657267] sm:text-base">Thoughtful questions, collaborative ideas and new work are always welcome.</p>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid content-start gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#354432]/[0.12] bg-white/80 p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#647168]">Name</p>
                <p className="mt-2 text-sm text-[#2d3a30]">{profile.name}</p>
              </div>
              <div className="rounded-xl border border-[#354432]/[0.12] bg-white/80 p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#647168]">Location</p>
                <p className="mt-2 text-sm text-[#2d3a30]">{profile.location}</p>
              </div>
              <a href={`tel:${profile.phone.replaceAll("-", "")}`} className="rounded-xl border border-[#354432]/[0.12] bg-white/80 p-5 transition hover:border-[#d6ff63]/30 sm:col-span-2">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#647168]">Phone · click to call</p>
                <p className="mt-2 text-sm text-[#2d3a30]">{profile.phone}</p>
              </a>
              <a href={`mailto:${profile.email}`} className="rounded-xl border border-[#354432]/[0.12] bg-white/80 p-5 transition hover:border-[#d6ff63]/30">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#647168]">Email</p>
                <p className="mt-2 break-all text-sm text-[#566258]">{profile.email}</p>
              </a>
              <div className="rounded-xl border border-[#354432]/[0.12] bg-white/80 p-5 sm:col-span-2">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#647168]">Profiles</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <a className="flex items-center gap-3 rounded-lg border border-[#354432]/[0.10] px-3 py-3 text-xs text-[#3f4c42] transition hover:border-[#d6ff63]/30 hover:text-[#57740e]" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                    <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-[#eef1e8] font-semibold">in</span> LinkedIn profile ↗
                  </a>
                  <a className="flex items-center gap-3 rounded-lg border border-[#354432]/[0.10] px-3 py-3 text-xs text-[#3f4c42] transition hover:border-[#d6ff63]/30 hover:text-[#57740e]" href={profile.githubProfileUrl} target="_blank" rel="noreferrer">
                    <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-[#eef1e8] text-[10px] font-semibold">GH</span> GitHub profile ↗
                  </a>
                </div>
              </div>
            </div>
            <ContactArtwork />
          </div>
        </section>

        <section id="matrix" className="scroll-mt-20 border-t border-[#354432]/[0.12] py-16 sm:py-20">
          <div className="mb-7 max-w-2xl">
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#647168]">MATRIX · AI portfolio assistant</p>
            <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Explore Aditya&apos;s portfolio.</h2>
          </div>
          <PortfolioAssistant />
        </section>

        <footer className="flex flex-col gap-4 border-t border-[#354432]/[0.12] py-7 text-xs text-[#647168] sm:flex-row sm:items-center sm:justify-between">
          <span>Aditya Desini · Hyderabad, India</span>
          <a href="#top" className="transition hover:text-[#57740e]">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
