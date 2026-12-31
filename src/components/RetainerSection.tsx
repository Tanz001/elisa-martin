import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Calendar } from 'lucide-react';
import { PLACEHOLDERS } from '../data/content';
import { HighlightBlock } from './HighlightBlock';

gsap.registerPlugin(ScrollTrigger);

export function RetainerSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [dayCount, setDayCount] = useState(1);
  const [isTorn, setIsTorn] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const pinEl = pinRef.current;
    if (!pinEl) return;

    if (prefersReduced || !isDesktop) {
      setDayCount(30);
      setIsTorn(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: '+=190%',
          pin: true,
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            const d = Math.min(30, Math.max(1, Math.round(1 + (p / 0.5) * 29)));
            setDayCount(d);
            setIsTorn(p > 0.55);
          },
        },
      });

      // First half: progress bar fills across 30 days with empty calendar
      tl.to('.retainer-progress-fill', { scaleX: 1, duration: 0.45, ease: 'none' }, 0);
      tl.to('.retainer-empty-badge', { opacity: 1, y: 0, duration: 0.12, ease: 'none' }, 0.34);

      // Tear seam lights up
      tl.to('.retainer-tear-line', { scaleX: 1, opacity: 1, duration: 0.08, ease: 'none' }, 0.46);

      // Second half: invoice physically splits diagonally apart & fades out
      tl.to(
        '.invoice-half-top',
        { xPercent: -12, yPercent: -24, rotation: -4.5, opacity: 0.08, duration: 0.28, ease: 'power2.in' },
        0.52
      );
      tl.to(
        '.invoice-half-bottom',
        { xPercent: 12, yPercent: 26, rotation: 4, opacity: 0.08, duration: 0.28, ease: 'power2.in' },
        0.52
      );
      tl.to('.retainer-tear-line', { opacity: 0, duration: 0.1 }, 0.56);

      // Reveal pay-per-meeting block cleanly underneath
      tl.fromTo(
        '.ppm-reveal-card',
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power2.out' },
        0.56
      );
      tl.fromTo(
        '.ppm-highlight-wipe',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.22, ease: 'power2.out' },
        0.66
      );
      tl.fromTo(
        '.ppm-calendar-slot',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.18, ease: 'power2.out' },
        0.74
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <section
      id="retainer-problem"
      ref={wrapperRef}
      className="relative bg-[#F5F6F8] text-black section-clip-top-paper z-10"
    >
      <div
        ref={pinRef}
        className="min-h-[100svh] max-w-[1440px] mx-auto px-5 md:px-10 py-24 lg:py-0 flex flex-col justify-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: framing headline */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#3A3D42] mb-4">
              01. The retainer problem
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-black text-balance">
              Traditional agencies bill you{' '}
              <HighlightBlock variant="black" initialScale={0}>
                whether anyone shows up
              </HighlightBlock>{' '}
              or not.
            </h2>
            <p className="mt-6 text-base text-[#3A3D42] leading-relaxed max-w-[46ch]">
              Scroll through a typical retainer cycle below. Days pass, invoices clear, and risk sits entirely on your side of the table — until the model splits.
            </p>
            <p className="mt-6 text-xs text-[#3A3D42]/80">
              Illustrative comparison of billing models · Not a fabricated client metric
            </p>
          </div>

          {/* Right column: tear-away retainer invoice -> pay-per-meeting card */}
          <div className="lg:col-span-7 relative">
            {/* Desktop stacked stage; mobile shows both cleanly stacked */}
            <div className="relative lg:min-h-[460px] flex flex-col gap-6 lg:block">
              {/* Retainer invoice (tears along diagonal center) */}
              <div
                aria-hidden={isTorn}
                className="relative lg:absolute lg:inset-0 bg-transparent select-none"
              >
                {/* Top torn half */}
                <div
                  className="invoice-half-top relative bg-white border border-black/15 p-6 md:p-8"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 48%, 0 58%)',
                  }}
                >
                  <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5">
                    <div>
                      <p className="text-xs font-semibold text-[#3A3D42]">Invoice · Billing Model A</p>
                      <h3 className="text-2xl md:text-3xl font-extrabold tracking-[-0.025em] mt-1">
                        Monthly retainer
                      </h3>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="text-xs text-[#3A3D42]">Cycle day</p>
                      <p className="text-2xl font-extrabold">
                        {String(dayCount).padStart(2, '0')} / 30
                      </p>
                    </div>
                  </div>

                  {/* Progress rail */}
                  <div className="mt-5">
                    <div className="h-1.5 w-full bg-[#E3E6EC] overflow-hidden">
                      <div
                        className="retainer-progress-fill h-full w-full bg-black origin-left"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#3A3D42]">
                      <span>Paid upfront on day 1</span>
                      <span className="tabular-nums">Required meetings: None</span>
                    </div>
                  </div>

                  {/* Spacer to overlap cleanly with lower half */}
                  <div className="h-24 md:h-28" />
                </div>

                {/* Bottom torn half (same card offset visually to appear one sheet before tearing) */}
                <div
                  className="invoice-half-bottom relative lg:absolute lg:inset-0 bg-white border border-black/15 p-6 md:p-8 -mt-[190px] sm:-mt-[205px] lg:mt-0 pointer-events-none"
                  style={{
                    clipPath: 'polygon(0 58%, 100% 48%, 100% 100%, 0 100%)',
                  }}
                >
                  <div className="h-32 md:h-36" />
                  <p className="text-xs font-medium text-[#3A3D42] mb-3">
                    30-day calendar snapshot
                  </p>
                  <div className="grid grid-cols-10 gap-1.5">
                    {days.map((d) => {
                      const passed = d <= dayCount;
                      return (
                        <div
                          key={d}
                          className={`aspect-square flex items-center justify-center text-[10px] font-semibold tabular-nums border ${
                            passed
                              ? 'bg-[#E5E8EE] border-black/20 text-black/45 line-through'
                              : 'bg-[#F5F6F8] border-black/10 text-black/35'
                          }`}
                        >
                          {d}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#3A3D42]">Retainer invoice due</span>
                    <span className="retainer-empty-badge opacity-100 lg:opacity-0 text-sm font-extrabold text-black">
                      0 qualified meetings booked
                    </span>
                  </div>
                </div>

                {/* Diagonal tear accent rule */}
                <div
                  aria-hidden="true"
                  className="retainer-tear-line hidden lg:block absolute left-0 right-0 top-[53%] h-[2px] bg-[#2F5BFF] origin-left opacity-0 -rotate-[2.4deg]"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>

              {/* Revealed Pay-per-meeting model */}
              <div className="ppm-reveal-card lg:absolute lg:inset-0 bg-black text-white p-7 md:p-10 flex flex-col justify-between reduce-static border border-black">
                <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
                  <div>
                    <p className="text-xs font-semibold text-white/65">Revenue Mate · Performance Model</p>
                    <h3 className="text-2xl md:text-4xl font-extrabold tracking-[-0.03em] mt-1.5">
                      <span className="relative inline-block px-2 py-0.5 -mx-2">
                        <span
                          aria-hidden="true"
                          className="ppm-highlight-wipe highlight-wipe-bg absolute inset-0 bg-white origin-left"
                          style={{ transform: 'scaleX(1)' }}
                        />
                        <span className="relative z-10 text-black">Pay per meeting booked</span>
                      </span>
                    </h3>
                  </div>
                  <Calendar className="w-6 h-6 text-[#2F5BFF] shrink-0" aria-hidden="true" />
                </div>

                <div className="my-8 space-y-4">
                  {[
                    'Incentives aligned: we only bill when a qualified meeting hits your calendar.',
                    'Built on coordinated cold calling and LinkedIn touchpoints.',
                    `Clear unit rate set upfront before launch: ${PLACEHOLDERS.pricePerMeeting}`,
                  ].map((line) => (
                    <div key={line} className="flex items-start gap-3 text-sm md:text-base text-white/85">
                      <Check className="w-4 h-4 text-[#2F5BFF] shrink-0 mt-1" aria-hidden="true" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/55">Calendar state</p>
                    <p className="text-sm font-semibold text-white mt-0.5">Qualified slot confirmed</p>
                  </div>
                  <div className="relative w-full sm:w-56 h-12 bg-[#1B1D22] overflow-hidden flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="ppm-calendar-slot absolute inset-0 bg-[#2F5BFF] origin-left"
                      style={{ transform: 'scaleX(1)' }}
                    />
                    <span className="relative z-10 text-sm font-bold text-white tracking-tight">
                      Booked · {PLACEHOLDERS.pricePerMeeting}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
