"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

const navLinks = [
  { label: "Over Ons", href: "#over-ons" },
  { label: "Menu", href: "#menu" },
  { label: "Sfeer", href: "#sfeer" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4 flex items-center justify-between"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
      >
        <div
          className={`absolute inset-0 transition-all duration-700 ${
            scrolled
              ? "bg-[var(--color-malva-charcoal)]/90 backdrop-blur-md"
              : "bg-transparent"
          }`}
        />

        {/* Logo */}
        <a href="#" className="relative z-10">
          <span className="font-display text-xl md:text-2xl tracking-[0.2em] uppercase text-white font-light">
            Malva
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 relative z-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-display text-xs tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-6 py-2.5 border border-[var(--color-malva-warm)] text-[var(--color-malva-warm)] font-display text-xs tracking-[0.2em] uppercase hover:bg-[var(--color-malva-warm)] hover:text-[var(--color-malva-charcoal)] transition-all duration-500 active:scale-[0.98]"
          >
            Reserveer
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-10 p-2 text-white"
          aria-label="Menu"
        >
          {isOpen ? <X size={24} weight="light" /> : <List size={24} weight="light" />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[var(--color-malva-charcoal)] flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-display text-3xl tracking-[0.2em] uppercase text-white/80 hover:text-[var(--color-malva-warm)] transition-colors"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: 0.1 + i * 0.08,
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 px-10 py-3 border border-[var(--color-malva-warm)] text-[var(--color-malva-warm)] font-display text-sm tracking-[0.2em] uppercase"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Reserveer
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
