import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../data/resortData';
import ResortImage from './ResortImage';

export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#183D32]/95 p-4 backdrop-blur-md md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F4F0E6]/25 text-[#F4F0E6] transition-colors hover:border-[#B89B70] hover:text-[#B89B70]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#F4F0E6]/20 bg-[#183D32]/60 text-[#F4F0E6] transition-colors hover:border-[#B89B70] hover:text-[#B89B70] md:left-7"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
          >
            <div className="max-h-[75vh] w-full overflow-hidden bg-[#252A25]">
              <ResortImage
                src={activeItem.image}
                alt={activeItem.title}
                loading="eager"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="mt-4 flex w-full items-center justify-between text-[#F4F0E6]">
              <div>
                <span className="block text-[10px] tracking-[0.26em] text-[#B89B70] uppercase">
                  {activeItem.category}
                </span>
                <p className="font-serif text-xl font-light tracking-wide">
                  {activeItem.title}
                </p>
              </div>
              <span className="text-xs tracking-[0.2em] text-[#F4F0E6]/60">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#F4F0E6]/20 bg-[#183D32]/60 text-[#F4F0E6] transition-colors hover:border-[#B89B70] hover:text-[#B89B70] md:right-7"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
