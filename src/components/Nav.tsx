import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV } from '../data/content';

export const Nav: React.FC<{ go: (id: string) => void }> = ({ go }) => {
  const [open, setOpen] = useState(false);
  const to = (id: string) => { setOpen(false); go(id); };
  return (
    <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button type="button" className="logo" onClick={() => to('top')}>Revenue <mark>Mate</mark></button>
      <div className="links" id="links">{NAV.map(([id, t]) => <button type="button" key={id} onClick={() => to(id)}>{t}</button>)}</div>
      <button type="button" className="btn" onClick={() => to('book')}>Book a call</button>
      <button type="button" className="burger" aria-expanded={open} aria-controls="links" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
  );
};
