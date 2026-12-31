import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { Check, Phone, Calendar, UserCheck, Send, ListFilter } from 'lucide-react';
import { JOURNEY_STOPS, PLACEHOLDERS } from '../data/content';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const SIGNAL_PATH_D =
  'M 0 180 C 160 180, 220 90, 380 120 C 560 155, 640 250, 820 200 C 1020 140, 1140 85, 1320 145 C 1500 205, 1620 260, 1820 180 C 2020 100, 2140 165, 2320 180 L 2600 180';

function StopVignette({ index, activeProgress }: { index: number; activeProgress: number }) {
  // Active factor per stop (0 to 1)
  const local = Math.max(0, Math.min(1, (activeProgress - index * 0.19) / 0.18));

  if (index === 0) {
    const rows = [
      { role: 'VP Sales · Series B SaaS', fit: local > 0.2 },
      { role: 'Founder · B2B Logistics', fit: local > 0.45 },
      { role: 'CRO · Industrial Tech', fit: local > 0.7 },
    ];
    return (
      <div className="bg-[#111215] border border-white/15 p-5 mt-6">
        <div className="flex items-center justify-between text-xs text-white/60 mb-3">
          <span>ICP target filter</span>
          <ListFilter className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <div className="divide-y divide-white/10">
          {rows.map((r) => (
            <div key={r.role} className="py-2.5 flex items-center justify-between gap-3 text-sm">
              <span className={r.fit ? 'text-white font-medium' : 'text-white/45'}>{r.role}</span>
              <span
                className={`text-xs font-semibold tabular-nums ${
                  r.fit ? 'text-white underline decoration-[#2F5BFF] decoration-2 underline-offset-4' : 'text-white/40'
                }`}
              >
                {r.fit ? 'Matched' : 'Queued'}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    const step = local > 0.72 ? 'Connected' : local > 0.35 ? 'Note sent' : 'Viewed';
    return (
      <div className="bg-[#111215] border border-white/15 p-5 mt-6">
        <div className="flex items-center justify-between text-xs text-white/60 mb-3">
          <span>LinkedIn touchpoint</span>
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <p className="text-sm text-white/85 leading-relaxed">
          “Noticed your team is hiring account executives in the Midwest. Mind if we connect here before I try your desk line?”
        </p>
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <span className="text-white/50">Illustrative sequence note</span>
          <span
            className={`font-semibold ${
              local > 0.6 ? 'text-white underline decoration-[#2F5BFF] decoration-2 underline-offset-4' : 'text-white/80'
            }`}
          >
            {step}
          </span>
        </div>
      </div>
    );
  }

  if (index === 2) {
    const secs = Math.round(local * 134);
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    return (
      <div className="bg-[#111215] border border-white/15 p-5 mt-6">
        <div className="flex items-center justify-between text-xs text-white/60 mb-3">
          <span>Outbound call</span>
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-end gap-1 h-9">
            {[0.3, 0.7, 0.45, 0.95, 0.6, 0.85, 0.35, 0.75, 0.5, 0.9].map((base, i) => {
              const h = Math.max(20, Math.round((base * 0.65 + local * 0.35) * 100));
              return (
                <div
                  key={i}
                  className="w-1.5 bg-[#2F5BFF]"
                  style={{ height: `${h}%`, opacity: local > i * 0.08 ? 1 : 0.35 }}
                />
              );
            })}
          </div>
          <div className="text-right tabular-nums">
            <p className="text-xs text-white/50">Sample flow</p>
            <p className="text-lg font-extrabold text-white">{mm}:{ss}</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-white/65">
          Direct conversation referencing LinkedIn context — no cold-read monologue.
        </p>
      </div>
    );
  }

  if (index === 3) {
    const checks = [
      { label: 'Decision-maker role confirmed', done: local > 0.25 },
      { label: 'Active problem matches offer', done: local > 0.55 },
      { label: 'Agreed to 15-min calendar hold', done: local > 0.8 },
    ];
    return (
      <div className="bg-[#111215] border border-white/15 p-5 mt-6">
        <div className="flex items-center justify-between text-xs text-white/60 mb-3">
          <span>Qualification gate</span>
          <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
        <div className="space-y-2.5">
          {checks.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5 text-sm">
              <span
                className={`w-4 h-4 flex items-center justify-center border shrink-0 transition-colors ${
                  item.done ? 'bg-[#2F5BFF] border-[#2F5BFF] text-white' : 'border-white/30 text-transparent'
                }`}
              >
                <Check className="w-3 h-3" aria-hidden="true" />
              </span>
              <span className={item.done ? 'text-white' : 'text-white/50'}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Stop 5: Booked slot
  const isBooked = local > 0.45;
  return (
    <div className="bg-[#111215] border border-white/15 p-5 mt-6">
      <div className="flex items-center justify-between text-xs text-white/60 mb-3">
        <span>Calendar handoff</span>
        <Calendar className="w-3.5 h-3.5 text-[#2F5BFF]" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] font-semibold">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
          <div key={day} className="text-white/45 pb-1">
            {day}
          </div>
        ))}
        {['slot-1', 'slot-2', 'slot-3', 'slot-4', 'slot-5'].map((slot, i) => {
          const target = i === 3;
          return (
            <div
              key={slot}
              className={`h-11 flex items-center justify-center text-[11px] font-bold transition-colors ${
                target && isBooked
                  ? 'bg-[#2F5BFF] text-white'
                  : target
                  ? 'border border-[#2F5BFF] text-white'
                  : 'bg-white/5 text-white/30'
              }`}
            >
              {target ? (isBooked ? 'Booked' : 'Open') : '—'}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-white/75 flex items-center justify-between">
        <span>Billable on confirmed slot</span>
        <span className="font-semibold text-white">{PLACEHOLDERS.pricePerMeeting}</span>
      </p>
    </div>
  );
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const travelDotRef = useRef<SVGCircleElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReduced || !isDesktop) {
      setProgress(1);
      return;
    }

    const pinEl = pinContainerRef.current;
    const trackEl = trackRef.current;
    const pathEl = svgPathRef.current;
    const dotEl = travelDotRef.current;
    if (!pinEl || !trackEl || !pathEl || !dotEl) return;

    const length = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      const getScrollAmount = () => Math.max(0, trackEl.scrollWidth - window.innerWidth + 80);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.max(1800, getScrollAmount() * 1.15)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });

      tl.to(
        trackEl,
        {
          x: () => -getScrollAmount(),
          ease: 'none',
        },
        0
      );

      tl.to(
        pathEl,
        {
          strokeDashoffset: 0,
          ease: 'none',
        },
        0
      );

      tl.to(
        dotEl,
        {
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
          ease: 'none',
        },
        0
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-black text-white section-clip-top-dark z-20"
    >
      <div
        ref={pinContainerRef}
        className="min-h-[100svh] flex flex-col justify-center py-24 lg:py-16 overflow-x-clip"
      >
        {/* Top editorial title rail */}
        <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 mb-12 lg:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-white/60 mb-3">
              02. From dial tone to booked
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.75rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-white text-balance">
              How a meeting gets booked
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs text-white/60 tabular-nums shrink-0">
            <span>Signal progress</span>
            <div className="w-32 h-1 bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#2F5BFF] origin-left"
                style={{ transform: `scaleX(${Math.max(0.06, progress)})` }}
              />
            </div>
            <span className="w-9 text-right text-white font-semibold">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>

        {/* Desktop horizontal scrubbed track with MotionPath SVG signal line */}
        <div className="hidden lg:block relative w-full overflow-hidden">
          <div ref={trackRef} className="relative flex items-start gap-10 pl-10 pr-24 w-max pt-24 pb-8">
            {/* Continuous horizontal signal line SVG running behind all 5 stops */}
            <svg
              aria-hidden="true"
              viewBox="0 0 2600 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-0 w-[2600px] h-[220px] z-0"
            >
              {/* Faint guide track */}
              <path
                d={SIGNAL_PATH_D}
                fill="none"
                stroke="#3A3D42"
                strokeWidth="2"
                strokeOpacity="0.45"
                strokeDasharray="6 8"
              />
              {/* Active scrubbed Cobalt line */}
              <path
                ref={svgPathRef}
                d={SIGNAL_PATH_D}
                fill="none"
                stroke="#2F5BFF"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* MotionPath traveling head */}
              <circle
                ref={travelDotRef}
                cx="0"
                cy="180"
                r="8"
                fill="#FFFFFF"
                stroke="#2F5BFF"
                strokeWidth="4"
              />
            </svg>

            {JOURNEY_STOPS.map((stop, idx) => {
              const isFinal = idx === JOURNEY_STOPS.length - 1;
              const isPassed = progress >= idx * 0.19;
              return (
                <article
                  key={stop.id}
                  className={`relative z-10 w-[410px] shrink-0 pt-20 border-t transition-colors ${
                    isFinal
                      ? 'border-[#2F5BFF]'
                      : isPassed
                      ? 'border-white/55'
                      : 'border-white/15'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <span
                      className={`text-sm font-extrabold tabular-nums ${
                        isFinal || isPassed
                          ? 'text-white underline decoration-[#2F5BFF] decoration-2 underline-offset-4'
                          : 'text-white/50'
                      }`}
                    >
                      {stop.index}
                    </span>
                    <span className="text-xs font-medium text-white/55">{stop.channel}</span>
                  </div>

                  <h3 className="text-3xl font-extrabold tracking-[-0.025em] text-white">
                    {stop.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 min-h-[68px]">
                    {stop.summary}
                  </p>
                  <p className="mt-3 text-xs font-medium text-white/50">{stop.detailLine}</p>

                  <StopVignette index={idx} activeProgress={progress} />
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile / tablet vertical path (no pin lock) */}
        <div className="lg:hidden relative max-w-[680px] mx-auto px-5 w-full">
          <div aria-hidden="true" className="absolute left-[31px] top-2 bottom-2 w-[2px] bg-[#2F5BFF]" />
          <div className="space-y-12">
            {JOURNEY_STOPS.map((stop, idx) => (
              <article key={stop.id} className="relative pl-12">
                <div
                  aria-hidden="true"
                  className={`absolute left-[18px] top-1.5 w-3.5 h-3.5 border-2 ${
                    idx === JOURNEY_STOPS.length - 1
                      ? 'bg-[#2F5BFF] border-[#2F5BFF]'
                      : 'bg-black border-[#2F5BFF]'
                  }`}
                />
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="text-xs font-extrabold text-white underline decoration-[#2F5BFF] decoration-2 underline-offset-4 tabular-nums">
                    {stop.index} · {stop.channel}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold tracking-[-0.025em] text-white">
                  {stop.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{stop.summary}</p>
                <p className="mt-2 text-xs text-white/50">{stop.detailLine}</p>
                <StopVignette index={idx} activeProgress={1} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
