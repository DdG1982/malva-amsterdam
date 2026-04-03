"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MapPin,
  Phone,
  EnvelopeSimple,
  InstagramLogo,
  Clock,
} from "@phosphor-icons/react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-40 bg-[var(--color-malva-cream)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-20">
          {/* Left — contact info */}
          <div className="md:col-span-5">
            <motion.p
              className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              Contact
            </motion.p>

            <motion.h2
              className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-none text-[var(--color-malva-charcoal)] font-light mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Kom
              <br />
              <span className="text-[var(--color-malva-warm)] italic font-serif font-normal">
                langs
              </span>
            </motion.h2>

            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <a
                href="https://maps.google.com/?q=Rooseveltlaan+67+Amsterdam"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <MapPin
                  size={20}
                  weight="light"
                  className="text-[var(--color-malva-warm)] mt-1 shrink-0"
                />
                <div>
                  <p className="font-display text-sm tracking-wider text-[var(--color-malva-charcoal)] group-hover:text-[var(--color-malva-warm)] transition-colors">
                    Rooseveltlaan 67
                  </p>
                  <p className="font-display text-xs tracking-wider text-[var(--color-malva-charcoal)]/40 mt-0.5">
                    1079 AE, Amsterdam
                  </p>
                </div>
              </a>

              <a
                href="tel:+31202210448"
                className="flex items-center gap-4 group"
              >
                <Phone
                  size={20}
                  weight="light"
                  className="text-[var(--color-malva-warm)] shrink-0"
                />
                <p className="font-display text-sm tracking-wider text-[var(--color-malva-charcoal)] group-hover:text-[var(--color-malva-warm)] transition-colors">
                  020 221 0448
                </p>
              </a>

              <a
                href="mailto:Info@malva.amsterdam"
                className="flex items-center gap-4 group"
              >
                <EnvelopeSimple
                  size={20}
                  weight="light"
                  className="text-[var(--color-malva-warm)] shrink-0"
                />
                <p className="font-display text-sm tracking-wider text-[var(--color-malva-charcoal)] group-hover:text-[var(--color-malva-warm)] transition-colors">
                  Info@malva.amsterdam
                </p>
              </a>

              <a
                href="https://www.instagram.com/malvaamsterdam"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <InstagramLogo
                  size={20}
                  weight="light"
                  className="text-[var(--color-malva-warm)] shrink-0"
                />
                <p className="font-display text-sm tracking-wider text-[var(--color-malva-charcoal)] group-hover:text-[var(--color-malva-warm)] transition-colors">
                  @malvaamsterdam
                </p>
              </a>

              <div className="flex items-start gap-4 pt-4 border-t border-[var(--color-malva-charcoal)]/10">
                <Clock
                  size={20}
                  weight="light"
                  className="text-[var(--color-malva-warm)] mt-1 shrink-0"
                />
                <div>
                  <p className="font-display text-sm tracking-wider text-[var(--color-malva-charcoal)] mb-2">
                    Dinsdag t/m Zondag
                  </p>
                  <p className="font-display text-xs tracking-wider text-[var(--color-malva-charcoal)]/40">
                    Breakfast &amp; Lunch: 09:00 — 15:00
                  </p>
                  <p className="font-display text-xs tracking-wider text-[var(--color-malva-charcoal)]/40 mt-1">
                    Lunch &amp; Diner: 12:00 — 22:00
                  </p>
                  <p className="font-display text-xs tracking-wider text-[var(--color-malva-rose)]/60 mt-2">
                    Maandag gesloten
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Map + CTA */}
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, type: "spring", stiffness: 60, damping: 20 }}
          >
            <div className="relative aspect-[4/3] bg-[var(--color-malva-sand)] overflow-hidden mb-8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2437.11!2d4.8787!3d52.3414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c60997e1f6e35d%3A0x7e5f15e5b5b9a7c5!2sRooseveltlaan%2067%2C%201079%20AE%20Amsterdam!5e0!3m2!1snl!2snl!4v1700000000000!5m2!1snl!2snl"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Malva Amsterdam locatie"
                className="absolute inset-0"
              />
            </div>

            <a
              href="https://www.malva.amsterdam/dag/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full justify-center px-10 py-5 bg-[var(--color-malva-warm)] text-[var(--color-malva-charcoal)] font-display text-sm tracking-[0.25em] uppercase hover:bg-[var(--color-malva-charcoal)] hover:text-[var(--color-malva-cream)] transition-all duration-500 active:scale-[0.98]"
            >
              Reserveer een tafel
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
