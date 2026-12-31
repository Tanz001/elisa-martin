import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ArrowUpRight, Check } from 'lucide-react';
import { PLACEHOLDERS } from '../data/content';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

interface FinalCtaSectionProps {
  onBookCall: () => void;
}

const LANDING_PATH_D = 'M 100 0 L 100 60 C 100 120, 260 110, 260 180 L 260 220';

export function FinalCtaSection({ onBookCall }: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [slotFilled, setSlotFilled] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const pathEl = pathRef.current;
    const dotEl = dotRef.current;
    if (!section || !pathEl || !dotEl) return;

    if (prefersReduced) {
      setSlotFilled(true);
      gsap.set('.cta-slot-fill', { scaleY: 1 });
      return;
    }

    const length = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          end: 'center 52%',
          scrub: 0.65,
          onUpdate: (self) => setSlotFilled(self.progress > 0.68),
        },
      });

      tl.to(pathEl, { strokeDashoffset: 0, ease: 'none', duration: 0.68 }, 0);
      tl.to(
        dotEl,
        {
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
          ease: 'none',
          duration: 0.68,
        },
        0
      );
      tl.fromTo(
        '.cta-slot-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'power2.out', duration: 0.35 },
        0.62
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="book"
      className="relative bg-black text-white section-clip-top-dark z-40 pt-28 md:pt-36 pb-12"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Continuous signal line descending into giant calendar slot */}
        <div className="flex flex-col items-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 520 220"
            className="w-full max-w-[440px] h-[140px] md:h-[180px] -mt-12 mb-0 overflow-visible"
          >
            <path
              d={LANDING_PATH_D}
              fill="none"
              stroke="#3A3D42"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={pathRef}
              d={LANDING_PATH_D}
              fill="none"
              stroke="#2F5BFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle
              ref={dotRef}
              cx="100"
              cy="0"
              r="7"
              fill="#FFFFFF"
              stroke="#2F5BFF"
              strokeWidth="3.5"
            />
          </svg>

          {/* Giant Calendar Slot that fills Cobalt */}
          <div className="relative w-full max-w-[920px] border border-white/25 overflow-hidden bg-[#0D0E11]">
            <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/15 bg-black/60 text-xs text-white/65 relative z-10">
              <span>Calendar · Next intro conversation</span>
              <span className="font-semibold text-white">
                {slotFilled ? 'Booked slot ready' : 'Open slot'}
              </span>
            </div>

            <div className="relative px-6 md:px-12 py-12 md:py-16 text-center">
              {/* Cobalt fill sweep from bottom */}
              <div
                aria-hidden="true"
                className="cta-slot-fill absolute inset-0 bg-[#2F5BFF] origin-bottom pointer-events-none"
                style={{ transform: 'scaleY(0)' }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 mb-5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{PLACEHOLDERS.bookingLink}</span>
                </span>
                <h2 className="text-[clamp(2.25rem,5.2vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white max-w-[16ch] text-balance">
                  Your next meeting starts with one call.
                </h2>
                <p className="mt-5 text-base md:text-lg text-white/85 max-w-[46ch]">
                  Walk through your target buyers, outbound capacity, and exact pricing per booked meeting ({PLACEHOLDERS.pricePerMeeting}).
                </p>

                <div className="mt-9">
                  <MagneticButton
                    onClick={onBookCall}
                    className={`text-base px-8 py-4 border ${
                      slotFilled
                        ? 'bg-white text-black hover:bg-[#F5F6F8] border-white'
                        : 'bg-[#2F5BFF] text-white hover:bg-[#1F4BFF] border-[#2F5BFF]'
                    }`}
                  >
                    Book a call
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Footer */}
        <div className="mt-24 pt-8 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-white/60">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-extrabold text-white tracking-tight">Revenue Mate</span>
            <span aria-hidden="true">·</span>
            <span>Elisa Marten</span>
            <span aria-hidden="true">·</span>
            <span>Chicago</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                onBookCall();
              }}
              className="hover:text-white transition-colors"
            >
              LinkedIn: {PLACEHOLDERS.linkedinUrl}
            </a>
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                onBookCall();
              }}
              className="hover:text-white transition-colors"
            >
              Email: {PLACEHOLDERS.contactEmail}
            </a>
          </div>
        </div>
        <p className="mt-5 text-xs text-white/40">
          © {new Date().getFullYear()} Revenue Mate. All placeholder values marked in brackets are awaiting final client details.
        </p>
      </div>
    </footer>
  );
}
