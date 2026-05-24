import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";

export default function Projects({ items = [] }) {
  return (
    <section
      id="projects"
      className="px-6 sm:px-12 lg:px-24 py-24 lg:py-36 relative"
      data-testid="projects-section"
    >
      <div className="mb-14 max-w-3xl">
        <p className="label-eyebrow mb-4">— Selected work</p>
        <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
          Projects in <span className="italic text-[#9EB2A2]">production</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {items.map((p, i) => {
          const span = i % 3 === 0 ? "md:col-span-8" : "md:col-span-4";
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`${span} group relative bg-[#121216] border border-white/8 hover:border-[#7A907C]/40 p-7 lg:p-9 hover:-translate-y-1 transition-all duration-500`}
              data-testid={`project-card-${i}`}
            >
              <div className="flex justify-between items-start gap-4 mb-6">
                <h3 className="font-serif-display text-2xl lg:text-3xl text-white leading-tight">
                  {p.title}
                </h3>
                <div className="flex gap-2 shrink-0">
                  {p.repo_url && (
                    <a
                      href={p.repo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="h-9 w-9 border border-white/15 hover:border-[#7A907C] hover:text-[#7A907C] flex items-center justify-center transition-colors"
                      data-testid={`project-${i}-github`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {p.demo_url && (
                    <a
                      href={p.demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="h-9 w-9 border border-white/15 hover:border-[#7A907C] hover:text-[#7A907C] flex items-center justify-center transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 max-w-xl">
                {p.description}
              </p>

              {p.tech_stack?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {p.tech_stack.map((t) => (
                    <span
                      key={t}
                      className="text-[0.7rem] font-mono-tech tracking-wider px-3 py-1.5 rounded-full bg-[#1C1C21] text-[#9EB2A2] border border-white/8"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
