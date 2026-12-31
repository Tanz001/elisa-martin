import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RetainerSection } from './components/RetainerSection';
import { JourneySection } from './components/JourneySection';
import { ChannelsSplitSection } from './components/ChannelsSplitSection';
import { CalculatorSection } from './components/CalculatorSection';
import { AboutSection } from './components/AboutSection';
import { ProofSection } from './components/ProofSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { BookingModal } from './components/BookingModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.querySelectorAll<HTMLElement>('[data-highlight-wipe]').forEach((el) => {
        gsap.set(el, { scaleX: 1 });
      });
      return;
    }

    // Sync Lenis smooth scrolling cleanly to GSAP's ticker
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Scrub-based highlight block wipes outside the Hero (never toggleActions)
    const ctx = gsap.context(() => {
      const belowFoldWipes = document.querySelectorAll<HTMLElement>(
        'main section:not(#top) [data-highlight-wipe]'
      );
      belowFoldWipes.forEach((wipe) => {
        gsap.fromTo(
          wipe,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wipe.parentElement,
              start: 'top 86%',
              end: 'top 58%',
              scrub: true,
            },
          }
        );
      });
    });

    // Ensure anchor clicks smoothly scroll via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: hash === '#top' ? 0 : -40 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    // Refresh after fonts settle for exact ScrollTrigger pin geometry
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const openBooking = () => setBookingOpen(true);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar onBookCall={openBooking} />

      <main>
        <HeroSection onBookCall={openBooking} />
        <RetainerSection />
        <JourneySection />
        <ChannelsSplitSection />
        <CalculatorSection onBookCall={openBooking} />
        <AboutSection />
        <ProofSection />
        <FaqSection />
      </main>

      <FinalCtaSection onBookCall={openBooking} />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
