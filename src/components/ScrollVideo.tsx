"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const TOTAL_FRAMES = 65;
const FRAME_PATH = (i: number) =>
  `/frames/frame_${String(i).padStart(4, "0")}.jpg`;

export default function ScrollVideo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [loaded, setLoaded] = useState(false);

  // Preload all frames
  useEffect(() => {
    let mounted = true;
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES && mounted) {
          imagesRef.current = images;
          setLoaded(true);
          renderFrame(0);
        }
      };
      images.push(img);
    }

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[index];
    if (!canvas || !ctx || !img) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
  }, []);

  // Scroll-driven frame playback
  useEffect(() => {
    if (!loaded) return;

    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const scrollProgress = Math.max(
          0,
          Math.min(1, -rect.top / (rect.height - window.innerHeight))
        );

        const frameIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(scrollProgress * TOTAL_FRAMES)
        );

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          renderFrame(frameIndex);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, renderFrame]);

  return (
    <div ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[var(--color-malva-charcoal)]">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover absolute inset-0"
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        />
        {/* Overlay text that fades in at the end */}
        <div
          className="relative z-10 text-center px-4"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 1.2s ease 0.3s",
          }}
        >
          <p className="font-display text-sm md:text-base tracking-[0.35em] uppercase text-[var(--color-malva-sand)] mb-4 md:mb-6">
            Rooseveltlaan 67 &middot; Amsterdam
          </p>
          <h2 className="font-display text-4xl md:text-7xl lg:text-8xl tracking-tighter leading-none text-white font-light">
            Where Art
            <br />
            Meets Flavour
          </h2>
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-malva-charcoal)] to-transparent z-[5]" />
      </div>
    </div>
  );
}
