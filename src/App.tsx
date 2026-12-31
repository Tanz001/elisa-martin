import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './lib';
import { Nav } from './components/Nav';
import { Story } from './components/Story';
import { SampleCall } from './components/SampleCall';
import { Pay } from './components/Pay';
import { Elisa } from './components/Elisa';
import { Book } from './components/Book';

export default function App() {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    // Pinned sections measure text, so measure again once the web fonts land
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.11 });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(id === 'top' ? 0 : el, { duration: 1.4 });
    else el.scrollIntoView();
  }, []);

  return (
    <>
      <a href="#how" className="skip">Skip to how it works</a>
      <Nav go={go} />
      <main>
        <Story go={go} />
        <SampleCall />
        <Pay />
        <Elisa />
        <Book />
      </main>
    </>
  );
}
