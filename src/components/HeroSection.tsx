import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ArrowDownRight } from 'lucide-react';
import { ASSETS, PLACEHOLDERS } from '../data/content';
import { MagneticButton } from './MagneticButton';
import { HighlightBlock } from './HighlightBlock';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface HeroSectionProps {
  onBookCall: () => void;
}

export function HeroSection({ onBookCall }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const waveformPathRef = useRef<SVGPathElement>(null);
  const waveformSecondaryRef = useRef<SVGPathElement>(null);
  const [imgError, setImgError] = useState(false);

  // Live cursor-reactive dial-tone waveform
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pathEl = waveformPathRef.current;
    const secPathEl = waveformSecondaryRef.current;
    if (!pathEl) return;

    const width = 1440;
    const midY = 260;
    const samples = 110;

    const buildWave = (phase: number, amp: number, freq: number, offsetY = 0) => {
      let d = '';
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = t * width;
        // Envelope concentrates energy behind portrait right side while keeping full span alive
        const env = 0.25 + 0.75 * Math.sin(t * Math.PI);
        const carrier =
          Math.sin(t * Math.PI * freq + phase) * 0.65 +
          Math.sin(t * Math.PI * (freq * 2.15) - phase * 0.6) * 0.35;
        const y = midY + offsetY + carrier * amp * env;
        d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d;
    };

    if (prefersReduced) {
      pathEl.setAttribute('d', buildWave(0.4, 52, 10));
      secPathEl?.setAttribute('d', buildWave(1.6, 26, 7, 14));
      return;
    }

    let rafId = 0;
    let phase = 0;
    let targetAmp = 54;
    let currentAmp = 54;
    let targetFreq = 10;
    let currentFreq = 10;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      targetAmp = 34 + (1 - Math.abs(ny - 0.5) * 1.6) * 58;
      targetFreq = 7.5 + nx * 7.5;
    };

    const handlePointerLeave = () => {
      targetAmp = 54;
      targetFreq = 10;
    };

    const section = sectionRef.current;
    section?.addEventListener('pointermove', handlePointerMove, { passive: true });
    section?.addEventListener('pointerleave', handlePointerLeave);

    const tick = () => {
      phase += 0.032;
      currentAmp += (targetAmp - currentAmp) * 0.08;
      currentFreq += (targetFreq - currentFreq) * 0.06;
      pathEl.setAttribute('d', buildWave(phase, currentAmp, currentFreq));
      secPathEl?.setAttribute('d', buildWave(phase * 0.72 + 1.4, currentAmp * 0.45, currentFreq * 0.68, 12));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      section?.removeEventListener('pointermove', handlePointerMove);
      section?.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  // SplitText entrance + highlight wipe + scrub parallax exit
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    const wipes = section.querySelectorAll<HTMLElement>('[data-highlight-wipe]');

    if (prefersReduced) {
      wipes.forEach((el) => gsap.set(el, { scaleX: 1 }));
      return;
    }

    const ctx = gsap.context(() => {
      let split: SplitText | null = null;
      if (headlineRef.current) {
        split = new SplitText(headlineRef.current, {
          type: 'lines',
          linesClass: 'hero-line-mask pb-[0.06em]',
        });
        gsap.from(split.lines, {
          y: 38,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            split?.revert();
          },
        });
      }

      gsap.fromTo(
        wipes,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.16,
          delay: 0.35,
          ease: 'power3.inOut',
        }
      );

      gsap.from('.hero-portrait-wrap', {
        opacity: 0,
        y: 28,
        duration: 0.85,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle scrub parallax leaving the hero
      gsap.to('.hero-portrait-inner', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-black text-white min-h-[100svh] flex flex-col justify-center overflow-x-clip pt-24 pb-20 lg:pb-24"
    >
      {/* Live continuous Cobalt signal waveform running behind headline and portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[42%] z-0 opacity-90"
      >
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="w-full h-[300px] md:h-[440px] lg:h-[520px]"
        >
          <path
            ref={waveformSecondaryRef}
            fill="none"
            stroke="#2F5BFF"
            strokeWidth="1.25"
            strokeOpacity="0.32"
          />
          <path
            ref={waveformPathRef}
            fill="none"
            stroke="#2F5BFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Main asymmetric 12-column editorial grid */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left: Monumental LinkedIn-banner-inspired headline */}
        <div className="lg:col-span-8 flex flex-col items-start">
          <p className="text-xs md:text-sm font-medium text-white/65 tracking-wide mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Elisa Marten</span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span>Founder, Revenue Mate</span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span>Chicago</span>
          </p>

          <h1
            ref={headlineRef}
            className="text-[clamp(2.5rem,5.4vw,5.45rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white max-w-[18ch] text-balance"
          >
            We build{' '}
            <HighlightBlock variant="graphite" initialScale={0}>
              cold calling
            </HighlightBlock>{' '}
            and LinkedIn systems. You{' '}
            <HighlightBlock variant="white" initialScale={0}>
              pay per meeting booked.
            </HighlightBlock>
          </h1>

          <p className="mt-7 text-base md:text-lg font-normal text-white/75 max-w-[50ch] leading-relaxed">
            Built for B2B founders and sales leaders who want qualified conversations on the calendar — without paying a monthly retainer for silence.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={onBookCall}
              className="bg-[#2F5BFF] hover:bg-[#1F4BFF] text-white text-base px-7 py-4"
            >
              Book a call
            </MagneticButton>
            <a
              href="#journey"
              className="inline-flex items-center gap-2 text-base font-semibold text-white/85 hover:text-white px-4 py-4 border-b border-white/35 hover:border-white transition-colors whitespace-nowrap shrink-0"
            >
              See how it works
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Portrait in custom diagonal clip-path frame */}
        <div className="hero-portrait-wrap lg:col-span-4 w-full max-w-[380px] lg:max-w-none mx-auto lg:mx-0">
          <div className="relative">
            {/* Offset architectural cobalt frame corner line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-2.5 border border-[#2F5BFF]/65 hero-portrait-clip pointer-events-none translate-x-2 translate-y-2"
            />
            <div className="relative aspect-[3/4] w-full bg-[#111214] overflow-hidden hero-portrait-clip">
              {!imgError ? (
                <img
                  src={ASSETS.heroPortrait}
                  alt="Elisa Marten, Founder of Revenue Mate, studio portrait placeholder"
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="hero-portrait-inner w-full h-full object-cover object-top scale-[1.06]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#14161A]">
                  <span className="text-2xl font-extrabold tracking-tight text-white">EM</span>
                  <span className="mt-2 text-xs text-white/60">
                    {PLACEHOLDERS.portraitTag}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />
            </div>
            <p className="mt-3 flex items-center justify-between text-xs text-white/55">
              <span>Elisa Marten · Revenue Mate</span>
              <span>{PLACEHOLDERS.portraitTag}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Signal line handoff descending out of hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex absolute bottom-0 left-1/2 -translate-x-1/2 flex-col items-center"
      >
        <div className="w-[2px] h-14 bg-gradient-to-b from-transparent via-[#2F5BFF] to-[#2F5BFF]" />
      </div>
    </section>
  );
}
