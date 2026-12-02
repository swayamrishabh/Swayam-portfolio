import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Briefcase } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-[#E4E3DD] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Meta Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F4C3A]/10 text-[#0F4C3A] text-xs font-medium tracking-wide">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F4C3A] animate-pulse" />
                {PERSONAL_INFO.name}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F1EC] border border-[#E4E3DD] text-[#5C5B57] text-xs font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#0F4C3A]" />
                {PERSONAL_INFO.shortLocation}
              </span>
            </div>

            {/* Role Labels */}
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-[#5C5B57] mb-4">
              Senior Full-Stack Developer &middot; IT Project Manager &amp; Team Leader
            </p>

            {/* Editorial Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.025em] leading-[1.1] text-[#141413] mb-6">
              Building Digital Products.{" "}
              <span className="font-serif italic font-normal text-[#0F4C3A]">
                Leading Teams.
              </span>{" "}
              Turning Ideas Into Scalable Solutions.
            </h1>

            {/* Introduction */}
            <p className="text-base sm:text-lg text-[#5C5B57] leading-relaxed max-w-2xl mb-8">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141413] text-white text-sm font-medium hover:bg-[#0F4C3A] transition-colors shadow-sm"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#141413] border border-[#E4E3DD] text-sm font-medium hover:border-[#141413] transition-colors"
              >
                Let&apos;s Connect
              </a>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Swayam_Rishabh_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium text-[#5C5B57] hover:text-[#141413] transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Area */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              {/* Architectural Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-[#F2F1EC] border border-[#E4E3DD] aspect-[4/5] shadow-sm">
                <img
                  src="/images/swayam-portrait.jpg"
                  alt="Swayam Rishabh — Senior Full-Stack Developer and IT Project Manager"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Subtle Floating Role Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-white border border-[#E4E3DD] rounded-xl p-4 shadow-sm max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#0F4C3A]/10 text-[#0F4C3A] shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C5B57]">
                      Current Position
                    </p>
                    <p className="text-sm font-semibold text-[#141413] mt-0.5">
                      IT Project Manager &amp; Full Stack Developer
                    </p>
                    <p className="text-xs text-[#5C5B57] mt-0.5">
                      HomeFaciliti &middot; Jaipur, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
