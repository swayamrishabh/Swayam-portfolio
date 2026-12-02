import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ABOUT_PILLARS, PERSONAL_INFO } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#E4E3DD]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] leading-[1.15] mb-6">
              Beyond Just{" "}
              <span className="font-serif italic font-normal text-[#0F4C3A]">
                Writing Code.
              </span>
            </h2>
            <p className="text-base text-[#5C5B57] leading-relaxed mb-5">
              {PERSONAL_INFO.positioning}
            </p>
            <p className="text-base text-[#5C5B57] leading-relaxed">
              From MERN stack engineering and technical support to leading development teams and overseeing web and mobile deployments at HomeFaciliti, my focus is on bridging engineering execution with clear project ownership.
            </p>
          </motion.div>

          {/* Right Capability Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white border border-[#E4E3DD] rounded-2xl p-6 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F4C3A] shrink-0" />
                  <h3 className="text-base font-semibold text-[#141413]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
