import { useRef, useState } from 'react';
import { PhoneCall, Linkedin, ArrowLeftRight } from 'lucide-react';

export function ChannelsSplitSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);

  const clampPct = (val: number) => Math.max(20, Math.min(80, val));

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(clampPct(raw));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPct((v) => clampPct(v - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPct((v) => clampPct(v + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPct(20);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPct(80);
    }
  };

  // Diagonal slant offset (+/- 6%)
  const topX = Math.min(92, splitPct + 6);
  const botX = Math.max(8, splitPct - 6);

  return (
    <section
      id="channels"
      className="relative bg-[#F5F6F8] text-black py-24 md:py-32 section-clip-top-paper z-30"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#3A3D42] mb-3">
              03. Two channels, one system
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-black text-balance">
              Drag the divider. See how both channels feed each other.
            </h2>
          </div>
          <p className="text-sm text-[#3A3D42] max-w-[38ch] shrink-0">
            Use pointer drag or Left / Right arrow keys to compare cold calling and LinkedIn side by side.
          </p>
        </div>

        {/* Interactive diagonal split stage */}
        <div
          ref={containerRef}
          className="relative w-full min-h-[540px] md:min-h-[500px] border border-black/15 overflow-hidden select-none bg-white"
        >
          {/* Base Layer (Right): LinkedIn side on crisp white paper */}
          <div className="absolute inset-0 bg-white text-black flex flex-col justify-between p-7 md:p-12 items-end text-right">
            <div className="max-w-[380px] ml-auto">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3A3D42] mb-3">
                <span>LinkedIn channel</span>
                <Linkedin className="w-4 h-4 text-[#2F5BFF]" aria-hidden="true" />
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-[-0.025em]">
                Builds familiarity before the ring
              </h3>
              <p className="mt-3 text-sm text-[#3A3D42] leading-relaxed">
                Prospects recognize your name and offer before picking up the phone, turning cold interruptions into warm callbacks.
              </p>
            </div>

            {/* LinkedIn message vignette */}
            <div className="w-full max-w-[360px] ml-auto border border-black/15 bg-[#F5F6F8] p-5 text-left mt-8">
              <div className="flex items-center justify-between text-xs text-[#3A3D42] pb-3 border-b border-black/10">
                <span className="font-semibold text-black">Connection accepted</span>
                <span>Sample thread</span>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="bg-white border border-black/10 p-3 text-black">
                  “Appreciate connecting. Left a brief note on your line earlier regarding outbound ramp — worth a quick 15 minutes next week?”
                </div>
                <div className="bg-black text-white p-3 ml-8">
                  “Got your voicemail actually. Send over a couple times Thursday.”
                </div>
              </div>
            </div>
          </div>

          {/* Clipped Overlay Layer (Left): Cold Calling side on pure black */}
          <div
            className="absolute inset-0 bg-black text-white flex flex-col justify-between p-7 md:p-12 pointer-events-none"
            style={{
              clipPath: `polygon(0 0, ${topX}% 0, ${botX}% 100%, 0 100%)`,
            }}
          >
            <div className="max-w-[380px]">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/65 mb-3">
                <PhoneCall className="w-4 h-4 text-[#2F5BFF]" aria-hidden="true" />
                <span>Cold calling channel</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-[-0.025em]">
                Converts familiarity into booked time
              </h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                Live conversations cut through silent inboxes. Real objections are handled in the moment, not lost across a three-week email drip.
              </p>
            </div>

            {/* Cold call waveform card */}
            <div className="w-full max-w-[360px] border border-white/15 bg-[#111215] p-5 mt-8">
              <div className="flex items-center justify-between text-xs text-white/60 pb-3 border-b border-white/10">
                <span className="font-semibold text-white">Direct dial connected</span>
                <span className="tabular-nums">Illustrative call</span>
              </div>
              <svg viewBox="0 0 320 56" className="w-full h-12 my-3" aria-hidden="true">
                <path
                  d="M0 28 L20 28 L30 14 L42 42 L54 18 L66 38 L78 24 L90 32 L106 8 L118 48 L130 22 L144 34 L160 12 L174 44 L190 26 L206 30 L220 18 L234 40 L248 24 L264 32 L280 28 L320 28"
                  fill="none"
                  stroke="#2F5BFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-sm text-white/85">
                “Hey, thanks for connecting on LinkedIn yesterday — caught you for 30 seconds to see if pipeline consistency is a priority this quarter?”
              </p>
            </div>
          </div>

          {/* Crisp Cobalt diagonal divider seam */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
          >
            <line
              x1={topX}
              y1="0"
              x2={botX}
              y2="100"
              stroke="#2F5BFF"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Accessible draggable divider handle */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Adjust split comparison between Cold Calling and LinkedIn channels"
            aria-valuemin={20}
            aria-valuemax={80}
            aria-valuenow={Math.round(splitPct)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            style={{ left: `${splitPct}%` }}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-[#2F5BFF] hover:bg-[#1F4BFF] text-white flex items-center justify-center cursor-ew-resize border-2 border-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Where they meet strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-black/15">
          <div>
            <p className="text-xs font-bold text-black underline decoration-[#2F5BFF] decoration-2 underline-offset-4 mb-2">
              Where they meet
            </p>
            <h3 className="text-lg font-extrabold tracking-tight text-black">
              One prospect record, zero disjointed outreach
            </h3>
          </div>
          <p className="text-sm text-[#3A3D42] leading-relaxed">
            Every LinkedIn profile view, connection note, and call outcome sits inside the same outbound sequence. No awkward cold script repeating what you already messaged.
          </p>
          <p className="text-sm text-[#3A3D42] leading-relaxed">
            When a call lands voicemail, LinkedIn picks up the thread. When a prospect accepts on LinkedIn, the phone books the meeting.
          </p>
        </div>
      </div>
    </section>
  );
}
