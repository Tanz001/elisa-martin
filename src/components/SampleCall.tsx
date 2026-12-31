import React, { useEffect, useRef, useState } from 'react';
import { Phone as PhoneIcon, PhoneOff, RotateCcw } from 'lucide-react';
import { CALL } from '../data/content';

interface Line { who: 'Sam' | 'Jordan'; text: string }

export const SampleCall: React.FC = () => {
  const [on, setOn] = useState(false);
  const [beat, setBeat] = useState('start');
  const [log, setLog] = useState<Line[]>([]);
  const [shown, setShown] = useState(0);
  const [secs, setSecs] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const now = CALL[beat];
  const talking = on && shown < now.say.length;
  const ended = on && !talking && now.end;

  useEffect(() => {
    if (!on) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(now.say.length);
      return;
    }
    setShown(0);
    const id = window.setInterval(() => setShown((n) => Math.min(now.say.length, n + 2)), 45);
    return () => clearInterval(id);
  }, [on, beat, now.say.length]);

  useEffect(() => {
    if (!on || ended) return;
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [on, ended]);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [shown, log]);

  const answer = () => { setLog([]); setBeat('start'); setSecs(0); setShown(0); setOn(true); };
  const reply = (text: string, next: string) => {
    setLog((l) => [...l, { who: 'Sam', text: now.say }, { who: 'Jordan', text }]);
    setShown(0);
    setBeat(next);
  };

  return (
    <section className="play wrap" id="call">
      <div className="pitch">
        <h2>Try to hang up on us</h2>
        <p>You’re Jordan, a head of sales, and your phone is ringing. Be as difficult as you like.</p>
        <small>Sample script, written for this concept page.</small>
      </div>

      <div className={`set ${talking ? 'talk' : ''} ${ended ? now.end : ''}`}>
        <header>
          <div><b>Sam, Revenue Mate</b><span>{!on ? 'Incoming call' : ended ? 'Call ended' : 'On the line'}</span></div>
          <time>{String(Math.floor(secs / 60))}:{String(secs % 60).padStart(2, '0')}</time>
        </header>
        <div className="wave" aria-hidden="true">
          {Array.from({ length: 44 }, (_, i) => <i key={i} style={{ '--h': 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43)), animationDelay: `${-((i * 137) % 900)}ms` } as React.CSSProperties} />)}
        </div>

        {!on ? (
          <div className="ring">
            <button type="button" onClick={answer} className="btn"><PhoneIcon size={20} />Answer</button>
          </div>
        ) : (
          <>
            <div className="log" ref={box} data-lenis-prevent>
              {log.map((l, i) => <p key={i} className={l.who === 'Jordan' ? 'you' : ''}>{l.text}</p>)}
              <p aria-hidden="true">{now.say.slice(0, shown)}{talking ? <span className="caret" /> : null}</p>
              <p className="sr-only" role="status">{now.say}</p>
            </div>
            <div className="says">
              {ended ? (
                <>
                  <p className="verdict">{now.end === 'booked' ? 'Meeting booked. This is what you pay for.' : 'No meeting, so there’s nothing to pay.'}</p>
                  <button type="button" onClick={answer}><RotateCcw size={18} />Take the call again</button>
                </>
              ) : (
                now.replies?.map(([t, next]) => <button type="button" key={t} disabled={talking} onClick={() => reply(t, next)}>{t}</button>)
              )}
              {!ended && !now.end ? <button type="button" className="hang" disabled={talking} onClick={() => reply('(Hangs up)', 'pass')}><PhoneOff size={18} />Hang up</button> : null}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
