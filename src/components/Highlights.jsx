import { motion } from "framer-motion";
import {
  Code2,
  FolderKanban,
  Users,
  Smartphone,
  Webhook,
  Cloud,
} from "lucide-react";
import { HIGHLIGHTS } from "../data/portfolioData";

const ICONS = [Code2, FolderKanban, Users, Smartphone, Webhook, Cloud];

export default function Highlights() {
  return (
    <section className="py-14 sm:py-16 bg-[#F2F1EC]/65 border-b border-[#E4E3DD]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-2">
              Core Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
              Professional Highlights
            </h2>
          </div>
          <p className="text-sm text-[#5C5B57] max-w-md">
            Combining hands-on full-stack engineering with technical project leadership to ship dependable software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white border border-[#E4E3DD] rounded-xl p-5 hover:border-[#141413]/30 transition-colors"
              >
                <div className="inline-flex p-2.5 rounded-lg bg-[#F2F1EC] text-[#0F4C3A] mb-3.5">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-[#141413] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
