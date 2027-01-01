import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 96;
const FRAME_STEP = 2; // 49 frames per clip for fast, crisp mobile loading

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

function pad3(n) {
  return String(n).padStart(3, '0');
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function drawCoverCentered(ctx, img, cw, ch, alpha, targetX, targetY) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = cw / ch;
  let dw, dh;
  if (cr > ir) {
    dw = cw;
    dh = cw / ir;
  } else {
    dh = ch;
    dw = ch * ir;
  }
  const dx = Math.max(cw - dw, Math.min(0, cw * 0.5 - dw * targetX));
  const dy = Math.max(ch - dh, Math.min(0, ch * 0.5 - dh * targetY));
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function getNearestLoaded(arr, targetIdx) {
  const max = arr.length - 1;
  const idx = Math.max(0, Math.min(max, Math.round(targetIdx)));
  if (arr[idx]?.complete && arr[idx].naturalWidth > 0) return arr[idx];
  for (let off = 1; off <= max; off++) {
    if (idx - off >= 0 && arr[idx - off]?.complete && arr[idx - off].naturalWidth > 0) {
      return arr[idx - off];
    }
    if (idx + off <= max && arr[idx + off]?.complete && arr[idx + off].naturalWidth > 0) {
      return arr[idx + off];
    }
  }
  return null;
}

export default function MobileLanding({ onReserveClick }) {
  const heroWrapRef = useRef(null);
  const canvasRef = useRef(null);
  const copyRef = useRef(null);
  const welcomeOverlayRef = useRef(null);
  const roomsOverlayRef = useRef(null);
  const framesRef = useRef({ entrance: [], reception: [] });
  const progressRef = useRef(0);

  const [dateRange, setDateRange] = useState(DATE_OPTIONS[0]);
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const loadSeq = (name, onLoaded) => {
      const list = [];
      const indices = [];
      for (let i = 1; i <= TOTAL_FRAMES; i += FRAME_STEP) indices.push(i);
      if (indices[indices.length - 1] !== TOTAL_FRAMES) indices.push(TOTAL_FRAMES);

      indices.forEach((num, idx) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = `/frames/${name}/frame_${pad3(num)}.webp`;
        img.onload = () => {
          if (onLoaded) onLoaded(idx);
        };
        list.push(img);
      });
      return list;
    };

    const renderFrame = (p) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth || window.innerWidth;
      const ch = canvas.clientHeight || window.innerHeight;
      if (
        canvas.width !== Math.floor(cw * dpr) ||
        canvas.height !== Math.floor(ch * dpr)
      ) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#141513';
      ctx.fillRect(0, 0, cw, ch);

      const { entrance, reception } = framesRef.current;

      // Reduced motion: simple still images with opacity cross-fade
      if (prefersReduced) {
        const eImg = entrance[0];
        const rImg = reception[0];
        drawCoverCentered(ctx, eImg, cw, ch, 1, 0.5, 0.44);
        if (p >= 0.5 && rImg) {
          drawCoverCentered(ctx, rImg, cw, ch, clamp01((p - 0.5) / 0.15), 0.255, 0.36);
        }
      } else {
        // Stage 1-2 (0.00 -> 0.58): Entrance zoom & doors open (door centered!)
        if (p < 0.60 && entrance.length > 0) {
          const eT = clamp01((p - 0.12) / 0.44);
          const eImg = getNearestLoaded(entrance, eT * (entrance.length - 1));
          drawCoverCentered(ctx, eImg, cw, ch, 1, 0.5, 0.44);
        }

        // Stage 3-4 (0.54 -> 1.00): Receptionist welcome (face centered!)
        if (p >= 0.54 && reception.length > 0) {
          const blendIn = clamp01((p - 0.54) / 0.06);
          const rT = clamp01((p - 0.56) / 0.42);
          const rImg = getNearestLoaded(reception, rT * (reception.length - 1));
          drawCoverCentered(ctx, rImg, cw, ch, blendIn, 0.255, 0.36);
        }
      }

      ctx.restore();

      // Animate overlays strictly with transform & opacity
      if (copyRef.current) {
        const fadeOut = clamp01(p / 0.13);
        copyRef.current.style.opacity = String(1 - fadeOut);
        copyRef.current.style.transform = `translate3d(0, ${-fadeOut * 20}px, 0)`;
        copyRef.current.style.pointerEvents = p < 0.12 ? 'auto' : 'none';
      }

      if (welcomeOverlayRef.current) {
        const inT = clamp01((p - 0.58) / 0.06);
        const outT = clamp01((p - 0.77) / 0.05);
        const op = inT * (1 - outT);
        welcomeOverlayRef.current.style.opacity = String(op);
        welcomeOverlayRef.current.style.transform = `translate3d(0, ${(1 - inT) * 18 - outT * 18}px, 0)`;
      }

      if (roomsOverlayRef.current) {
        const inT = clamp01((p - 0.80) / 0.07);
        roomsOverlayRef.current.style.opacity = String(inT);
        roomsOverlayRef.current.style.transform = `translate3d(0, ${(1 - inT) * 28}px, 0)`;
        roomsOverlayRef.current.style.pointerEvents = p >= 0.81 ? 'auto' : 'none';
      }
    };

    // Preload entrance first, then reception in background so no blank flashes
    framesRef.current.entrance = loadSeq('entrance', (idx) => {
      if (idx === 0 || Math.abs(idx - 1) <= 1) renderFrame(progressRef.current);
    });
    framesRef.current.reception = loadSeq('reception', (idx) => {
      if (idx === 0) renderFrame(progressRef.current);
    });

    const ctxGsap = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroWrapRef.current,
        start: 'top top',
        end: '+=200%', // 100svh + 200% = ~300vh total pinned journey
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          renderFrame(self.progress);
        },
      });
    }, heroWrapRef);

    const onResize = () => {
      renderFrame(progressRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    renderFrame(0);
    return () => {
      window.removeEventListener('resize', onResize);
      ctxGsap.revert();
    };
  }, []);

  return (
    <div id="home" className="overflow-x-clip bg-[#F4F0E6] text-[#252A25]">
      {/* PINNED 300vh MOBILE HERO (100svh viewport) */}
      <section
        ref={heroWrapRef}
        className="relative h-[100svh] w-full overflow-hidden bg-[#141513]"
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label="AURELLE mobile arrival sequence"
        />

        {/* Soft dark gradient at TOP behind navbar — door stays bright */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141513]/75 via-[#141513]/30 to-transparent" />

        {/* Stronger dark gradient at BOTTOM behind text — door stays bright */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#141513]/92 via-[#141513]/58 to-transparent" />

        {/* STAGE 1 — Headline + Single 52px Button + Text Link + Scroll Cue in bottom 30% */}
        <div
          ref={copyRef}
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-start px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[#F4F0E6]"
          style={{ willChange: 'transform, opacity' }}
        >
          <h1 className="font-serif text-[38px] leading-[1.1] font-light tracking-tight">
            Your arrival
            <br />
            begins here.
          </h1>

          <button
            type="button"
            onClick={() => onReserveClick('Signature Suite')}
            className="mt-5 inline-flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 bg-[#B89B70] text-[12px] font-medium tracking-[0.2em] text-[#141513] uppercase transition-colors active:bg-[#F4F0E6]"
          >
            Reserve your stay
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <div className="mt-2 flex w-full items-center justify-between">
            <button
              type="button"
              onClick={() => scrollTo('#mobile-suites')}
              className="inline-flex min-h-[44px] cursor-pointer items-center text-[12px] font-medium tracking-[0.18em] text-[#F4F0E6]/90 underline underline-offset-4 uppercase"
            >
              Explore suites
            </button>

            <span className="inline-flex min-h-[44px] items-center gap-1.5 text-[10px] tracking-[0.22em] text-[#F4F0E6]/70 uppercase">
              Scroll
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
          </div>
        </div>

        {/* STAGE 3 — Reception Welcome Overlay (face centered & unobstructed) */}
        <div
          ref={welcomeOverlayRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-[#F4F0E6] opacity-0"
          style={{ willChange: 'transform, opacity' }}
        >
          <h2 className="font-serif text-[36px] leading-[1.08] font-light">
            Come in, you&apos;re home.
          </h2>
          <p className="mt-2.5 text-base leading-relaxed font-light text-[#F4F0E6]/90">
            A timeless address. A personal welcome, from the moment you step
            inside.
          </p>
        </div>

        {/* STAGE 4 — Compact Rooms Reveal */}
        <div
          ref={roomsOverlayRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#F4F0E6] opacity-0"
          style={{ willChange: 'transform, opacity' }}
        >
          <h2 className="mb-3 font-serif text-[30px] leading-[1.1] font-light">
            Choose your stay.
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {SUITES.map((suite) => (
              <button
                key={suite.id}
                type="button"
                onClick={() => onReserveClick(suite.name)}
                className="min-h-[44px] overflow-hidden rounded-sm border border-[#F4F0E6]/30 bg-[#141513]/75 p-1.5 text-left backdrop-blur-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                  <img
                    src={suite.image}
                    alt={suite.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-1.5 truncate font-serif text-[15px] leading-tight text-[#F4F0E6]">
                  {suite.name}
                </p>
                <p className="text-[11px] tracking-[0.1em] text-[#F4F0E6]/75">
                  {suite.size}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WELCOME SECTION (supporting paragraph moved here per spec) */}
      <section className="bg-[#183D32] px-6 py-16 text-[#F4F0E6]">
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#B89B70] uppercase">
          The Welcome
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-light">
          A personal welcome, from the first step.
        </h2>
        <p className="mt-4 text-base leading-relaxed font-light text-[#F4F0E6]/85">
          A timeless address. A personal welcome, from the moment you step
          inside. Every detail—from warm limestone arches to quiet courtyard
          light—is composed for unhurried stillness.
        </p>
      </section>

      {/* SUITES SECTION (Single-column cards, 24px side padding, 64px vertical rhythm) */}
      <section id="mobile-suites" className="bg-[#F4F0E6] px-6 py-16">
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#B89B70] uppercase">
          Accommodations
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-light text-[#183D32]">
          Choose your stay.
        </h2>

        <div className="mt-8 flex flex-col gap-6">
          {SUITES.map((suite) => (
            <button
              key={suite.id}
              type="button"
              onClick={() => onReserveClick(suite.name)}
              className="w-full overflow-hidden rounded-sm bg-[#FFFFFF] text-left shadow-sm"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#183D32]/10">
                <img
                  src={suite.image}
                  alt={suite.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex min-h-[64px] items-center justify-between px-5 py-4">
                <div>
                  <p className="font-serif text-2xl leading-tight text-[#183D32]">
                    {suite.name}
                  </p>
                  <p className="mt-0.5 text-sm text-[#252A25]/65">{suite.size}</p>
                </div>
                <span className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-[#183D32] uppercase">
                  Reserve
                  <ArrowRight className="h-4 w-4 text-[#B89B70]" strokeWidth={1.5} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SIGNATURE SUITE COMPACT BOOKING BAR */}
      <section className="bg-[#141513] px-6 py-16 text-[#F4F0E6]">
        <div className="overflow-hidden rounded-sm">
          <img
            src="/frames/room/frame_096.webp"
            alt="Signature Suite bedroom and marble bathroom"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-6 rounded-sm bg-[#F4F0E6] p-6 text-[#252A25]">
          <h3 className="font-serif text-3xl leading-tight text-[#183D32]">
            Signature Suite
          </h3>
          <p className="mt-1 text-base font-light text-[#252A25]/75">
            Your private retreat
          </p>

          <div className="relative mt-5">
            <button
              type="button"
              onClick={() => setDateMenuOpen((prev) => !prev)}
              className="flex h-[48px] w-full cursor-pointer items-center justify-between border border-[#252A25]/20 bg-[#FFFFFF] px-4 text-base text-[#183D32]"
            >
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#B89B70]" strokeWidth={1.5} />
                {dateRange}
              </span>
              <span className="text-xs text-[#252A25]/55">▾</span>
            </button>
            {dateMenuOpen && (
              <div className="absolute inset-x-0 bottom-full z-20 mb-1.5 border border-[#252A25]/15 bg-[#FFFFFF] py-1 shadow-lg">
                {DATE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setDateRange(opt);
                      setDateMenuOpen(false);
                    }}
                    className="flex min-h-[44px] w-full cursor-pointer items-center px-4 text-left text-base text-[#252A25]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onReserveClick('Signature Suite')}
            className="mt-4 inline-flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#183D32] text-xs font-medium tracking-[0.18em] text-[#F4F0E6] uppercase"
          >
            Book your stay
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
}
