import { PERSONAL_INFO } from "../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="py-10 bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C5B57]">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#141413] text-white text-[10px] font-semibold tracking-wider">
            SR
          </span>
          <span>
            &copy; {CURRENT_YEAR} {PERSONAL_INFO.shortName}. All rights reserved.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href="#about" className="hover:text-[#141413] transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-[#141413] transition-colors">
            Experience
          </a>
          <a href="#work" className="hover:text-[#141413] transition-colors">
            Work
          </a>
          <a href="#skills" className="hover:text-[#141413] transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-[#141413] transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
