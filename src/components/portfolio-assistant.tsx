"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import {
  aboutParagraphs,
  certifications,
  profile,
  projects,
  researchInterests,
  skillCategories,
  virtualExperiences,
} from "@/lib/portfolio-data";

type Action = { label: string; kind: "section" | "project" | "repository" | "certificate" | "contact" | "resume" | "download"; id?: string };
type Message = { role: "assistant" | "user"; text: string; actions?: Action[]; projectId?: string };
type Reply = Omit<Message, "role"> & { contextProject?: string };

const welcome = "Hello! I'm MATRIX, Aditya Desini's portfolio assistant. I can help you explore his background, projects, technical skills, certifications, professional experiences and interests. I can also open project pages, access certificates, view his resume and navigate the portfolio. What would you like to explore?";
const fallback = "I'm not sure about that yet. I can help you explore Aditya's background, projects, skills, certifications, experience, resume and contact information.";
const suggestedQuestions = [
  "Who is Aditya Desini?",
  "Explore his projects",
  "Explain his Visa valuation project",
  "Show his certifications",
  "What are his technical skills?",
  "Show his resume",
  "How can I contact Aditya?",
];
const sectionIds = ["home", "about", "skills", "projects", "research", "achievements", "certifications", "experience", "resume", "contact"] as const;
type SectionId = (typeof sectionIds)[number];
const sectionTargets: Record<SectionId, string> = {
  home: "top", about: "about", skills: "skills", projects: "work", research: "research",
  achievements: "achievements", certifications: "certifications", experience: "experience",
  resume: "resume", contact: "contact",
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[’']/g, "").replace(/[^a-z0-9$]+/g, " ").trim();
}

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term));
}

function searchProjects(query: string) {
  const normalized = normalize(query);
  return projects.filter((project) => normalize([
    project.title, project.shortTitle, project.summary, ...project.technologies, ...project.description, ...project.findings,
  ].join(" ")).includes(normalized) || normalized.split(" ").some((word) => word.length > 2 && normalize(`${project.title} ${project.summary} ${project.technologies.join(" ")}`).includes(word)));
}

function searchCertificates(query: string) {
  const normalized = normalize(query);
  if (!normalized) return certifications;
  const words = normalized.split(" ").filter((word) => word.length > 2);
  return certifications.filter((certificate) => {
    const haystack = normalize(`${certificate.title} ${certificate.issuer} ${certificate.category}`);
    return haystack.includes(normalized) || words.some((word) => haystack.includes(word));
  });
}

function searchSkills(query: string) {
  const normalized = normalize(query);
  return skillCategories.flatMap((category) => {
    const categoryMatches = normalize(category.name).includes(normalized);
    const matches = category.skills.filter((skill) => categoryMatches || normalize(skill).includes(normalized) || normalized.split(" ").some((word) => word.length > 2 && normalize(skill).includes(word)));
    return matches.length ? [{ category: category.name, skills: matches }] : [];
  });
}

function getReply(rawQuestion: string, previousProject?: string): Reply {
  const text = normalize(rawQuestion);
  const projectMatch = projects.find((project) => includesAny(text, project.slug === "visa-valuation"
    ? ["visa", "valuation", "dcf"]
    : ["netflix", "content analytics"]));
  const project = projectMatch ?? projects.find((item) => item.slug === previousProject);
  const resumeExists = Boolean(profile.resumePath);

  if (projectMatch && includesAny(text, ["open", "view", "show project", "project page"])) {
    return { text: `Opening the ${projectMatch.shortTitle} project page.`, contextProject: projectMatch.slug, actions: [{ label: `Open ${projectMatch.shortTitle} project`, kind: "project", id: projectMatch.slug }] };
  }

  if (includesAny(text, ["compare", "difference between", "both projects"])) {
    return {
      text: `Visa is a financial valuation and DCF dashboard built with ${projects[0].technologies.join(", ")}; it examines valuation, forecasts and sensitivity scenarios. Netflix is a content analytics dashboard built with ${projects[1].technologies.join(", ")}; it explores more than 6,200 titles across content types, countries, ratings, categories and years.`,
      actions: projects.flatMap((item) => [{ label: `Open ${item.shortTitle} project`, kind: "project" as const, id: item.slug }, { label: `${item.shortTitle} GitHub`, kind: "repository" as const, id: item.slug }]),
    };
  }

  if (includesAny(text, ["resume", "cv", "curriculum vitae"]) && includesAny(text, ["open", "view"]) && !text.includes("section")) {
    return resumeExists
      ? { text: "Opening Aditya's resume PDF.", actions: [{ label: "View Resume", kind: "resume" }] }
      : { text: "Aditya's resume PDF has not been uploaded yet.", actions: [{ label: "Resume section", kind: "section", id: "resume" }] };
  }
  if (includesAny(text, ["open", "launch"]) && includesAny(text, ["email", "mail app", "phone dialler", "phone dialer", "call aditya"])) {
    const id = includesAny(text, ["email", "mail app"]) ? "email" : "phone";
    return { text: id === "email" ? `Opening an email to ${profile.email}.` : `Opening the phone dialler for ${profile.phone}.`, actions: [{ label: id === "email" ? "Email Aditya" : "Call Aditya", kind: "contact", id }] };
  }
  if (includesAny(text, ["open", "visit"]) && includesAny(text, ["linkedin", "github profile"])) {
    const id = text.includes("linkedin") ? "linkedin" : "github";
    return { text: `Opening Aditya's ${id === "github" ? "GitHub" : "LinkedIn"} profile.`, actions: [{ label: `${id === "github" ? "GitHub" : "LinkedIn"} profile`, kind: "contact", id }] };
  }

  if (includesAny(text, ["open", "go to", "navigate", "take me", "show section", "visit"])) {
    const section: SectionId | undefined = includesAny(text, ["home", "homepage", "top"]) ? "home"
      : includesAny(text, ["about", "background", "bio"]) ? "about"
      : includesAny(text, ["skill", "tool"]) ? "skills"
      : includesAny(text, ["project", "work"]) ? "projects"
      : includesAny(text, ["research", "publication", "article"]) ? "research"
      : includesAny(text, ["achievement", "award"]) ? "achievements"
      : includesAny(text, ["certification", "certificate", "credential"]) ? "certifications"
      : includesAny(text, ["experience", "forage", "deloitte", "siemens"]) ? "experience"
      : includesAny(text, ["resume", "cv", "curriculum vitae"]) ? "resume"
      : includesAny(text, ["contact", "email", "phone", "linkedin"]) ? "contact" : undefined;
    if (section) return { text: `I found the ${section} section.`, actions: [{ label: `Go to ${section}`, kind: "section", id: section }] };
  }

  if (project && previousProject && includesAny(text, ["which tools", "what tools", "technologies", "tech stack", "built with", "which software"])) {
    return { text: `${project.title} uses ${project.technologies.join(", ")}.`, contextProject: project.slug, actions: [{ label: `Open ${project.shortTitle} project`, kind: "project", id: project.slug }, { label: "Open GitHub repository", kind: "repository", id: project.slug }] };
  }
  if (project && previousProject && includesAny(text, ["open it", "open that", "view it", "show it"])) {
    return { text: `Opening the ${project.shortTitle} project page.`, contextProject: project.slug, actions: [{ label: `Open ${project.shortTitle} project`, kind: "project", id: project.slug }] };
  }

  if (includesAny(text, ["download", "save pdf"]) && includesAny(text, ["resume", "cv", "curriculum vitae"])) {
    return resumeExists
      ? { text: "The resume PDF is ready to download.", actions: [{ label: "Download Resume · PDF", kind: "download" }] }
      : { text: "Aditya's resume PDF has not been uploaded yet, so there is no file to download. You can still visit the Resume section.", actions: [{ label: "Go to Resume section", kind: "section", id: "resume" }] };
  }
  if (includesAny(text, ["resume", "cv", "curriculum vitae"])) {
    return resumeExists
      ? { text: "Aditya's resume PDF is available to view or download.", actions: [{ label: "View Resume", kind: "resume" }, { label: "Download Resume", kind: "download" }, { label: "Resume section", kind: "section", id: "resume" }] }
      : { text: "Aditya's resume has not yet been uploaded.", actions: [{ label: "Resume section", kind: "section", id: "resume" }] };
  }

  if (includesAny(text, ["certificate", "certification", "credential", "mckinsey", "microsoft", "goldman", "jpmorgan", "stock market", "oracle", "cisco", "claude", "bcg", "google", "forage", "elearnmarkets"])) {
    const query = text.replace(/\b(show|list|find|search|open|certificate|certification|certifications|credentials|credential|about|his|the|all|for|of)\b/g, " ").trim();
    const results = searchCertificates(query);
    if (!results.length) return { text: `I couldn't find a configured certification matching “${rawQuestion}”. Try a title, issuer, or category such as Google, Forage, or Data and Analytics.` };
    return {
      text: query ? `I found ${results.length} matching certification${results.length === 1 ? "" : "s"}:\n${results.map((item) => `• ${item.title} — ${item.issuer} · ${item.category}`).join("\n")}` : `Aditya has ${results.length} configured certifications:\n${results.map((item) => `• ${item.title} — ${item.issuer} · ${item.category}`).join("\n")}`,
      actions: [...results.map((item) => ({ label: `Open ${item.title}`, kind: "certificate" as const, id: item.id })), { label: "Browse all certifications", kind: "section" as const, id: "certifications" }],
    };
  }

  if (includesAny(text, ["skill", "skills", "tool", "tools", "excel", "tableau", "power bi", "sql", "mysql", "analytics", "programming", "soft skill"])) {
    const cleaned = text.replace(/\b(what|are|is|his|the|show|list|find|search|tell|me|about|skills|skill|tools|tool|does|use|uses|using|technical)\b/g, " ").trim();
    const matches = cleaned ? searchSkills(cleaned) : skillCategories.map((category) => ({ category: category.name, skills: category.skills }));
    if (matches.length) return { text: matches.map((entry) => `${entry.category}: ${entry.skills.join(", ")}`).join("\n") };
    return { text: "I couldn't find that skill in the portfolio. You can ask for a skill by name or browse the skills section." , actions: [{ label: "Browse skills", kind: "section", id: "skills" }] };
  }

  if (includesAny(text, ["project", "visa", "valuation", "dcf", "netflix", "dashboard"])) {
    const results = projectMatch ? [projectMatch] : searchProjects(text);
    const selected = results[0];
    if (selected) {
      const questionIsFollowup = !projectMatch && Boolean(previousProject);
      if (includesAny(text, ["which tools", "what tools", "technologies", "tech stack", "built with", "used"]) || questionIsFollowup && includesAny(text, ["tools", "technology", "stack"])) {
        return { text: `${selected.title} uses ${selected.technologies.join(", ")}.`, contextProject: selected.slug, actions: [{ label: `Open ${selected.shortTitle} project`, kind: "project", id: selected.slug }, { label: "Open GitHub repository", kind: "repository", id: selected.slug }] };
      }
      if (includesAny(text, ["open it", "open project", "project page", "view project"])) return { text: `Opening the ${selected.shortTitle} project page.`, contextProject: selected.slug, actions: [{ label: `Open ${selected.shortTitle} project`, kind: "project", id: selected.slug }] };
      return { text: `${selected.title} (${selected.year})\n${selected.description.join("\n")}`, contextProject: selected.slug, projectId: selected.slug, actions: [{ label: `Open ${selected.shortTitle} project`, kind: "project", id: selected.slug }, { label: `Open ${selected.shortTitle} GitHub`, kind: "repository", id: selected.slug }] };
    }
    return { text: "The portfolio currently includes two projects: Visa Inc. financial valuation and Netflix content analytics.", actions: projects.map((item) => ({ label: `Explore ${item.shortTitle}`, kind: "project", id: item.slug })) };
  }

  if (includesAny(text, ["contact", "email", "phone", "call", "linkedin", "github profile", "reach", "get in touch"])) {
    return { text: `You can contact Aditya Desini in ${profile.location}.\nEmail: ${profile.email}\nPhone: ${profile.phone}`, actions: [{ label: "Email Aditya", kind: "contact", id: "email" }, { label: "Call Aditya", kind: "contact", id: "phone" }, { label: "LinkedIn profile", kind: "contact", id: "linkedin" }, { label: "GitHub profile", kind: "contact", id: "github" }, { label: "Contact section", kind: "section", id: "contact" }] };
  }

  if (includesAny(text, ["experience", "internship", "forage", "deloitte", "siemens"])) {
    return { text: virtualExperiences.map((item) => `${item.organisation} — ${item.role} (${item.platform}, ${item.year}). ${item.description} This is a virtual experience programme.`).join("\n\n"), actions: [{ label: "View virtual experiences", kind: "section", id: "experience" }] };
  }

  if (includesAny(text, ["research", "geopolitics", "international relations", "foreign affairs", "publication", "article"])) {
    return { text: `Aditya's research interests include ${researchInterests.join(", ")}. The portfolio does not currently provide research publications or reports.`, actions: [{ label: "Research section", kind: "section", id: "research" }] };
  }

  if (includesAny(text, ["achievement", "award", "accomplishment"])) return { text: "The portfolio does not currently provide specific achievements or awards.", actions: [{ label: "Achievements section", kind: "section", id: "achievements" }] };

  if (includesAny(text, ["education", "study", "student", "degree", "college", "university", "graduate", "graduation"])) {
    return { text: `${profile.name} is a ${profile.academicStatus.toLowerCase()} pursuing a ${profile.degree} at ${profile.institution}, affiliated with ${profile.university}. Expected graduation: ${profile.expectedGraduation}.`, actions: [{ label: "About Aditya", kind: "section", id: "about" }] };
  }

  if (includesAny(text, ["who is", "introduce", "background", "about aditya", "tell me about aditya", "who is aditya", "profile", "tagline", "philosophy"])) {
    return { text: `${aboutParagraphs.join("\n\n")}\n\nPersonal philosophy: “I don't just think outside the box — I first understand the box.”`, actions: [{ label: "About Aditya", kind: "section", id: "about" }] };
  }
  return { text: fallback };
}

export function PortfolioAssistant() {
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: welcome }]);
  const [isTyping, setIsTyping] = useState(false);
  const [status, setStatus] = useState("");
  const [lastProject, setLastProject] = useState<string>();
  const projectContext = useRef<string | undefined>(undefined);

  function navigateToSection(sectionId: string) {
    if (!sectionIds.includes(sectionId as SectionId)) return false;
    const section = document.getElementById(sectionTargets[sectionId as SectionId]);
    if (!section) return false;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${sectionTargets[sectionId as SectionId]}`);
    return true;
  }

  function openProject(projectId: string) {
    const match = projects.find((item) => item.slug === projectId);
    if (!match) return setStatus("That project page is not configured.");
    router.push(`/projects/${match.slug}`);
  }

  function openGitHubRepository(projectId: string) {
    const match = projects.find((item) => item.slug === projectId);
    if (!match) return setStatus("That project repository is not configured.");
    window.open(match.repository, "_blank", "noopener,noreferrer");
    setStatus(`Opened the ${match.shortTitle} GitHub repository.`);
  }

  function openCertificate(certificateId: string) {
    const match = certifications.find((item) => item.id === certificateId);
    if (!match?.credentialUrl) return setStatus("This certification does not have a configured link.");
    window.open(match.credentialUrl, "_blank", "noopener,noreferrer");
    setStatus(`Opened ${match.title}.`);
  }

  function openLinkedIn() {
    window.open(profile.linkedInUrl, "_blank", "noopener,noreferrer");
  }

  function openGitHubProfile() {
    window.open(profile.githubProfileUrl, "_blank", "noopener,noreferrer");
  }

  function openEmail() {
    window.open(`mailto:${profile.email}`, "_self");
  }

  function openPhone() {
    window.open(`tel:${profile.phone.replaceAll("-", "")}`, "_self");
  }

  function openResume() {
    if (!profile.resumePath) return setStatus("The resume PDF has not been uploaded yet.");
    window.open(profile.resumePath, "_blank", "noopener,noreferrer");
    setStatus("Opened Aditya's resume PDF.");
  }

  function downloadResume() {
    if (!profile.resumePath) return setStatus("The resume PDF has not been uploaded yet.");
    const link = document.createElement("a");
    link.href = profile.resumePath;
    link.download = "Aditya-Desini-Resume.pdf";
    document.body.append(link);
    link.click();
    link.remove();
    setStatus("Resume download started.");
  }

  function navigateToResume() {
    setStatus(navigateToSection("resume") ? "Navigated to resume." : "I couldn't find the resume section.");
  }

  function showContactInformation(): Reply {
    return {
      text: `You can contact Aditya Desini in ${profile.location}.\nEmail: ${profile.email}\nPhone: ${profile.phone}`,
      actions: [
        { label: "Email Aditya", kind: "contact", id: "email" },
        { label: "Call Aditya", kind: "contact", id: "phone" },
        { label: "LinkedIn profile", kind: "contact", id: "linkedin" },
        { label: "GitHub profile", kind: "contact", id: "github" },
        { label: "Contact section", kind: "section", id: "contact" },
      ],
    };
  }

  function showResumeOptions(): Reply {
    if (!profile.resumePath) return { text: "Aditya's resume has not yet been uploaded.", actions: [{ label: "Resume section", kind: "section", id: "resume" }] };
    return { text: "Aditya's resume PDF is available to view or download.", actions: [{ label: "View Resume", kind: "resume" }, { label: "Download Resume", kind: "download" }, { label: "Resume section", kind: "section", id: "resume" }] };
  }

  function performAction(action: Action) {
    if (action.kind === "section") {
      if (action.id === "resume") navigateToResume();
      else setStatus(navigateToSection(action.id ?? "") ? `Navigated to ${action.id}.` : `I couldn't find the ${action.id ?? "requested"} section.`);
      return;
    }
    if (action.kind === "project") {
      openProject(action.id ?? "");
      return;
    }
    if (action.kind === "repository") {
      openGitHubRepository(action.id ?? "");
      return;
    }
    if (action.kind === "certificate") {
      openCertificate(action.id ?? "");
      return;
    }
    if (action.kind === "contact") {
      if (action.id === "linkedin") openLinkedIn();
      else if (action.id === "github") openGitHubProfile();
      else if (action.id === "email") openEmail();
      else if (action.id === "phone") openPhone();
      else setStatus("That contact action is not configured.");
      return;
    }
    if (action.kind === "resume") openResume();
    if (action.kind === "download") downloadResume();
  }

  function sendQuestion(question: string) {
    const value = question.trim();
    if (!value || isTyping) return;
    setDraft("");
    setStatus("");
    setMessages((current) => [...current, { role: "user", text: value }]);
    setIsTyping(true);
    window.setTimeout(() => {
      const normalizedQuestion = normalize(value);
      const reply = includesAny(normalizedQuestion, ["how can i contact", "contact information", "contact details", "how to reach"])
        ? showContactInformation()
        : includesAny(normalizedQuestion, ["resume", "cv", "curriculum vitae"]) && !includesAny(normalizedQuestion, ["download", "save pdf", "open", "view"])
          ? showResumeOptions()
          : getReply(value, projectContext.current);
      if (reply.contextProject) {
        projectContext.current = reply.contextProject;
        setLastProject(reply.contextProject);
      }
      setMessages((current) => [...current, { role: "assistant", text: reply.text, actions: reply.actions, projectId: reply.projectId }]);
      setIsTyping(false);
    }, 320);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(draft);
  }

  function clearConversation() {
    projectContext.current = undefined;
    setLastProject(undefined);
    setMessages([{ role: "assistant", text: welcome }]);
    setDraft("");
    setStatus("Conversation cleared.");
  }

  return (
    <section aria-labelledby="assistant-title" className="overflow-hidden rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 shadow-[0_24px_80px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#354432]/[0.10] px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#d6ff63]/25 bg-[#d6ff63]/[0.07] text-xs font-semibold tracking-[0.12em] text-[#57740e]">MX</span>
          <div className="min-w-0">
            <h3 id="assistant-title" className="text-sm font-semibold tracking-wide">MATRIX</h3>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#657267]"><span className="h-1.5 w-1.5 rounded-full bg-[#d6ff63]" /> AI Portfolio Assistant · Local portfolio guide</p>
          </div>
        </div>
        <button type="button" onClick={clearConversation} className="shrink-0 rounded-lg border border-[#354432]/[0.12] px-3 py-2 text-[11px] text-[#68746b] transition hover:border-[#d6ff63]/30 hover:text-[#57740e]">Clear chat</button>
      </div>
      <div className="max-h-[min(62vh,38rem)] space-y-4 overflow-y-auto p-4 sm:p-5" aria-live="polite" aria-relevant="additions text">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={message.role === "user" ? "ml-auto max-w-[90%] sm:max-w-[80%]" : "max-w-[95%] sm:max-w-[88%]"}>
            <p className={`whitespace-pre-line rounded-xl border px-4 py-3 text-sm leading-6 ${message.role === "user" ? "rounded-tr-sm border-[#d6ff63]/30 bg-[#d6ff63] text-[#090a0d]" : "rounded-tl-sm border-[#354432]/[0.10] bg-[#e8ede4]/85 text-[#49564c]"}`}>{message.text}</p>
            {message.projectId ? (() => {
              const item = projects.find((entry) => entry.slug === message.projectId);
              return item ? <a href={`/projects/${item.slug}`} className="mt-2 block overflow-hidden rounded-xl border border-[#354432]/[0.12]" aria-label={`View ${item.title} dashboard image and project details`}><Image src={item.imagePath} alt={item.imageAlt} width={item.imageWidth} height={item.imageHeight} className="max-h-52 w-full object-cover object-top" /></a> : null;
            })() : null}
            {message.actions?.length ? <div className="mt-2 flex flex-wrap gap-2">{message.actions.map((action, actionIndex) => <button key={`${action.kind}-${action.id}-${actionIndex}`} type="button" onClick={() => performAction(action)} className="rounded-full border border-[#354432]/[0.12] bg-white/80 px-3 py-2 text-left text-[11px] leading-4 text-[#566258] transition hover:border-[#d6ff63]/40 hover:text-[#57740e]">{action.label} ↗</button>)}</div> : null}
          </div>
        ))}
        {isTyping ? <div className="flex w-fit items-center gap-2 rounded-xl border border-[#354432]/[0.10] bg-[#e8ede4]/85 px-4 py-3 text-xs text-[#657267]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d6ff63]" /><span>MATRIX is thinking…</span></div> : null}
      </div>
      <div className="border-t border-[#354432]/[0.10] px-4 pb-4 sm:px-5">
        <p className="sr-only">Suggested questions</p>
        <div className="mb-3 flex gap-2 overflow-x-auto py-3">{suggestedQuestions.map((prompt) => <button key={prompt} type="button" onClick={() => sendQuestion(prompt)} className="shrink-0 rounded-full border border-[#354432]/[0.12] px-3 py-2 text-[11px] text-[#657267] transition hover:border-[#d6ff63]/40 hover:text-[#57740e]">{prompt}</button>)}</div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor="assistant-question" className="sr-only">Ask MATRIX about Aditya&apos;s portfolio</label>
          <input id="assistant-question" value={draft} onChange={(event) => setDraft(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-[#354432]/[0.12] bg-[#e8ede4]/85 px-4 py-3 text-sm text-[#263329] outline-none placeholder:text-[#647168] focus:border-[#d6ff63]/50" placeholder="Ask about Aditya&apos;s portfolio…" autoComplete="off" />
          <button type="submit" disabled={!draft.trim() || isTyping} aria-label="Send message" className="rounded-lg bg-[#d6ff63] px-4 text-sm font-medium text-[#090a0d] transition hover:bg-[#e3ff9b] disabled:cursor-not-allowed disabled:opacity-45">↗</button>
        </form>
        <p className="mt-2 min-h-4 text-[10px] text-[#647168]" role="status">{status || (lastProject ? "Follow-up context: project details" : "Runs locally using verified portfolio content. No external AI service.")}</p>
      </div>
    </section>
  );
}
