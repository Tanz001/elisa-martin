import { useMemo, useState } from 'react';
import { PLACEHOLDERS } from '../data/content';

interface CalculatorSectionProps {
  onBookCall: () => void;
}

const formatUSD = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

export function CalculatorSection({ onBookCall }: CalculatorSectionProps) {
  const [meetingsPerMonth, setMeetingsPerMonth] = useState(12);
  const [closeRate, setCloseRate] = useState(20);
  const [avgDealValue, setAvgDealValue] = useState(18000);

  const metrics = useMemo(() => {
    const pipeline = meetingsPerMonth * avgDealValue;
    const closedDeals = (meetingsPerMonth * closeRate) / 100;
    const monthlyRevenue = closedDeals * avgDealValue;
    const annualRevenue = monthlyRevenue * 12;
    return {
      pipeline,
      closedDeals,
      monthlyRevenue,
      annualRevenue,
    };
  }, [meetingsPerMonth, closeRate, avgDealValue]);

  return (
    <section
      id="calculator"
      className="relative bg-[#F5F6F8] text-black py-24 md:py-32 border-t border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Controls */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#3A3D42] mb-3">
              04. Meeting calculator
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-black text-balance">
              Run your own outbound math.
            </h2>
            <p className="mt-4 text-base text-[#3A3D42] max-w-[50ch] leading-relaxed">
              Adjust the sliders using your team’s current deal value and realistic close rate. Every number on the right is calculated purely from your inputs.
            </p>

            <div className="mt-10 space-y-9">
              {/* Slider 1: Target meetings */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="calc-meetings"
                    className="text-sm font-bold text-black"
                  >
                    Target meetings per month
                  </label>
                  <output
                    htmlFor="calc-meetings"
                    className="text-2xl font-extrabold tabular-nums text-black"
                  >
                    {meetingsPerMonth}
                  </output>
                </div>
                <input
                  id="calc-meetings"
                  type="range"
                  min={4}
                  max={50}
                  step={1}
                  value={meetingsPerMonth}
                  onChange={(e) => setMeetingsPerMonth(Number(e.target.value))}
                  className="rm-slider"
                />
                <div className="mt-2 flex justify-between text-xs text-[#3A3D42] tabular-nums">
                  <span>4 meetings</span>
                  <span>50 meetings</span>
                </div>
              </div>

              {/* Slider 2: Close rate */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="calc-close-rate"
                    className="text-sm font-bold text-black"
                  >
                    Close rate (meeting to customer)
                  </label>
                  <output
                    htmlFor="calc-close-rate"
                    className="text-2xl font-extrabold tabular-nums text-black"
                  >
                    {closeRate}%
                  </output>
                </div>
                <input
                  id="calc-close-rate"
                  type="range"
                  min={5}
                  max={50}
                  step={1}
                  value={closeRate}
                  onChange={(e) => setCloseRate(Number(e.target.value))}
                  className="rm-slider"
                />
                <div className="mt-2 flex justify-between text-xs text-[#3A3D42] tabular-nums">
                  <span>5%</span>
                  <span>50%</span>
                </div>
              </div>

              {/* Slider 3: Average deal value */}
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="calc-deal-value"
                    className="text-sm font-bold text-black"
                  >
                    Average deal value
                  </label>
                  <output
                    htmlFor="calc-deal-value"
                    className="text-2xl font-extrabold tabular-nums text-black"
                  >
                    {formatUSD(avgDealValue)}
                  </output>
                </div>
                <input
                  id="calc-deal-value"
                  type="range"
                  min={2500}
                  max={150000}
                  step={2500}
                  value={avgDealValue}
                  onChange={(e) => setAvgDealValue(Number(e.target.value))}
                  className="rm-slider"
                />
                <div className="mt-2 flex justify-between text-xs text-[#3A3D42] tabular-nums">
                  <span>$2,500</span>
                  <span>$150,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Output Ledger */}
          <div className="lg:col-span-6 bg-white border border-black/15 p-7 md:p-10">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-black/10">
              <div>
                <p className="text-xs font-semibold text-[#3A3D42]">
                  Estimate based on your inputs
                </p>
                <p className="text-sm text-[#3A3D42] mt-1">
                  {meetingsPerMonth} meetings × {formatUSD(avgDealValue)} deal value × {closeRate}% close rate
                </p>
              </div>
            </div>

            <div className="divide-y divide-black/10">
              <div className="py-7">
                <p className="text-xs font-semibold text-[#3A3D42] mb-1.5">
                  Estimated monthly pipeline
                </p>
                <p className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-none tabular-nums text-black">
                  {formatUSD(metrics.pipeline)}
                </p>
              </div>

              <div className="py-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-[#3A3D42] mb-1.5">
                    Estimated monthly revenue
                  </p>
                  <p className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] tabular-nums text-black">
                    {formatUSD(metrics.monthlyRevenue)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3A3D42] mb-1.5">
                    Projected deals closed / mo
                  </p>
                  <p className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] tabular-nums text-black">
                    {metrics.closedDeals.toFixed(1)}
                  </p>
                </div>
              </div>

              <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#3A3D42]">
                    Annualized estimate (12 months at pace)
                  </p>
                  <p className="text-2xl font-extrabold tabular-nums text-black mt-0.5">
                    {formatUSD(metrics.annualRevenue)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBookCall}
                  className="bg-[#2F5BFF] hover:bg-[#1F4BFF] text-white text-sm font-semibold px-6 py-3.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check fit on a call
                </button>
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-black/10 text-xs text-[#3A3D42] leading-relaxed">
              Disclaimer: This calculator produces an illustrative estimate based strictly on the numbers you select above. It does not guarantee meeting volume, close rate, or revenue. Rate per booked meeting is confirmed on your call: {PLACEHOLDERS.pricePerMeeting}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
