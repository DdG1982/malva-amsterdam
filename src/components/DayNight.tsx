"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { SunHorizon, MoonStars } from "@phosphor-icons/react";

export default function DayNight() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeMode, setActiveMode] = useState<"dag" | "nacht">("dag");

  return (
    <section ref={ref} className="relative py-24 md:py-40 bg-[var(--color-malva-dark)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6">
            Twee werelden
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-none text-white font-light">
            Van ochtend
            <br />
            <span className="text-[var(--color-malva-warm)] italic font-serif font-normal">
              tot avond
            </span>
          </h2>
        </motion.div>

        {/* Toggle */}
        <motion.div
          className="flex items-center gap-0 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <button
            onClick={() => setActiveMode("dag")}
            className={`flex items-center gap-3 px-8 py-4 font-display text-xs tracking-[0.25em] uppercase transition-all duration-500 ${
              activeMode === "dag"
                ? "bg-[var(--color-malva-warm)] text-[var(--color-malva-charcoal)]"
                : "bg-white/5 text-white/40 hover:text-white/70"
            }`}
          >
            <SunHorizon size={18} weight="light" />
            Dag
          </button>
          <button
            onClick={() => setActiveMode("nacht")}
            className={`flex items-center gap-3 px-8 py-4 font-display text-xs tracking-[0.25em] uppercase transition-all duration-500 ${
              activeMode === "nacht"
                ? "bg-[var(--color-malva-warm)] text-[var(--color-malva-charcoal)]"
                : "bg-white/5 text-white/40 hover:text-white/70"
            }`}
          >
            <MoonStars size={18} weight="light" />
            Nacht
          </button>
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Image */}
          <motion.div
            className="md:col-span-5 relative aspect-[4/5] overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Image
              src={
                activeMode === "dag"
                  ? "/images/67dea263d0984e3d91af25ab_MALVAlow-113.webp"
                  : "/images/67dea216e697252418d9f7c7_MALVAlow-78.webp"
              }
              alt={`Malva ${activeMode}`}
              fill
              className="object-cover transition-all duration-700"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </motion.div>

          {/* Description */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
            >
              {activeMode === "dag" ? (
                <>
                  <h3 className="font-display text-2xl md:text-4xl tracking-tight text-white font-light mb-6">
                    Breakfast &amp; Lunch
                  </h3>
                  <p className="font-serif text-base text-white/50 leading-relaxed max-w-[55ch] mb-8">
                    Overdag transformeert Malva tot een levendige ontmoetingsplaats waar
                    gasten genieten van heerlijke koffiespecialiteiten, versgebakken
                    lekkernijen en lichte lunchgerechten. Verse, seizoensgebonden
                    ingredienten en smaakvolle combinaties die een eerbetoon zijn
                    aan de Zuid-Afrikaanse keuken.
                  </p>
                  <p className="font-display text-xs tracking-[0.3em] uppercase text-white/30">
                    09:00 — 15:00
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-display text-2xl md:text-4xl tracking-tight text-white font-light mb-6">
                    Dinner &amp; Drinks
                  </h3>
                  <p className="font-serif text-base text-white/50 leading-relaxed max-w-[55ch] mb-8">
                    &apos;s Avonds transformeert Malva tot een sfeervolle plek voor
                    verfijnde diners en verrassende smaakcombinaties. Van onze
                    signature gegrilde kip met Malva speciale saus tot de sappige
                    Black Angus rib eye — altijd vers bereid, nooit opgewarmd,
                    altijd sappig en vol smaak.
                  </p>
                  <p className="font-display text-xs tracking-[0.3em] uppercase text-white/30">
                    12:00 — 22:00
                  </p>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
