import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown, Linkedin, Mail } from "lucide-react";

export default function Hero({ profile, images }) {
  const [idx, setIdx] = useState(0);
  const imgs = images?.length ? images : [];

  useEffect(() => {
    if (imgs.length < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % imgs.length), 5000);
    return () => clearInterval(t);
  }, [imgs.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
      data-testid="hero-section"
    >
      {/* Carousel layer */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          {imgs.map((im, i) =>
            i === idx ? (
              <motion.div
                key={im.id || i}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={im.image}
                  alt={im.alt || "hero"}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-[#0A0A0C]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(122,144,124,0.18),transparent_60%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 sm:px-12 lg:px-24 pt-32 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif-display text-5xl sm:text-7xl lg:text-8xl font-light leading-[1.02] tracking-tight max-w-5xl mb-6"
          data-testid="hero-title"
        >
          {profile?.name || "Farzeen Soha"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="label-eyebrow mb-6"
          data-testid="hero-eyebrow"
        >
          — {profile?.headline || "Software Developer"}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 max-w-2xl text-base sm:text-lg font-light leading-relaxed text-[#D4D4D8]"
          data-testid="hero-bio"
        >
          {profile?.bio ||
            "I love designing, building, and interacting — whether with people or computers."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-[#7A907C] hover:bg-white hover:text-black text-white px-7 py-3 text-sm tracking-[0.2em] uppercase transition-all duration-300"
            data-testid="hero-cta-contact"
          >
            Get in touch
            <ArrowDown className="h-4 w-4 -rotate-45 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={profile?.linkedin || "#"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 hover:border-[#7A907C] px-6 py-3 text-sm tracking-[0.2em] uppercase transition-all"
            data-testid="hero-cta-linkedin"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={`mailto:${profile?.email || ""}`}
            className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-white text-sm tracking-wider transition-colors link-underline"
            data-testid="hero-cta-email"
          >
            <Mail className="h-4 w-4" /> {profile?.email}
          </a>
        </motion.div>

        <div className="absolute bottom-8 left-6 sm:left-12 lg:left-24 flex items-center gap-3 text-[#71717A] text-xs tracking-[0.3em] uppercase">
          <span className="h-px w-10 bg-[#71717A]" /> Scroll
        </div>
      </div>
    </section>
  );
}
