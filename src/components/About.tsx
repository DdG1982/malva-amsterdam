"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="over-ons"
      ref={ref}
      className="relative py-24 md:py-40 bg-[var(--color-malva-cream)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/6683b9caf20fc5aaf57b3880_a4e23fcd-628d-43ca-810b-30b6b6189d59.webp"
                alt="Malva Amsterdam interieur"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-malva-charcoal)]/20 to-transparent" />
            </div>
          </motion.div>

          {/* Right — Text */}
          <div className="md:col-span-7 md:pl-8">
            <motion.p
              className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Over Malva
            </motion.p>

            <motion.h2
              className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-none text-[var(--color-malva-charcoal)] font-light mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Warmte in elk
              <br />
              <span className="text-[var(--color-malva-warm)] italic font-serif font-normal">
                gerecht
              </span>
            </motion.h2>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <p className="font-serif text-base text-[var(--color-malva-charcoal)]/70 leading-relaxed max-w-[60ch]">
                Onze naam is geinspireerd door de overheerlijke Malva pudding
                — een dessert dat bekend staat om zijn zachte, karamelachtige
                textuur en rijke smaak. Deze klassieker symboliseert warmte,
                gastvrijheid en de rijke culinaire tradities van Zuid-Afrika.
              </p>
              <p className="font-serif text-base text-[var(--color-malva-charcoal)]/70 leading-relaxed max-w-[60ch]">
                Bij Malva geloven we in de kracht van goed eten en goed
                gezelschap. Elk gerecht wordt met zorg bereid, altijd sappig,
                vol smaak, en precies goed gekruid. Onze kip? Altijd vers
                gegrild, nooit droog, nooit opgewarmd.
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="mt-12 grid grid-cols-3 gap-6 border-t border-[var(--color-malva-charcoal)]/10 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <div>
                <p className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-malva-charcoal)]">
                  09:00
                </p>
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-[var(--color-malva-charcoal)]/40 mt-1">
                  Open
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-malva-charcoal)]">
                  22:00
                </p>
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-[var(--color-malva-charcoal)]/40 mt-1">
                  Sluit
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-malva-charcoal)]">
                  Di-Zo
                </p>
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-[var(--color-malva-charcoal)]/40 mt-1">
                  Dagen
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
