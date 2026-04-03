"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const images = [
  {
    src: "/images/67dea4311683d3e46b54bfe9_MALVAlow-70.webp",
    alt: "Malva restaurant sfeer",
    aspect: "aspect-[4/5]",
    span: "md:col-span-4 md:row-span-2",
  },
  {
    src: "/images/6683b9caa3ab56bc33f8b5ba_48ef1d66-71bf-4a74-9224-f94a1b4995a6.webp",
    alt: "Gerechten bij Malva",
    aspect: "aspect-[16/10]",
    span: "md:col-span-5",
  },
  {
    src: "/images/6683b9ca9ecbab5f7f809ae0_94ef77dd-7d3a-4cf5-a167-a5b0c38872e5.webp",
    alt: "Malva interieur detail",
    aspect: "aspect-[16/10]",
    span: "md:col-span-3",
  },
  {
    src: "/images/67dea24fe697252418da4d02_MALVAlow-91.webp",
    alt: "Malva restaurant avond",
    aspect: "aspect-[16/10]",
    span: "md:col-span-4",
  },
  {
    src: "/images/67dea23bda3f8533fd50ae35_MALVAlow-84.webp",
    alt: "Malva sfeer nacht",
    aspect: "aspect-[16/10]",
    span: "md:col-span-4",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="sfeer"
      ref={ref}
      className="relative py-24 md:py-40 bg-[var(--color-malva-sand)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-malva-warm)] mb-6">
            Sfeer
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-none text-[var(--color-malva-charcoal)] font-light">
            Een plek om te
            <br />
            <span className="text-[var(--color-malva-warm)] italic font-serif font-normal">
              onthouden
            </span>
          </h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              className={`${img.span} relative overflow-hidden group`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.1 + i * 0.1,
                type: "spring",
                stiffness: 60,
                damping: 20,
              }}
            >
              <div className={`relative ${img.aspect} overflow-hidden`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-[var(--color-malva-charcoal)]/0 group-hover:bg-[var(--color-malva-charcoal)]/10 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
