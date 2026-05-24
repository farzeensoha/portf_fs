import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function Certifications({ items = [] }) {
  return (
    <section
      id="certifications"
      className="px-6 sm:px-12 lg:px-24 py-24 lg:py-36"
      data-testid="cert-section"
    >
      <div className="mb-14 max-w-3xl">
        <p className="label-eyebrow mb-4">— Continuous learning</p>
        <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
          Certifications & <span className="italic text-[#9EB2A2]">courses</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((c, i) => (
          <motion.a
            key={c.id}
            href={c.link || "#"}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative aspect-[4/3] overflow-hidden bg-[#121216] border border-white/8 hover:border-[#7A907C]/50 transition-colors"
            data-testid={`cert-card-${i}`}
          >
            {c.image ? (
              <img
                src={c.image}
                alt={c.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-125"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C21] to-[#0A0A0C]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10" />

            <div className="relative h-full flex flex-col justify-end p-6">
              <p className="font-mono-tech text-[0.65rem] text-[#9EB2A2] tracking-widest mb-1">
                {c.year} · {c.issuer}
              </p>
              <h3 className="font-serif-display text-xl text-white leading-tight">
                {c.title}
              </h3>
              <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#A1A1AA] group-hover:text-white">
                View <ExternalLink className="h-3 w-3" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
