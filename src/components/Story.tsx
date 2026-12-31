import React, { useRef } from 'react';
import { Check, X } from 'lucide-react';
import { gsap, MOTION_OK, ScrollTrigger, useMotion } from '../lib';
import { LIST } from '../data/content';
import { Phone } from './Phone';
import type { Pose } from './phone3d';

type Key = Partial<Pose>;
const wideHero: Pose = { x: 0.52, y: -0.02, rx: -0.75, ry: -0.42, rz: 0.62, s: 1.12, ax: 1.25, ay: 1.3, tone: 0 };
const wideKeys: Key[] = [
  { x: -0.5, y: 0.02, rx: -0.35, ry: 0.55, rz: -0.35, s: 0.86, ax: -0.1, ay: 1.35 },
  { x: 0.5, y: 0, rx: -0.45, ry: -0.75, rz: 1.0, s: 0.95, ax: 1.2, ay: 1.2 },
  { x: -0.42, y: 0, rx: -1.15, ry: 0.2, rz: -0.75, s: 1.22, ax: -1.1, ay: -1.5, tone: 1 },
  { x: 0.48, y: 0.02, rx: -0.2, ry: -0.2, rz: 0, s: 1, ax: 1.25, ay: 1.2, tone: 0 },
];
const slimHero: Pose = { x: 0.16, y: 0.5, rx: -0.8, ry: -0.35, rz: 0.42, s: 0.82, ax: 1.5, ay: 1.3, tone: 0 };
const slimKeys: Key[] = [
  { x: 0.12, y: 0.66, rx: -0.35, ry: 0.5, rz: -0.12, s: 0.62, ax: -1.3, ay: 1.35 },
  { x: 0.05, y: 0.44, rx: -0.5, ry: -0.5, rz: 0.5, s: 0.95, ax: 1.4, ay: 1.2 },
  { x: 0, y: 0.24, rx: -1.15, ry: 0.2, rz: -0.75, s: 1.35, ax: -1.6, ay: 0.9, tone: 1 },
  { x: 0, y: 0.46, rx: -0.2, ry: -0.15, rz: 0, s: 0.95, ax: 1.5, ay: 1.2, tone: 0 },
];
const GROUNDS = [
  ['#ffd60a', '#0b0b0d'],
  ['#ffffff', '#0b0b0d'],
  ['#e9e8ee', '#0b0b0d'],
  ['#0b0b0d', '#ffffff'],
  ['#ffd60a', '#0b0b0d'],
];

export const Story: React.FC<{ go: (id: string) => void }> = ({ go }) => {
  const root = useRef<HTMLDivElement>(null);
  const slim = window.innerWidth < 821;
  const pose = useRef<Pose>({ ...(slim ? slimHero : wideHero) });

  useMotion(root, (mm) => {
    mm.add(MOTION_OK, () => {
      const steps = gsap.utils.toArray<HTMLElement>('.step');
      gsap.from('.hero h1 .ln > span', { yPercent: 115, duration: 1.1, stagger: 0.09, ease: 'power4.out', delay: 0.1 });
      gsap.from('.hero mark', { '--w': 0, duration: 0.7, ease: 'power3.inOut', delay: 1 });
      gsap.from('.hero .under > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.7 });

      // The scroll position alone decides pose and colours, so any jump lands right.
      const keys: Pose[] = [slim ? slimHero : wideHero];
      (slim ? slimKeys : wideKeys).forEach((k, i) => keys.push({ ...keys[i], ...k }));
      const intro = { v: 1 };
      gsap.to(intro, { v: 0, duration: 1.8, ease: 'power3.out', delay: 0.15 });
      const ease = gsap.parseEase('sine.inOut');
      const track = steps.map((el) => ScrollTrigger.create({ trigger: el, start: 'top 95%', end: 'top 15%' }));
      const ground = steps.map((el) => ScrollTrigger.create({ trigger: el, start: 'top 70%', end: 'top 40%' }));
      let shade = -1;
      const tick = () => {
        const at = track.reduce((n, t) => n + t.progress, 0);
        const i = Math.min(keys.length - 2, Math.floor(at)), f = ease(at - i);
        const a = keys[i], b = keys[i + 1], p = pose.current;
        const k = 1 - Math.exp(-gsap.ticker.deltaRatio(60) * 0.11);
        (Object.keys(a) as (keyof Pose)[]).forEach((n) => {
          const goal = a[n] + (b[n] - a[n]) * f + (n === 'y' ? intro.v * 2.2 : n === 'rz' ? -intro.v * 1.4 : 0);
          p[n] = intro.v > 0.001 && at === 0 ? goal : p[n] + (goal - p[n]) * k;
        });
        const g = ground.reduce((n, t) => n + t.progress, 0);
        if (g !== shade) {
          shade = g;
          const j = Math.min(GROUNDS.length - 2, Math.floor(g));
          root.current?.style.setProperty('--bg', gsap.utils.interpolate(GROUNDS[j][0], GROUNDS[j + 1][0], g - j));
          root.current?.style.setProperty('--fg', gsap.utils.interpolate(GROUNDS[j][1], GROUNDS[j + 1][1], g - j));
        }
      };
      gsap.ticker.add(tick);

      steps.forEach((el) => {
        gsap.from(el.querySelectorAll('.rise'), { y: 60, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 60%', end: 'top 12%', scrub: 0.5 } });
      });
      gsap.to('.rows li', { '--x': 1, stagger: 0.25, scrollTrigger: { trigger: '.rows', start: 'top 85%', end: 'top 50%', scrub: 0.5 } });
      gsap.from('.slot-hit', { scale: 0, rotate: -14, ease: 'back.out(2)', duration: 0.6, scrollTrigger: { trigger: '.week', start: 'top 82%', toggleActions: 'play none none reverse' } });
      return () => gsap.ticker.remove(tick);
    });
    // Without motion, each step simply sits on its own ground
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.rows li', { '--x': 1 });
    });
  });

  return (
    <div className="story" ref={root}>
      <div className="track"><div className="stage"><Phone pose={pose.current} /></div></div>

      <section className="hero wrap" id="top">
        <h1>
          <span className="ln"><span>You pay</span></span>
          <span className="ln"><span>when the</span></span>
          <span className="ln"><span>meeting</span></span>
          <span className="ln"><span>is <mark>booked</mark></span></span>
        </h1>
        <div className="under">
          <p>Revenue Mate runs cold calling and LinkedIn for B2B teams, on a performance basis.</p>
          <div className="acts">
            <button type="button" className="btn" onClick={() => go('book')}>Book a call</button>
            <button type="button" className="btn line" onClick={() => go('call')}>Hear a sample call</button>
          </div>
        </div>
      </section>

      <section className="step right wrap" id="how">
        <div>
          <h2 className="rise">First, the right names</h2>
          <p className="rise">Every campaign starts with a short list of people who can say yes. Everyone else comes off it.</p>
          <ul className="rows rise">
            {LIST.map(([who, where, keep]) => (
              <li key={who} className={keep ? 'keep' : 'drop'}>
                <b>{who}</b><span>{where}</span>
                <i>{keep ? <Check size={18} aria-label="On the list" /> : <X size={18} aria-label="Off the list" />}</i>
              </li>
            ))}
          </ul>
          <small className="rise">Example list</small>
        </div>
      </section>

      <section className="step wrap">
        <div>
          <h2 className="rise">Then a hello on LinkedIn</h2>
          <p className="rise">A profile visit and a short note, so your name is familiar before the phone rings.</p>
          <div className="chat">
            <p className="rise">Hi Jordan, I saw you’re hiring three reps this quarter. I work with sales teams at that stage. Open to connecting?</p>
            <p className="rise me">Sure, happy to connect.</p>
          </div>
          <small className="rise">Example message</small>
        </div>
      </section>

      <section className="step right wrap">
        <div>
          <h2 className="rise huge">Then we call</h2>
          <p className="rise">A real person, a direct number and a reason for calling. The script is a guide, so it still sounds like a conversation.</p>
        </div>
      </section>

      <section className="step wrap">
        <div>
          <h2 className="rise">And it lands in your calendar</h2>
          <p className="rise">Your team gets the invite and the notes from the call. This is the moment you pay for.</p>
          <div className="week rise" aria-label="Example week with one booked meeting">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
              <div key={d}>
                <b>{d}</b><i /><i />
                {d === 'Thu' ? <span className="slot-hit">10:00<br />Jordan</span> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
