import { useState, useEffect } from "react";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAFAF8]/92 backdrop-blur-md border-b border-[#E4E3DD] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#141413] focus:outline-none"
          aria-label="Swayam Rishabh Home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141413] text-white text-xs font-semibold tracking-wider transition-transform duration-300 group-hover:scale-105">
            SR
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-[#141413]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="block text-[11px] text-[#5C5B57] tracking-wide">
              Full-Stack &amp; IT PM
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C5B57] hover:text-[#141413] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0F4C3A] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Swayam_Rishabh_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141413] border border-[#E4E3DD] bg-white rounded-full hover:border-[#141413] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#141413] rounded-full hover:bg-[#0F4C3A] transition-colors"
          >
            Let&apos;s Connect
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#141413] border border-[#E4E3DD] bg-white"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 bg-[#FAFAF8] border-t border-[#E4E3DD] z-40 px-6 py-8 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xl font-medium text-[#141413] hover:text-[#0F4C3A] transition-colors py-1 border-b border-[#E4E3DD]/70"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 flex flex-col gap-3">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Swayam_Rishabh_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#141413] border border-[#E4E3DD] bg-white rounded-full"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#141413] rounded-full"
            >
              Let&apos;s Connect
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
