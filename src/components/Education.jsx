import { motion } from "framer-motion";
import { GraduationCap, Languages as LanguagesIcon } from "lucide-react";
import { EDUCATION, LANGUAGES } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 border-b border-[#E4E3DD]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education */}
          <div className="lg:col-span-8">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
              Academic Background
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-8">
              Education &amp; Credentials
            </h2>

            <div className="space-y-4">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white border border-[#E4E3DD] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#141413]/30 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-[#F2F1EC] text-[#0F4C3A] shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#141413]">
                        {edu.institution}
                      </h3>
                      <p className="text-sm text-[#5C5B57] mt-0.5">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 pl-12 sm:pl-0">
                    <span className="px-3 py-1 rounded-full bg-[#0F4C3A]/10 text-[#0F4C3A] text-xs font-semibold">
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono text-[#5C5B57]">
                      {edu.duration}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
              Communication
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-8">
              Languages
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="bg-white border border-[#E4E3DD] rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-[#E4E3DD]">
                <div className="p-2 rounded-lg bg-[#F2F1EC] text-[#0F4C3A]">
                  <LanguagesIcon className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium text-[#5C5B57]">
                  Professional &amp; Technical Communication
                </p>
              </div>

              <div className="space-y-4">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between py-2 px-3 rounded-xl bg-[#FAFAF8] border border-[#E4E3DD]"
                  >
                    <span className="text-sm font-semibold text-[#141413]">
                      {lang.name}
                    </span>
                    <span className="text-xs font-mono font-medium text-[#0F4C3A] bg-[#0F4C3A]/10 px-2.5 py-0.5 rounded-full">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
