import React, { useRef } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { gsap, MOTION_OK, useMotion } from '../lib';
import { FAQ, LINKS } from '../data/content';
import portrait from '../assets/images/elisa.png';

const STORY = 'Elisa Marten spent years preparing for a career in healthcare, then moved into sales. Picking up the phone was hard at first, so she hired a coach and kept dialing. She found her first client while still working full time. Now she runs Revenue Mate from Chicago.';

export const Elisa: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useMotion(root, (mm) => {
    mm.add(MOTION_OK, () => {
      gsap.fromTo('.tale span', { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.tale', start: 'top 78%', end: 'bottom 48%', scrub: 0.4 } });
      gsap.from('.face', { scale: 0.6, rotate: -12, ease: 'power2.out', scrollTrigger: { trigger: '.elisa', start: 'top 85%', end: 'top 25%', scrub: 0.5 } });
    });
  });
  return (
    <div ref={root}>
      <section className="elisa wrap" id="elisa">
        <div className="side">
          <div className="face"><img src={portrait} width={226} height={226} alt="Elisa Marten, smiling" /></div>
          <p><b>Elisa Marten</b><br />Founder, Revenue Mate</p>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={17} /></a>
          <a href={LINKS.podcast} target="_blank" rel="noopener noreferrer">Hear her tell it<ArrowUpRight size={17} /></a>
        </div>
        <div>
          <h2>Cold calls made her nervous too</h2>
          <p className="tale">{STORY.split(' ').map((w, i) => <React.Fragment key={i}><span>{w}</span>{' '}</React.Fragment>)}</p>
        </div>
      </section>
      <section className="faq wrap">
        <h2>Before you ask</h2>
        <div>
          {FAQ.map(([q, a]) => (
            <details key={q} name="faq"><summary>{q}<Plus size={22} aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
    </div>
  );
};
