"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

type MenuItem = {
  name: string;
  price: string;
  description: string;
};

const dayMenu: MenuItem[] = [
  { name: "Verwen Ontbijt", price: "12", description: "Verse jus, croissant met jam en roomboter, brood, ham, kaas, ei" },
  { name: "Acai Bowl", price: "11", description: "Acai, banaan, amandelmelk, dadels, homemade granola" },
  { name: "Philly Cheese Steak", price: "13", description: "Pulled beef met jalapenos en paprika" },
  { name: "Malva BBQ Pulled Chicken", price: "12", description: "Met gekarameliseerde uitjes en onion crumble" },
  { name: "Smashed Avocado", price: "11", description: "Met cherry tomaten en rucola" },
  { name: "Malva Tiramisu", price: "8.50", description: "Onze signature dessert, rijk en karamelachtig" },
];

const nightMenu: MenuItem[] = [
  { name: "Hele Kip", price: "24.50", description: "Met Malva speciale saus, keuze mild of pittig" },
  { name: "Black Angus Rib Eye", price: "31.50", description: "Grasgevoerd uit Nieuw-Zeeland" },
  { name: "Cape Malay Curry", price: "18.50", description: "Curry met aardappel, wortel, champignons, aubergine, courgette" },
  { name: "Malva Rica-A-Licious", price: "19.50", description: "Rijst met gesneden gegrilde kipfilet en Malva speciale saus" },
  { name: "Lamskoteletten", price: "29.50", description: "Grasgevoerd uit Nieuw-Zeeland" },
  { name: "Malva Runderburger", price: "17.50", description: "Huisgemaakt met sla, tomaat, ui, augurken en speciale saus" },
];

export default function MenuHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [tab, setTab] = useState<"dag" | "nacht">("dag");
  const menu = tab === "dag" ? dayMenu : nightMenu;

  return (
    <section
      id="menu"
      ref={ref}
      className="relative py-24 md:py-40 bg-[var(--color-malva-cream)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left — sticky header */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <motion.p
                className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                Het Menu
              </motion.p>

              <motion.h2
                className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-none text-[var(--color-malva-charcoal)] font-light mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Smaak die
                <br />
                <span className="text-[var(--color-malva-warm)] italic font-serif font-normal">
                  bijblijft
                </span>
              </motion.h2>

              <motion.p
                className="font-serif text-base text-[var(--color-malva-charcoal)]/60 leading-relaxed max-w-[40ch] mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Elk gerecht vertelt een verhaal van Zuid-Afrikaanse tradities,
                bereid met verse ingredienten en oprechte passie.
              </motion.p>

              {/* Tabs */}
              <div className="flex gap-0">
                <button
                  onClick={() => setTab("dag")}
                  className={`px-6 py-3 font-display text-xs tracking-[0.2em] uppercase transition-all duration-500 ${
                    tab === "dag"
                      ? "bg-[var(--color-malva-charcoal)] text-[var(--color-malva-cream)]"
                      : "bg-[var(--color-malva-charcoal)]/5 text-[var(--color-malva-charcoal)]/40 hover:text-[var(--color-malva-charcoal)]/70"
                  }`}
                >
                  Dagmenu
                </button>
                <button
                  onClick={() => setTab("nacht")}
                  className={`px-6 py-3 font-display text-xs tracking-[0.2em] uppercase transition-all duration-500 ${
                    tab === "nacht"
                      ? "bg-[var(--color-malva-charcoal)] text-[var(--color-malva-cream)]"
                      : "bg-[var(--color-malva-charcoal)]/5 text-[var(--color-malva-charcoal)]/40 hover:text-[var(--color-malva-charcoal)]/70"
                  }`}
                >
                  Avondmenu
                </button>
              </div>
            </div>
          </div>

          {/* Right — menu items */}
          <div className="md:col-span-8">
            <motion.div
              key={tab}
              className="divide-y divide-[var(--color-malva-charcoal)]/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {menu.map((item, i) => (
                <motion.div
                  key={item.name}
                  className="py-8 md:py-10 group cursor-default"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.15 + i * 0.08,
                    type: "spring",
                    stiffness: 80,
                    damping: 20,
                  }}
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-display text-lg md:text-xl tracking-tight text-[var(--color-malva-charcoal)] group-hover:text-[var(--color-malva-warm)] transition-colors duration-300">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-4">
                      <div className="hidden md:block flex-1 border-b border-dotted border-[var(--color-malva-charcoal)]/10 min-w-[40px] mx-4" />
                      <span className="font-display text-lg tracking-tight text-[var(--color-malva-warm)]">
                        &euro;{item.price}
                      </span>
                    </div>
                  </div>
                  <p className="font-serif text-sm text-[var(--color-malva-charcoal)]/40 leading-relaxed max-w-[50ch]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              className="mt-10 pt-10 border-t border-[var(--color-malva-charcoal)]/10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <a
                href={
                  tab === "dag"
                    ? "https://cdn.prod.website-files.com/667441e5ed8cf3e1c5b776a5/679239855d0e96be01c0a16c_Malva_Day-Menu_2025_Q1_v2_compressed.pdf"
                    : "https://cdn.prod.website-files.com/667441e5ed8cf3e1c5b776a5/679239854f9c695548029bca_Malva_Night-Menu_2025_Q1_v2_compressed.pdf"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-8 py-3.5 border border-[var(--color-malva-charcoal)]/20 text-[var(--color-malva-charcoal)] font-display text-xs tracking-[0.25em] uppercase hover:bg-[var(--color-malva-charcoal)] hover:text-[var(--color-malva-cream)] transition-all duration-500 active:scale-[0.98]"
              >
                Volledige menu downloaden
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
