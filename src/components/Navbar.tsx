import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { artistConfig } from '../data/artistConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Music', href: '#music' },
  { label: 'Platforms', href: '#platforms' },
  { label: 'Videos', href: '#videos' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#060608]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#060608]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F7F5F0] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
        >
          {artistConfig.artistName}
        </a>

        {/* Zone 2: Concise Navigation Links (Desktop) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs font-medium tracking-[0.14em] uppercase text-[#A09C94] hover:text-[#F7F5F0] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#latest-release"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Listen Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-[#0E0E12]/90 text-[#F7F5F0] hover:border-[#D4AF37]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#060608]/98 backdrop-blur-lg border-b border-white/10 px-4 pt-2 pb-6"
        >
          <div className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center justify-between py-3 text-sm font-medium tracking-[0.14em] uppercase text-[#F7F5F0] hover:text-[#D4AF37] transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <div className="pt-4">
            <a
              href="#latest-release"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[46px] inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors"
            >
              Listen Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
