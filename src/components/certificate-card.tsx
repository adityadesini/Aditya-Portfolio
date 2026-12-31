import type { Certification } from "@/lib/portfolio-data";

export function CertificateCard({ certification }: { certification: Certification }) {
  const { title, issuer, category, credentialUrl, linkType } = certification;

  return (
    <article className="group flex min-h-64 flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-white/[0.015] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6ff63]/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="rounded-full border border-[#d6ff63]/20 bg-[#d6ff63]/[0.06] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#d6ff63]/90">
          {category}
        </span>
        <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6ff63] shadow-[0_0_14px_rgba(214,255,99,0.55)]" />
      </div>
      <h3 className="text-lg font-medium leading-6 tracking-[-0.02em] text-white/90">{title}</h3>
      <p className="mt-3 text-sm text-white/45">Issued by <span className="text-white/70">{issuer}</span></p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5 mt-7">
        <span className="text-[10px] uppercase tracking-[0.15em] text-white/30">
          {linkType === "pdf" ? "Certificate PDF" : "Online verification"}
        </span>
        <a
          href={credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View certificate: ${title}`}
          className="inline-flex items-center gap-2 rounded-full border border-[#d6ff63]/35 px-4 py-2.5 text-xs font-medium text-[#d6ff63] transition hover:bg-[#d6ff63] hover:text-[#090a0d] focus-visible:outline-offset-4"
        >
          View Certificate <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
