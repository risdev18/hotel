import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { RESORT_IMAGES, EDITORIAL_EASE } from '../data/resortData';

export default function Hero({ onReserveClick }) {
  const scrollToAbout = () => {
    const aboutEl = document.querySelector('#about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#183D32]"
    >
      {/* Slow Zoom Background Photography */}
      <motion.div
        initial={{ scale: 1.0 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 20, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={RESORT_IMAGES.hero}
          alt="Aurelle luxury tropical infinity pool overlooking turquoise ocean"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Refined Editorial Scrim for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#252A25]/55 via-[#252A25]/35 to-[#183D32]/75" />

      {/* Center Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-16 text-center text-[#FFFFFF]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EDITORIAL_EASE }}
          className="mb-5 text-[11px] font-medium tracking-[0.35em] text-[#F4F0E6]/90 uppercase"
        >
          Private Tropical Sanctuary
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.3, ease: EDITORIAL_EASE }}
          className="font-serif text-5xl font-light tracking-[0.06em] text-[#FFFFFF] sm:text-6xl md:text-7xl lg:text-[84px] lg:leading-[1.03]"
        >
          ESCAPE THE ORDINARY.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EDITORIAL_EASE }}
          className="mt-6 max-w-xl font-sans text-base font-light tracking-wide text-[#F4F0E6]/90 md:text-lg"
        >
          Where the ocean meets extraordinary living.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: EDITORIAL_EASE }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
        >
          <button
            type="button"
            onClick={scrollToAbout}
            className="w-56 cursor-pointer border border-[#F4F0E6]/75 bg-transparent px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#FFFFFF] uppercase transition-all duration-300 hover:border-[#F4F0E6] hover:bg-[#F4F0E6] hover:text-[#252A25] sm:w-auto"
          >
            Explore the Resort
          </button>

          <button
            type="button"
            onClick={onReserveClick}
            className="w-56 cursor-pointer bg-[#B89B70] px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#252A25] uppercase transition-all duration-300 hover:bg-[#F4F0E6] sm:w-auto"
          >
            Reserve Your Stay
          </button>
        </motion.div>
      </div>

      {/* Minimal Scroll Cue */}
      <motion.button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-[#F4F0E6]/80 transition-colors hover:text-[#B89B70]"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.25} />
        </motion.div>
      </motion.button>
    </section>
  );
}
