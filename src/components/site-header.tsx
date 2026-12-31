import Link from "next/link";
import { DesktopNavigation } from "@/components/desktop-navigation";
import { MobileNavigation } from "@/components/mobile-navigation";

const navigation = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#354432]/[0.10] bg-[#fffdf7]/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="#top" className="shrink-0 text-xs font-semibold tracking-[0.12em]" aria-label="Aditya Desini home">
          ADITYA<span className="text-[#57740e]">.</span>
        </Link>
        <DesktopNavigation items={navigation} />
        <MobileNavigation items={navigation} />
      </div>
    </header>
  );
}
