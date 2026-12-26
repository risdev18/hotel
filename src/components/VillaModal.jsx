import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Maximize, Users, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../data/resortData';
import ResortImage from './ResortImage';

export default function VillaModal({ villa, onClose, onReserve }) {
  useEffect(() => {
    if (!villa) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [villa, onClose]);

  return (
    <AnimatePresence>
      {villa && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A25]/75 p-4 backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={villa.name}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#F4F0E6] text-[#252A25]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close villa details"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center bg-[#F4F0E6]/90 text-[#252A25] transition-colors hover:bg-[#183D32] hover:text-[#F4F0E6]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#183D32]/10 md:col-span-6 md:aspect-auto md:min-h-[460px]">
                <ResortImage
                  src={villa.image}
                  alt={villa.name}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 md:col-span-6">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.28em] text-[#B89B70] uppercase">
                    {villa.tagline}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-light text-[#183D32] sm:text-4xl">
                    {villa.name}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-6 border-y border-[#252A25]/12 py-3.5 text-xs tracking-wider text-[#252A25]/80 uppercase">
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#B89B70]" strokeWidth={1.5} />
                      {villa.capacity}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Maximize className="h-4 w-4 text-[#B89B70]" strokeWidth={1.5} />
                      {villa.size}
                    </span>
                  </div>

                  <p className="mt-5 font-sans text-sm leading-relaxed font-light text-[#252A25]/85">
                    {villa.fullDescription}
                  </p>

                  <div className="mt-6">
                    <p className="text-[10px] font-medium tracking-[0.24em] text-[#183D32] uppercase">
                      Sanctuary Inclusions
                    </p>
                    <ul className="mt-3 space-y-2">
                      {villa.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-start gap-2.5 text-xs leading-relaxed font-light text-[#252A25]/80"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89B70]"
                            strokeWidth={1.75}
                          />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#252A25]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#252A25]/55 uppercase">
                      Indicative Tariff
                    </span>
                    <span className="font-serif text-2xl font-medium text-[#183D32]">
                      {villa.pricePerNight}
                      <span className="font-sans text-xs font-light text-[#252A25]/60">
                        {' '}
                        / night
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onReserve(villa.name)}
                    className="cursor-pointer bg-[#183D32] px-6 py-3 text-[11px] font-medium tracking-[0.2em] text-[#F4F0E6] uppercase transition-colors hover:bg-[#252A25]"
                  >
                    Reserve This Villa
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
