import { motion } from "framer-motion";
import {
  Code,
  Database,
  Layout,
  Briefcase,
  Server,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS = [Code, Database, Layout, Briefcase, Server];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#F2F1EC]/50 border-b border-[#E4E3DD]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
            Technical Stack &amp; Leadership
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-4">
            Skills &amp; Tools
          </h2>
          <p className="text-base text-[#5C5B57] leading-relaxed">
            Core technologies, backend databases, infrastructure practices, and leadership capabilities applied across real-world projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white border border-[#E4E3DD] rounded-2xl p-6 hover:border-[#141413]/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#E4E3DD]">
                  <div className="p-2 rounded-lg bg-[#0F4C3A]/10 text-[#0F4C3A]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-[#141413]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-[#FAFAF8] border border-[#E4E3DD] text-xs font-medium text-[#141413] hover:border-[#0F4C3A]/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
