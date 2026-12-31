import React, { useRef, useState } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useMotion } from '../lib';

const HITS = [2, 6, 9, 11, 13, 17, 18];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const Pay: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [per, setPer] = useState(false);
  const [v, setV] = useState([10, 20, 15000]);
  const won = (v[0] * v[1]) / 100;
  const num = useRef<HTMLParagraphElement>(null);
  const shown = useRef({ n: won * v[2] });

  useMotion(root, (mm) => {
    mm.add(MOTION_OK, () => {
      // Shows the difference once by itself; the buttons take over from there
      ScrollTrigger.create({ trigger: '.month', start: 'top 45%', once: true, onEnter: () => setPer(true) });
      gsap.from('.month i', { scale: 0, duration: 0.5, ease: 'back.out(1.6)', stagger: { each: 0.03, from: 'start' }, scrollTrigger: { trigger: '.month', start: 'top 85%' } });
    });
  });

  const set = (i: number, n: number) => {
    const next = v.map((x, k) => (k === i ? n : x));
    setV(next);
    const to = (next[0] * next[1] * next[2]) / 100;
    gsap.to(shown.current, {
      n: to, duration: 0.5, overwrite: true,
      onUpdate: () => { if (num.current) num.current.textContent = usd.format(shown.current.n); },
    });
  };

  const DIALS: [string, number, number, number, (n: number) => string][] = [
    ['Meetings a month', 2, 40, 1, String],
    ['Of those, how many become clients', 5, 60, 5, (n) => `${n}%`],
    ['What a client is worth', 1000, 100000, 1000, (n) => usd.format(n)],
  ];

  return (
    <section ref={root} id="pay">
      <div className="pay wrap">
        <div>
          <h2>Pay for meetings, not for months</h2>
          <p>A retainer bills you for the whole month, whoever picks up. Here you pay only for the days that end in a meeting.</p>
          <div className="switch" role="group" aria-label="Compare how you pay">
            <button type="button" aria-pressed={!per} onClick={() => setPer(false)}>Retainer</button>
            <button type="button" aria-pressed={per} onClick={() => setPer(true)}>Per meeting</button>
          </div>
          <p className="bill" aria-live="polite">{per ? <>You pay for <mark>7 meetings</mark></> : <>You pay for all 20 working days</>}</p>
          <small>Example month. The price per meeting is agreed on the first call.</small>
        </div>
        <div className={`month ${per ? 'per' : ''}`} aria-hidden="true">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => <b key={d}>{d}</b>)}
          {Array.from({ length: 20 }, (_, i) => <i key={i} className={HITS.includes(i) ? 'hit' : ''} style={{ '--d': `${i * 28}ms` } as React.CSSProperties}><span>{i + 1}</span></i>)}
        </div>
      </div>

      <div className="math">
        <div className="wrap">
          <h2>What would that be worth to you?</h2>
          <div className="dials">
            {DIALS.map(([label, min, max, step, fmt], i) => (
              <label key={label}>
                <span>{label}</span><output>{fmt(v[i])}</output>
                <input type="range" min={min} max={max} step={step} value={v[i]} style={{ '--v': `${((v[i] - min) / (max - min)) * 100}%` } as React.CSSProperties} onChange={(e) => set(i, Number(e.target.value))} />
              </label>
            ))}
          </div>
          <p className="sum" ref={num}>{usd.format(shown.current.n)}</p>
          <p className="note">in new business a month, from about {won < 1 ? 'one client every few months' : `${Number(won.toFixed(1))} new ${won === 1 ? 'client' : 'clients'}`}. This is your own math, not a promise.</p>
        </div>
      </div>
    </section>
  );
};
