import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, CheckCircle2, Layers } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-[#E4E3DD]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0F4C3A] mb-3">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-3">
              Featured Projects &amp; Case Studies
            </h2>
            <p className="text-base text-[#5C5B57] leading-relaxed">
              Web platforms, mobile applications, and integration systems built with structured architecture and end-to-end ownership.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#141413] text-white shadow-sm"
                      : "bg-white text-[#5C5B57] border border-[#E4E3DD] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setSelectedProject(project)}
                className={`group bg-white border border-[#E4E3DD] rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:border-[#141413]/40 hover:shadow-md transition-all duration-300 ${
                  idx === 0 && filteredProjects.length >= 4 ? "lg:col-span-2" : ""
                }`}
              >
                {/* Mockup Image */}
                <div className="relative bg-[#F2F1EC] overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={`${project.title} project showcase`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#E4E3DD] text-[11px] font-mono font-medium text-[#141413]">
                    {project.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-[#141413] group-hover:text-[#0F4C3A] transition-colors">
                        {project.title}
                      </h3>
                      <span className="p-2 rounded-full border border-[#E4E3DD] text-[#5C5B57] group-hover:bg-[#141413] group-hover:text-white group-hover:border-[#141413] transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#0F4C3A] mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-[#5C5B57] leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E4E3DD]/70">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#F2F1EC] text-[11px] font-medium text-[#5C5B57]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#141413]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAFAF8] border border-[#E4E3DD] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            >
              {/* Modal Image */}
              <div className="relative bg-[#F2F1EC] aspect-[16/9] border-b border-[#E4E3DD]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/95 border border-[#E4E3DD] text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full bg-white/95 border border-[#E4E3DD] text-xs font-mono text-[#141413]">
                  {selectedProject.category}
                </span>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0F4C3A] mb-1.5">
                  {selectedProject.role}
                </p>
                <h3
                  id="modal-project-title"
                  className="text-2xl sm:text-3xl font-semibold text-[#141413] mb-2"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-medium text-[#5C5B57] mb-6">
                  {selectedProject.subtitle}
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#5C5B57] mb-2">
                      Project Overview
                    </h4>
                    <p className="text-sm sm:text-base text-[#141413] leading-relaxed">
                      {selectedProject.overview}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#5C5B57] mb-3 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0F4C3A]" />
                      Scope &amp; Technical Ownership
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.scope.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#5C5B57]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0F4C3A] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#5C5B57] mb-2.5">
                      Technologies &amp; Capabilities
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E3DD] text-xs font-medium text-[#141413]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E4E3DD] flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-white text-xs font-medium hover:bg-[#0F4C3A] transition-colors"
                  >
                    Discuss a Similar Project
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 text-xs font-medium text-[#5C5B57] hover:text-[#141413] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
