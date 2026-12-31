import { useState } from 'react';
import { ASSETS, PLACEHOLDERS } from '../data/content';
import { HighlightBlock } from './HighlightBlock';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative bg-[#F5F6F8] text-black py-24 md:py-32 border-t border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Large editorial portrait */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#D8DCE3] overflow-hidden aspect-[3/4]">
              {!imgError ? (
                <img
                  src={ASSETS.aboutPortrait}
                  alt="Elisa Marten in a Chicago loft office, editorial portrait placeholder"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top grayscale contrast-[1.06]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#E4E7EC]">
                  <span className="text-3xl font-extrabold text-black">Elisa Marten</span>
                  <span className="mt-2 text-xs text-[#3A3D42]">{PLACEHOLDERS.portraitTag}</span>
                </div>
              )}
            </div>
            <p className="mt-3 flex items-center justify-between text-xs text-[#3A3D42]">
              <span>Chicago, IL · Revenue Mate</span>
              <span>{PLACEHOLDERS.portraitTag}</span>
            </p>
          </div>

          {/* First-person editorial story */}
          <div className="lg:col-span-7 max-w-[60ch]">
            <p className="text-xs font-semibold tracking-wide text-[#3A3D42] mb-4">
              05. About Elisa
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-black text-balance">
              Built around{' '}
              <HighlightBlock variant="black" initialScale={0}>
                real conversations,
              </HighlightBlock>{' '}
              not vanity activity reports.
            </h2>

            <div className="mt-8 space-y-5 text-base md:text-lg text-[#3A3D42] leading-relaxed">
              <p>
                I started Revenue Mate in Chicago after watching too many B2B founders pay heavy monthly retainers for spreadsheets full of opens, dials, and clicks — without qualified buyers showing up on their calendar.
              </p>
              <p>
                Outbound still works when it sounds like a sharp human who understands your buyer’s week. We pair disciplined cold calling with focused LinkedIn outreach so prospects already recognize the name before the call happens.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-black/15">
              <p className="text-sm font-bold text-black">How I work with clients</p>
              <p className="mt-2 text-base text-[#3A3D42] leading-relaxed">
                You work directly with me on your buyer definition, messaging angle, and qualification rules — and we stay accountable to the only metric that pays off: a qualified meeting booked on your calendar.
              </p>
              <p className="mt-5 text-xs font-medium text-[#3A3D42] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Elisa Marten</span>
                <span aria-hidden="true">·</span>
                <span>Founder, Revenue Mate</span>
                <span aria-hidden="true">·</span>
                <span>Chicago</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
