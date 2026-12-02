import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#F2F1EC]/50 border-b border-[#E4E3DD]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
            Career Timeline
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-4">
            Professional Experience
          </h2>
          <p className="text-base text-[#5C5B57] leading-relaxed">
            A progression from hands-on MERN stack engineering and technical support to leading full-stack web and mobile product delivery.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-[#D6D5CE] space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.duration}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative bg-white border border-[#E4E3DD] rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(20,20,19,0.03)]"
            >
              {/* Timeline node */}
              <span
                className={`absolute -left-[31px] sm:-left-[39px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#FAFAF8] ${
                  idx === 0 ? "bg-[#0F4C3A] ring-4 ring-[#0F4C3A]/15" : "bg-[#141413]"
                }`}
                aria-hidden="true"
              />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5 pb-5 border-b border-[#E4E3DD]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <h3 className="text-xl font-semibold text-[#141413]">
                      {exp.company}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        idx === 0
                          ? "bg-[#0F4C3A]/10 text-[#0F4C3A]"
                          : "bg-[#F2F1EC] text-[#5C5B57]"
                      }`}
                    >
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-base font-medium text-[#0F4C3A]">
                    {exp.role}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col sm:items-center md:items-end gap-1.5 text-xs font-mono text-[#5C5B57]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0F4C3A]" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                {exp.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#5C5B57] leading-relaxed"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F4C3A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
