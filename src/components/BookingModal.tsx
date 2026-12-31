import { useEffect, useState } from 'react';
import { X, Check, Calendar } from 'lucide-react';
import { PLACEHOLDERS } from '../data/content';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid work email.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[520px] bg-black text-white border border-white/25 p-7 md:p-9 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:border-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-white/75 mb-3">
          <Calendar className="w-4 h-4 text-[#2F5BFF]" aria-hidden="true" />
          <span>Intro call · Revenue Mate</span>
        </div>

        <h2
          id="booking-modal-title"
          className="text-2xl md:text-3xl font-extrabold tracking-[-0.025em] pr-10"
        >
          Book a call with Elisa
        </h2>

        {!submitted ? (
          <>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              Direct scheduling calendar: <span className="text-white font-semibold">{PLACEHOLDERS.bookingLink}</span>. You can also preview the quick request form below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="book-name" className="block text-xs font-semibold text-white/80 mb-1.5">
                  Full name
                </label>
                <input
                  id="book-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Rivera"
                  className="w-full bg-[#111215] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#2F5BFF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="book-email" className="block text-xs font-semibold text-white/80 mb-1.5">
                  Work email
                </label>
                <input
                  id="book-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-[#111215] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#2F5BFF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="book-company" className="block text-xs font-semibold text-white/80 mb-1.5">
                  Company (optional)
                </label>
                <input
                  id="book-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name"
                  className="w-full bg-[#111215] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#2F5BFF] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#FF8A80] font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#2F5BFF] hover:bg-[#1F4BFF] text-white text-sm font-semibold py-3.5 transition-colors cursor-pointer"
              >
                Request intro call
              </button>
              <p className="text-[11px] text-white/45">
                Preview state only — no backend connected. Replace with your live {PLACEHOLDERS.bookingLink} embed or URL.
              </p>
            </form>
          </>
        ) : (
          <div className="mt-6 border border-[#2F5BFF] bg-[#2F5BFF]/10 p-6">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <Check className="w-5 h-5 text-[#2F5BFF]" aria-hidden="true" />
              <span>Preview request captured</span>
            </div>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              Thanks, {name}. In production, this step routes directly to {PLACEHOLDERS.bookingLink} and notifies {PLACEHOLDERS.contactEmail}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 bg-white text-black text-sm font-semibold px-5 py-2.5 hover:bg-[#F5F6F8] cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
