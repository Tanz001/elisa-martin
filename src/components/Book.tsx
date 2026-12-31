import React, { useMemo, useRef, useState } from 'react';
import { gsap, MOTION_OK, useMotion } from '../lib';
import { LINKS } from '../data/content';
import { Phone } from './Phone';
import type { Pose } from './phone3d';

const TIMES = ['9:00', '10:00', '11:30', '2:00', '3:30'];

function nextDays() {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < 5) {
    d.setDate(d.getDate() + 1);
    const holiday = (d.getMonth() === 0 && d.getDate() === 1) || (d.getMonth() === 11 && d.getDate() === 25);
    if (d.getDay() % 6 && !holiday) out.push(new Date(d));
  }
  return out;
}

export const Book: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const days = useMemo(nextDays, []);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [mail, setMail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const slim = window.innerWidth < 821;
  const pose = useRef<Pose>({ x: 0, y: slim ? 0.05 : -0.12, rx: 0.1, ry: 0.5, rz: Math.PI / 2, s: slim ? 0.95 : 0.95, ax: slim ? 0 : 0.52, ay: 1.2, tone: 0 });

  useMotion(root, (mm) => {
    mm.add(MOTION_OK, () => {
      gsap.from(pose.current, { y: 2.6, ease: 'power2.out', scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 10%', scrub: 0.6 } });
    });
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) return setError('Pick a time first.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.trim())) return setError('That email doesn’t look right. Try name@company.com.');
    // TODO: connect Elisa's real calendar link. This only simulates a booking.
    setError('');
    setDone(true);
  };
  const long = days[day].toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <section className="book" id="book" ref={root}>
      <Phone pose={pose.current} hang />
      <div className="wrap">
        <div className="form">
          <h2>{done ? <>That’s one <mark>booked</mark></> : 'Your turn to pick up'}</h2>
          {done ? (
            <div role="status">
              <p>{long} at {time}. On the live site, an invite would go to {mail.trim()}.</p>
              <button type="button" className="btn" onClick={() => { setDone(false); setTime(''); }}>Pick another time</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p>Fifteen minutes on your market, your offer and a price per meeting.</p>
              <div className="days" role="group" aria-label="Day">
                {days.map((d, i) => (
                  <button type="button" key={i} aria-pressed={day === i} onClick={() => setDay(i)}>
                    {d.toLocaleDateString('en-US', { weekday: 'short' })}<b>{d.getDate()}</b>
                  </button>
                ))}
              </div>
              <div className="times" role="group" aria-label="Time">
                {TIMES.map((t) => <button type="button" key={t} aria-pressed={time === t} onClick={() => { setTime(t); setError(''); }}>{t}</button>)}
              </div>
              <div className="send">
                <label className="sr-only" htmlFor="mail">Work email</label>
                <input id="mail" type="email" autoComplete="email" placeholder="Work email" value={mail} onChange={(e) => { setMail(e.target.value); setError(''); }} />
                <button type="submit" className="btn">Book it</button>
              </div>
              {error ? <p role="alert">{error}</p> : null}
            </form>
          )}
        </div>
      </div>
      <footer>
        <p>Concept page for Elisa Marten, designed by Tanzeel Qaiser. Not the official Revenue Mate site.</p>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">Elisa on LinkedIn</a>
      </footer>
    </section>
  );
};
