import { motion } from "framer-motion";

export default function Skills({ items = [] }) {
  const grouped = items.reduce((acc, s) => {
    const k = s.category || "General";
    acc[k] = acc[k] || [];
    acc[k].push(s);
    return acc;
  }, {});

  return (
    <section
      id="skills"
      className="px-6 sm:px-12 lg:px-24 py-24 lg:py-36 bg-gradient-to-b from-[#0A0A0C] via-[#0D0D11] to-[#0A0A0C]"
      data-testid="skills-section"
    >
      <div className="grid lg:grid-cols-[320px_1fr] gap-12">
        <div>
          <p className="label-eyebrow mb-4">— Toolkit</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-light tracking-tight">
            Skills & <span className="italic text-[#9EB2A2]">crafts</span>
          </h2>
        </div>

        <div className="space-y-10">
          {Object.entries(grouped).map(([cat, list]) => (
            <div key={cat}>
              <p className="font-mono-tech text-[0.7rem] tracking-[0.3em] uppercase text-[#5F7A8C] mb-4">
                {cat}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {list.map((s, i) => (
                  <motion.span
                    key={s.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.03 }}
                    className="px-4 py-2 rounded-full border border-white/12 text-sm text-[#E4E4E7] hover:bg-[#7A907C] hover:text-[#0A0A0C] hover:border-[#7A907C] transition-all cursor-default"
                    data-testid={`skill-pill-${cat}-${i}`}
                  >
                    {s.name}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
