import { useEffect, useState } from 'react';
import { Headphones } from 'lucide-react';
import { artistConfig } from '../data/artistConfig';

export function Footer() {
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowMobileCta(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="bg-[#060608] border-t border-white/10 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/8">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F5F0]">
                {artistConfig.artistName}
              </p>
              <p className="mt-1 text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37]">
                Official Artist Website
              </p>
              <p className="mt-3 text-sm text-[#A09C94]">
                Listen to my music on your favorite platform.
              </p>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
              <a
                href="#music"
                className="text-xs font-medium tracking-[0.14em] uppercase text-[#A09C94] hover:text-[#F7F5F0] transition-colors"
              >
                Music
              </a>
              <a
                href="#about"
                className="text-xs font-medium tracking-[0.14em] uppercase text-[#A09C94] hover:text-[#F7F5F0] transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-xs font-medium tracking-[0.14em] uppercase text-[#A09C94] hover:text-[#F7F5F0] transition-colors"
              >
                Contact
              </a>
              <a
                href="#connect"
                className="text-xs font-medium tracking-[0.14em] uppercase text-[#A09C94] hover:text-[#F7F5F0] transition-colors"
              >
                Social Media
              </a>
            </nav>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A09C94]">
            <p>© 2026 {artistConfig.artistName}. All Rights Reserved.</p>
            <p className="font-mono">{artistConfig.tagline}</p>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Floating Action linking to All Released Songs */}
      {showMobileCta && (
        <div className="sm:hidden fixed bottom-4 right-4 z-40">
          <a
            href="#music"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#D4AF37] text-[#060608] text-xs font-semibold tracking-[0.12em] uppercase shadow-xl shadow-black/60 hover:bg-[#E6C65A] transition-colors"
          >
            <Headphones className="w-4 h-4" />
            <span>Listen Now</span>
          </a>
        </div>
      )}
    </>
  );
}
