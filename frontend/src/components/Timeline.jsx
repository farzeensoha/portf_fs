import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const Item = ({ idx, children, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay: idx * 0.1 }}
    className="relative pl-10 pb-12 border-l border-white/10 last:pb-0"
  >
    <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-[#0A0A0C] border-2 border-[#7A907C]">
      <span className="absolute inset-1 rounded-full bg-[#7A907C] animate-pulse" />
    </span>
    {children}
  </motion.div>
);

export default function Timeline({ experiences = [], education = [] }) {
  return (
    <section
      id="experience"
      className="relative px-6 sm:px-12 lg:px-24 py-24 lg:py-36"
      data-testid="timeline-section"
    >
      <div className="grid lg:grid-cols-[280px_1fr] gap-16">
        <div className="lg:sticky lg:top-32 self-start">
          <p className="label-eyebrow mb-4">— Journey</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-light leading-tight">
            A story of <span className="italic text-[#9EB2A2]">building</span>
          </h2>
          <p className="mt-6 text-[#A1A1AA] text-sm leading-relaxed max-w-xs">
            Roles, classrooms and moments that shaped how I design and ship software.
          </p>
        </div>

        <div className="space-y-16">
          {experiences.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-10">
                <Briefcase className="h-4 w-4 text-[#7A907C]" />
                <h3 className="text-sm tracking-[0.28em] uppercase text-[#D4D4D8]">
                  Experience
                </h3>
              </div>
              <div>
                {experiences.map((e, i) => (
                  <Item key={e.id} idx={i}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-serif-display text-2xl text-white">
                        {e.role}
                      </h4>
                      <span className="font-mono-tech text-xs text-[#9EB2A2]">
                        {e.year}
                      </span>
                    </div>
                    <p className="text-[#A1A1AA] text-sm mb-3">{e.company}</p>
                    <p className="text-[#D4D4D8] text-sm leading-relaxed max-w-2xl">
                      {e.description}
                    </p>
                    {e.tech_stack?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {e.tech_stack.map((t) => (
                          <span
                            key={t}
                            className="text-[0.7rem] tracking-wider px-2.5 py-1 border border-white/10 text-[#9EB2A2]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </Item>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-10">
                <GraduationCap className="h-4 w-4 text-[#5F7A8C]" />
                <h3 className="text-sm tracking-[0.28em] uppercase text-[#D4D4D8]">
                  Education
                </h3>
              </div>
              <div>
                {education.map((e, i) => (
                  <Item key={e.id} idx={i}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-serif-display text-2xl text-white">
                        {e.institution}
                      </h4>
                      <span className="font-mono-tech text-xs text-[#5F7A8C]">
                        {e.year}
                      </span>
                    </div>
                    {e.degree && (
                      <p className="text-[#A1A1AA] text-sm mb-2">{e.degree}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-xs text-[#9EB2A2] mb-3">
                      {e.grade && <span>Grade: {e.grade}</span>}
                      {e.recognition && <span>{e.recognition}</span>}
                    </div>
                    {e.description && (
                      <p className="text-[#D4D4D8] text-sm leading-relaxed max-w-2xl">
                        {e.description}
                      </p>
                    )}
                  </Item>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
