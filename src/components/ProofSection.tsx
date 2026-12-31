import { PROOF_ITEMS } from '../data/content';

export function ProofSection() {
  return (
    <section
      id="proof"
      className="relative bg-black text-white py-24 md:py-32 section-clip-top-dark z-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold tracking-wide text-white/60 mb-3">
              06. Proof &amp; client words
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white text-balance">
              Real results belong here — never invented ones.
            </h2>
          </div>
          <p className="text-sm text-white/60 max-w-[36ch]">
            Placeholder slots reserved for approved client quotes and verified outcomes.
          </p>
        </div>

        {/* Large typographic quote bands with architectural hairline dividers */}
        <div className="divide-y divide-white/15">
          {PROOF_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-3 flex flex-col gap-2">
                <span className="text-xs font-semibold text-white/45 tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
                  {item.resultTag}
                </p>
                <p className="text-xs text-white/50">{item.context}</p>
              </div>

              <div className="lg:col-span-9">
                <blockquote className="text-[clamp(1.35rem,2.6vw,2.35rem)] font-bold leading-[1.22] tracking-[-0.025em] text-white/90 text-balance">
                  “{item.quote}”
                </blockquote>
                <p className="mt-6 text-sm font-semibold text-white/60">
                  {item.attribution}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
