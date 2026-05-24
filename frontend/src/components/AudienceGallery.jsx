import { useRef } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

export default function AudienceGallery({ events = [] }) {
  const scrollerRef = useRef(null);

  const scroll = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section
      id="gallery"
      className="relative py-24 lg:py-36 bg-[#0A0A0C]"
      data-testid="gallery-section"
    >
      <div className="px-6 sm:px-12 lg:px-24 mb-12 flex items-end justify-between gap-6 flex-wrap">
        <div>
          <p className="label-eyebrow mb-4">— On stage</p>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight max-w-3xl">
            Me, <span className="italic text-[#9EB2A2]">not in the audience</span>
          </h2>
          <p className="mt-5 max-w-xl text-[#A1A1AA] text-sm leading-relaxed">
            Workshops, conferences and leadership moments where I traded the seat for the spotlight.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => scroll(-1)}
            className="h-11 w-11 border border-white/15 hover:border-[#7A907C] hover:text-[#7A907C] transition-colors flex items-center justify-center"
            data-testid="gallery-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll(1)}
            className="h-11 w-11 border border-white/15 hover:border-[#7A907C] hover:text-[#7A907C] transition-colors flex items-center justify-center"
            data-testid="gallery-next"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="h-scroll flex gap-6 overflow-x-auto pb-6 pl-6 sm:pl-12 lg:pl-24 pr-6 snap-x snap-mandatory"
      >
        {events.length === 0 && (
          <p className="text-[#71717A]">No events yet — add some from the admin.</p>
        )}
        {events.map((ev, i) => (
          <motion.article
            key={ev.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group relative shrink-0 w-[88vw] sm:w-[520px] lg:w-[640px] aspect-[4/5] snap-start overflow-hidden bg-[#121216] border border-white/8"
            data-testid={`gallery-card-${i}`}
          >
            {ev.photo ? (
              <img
                src={ev.photo}
                alt={ev.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C21] to-[#0A0A0C]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-9">
              <div className="glass rounded-lg p-5 lg:p-6">
                <h3 className="font-serif-display text-2xl lg:text-3xl text-white">
                  {ev.title}
                </h3>
                <div className="mt-3 text-sm text-[#D4D4D8] leading-relaxed line-clamp-3">
                  <ReactMarkdown>{ev.description || ""}</ReactMarkdown>
                </div>
                {ev.certificate_link && (
                  <a
                    href={ev.certificate_link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#9EB2A2] hover:text-white"
                  >
                    Certificate <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
