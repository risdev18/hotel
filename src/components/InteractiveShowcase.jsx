import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronLeft } from 'lucide-react';
import {
  EDITORIAL_EASE,
  RESORT_IMAGES,
  SHOWCASE_SUITES,
} from '../data/resortData';

export default function InteractiveShowcase({ onReserveClick }) {
  // 0: Arrival ("A stay worth arriving for." + STEP INSIDE)
  // 1: Welcome ("Make yourself at home.")
  // 2: Room Grid ("Find your kind of stay." + 2x2 glass cards)
  // 3: Suite Detail + Floating Bottom Bar ("Signature Suite" | "Select dates" | "Book your stay ->")
  const [scene, setScene] = useState(0);
  const [selectedSuite, setSelectedSuite] = useState(SHOWCASE_SUITES[2]);
  const [dateRange, setDateRange] = useState('14 – 18 Oct');
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const dateOptions = [
    '14 – 18 Oct',
    '22 – 27 Oct',
    '04 – 09 Nov',
    '18 – 23 Dec',
  ];

  const handleSelectSuite = (suite) => {
    setSelectedSuite(suite);
    setScene(3);
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#183D32] text-[#FFFFFF]"
    >
      {/* Background Photography Transitions */}
      <AnimatePresence mode="wait">
        {scene === 0 && (
          <motion.div
            key="bg-arrival"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="absolute inset-0"
          >
            <img
              src={RESORT_IMAGES.hero}
              alt="Aurelle luxury tropical resort exterior overlooking the ocean"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#183D32]/85 via-[#252A25]/30 to-[#252A25]/45" />
          </motion.div>
        )}

        {(scene === 1 || scene === 2) && (
          <motion.div
            key="bg-welcome"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="absolute inset-0"
          >
            <img
              src={RESORT_IMAGES.welcome}
              alt="Aurelle tropical arrival pavilion and poolside lounge"
              className="h-full w-full object-cover object-center"
            />
            <div
              className={`absolute inset-0 transition-colors duration-700 ${
                scene === 2
                  ? 'bg-gradient-to-l from-[#183D32]/85 via-[#252A25]/45 to-[#252A25]/25'
                  : 'bg-gradient-to-bl from-[#183D32]/75 via-[#252A25]/25 to-[#252A25]/40'
              }`}
            />
          </motion.div>
        )}

        {scene === 3 && (
          <motion.div
            key={`bg-suite-${selectedSuite.id}`}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="absolute inset-0"
          >
            <img
              src={selectedSuite.image}
              alt={selectedSuite.name}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183D32]/70 via-transparent to-[#252A25]/45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene Content Overlays */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-28 pb-10 md:px-10 lg:px-14">
        {/* Scene 0: Bottom-Left Editorial Copy + STEP INSIDE */}
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <motion.div
              key="content-0"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="mt-auto mb-12 max-w-xl"
            >
              <h1 className="font-serif text-5xl leading-[1.02] font-light tracking-tight text-[#FFFFFF] sm:text-6xl md:text-7xl">
                A stay worth
                <br />
                arriving for.
              </h1>
              <p className="mt-4 font-sans text-sm font-light tracking-wide text-[#F4F0E6]/85 sm:text-base">
                A tropical sanctuary. Where the ocean meets extraordinary living.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setScene(1)}
                  className="cursor-pointer border border-[#F4F0E6]/75 bg-[#252A25]/35 px-7 py-3 text-[11px] font-medium tracking-[0.22em] text-[#FFFFFF] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#F4F0E6] hover:bg-[#F4F0E6] hover:text-[#252A25]"
                >
                  Step Inside
                </button>
              </div>
            </motion.div>
          )}

          {/* Scene 1: Top-Right Welcome */}
          {scene === 1 && (
            <motion.div
              key="content-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="mt-6 ml-auto max-w-md text-right sm:mt-12"
            >
              <h2 className="font-serif text-5xl leading-[1.04] font-light text-[#FFFFFF] sm:text-6xl">
                Make yourself
                <br />
                at home.
              </h2>
              <p className="mt-4 font-sans text-sm font-light tracking-wide text-[#F4F0E6]/85">
                A personal welcome, from the moment you arrive.
              </p>
              <button
                type="button"
                onClick={() => setScene(2)}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E6]/70 bg-[#252A25]/35 px-6 py-3 text-[11px] font-medium tracking-[0.2em] text-[#FFFFFF] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#B89B70] hover:bg-[#B89B70] hover:text-[#252A25]"
              >
                Choose Your Stay
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </motion.div>
          )}

          {/* Scene 2: Right-Side "Find your kind of stay." + 2x2 Glass Grid */}
          {scene === 2 && (
            <motion.div
              key="content-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="my-auto ml-auto w-full max-w-xl"
            >
              <h2 className="text-left font-serif text-4xl leading-[1.06] font-light text-[#FFFFFF] sm:text-5xl">
                Find your kind
                <br />
                of stay.
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4">
                {SHOWCASE_SUITES.map((suite, idx) => (
                  <motion.button
                    key={suite.id}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 * idx,
                      duration: 0.5,
                      ease: EDITORIAL_EASE,
                    }}
                    onClick={() => handleSelectSuite(suite)}
                    className="group cursor-pointer overflow-hidden border border-[#F4F0E6]/30 bg-[#252A25]/55 p-2 text-center backdrop-blur-md transition-all duration-300 hover:border-[#B89B70] hover:bg-[#183D32]/80"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={suite.image}
                        alt={suite.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-2.5 pb-1">
                      <p className="font-serif text-base font-normal tracking-wide text-[#FFFFFF] sm:text-lg">
                        {suite.name}
                      </p>
                      <p className="text-[11px] tracking-[0.14em] text-[#F4F0E6]/70">
                        {suite.size} · {suite.pricePerNight}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Scene 3: Suite View + Floating Bottom Frosted-Ivory Bar */}
          {scene === 3 && (
            <motion.div
              key="content-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mt-auto mb-6 w-full"
            >
              <button
                type="button"
                onClick={() => setScene(2)}
                className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-[11px] tracking-[0.2em] text-[#F4F0E6]/85 uppercase transition-colors hover:text-[#B89B70]"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                All Sanctuaries
              </button>

              <div className="grid grid-cols-1 items-center gap-4 bg-[#F4F0E6]/95 p-5 text-[#252A25] backdrop-blur-md md:grid-cols-12 md:gap-6 md:px-8 md:py-5">
                {/* Left: Selected Suite */}
                <div className="md:col-span-5">
                  <h3 className="font-serif text-2xl font-normal text-[#183D32] sm:text-3xl">
                    {selectedSuite.name}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-[#252A25]/65 uppercase">
                    Your Private Retreat · {selectedSuite.pricePerNight} / Night
                  </p>
                </div>

                {/* Middle: Date Selector */}
                <div className="relative border-t border-[#252A25]/12 pt-3 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                  <span className="block text-[9px] font-medium tracking-[0.22em] text-[#252A25]/55 uppercase">
                    Your Dates
                  </span>
                  <button
                    type="button"
                    onClick={() => setDateMenuOpen((prev) => !prev)}
                    className="mt-1 flex w-full cursor-pointer items-center justify-between text-sm font-medium text-[#183D32]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#B89B70]" strokeWidth={1.5} />
                      {dateRange}
                    </span>
                    <span className="text-xs text-[#252A25]/50">▾</span>
                  </button>

                  {dateMenuOpen && (
                    <div className="absolute right-0 bottom-full left-0 z-30 mb-2 border border-[#252A25]/15 bg-[#F4F0E6] py-1 shadow-lg">
                      {dateOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setDateRange(opt);
                            setDateMenuOpen(false);
                          }}
                          className="block w-full cursor-pointer px-4 py-2 text-left text-xs text-[#252A25] transition-colors hover:bg-[#183D32] hover:text-[#F4F0E6]"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: CTA Button */}
                <div className="md:col-span-3 md:text-right">
                  <button
                    type="button"
                    onClick={() => onReserveClick(selectedSuite.name, dateRange)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#183D32] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F4F0E6] transition-colors hover:bg-[#252A25] md:w-auto"
                  >
                    Book your stay
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Scene Switcher Bar */}
        <div className="flex items-center justify-between border-t border-[#F4F0E6]/15 pt-4 text-[10px] tracking-[0.24em] text-[#F4F0E6]/75 uppercase">
          <div className="flex items-center gap-5 sm:gap-7">
            {[
              { id: 0, label: '01 Arrival' },
              { id: 1, label: '02 Welcome' },
              { id: 2, label: '03 Villas' },
              { id: 3, label: '04 Reserve' },
            ].map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setScene(step.id)}
                className={`cursor-pointer transition-colors ${
                  scene === step.id
                    ? 'font-medium text-[#B89B70]'
                    : 'text-[#F4F0E6]/60 hover:text-[#FFFFFF]'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden text-[#F4F0E6]/70 transition-colors hover:text-[#B89B70] sm:inline"
          >
            Scroll to Explore ↓
          </a>
        </div>
      </div>
    </section>
  );
}
