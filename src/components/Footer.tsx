export default function Footer() {
  return (
    <footer className="bg-[var(--color-malva-charcoal)] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          {/* Logo */}
          <div className="md:col-span-4">
            <p className="font-display text-2xl tracking-[0.2em] uppercase text-white font-light mb-3">
              Malva
            </p>
            <p className="font-serif text-sm text-white/30 italic">
              South African Fusion
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-white/20 mb-4">
                  Dag
                </p>
                <a
                  href="#menu"
                  className="block font-display text-xs tracking-wider text-white/40 hover:text-white/70 transition-colors"
                >
                  Menu
                </a>
                <a
                  href="#over-ons"
                  className="block font-display text-xs tracking-wider text-white/40 hover:text-white/70 transition-colors"
                >
                  Over Ons
                </a>
                <a
                  href="#sfeer"
                  className="block font-display text-xs tracking-wider text-white/40 hover:text-white/70 transition-colors"
                >
                  Impressie
                </a>
              </div>
              <div className="space-y-3">
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-white/20 mb-4">
                  Nacht
                </p>
                <a
                  href="#menu"
                  className="block font-display text-xs tracking-wider text-white/40 hover:text-white/70 transition-colors"
                >
                  Avondmenu
                </a>
                <a
                  href="#contact"
                  className="block font-display text-xs tracking-wider text-white/40 hover:text-white/70 transition-colors"
                >
                  Reserveer
                </a>
                <a
                  href="https://www.instagram.com/malvaamsterdam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-display text-xs tracking-wider text-white/40 hover:text-white/70 transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Right — address */}
          <div className="md:col-span-4 md:text-right">
            <p className="font-display text-xs tracking-wider text-white/30">
              Rooseveltlaan 67
            </p>
            <p className="font-display text-xs tracking-wider text-white/30 mt-1">
              1079 AE, Amsterdam
            </p>
            <p className="font-display text-xs tracking-wider text-white/30 mt-1">
              020 221 0448
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-[10px] tracking-[0.2em] uppercase text-white/15">
            &copy; 2024 Restaurant Malva. Alle rechten voorbehouden.
          </p>
          <p className="font-display text-[10px] tracking-[0.2em] text-white/15">
            Dinsdag t/m Zondag &middot; 09:00 — 22:00
          </p>
        </div>
      </div>
    </footer>
  );
}
