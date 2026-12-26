import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../data/resortData';

const SUITE_OPTIONS = [
  { id: 'classic', name: 'Classic', size: '32 m²' },
  { id: 'deluxe', name: 'Deluxe', size: '42 m²' },
  { id: 'junior', name: 'Junior Suite', size: '56 m²' },
  { id: 'signature', name: 'Signature Suite', size: '78 m²' },
];

function ReservationModalContent({ initialVilla, onClose }) {
  const [formState, setFormState] = useState({
    villa: initialVilla || 'Signature Suite',
    checkIn: '',
    checkOut: '',
    guests: '2 Guests',
    name: '',
    email: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A25]/75 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Reservation Enquiry"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-[#F4F0E6] p-7 text-[#252A25] sm:p-11"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation enquiry"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center text-[#252A25]/70 transition-colors hover:bg-[#183D32] hover:text-[#F4F0E6]"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {!submitted ? (
          <>
            <p className="text-[10px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
              Private Concierge
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#183D32] sm:text-4xl">
              RESERVE YOUR STAY
            </h3>
            <p className="mt-2 font-sans text-xs leading-relaxed font-light text-[#252A25]/70">
              Share your preferred dates and sanctuary. This is a frontend
              portfolio demonstration—no real booking or payment is processed.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-villa"
                    className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                  >
                    Preferred Sanctuary
                  </label>
                  <select
                    id="res-villa"
                    value={formState.villa}
                    onChange={(e) =>
                      setFormState({ ...formState, villa: e.target.value })
                    }
                    className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] focus:border-[#183D32] focus:outline-none"
                  >
                    {SUITE_OPTIONS.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} ({v.size})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                  >
                    Guests
                  </label>
                  <select
                    id="res-guests"
                    value={formState.guests}
                    onChange={(e) =>
                      setFormState({ ...formState, guests: e.target.value })
                    }
                    className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] focus:border-[#183D32] focus:outline-none"
                  >
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                    <option>5–6 Guests</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-checkin"
                    className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                  >
                    Arrival Date
                  </label>
                  <input
                    id="res-checkin"
                    type="date"
                    required
                    value={formState.checkIn}
                    onChange={(e) =>
                      setFormState({ ...formState, checkIn: e.target.value })
                    }
                    className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] focus:border-[#183D32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-checkout"
                    className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                  >
                    Departure Date
                  </label>
                  <input
                    id="res-checkout"
                    type="date"
                    required
                    value={formState.checkOut}
                    onChange={(e) =>
                      setFormState({ ...formState, checkOut: e.target.value })
                    }
                    className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] focus:border-[#183D32] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] placeholder:text-[#252A25]/40 focus:border-[#183D32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] placeholder:text-[#252A25]/40 focus:border-[#183D32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-[10px] font-medium tracking-[0.2em] text-[#252A25]/70 uppercase"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  placeholder="Airport transfers, dietary preferences, or sunset celebration..."
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState({ ...formState, notes: e.target.value })
                  }
                  className="mt-2 w-full border border-[#252A25]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252A25] placeholder:text-[#252A25]/40 focus:border-[#183D32] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full cursor-pointer bg-[#183D32] py-3.5 text-[11px] font-medium tracking-[0.24em] text-[#F4F0E6] uppercase transition-colors hover:bg-[#252A25]"
                >
                  Submit Stay Enquiry
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-10 text-center">
            <CheckCircle2
              className="mx-auto h-12 w-12 text-[#183D32]"
              strokeWidth={1.25}
            />
            <p className="mt-5 text-[10px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
              Enquiry Preview Received
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#183D32]">
              THANK YOU, {formState.name || 'GUEST'}.
            </h3>
            <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed font-light text-[#252A25]/80">
              Your demonstration enquiry for{' '}
              <span className="font-medium text-[#183D32]">
                {formState.villa}
              </span>{' '}
              ({formState.guests}) has been previewed. Please note this is a
              frontend portfolio showcase and no real reservation has been made.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 cursor-pointer border border-[#183D32] px-8 py-3 text-[11px] font-medium tracking-[0.2em] text-[#183D32] uppercase transition-colors hover:bg-[#183D32] hover:text-[#F4F0E6]"
            >
              Return to Aurelle
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function ReservationModal({
  isOpen,
  initialVilla = '',
  onClose,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <ReservationModalContent
          key={initialVilla || 'default'}
          initialVilla={initialVilla}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
