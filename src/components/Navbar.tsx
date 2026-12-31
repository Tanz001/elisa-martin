import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onBookCall: () => void;
}

const NAV_LINKS = [
  { label: 'How it works', href: '#journey' },
  { label: 'Channels', href: '#channels' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onBookCall }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-black/95 backdrop-blur-sm border-b border-white/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text brand wordmark */}
        <a
          href="#top"
          className="text-lg font-extrabold tracking-[-0.03em] text-white whitespace-nowrap shrink-0"
        >
          Revenue Mate
        </a>

        {/* Zone 2: 5 crisp single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#2F5BFF] decoration-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary Cobalt CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            onClick={onBookCall}
            className="hidden sm:inline-flex bg-[#2F5BFF] hover:bg-[#1F4BFF] text-white text-sm px-5 py-2.5"
          >
            Book a call
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white border border-white/25 hover:border-white transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden bg-black border-t border-white/15 px-5 py-5 flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-white/85 hover:text-white py-1"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookCall();
            }}
            className="mt-2 bg-[#2F5BFF] hover:bg-[#1F4BFF] text-white text-sm font-semibold px-5 py-3 text-center whitespace-nowrap"
          >
            Book a call
          </button>
        </nav>
      )}
    </header>
  );
}
