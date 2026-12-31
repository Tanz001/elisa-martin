import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative bg-[#F5F6F8] text-black py-24 md:py-32 section-clip-top-paper z-30"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-wide text-[#3A3D42] mb-3">
              07. Frequently asked
            </p>
            <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-black text-balance">
              Straight answers before we talk.
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#3A3D42] leading-relaxed max-w-[38ch]">
              No fine print or surprise retainers. Anything specific to your industry and ICP is agreed in writing before launch.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-black/15 divide-y divide-black/15">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 md:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="text-lg md:text-2xl font-extrabold tracking-[-0.02em] text-black group-hover:text-[#2F5BFF] transition-colors">
                      {item.question}
                    </span>
                    <span className="w-9 h-9 flex items-center justify-center border border-black/20 shrink-0 text-black group-hover:border-[#2F5BFF] group-hover:text-[#2F5BFF] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={`overflow-hidden transition-[opacity] duration-200 ${
                      isOpen ? 'pb-7 opacity-100 block' : 'hidden opacity-0'
                    }`}
                  >
                    <p className="text-base text-[#3A3D42] leading-relaxed max-w-[66ch]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
