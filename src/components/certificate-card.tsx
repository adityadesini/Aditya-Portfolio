import type { Certification } from "@/lib/portfolio-data";

export function CertificateCard({ certification }: { certification: Certification }) {
  const { title, issuer, category, credentialUrl, linkType } = certification;

  return (
    <article className="card-3d group flex min-h-64 flex-col rounded-2xl border border-[#354432]/[0.12] bg-gradient-to-br from-white/95 to-[#f0f3e9]/75 p-5 hover:border-[#d6ff63]/45 hover:shadow-[0_22px_56px_rgba(56,65,41,0.12)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="rounded-full border border-[#d6ff63]/20 bg-[#d6ff63]/[0.06] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#57740e]">
          {category}
        </span>
        <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6ff63] shadow-[0_0_14px_rgba(214,255,99,0.55)]" />
      </div>
      <h3 className="text-lg font-medium leading-6 tracking-[-0.02em] text-[#243328]">{title}</h3>
      <p className="mt-3 text-sm text-[#657267]">Issued by <span className="text-[#49564c]">{issuer}</span></p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#354432]/[0.10] pt-5 mt-7">
        <span className="text-[10px] uppercase tracking-[0.15em] text-[#647168]">
          {linkType === "pdf" ? "Certificate PDF" : "Online verification"}
        </span>
        <a
          href={credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View certificate: ${title}`}
          className="inline-flex items-center gap-2 rounded-full border border-[#d6ff63]/35 px-4 py-2.5 text-xs font-medium text-[#57740e] transition hover:bg-[#d6ff63] hover:text-[#090a0d] focus-visible:outline-offset-4"
        >
          View Certificate <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
