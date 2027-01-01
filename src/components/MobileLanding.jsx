import { ArrowRight, Calendar } from 'lucide-react';
import { useState } from 'react';

const SUITES = [
  { id: 'classic', name: 'Classic', size: '32 m²', image: '/classic.webp' },
  { id: 'deluxe', name: 'Deluxe', size: '42 m²', image: '/deluxe.webp' },
  { id: 'junior', name: 'Junior Suite', size: '56 m²', image: '/junior.webp' },
  {
    id: 'signature',
    name: 'Signature Suite',
    size: '78 m²',
    image: '/signature.webp',
  },
];

const DATE_OPTIONS = [
  '14 – 18 Oct',
  '22 – 27 Oct',
  '04 – 09 Nov',
  '18 – 23 Dec',
];

export default function MobileLanding({ onReserveClick }) {
  const [dateRange, setDateRange] = useState(DATE_OPTIONS[0]);
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="home" className="bg-[#F4F0E6] text-[#252A25]">
      {/* 1. Crisp Full-Screen Editorial Mobile Hero — Instant Load, Zero Lag */}
      <section className="relative flex min-h-[88svh] w-full flex-col justify-end overflow-hidden bg-[#141513]">
        <img
          src="/frames/entrance/frame_001.webp"
          alt="AURELLE grand hotel facade at golden hour"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141513]/88 via-[#141513]/30 to-[#141513]/50" />

        <div className="relative z-10 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-28 text-[#F4F0E6]">
          <p className="text-[10px] font-medium tracking-[0.32em] text-[#B89B70] uppercase">
            A Private Sanctuary
          </p>
          <h1 className="mt-3 font-serif text-[44px] leading-[1.02] font-light tracking-tight">
            Your arrival
            <br />
            begins here.
          </h1>
          <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed font-light text-[#F4F0E6]/85">
            A timeless address. A personal welcome, from the moment you step
            inside.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onReserveClick('Signature Suite')}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#B89B70] py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#141513] uppercase transition-colors active:bg-[#F4F0E6]"
            >
              Reserve Your Stay
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#mobile-suites')}
              className="w-full cursor-pointer border border-[#F4F0E6]/70 bg-[#141513]/25 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#F4F0E6] uppercase backdrop-blur-[2px] transition-colors active:bg-[#F4F0E6] active:text-[#141513]"
            >
              Explore Suites
            </button>
          </div>
        </div>
      </section>

      {/* 2. Uncropped Full-Width Reception Showcase (shows receptionist + chandelier + armchairs) */}
      <section className="bg-[#183D32] px-5 py-14 text-[#F4F0E6]">
        <p className="text-[10px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
          The Welcome
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-[1.08] font-light">
          Come in, you&apos;re home.
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed font-light text-[#F4F0E6]/80">
          Step through our arched doors into a warm, intimate lobby designed for
          unhurried arrivals.
        </p>

        <div className="mt-6 overflow-hidden rounded-sm bg-[#141513]">
          <img
            src="/frames/reception/frame_001.webp"
            alt="AURELLE grand lobby and welcoming reception"
            className="aspect-[16/9] w-full object-cover object-center"
          />
        </div>
      </section>

      {/* 3. Choose Your Stay — Clean 2x2 Suite Grid (zero overlap) */}
      <section id="mobile-suites" className="bg-[#F4F0E6] px-5 py-14">
        <p className="text-[10px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
          Accommodations
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-[1.08] font-light text-[#183D32]">
          Choose your stay.
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          {SUITES.map((suite) => (
            <button
              key={suite.id}
              type="button"
              onClick={() => onReserveClick(suite.name)}
              className="group overflow-hidden rounded-sm bg-[#FFFFFF] text-left shadow-sm transition-transform active:scale-[0.99]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#183D32]/10">
                <img
                  src={suite.image}
                  alt={suite.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="truncate font-serif text-lg leading-tight font-medium text-[#183D32]">
                  {suite.name}
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[#252A25]/60 uppercase">
                  {suite.size}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Signature Suite Uncropped Preview + Compact Booking Bar */}
      <section className="bg-[#141513] px-5 py-14 text-[#F4F0E6]">
        <div className="overflow-hidden rounded-sm">
          <img
            src="/frames/room/frame_096.webp"
            alt="Signature Suite bedroom and marble bathroom"
            className="aspect-[16/9] w-full object-cover object-center"
          />
        </div>

        <div className="mt-5 rounded-sm bg-[#F4F0E6] p-5 text-[#252A25]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl leading-tight font-normal text-[#183D32]">
                Signature Suite
              </h3>
              <p className="mt-0.5 text-[10px] font-medium tracking-[0.2em] text-[#252A25]/60 uppercase">
                Your private retreat
              </p>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDateMenuOpen((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#252A25]/20 bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#183D32]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#B89B70]" strokeWidth={1.5} />
                {dateRange}
              </button>
              {dateMenuOpen && (
                <div className="absolute right-0 bottom-full z-20 mb-1.5 w-36 border border-[#252A25]/15 bg-[#FFFFFF] py-1 shadow-lg">
                  {DATE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setDateRange(opt);
                        setDateMenuOpen(false);
                      }}
                      className="block w-full cursor-pointer px-3 py-2 text-left text-xs text-[#252A25] active:bg-[#183D32] active:text-[#F4F0E6]"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onReserveClick('Signature Suite')}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#183D32] py-3 text-xs font-medium tracking-[0.16em] text-[#F4F0E6] uppercase"
          >
            Book your stay
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
}
