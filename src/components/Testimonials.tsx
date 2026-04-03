"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quotes } from "@phosphor-icons/react";

const testimonials = [
  {
    text: "De kip was zo ongelooflijk sappig, knapperig van buiten, mals van binnen. De kruiden zijn om voor te sterven.",
    name: "Marieke T.",
    detail: "Vaste gast",
  },
  {
    text: "Eindelijk een plek die kip serieus neemt. Niet droog, niet opgewarmd, maar vers gegrild met echte smaak.",
    name: "Jorrit V.",
    detail: "Eerste bezoek",
  },
  {
    text: "De Cape Malay Curry is het lekkerste dat ik ooit heb gegeten. De sfeer, de gastvrijheid — alles klopt hier.",
    name: "Samantha K.",
    detail: "Terugkerende gast",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-40 bg-[var(--color-malva-charcoal)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6">
            Onze gasten
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-none text-white font-light">
            Wat ze
            <br />
            <span className="text-[var(--color-malva-warm)] italic font-serif font-normal">
              vertellen
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="bg-[var(--color-malva-charcoal)] p-8 md:p-12 flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.2 + i * 0.15,
                type: "spring",
                stiffness: 80,
                damping: 20,
              }}
            >
              <div>
                <Quotes
                  size={32}
                  weight="fill"
                  className="text-[var(--color-malva-warm)]/30 mb-6"
                />
                <p className="font-serif text-base md:text-lg text-white/70 leading-relaxed italic mb-10">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
              <div className="border-t border-white/5 pt-6">
                <p className="font-display text-sm tracking-wider text-white">
                  {t.name}
                </p>
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-white/30 mt-1">
                  {t.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
