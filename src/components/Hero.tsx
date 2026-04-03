"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[var(--color-malva-charcoal)]">
      {/* Background image with fade */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/6683cafd8d871c3f7c2018dd_image00009.webp')",
        }}
      />
      <div className="absolute inset-0 bg-[var(--color-malva-charcoal)]/70" />

      {/* Content — Left-aligned per taste-skill Rule 3 */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.p
            className="font-display text-xs md:text-sm tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            South African Fusion
          </motion.p>

          <motion.h1
            className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-white font-light mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 60,
              damping: 20,
              delay: 1,
            }}
          >
            Malva
            <br />
            <span className="text-[var(--color-malva-warm)]">Amsterdam</span>
          </motion.h1>

          <motion.p
            className="font-serif text-base md:text-lg text-white/60 leading-relaxed max-w-[50ch] mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            Een verborgen parel in het hart van Amsterdam, waar
            Zuid-Afrikaanse fusion gerechten en hartelijke gastvrijheid samenkomen.
          </motion.p>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.8 }}
          >
            <a
              href="#contact"
              className="px-8 py-3.5 bg-[var(--color-malva-warm)] text-[var(--color-malva-charcoal)] font-display text-xs tracking-[0.25em] uppercase hover:bg-[var(--color-malva-sand)] transition-all duration-500 active:scale-[0.98]"
            >
              Reserveer een tafel
            </a>
            <a
              href="#menu"
              className="px-8 py-3.5 border border-white/20 text-white font-display text-xs tracking-[0.25em] uppercase hover:border-white/60 transition-all duration-500 active:scale-[0.98]"
            >
              Bekijk menu
            </a>
          </motion.div>
        </div>

        {/* Right side — decorative element */}
        <motion.div
          className="hidden md:flex justify-end items-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="text-right">
            <p className="font-display text-[10rem] lg:text-[14rem] leading-none text-white/[0.04] tracking-tighter select-none">
              M
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <span className="font-display text-[10px] tracking-[0.3em] uppercase text-white/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-white/30" weight="light" />
        </motion.div>
      </motion.div>
    </section>
  );
}
