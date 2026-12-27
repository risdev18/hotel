import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowRight, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 96;

const ROOM_CARDS = [
  { id: 'classic', name: 'Classic', size: '32 m²', image: '/classic.webp' },
  { id: 'deluxe', name: 'Deluxe', size: '42 m²', image: '/deluxe.webp' },
  { id: 'junior', name: 'Junior Suite', size: '56 m²', image: '/junior.webp' },
  {
    id: 'signature',
    name: 'Signature Suite',
    size: '78 m²',
    image: '/signature.webp',
    featured: true,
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

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function drawCover(ctx, img, cw, ch, alpha = 1, targetX = 0.5, targetY = 0.5) {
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

function drawFullFrameWithBackdrop(ctx, img, cw, ch, alpha = 1, yCenterFrac = 0.44) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Soft blurred full-bleed ambient backdrop (no black letterbox bars)
  ctx.save();
  ctx.filter = 'blur(28px) brightness(0.42)';
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = cw / ch;
  let bw, bh;
  if (cr > ir) {
    bw = cw * 1.1;
    bh = (cw * 1.1) / ir;
  } else {
    bh = ch * 1.1;
    bw = ch * 1.1 * ir;
  }
  ctx.drawImage(img, (cw - bw) / 2, (ch - bh) / 2, bw, bh);
  ctx.restore();

  // Sharp, FULL 100% uncropped 16:9 frame (same view as laptop!)
  const dw = cw;
  const dh = cw / ir;
  const dy = Math.max(0, Math.min(ch - dh, ch * yCenterFrac - dh / 2));
  ctx.drawImage(img, 0, dy, dw, dh);

  // Subtle top/bottom vignette blending into the ambient backdrop
  const topFade = ctx.createLinearGradient(0, dy, 0, dy + 18);
  topFade.addColorStop(0, 'rgba(20, 21, 19, 0.35)');
  topFade.addColorStop(1, 'rgba(20, 21, 19, 0)');
  ctx.fillStyle = topFade;
  ctx.fillRect(0, dy, dw, 18);

  const botFade = ctx.createLinearGradient(0, dy + dh - 18, 0, dy + dh);
  botFade.addColorStop(0, 'rgba(20, 21, 19, 0)');
  botFade.addColorStop(1, 'rgba(20, 21, 19, 0.35)');
  ctx.fillStyle = botFade;
  ctx.fillRect(0, dy + dh - 18, dw, 18);

  ctx.restore();
}

function getNearestLoaded(arr, targetIndex) {
  const maxIdx = arr.length - 1;
  const idx = Math.max(0, Math.min(maxIdx, Math.round(targetIndex)));
  if (arr[idx] && arr[idx].complete && arr[idx].naturalWidth > 0) return arr[idx];
  for (let offset = 1; offset <= maxIdx; offset++) {
    if (idx - offset >= 0 && arr[idx - offset]?.complete && arr[idx - offset].naturalWidth > 0) {
      return arr[idx - offset];
    }
    if (idx + offset <= maxIdx && arr[idx + offset]?.complete && arr[idx + offset].naturalWidth > 0) {
      return arr[idx + offset];
    }
  }
  return null;
}

export default function CinematicExperience({
  onRegisterJump,
  onReserveClick,
}) {
  const outerRef = useRef(null);
  const canvasRef = useRef(null);
  const lenisRef = useRef(null);
  const stRef = useRef(null);

  // Refs for DOM elements animated directly at 60fps with zero React re-renders
  const scene1Ref = useRef(null);
  const scene3Ref = useRef(null);
  const scene4Ref = useRef(null);
  const signatureCardRef = useRef(null);
  const zoomProxyRef = useRef(null);
  const bookingBarRef = useRef(null);

  const framesRef = useRef({
    entrance: [],
    reception: [],
    room: [],
  });
  const progressRef = useRef(0);
  const sigOriginRef = useRef({ left: 0, top: 0, width: 220, height: 150 });

  const [loadPercent, setLoadPercent] = useState(0);
  const [ready, setReady] = useState(false);
  const [isPortraitUi, setIsPortraitUi] = useState(
    () => typeof window !== 'undefined' && window.innerHeight > window.innerWidth * 1.05
  );
  const [dateRange, setDateRange] = useState(DATE_OPTIONS[0]);
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const jumpToProgress = useCallback((p) => {
    const st = stRef.current;
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * clamp01(p);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.4 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (onRegisterJump) {
      onRegisterJump(jumpToProgress);
    }
  }, [onRegisterJump, jumpToProgress]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const step = isMobile ? 2 : 1; // Fewer frames on mobile for fast loading

    const loadSequence = (name, onTick) => {
      const list = [];
      let loadedCount = 0;
      const indices = [];
      for (let i = 1; i <= TOTAL_FRAMES; i += step) indices.push(i);
      if (indices[indices.length - 1] !== TOTAL_FRAMES) indices.push(TOTAL_FRAMES);

      indices.forEach((frameNum, idx) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = `/frames/${name}/frame_${pad3(frameNum)}.webp`;
        img.onload = () => {
          loadedCount++;
          if (onTick) onTick(loadedCount, indices.length, idx === 0);
        };
        img.onerror = () => {
          loadedCount++;
          if (onTick) onTick(loadedCount, indices.length, false);
        };
        list.push(img);
      });
      return list;
    };

    let renderFrame = () => {};

    // Preload entrance frames first (with minimal loader), then stream reception & room in background
    framesRef.current.entrance = loadSequence('entrance', (done, total) => {
      const pct = Math.min(100, Math.round((done / total) * 100));
      setLoadPercent(pct);
      if (done === 1) renderFrame(progressRef.current);
      if (done >= Math.min(total, 12)) {
        setReady(true);
      }
      if (done === total) {
        // Background-load reception and room frames
        framesRef.current.reception = loadSequence('reception', (d2) => {
          if (d2 === 1) renderFrame(progressRef.current);
        });
        framesRef.current.room = loadSequence('room', (d3) => {
          if (d3 === 1) renderFrame(progressRef.current);
        });
      }
    });

    // Fallback unlock so loader never stalls
    const fallbackTimer = setTimeout(() => setReady(true), 3200);

    const updateOverlays = (p) => {
      const cw = window.innerWidth;
      const ch = window.innerHeight;

      // 1. EXTERIOR 0.00 - 0.10 (fade out cleanly by 0.10)
      if (scene1Ref.current) {
        const outT = clamp01((p - 0.055) / 0.045);
        scene1Ref.current.style.opacity = String(1 - outT);
        scene1Ref.current.style.transform = `translate3d(0, ${-outT * 28}px, 0)`;
        scene1Ref.current.style.pointerEvents = p < 0.095 ? 'auto' : 'none';
      }

      // 3. RECEPTION 0.28 - 0.40 ("Come in, you're home." top right)
      // Fades in at 0.28-0.32, holds, slides up & out at 0.39-0.43
      if (scene3Ref.current) {
        const inT = clamp01((p - 0.28) / 0.04);
        const outT = clamp01((p - 0.395) / 0.035);
        const opacity = inT * (1 - outT);
        const y = (1 - easeOutCubic(inT)) * 20 - outT * 36;
        scene3Ref.current.style.opacity = String(opacity);
        scene3Ref.current.style.transform = `translate3d(0, ${y}px, 0)`;
      }

      // 4. ROOM CARDS 0.40 - 0.58 (slides up from bottom right; right half on desktop)
      if (scene4Ref.current) {
        const inT = clamp01((p - 0.405) / 0.055);
        const fadeOutT = clamp01((p - 0.60) / 0.03);
        const easedIn = easeOutCubic(inT);
        const opacity = inT * (1 - fadeOutT);
        const y = (1 - easedIn) * 64;
        scene4Ref.current.style.opacity = String(opacity);
        scene4Ref.current.style.transform = `translate3d(0, ${y}px, 0)`;
        scene4Ref.current.style.pointerEvents =
          p >= 0.42 && p < 0.60 ? 'auto' : 'none';
      }

      // 5. SELECT 0.58 - 0.66 (Signature Suite gold glow, then grows from its own position to full screen)
      if (signatureCardRef.current) {
        const glowT = clamp01((p - 0.575) / 0.025);
        const hideCard = p >= 0.605;
        signatureCardRef.current.style.borderColor =
          glowT > 0.05
            ? `rgba(184, 155, 112, ${0.45 + glowT * 0.55})`
            : 'rgba(244, 240, 230, 0.28)';
        signatureCardRef.current.style.boxShadow =
          glowT > 0.05
            ? `0 0 ${28 * glowT}px rgba(184, 155, 112, ${0.65 * glowT}), inset 0 0 ${14 * glowT}px rgba(184, 155, 112, ${0.25 * glowT})`
            : 'none';
        signatureCardRef.current.style.opacity = hideCard ? '0' : '1';

        // Capture origin box right before the zoom begins
        if (p >= 0.55 && p < 0.604) {
          const rect = signatureCardRef.current.getBoundingClientRect();
          if (rect.width > 40 && rect.height > 40) {
            sigOriginRef.current = {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            };
          }
        }
      }

      if (zoomProxyRef.current) {
        if (p >= 0.60 && p < 0.668) {
          const zT = easeInOutCubic(clamp01((p - 0.60) / 0.058));
          const fadeOut = clamp01((p - 0.658) / 0.01);
          const orig = sigOriginRef.current;
          const left = orig.left + (0 - orig.left) * zT;
          const top = orig.top + (0 - orig.top) * zT;
          const width = orig.width + (cw - orig.width) * zT;
          const height = orig.height + (ch - orig.height) * zT;

          zoomProxyRef.current.style.display = 'block';
          zoomProxyRef.current.style.opacity = String(1 - fadeOut);
          zoomProxyRef.current.style.left = `${left}px`;
          zoomProxyRef.current.style.top = `${top}px`;
          zoomProxyRef.current.style.width = `${width}px`;
          zoomProxyRef.current.style.height = `${height}px`;
          zoomProxyRef.current.style.borderRadius = `${(1 - zT) * 4}px`;
          zoomProxyRef.current.style.boxShadow = `0 0 ${34 * (1 - zT)}px rgba(184, 155, 112, ${0.6 * (1 - zT)})`;
        } else {
          zoomProxyRef.current.style.display = 'none';
        }
      }

      // 6. BOOKING BAR slides up at 85% (0.85 -> 0.90)
      if (bookingBarRef.current) {
        const bT = easeOutCubic(clamp01((p - 0.85) / 0.05));
        bookingBarRef.current.style.opacity = String(bT);
        bookingBarRef.current.style.transform = `translate3d(0, ${(1 - bT) * 48}px, 0)`;
        bookingBarRef.current.style.pointerEvents = p >= 0.86 ? 'auto' : 'none';
      }
    };

    renderFrame = (p) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth || window.innerWidth;
      const ch = canvas.clientHeight || window.innerHeight;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#141513';
      ctx.fillRect(0, 0, cw, ch);

      const { entrance, reception, room } = framesRef.current;
      // Show the ENTIRE uncropped 16:9 frame on portrait screens so mobile matches laptop view
      const isPortrait = ch > cw * 1.05;

      // Scene 1 & 2: Entrance frames (0.00 -> 0.28, crisp cross-blend 0.27 -> 0.292)
      if (p < 0.294 && entrance.length > 0) {
        const eProgress = clamp01(p / 0.28);
        const eIdx = eProgress * (entrance.length - 1);
        const img = getNearestLoaded(entrance, eIdx);
        if (isPortrait) {
          drawFullFrameWithBackdrop(ctx, img, cw, ch, 1, 0.44);
        } else {
          drawCover(ctx, img, cw, ch, 1, 0.5, 0.5);
        }
      }

      // Scene 3, 4, 5: Reception frames (0.27 -> 0.66)
      if (p >= 0.27 && p < 0.665 && reception.length > 0) {
        const blendIn = clamp01((p - 0.27) / 0.022);
        const rProgress = clamp01((p - 0.28) / 0.31);
        const rIdx = rProgress * (reception.length - 1);
        const img = getNearestLoaded(reception, rIdx);
        if (isPortrait) {
          // Shift the full lobby frame smoothly into the upper half during room cards so ZERO overlap occurs
          drawFullFrameWithBackdrop(ctx, img, cw, ch, blendIn, p >= 0.40 ? 0.34 : 0.44);
        } else {
          drawCover(ctx, img, cw, ch, blendIn, 0.5, 0.5);
        }
      }

      // Scene 6: Room frames (0.655 -> 1.00)
      if (p >= 0.655 && room.length > 0) {
        const rmProgress = clamp01((p - 0.66) / 0.34);
        const rmIdx = rmProgress * (room.length - 1);
        const img = getNearestLoaded(room, rmIdx);
        if (isPortrait) {
          drawFullFrameWithBackdrop(ctx, img, cw, ch, 1, 0.44);
        } else {
          drawCover(ctx, img, cw, ch, 1, 0.5, 0.5);
        }
      }

      ctx.restore();
      updateOverlays(p);
    };

    // Setup Lenis smooth scrolling synced with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const ctxGsap = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        trigger: outerRef.current,
        start: 'top top',
        end: '+=800%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          renderFrame(self.progress);
        },
      });
    }, outerRef);

    const onResize = () => {
      setIsPortraitUi(window.innerHeight > window.innerWidth * 1.05);
      renderFrame(progressRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    // Initial paint
    renderFrame(0);

    return () => {
      clearTimeout(fallbackTimer);
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      ctxGsap.revert();
    };
  }, []);

  return (
    <div ref={outerRef} className="relative h-screen h-[100dvh] w-full overflow-hidden bg-[#141513]">
      {/* Elegant Minimal Preloader */}
      {!ready && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#141513] text-[#F4F0E6]">
          <p className="font-serif text-3xl font-light tracking-[0.3em] uppercase">
            AURELLE
          </p>
          <div className="mt-6 h-px w-44 overflow-hidden bg-[#F4F0E6]/15">
            <div
              className="h-full bg-[#B89B70] transition-all duration-300"
              style={{ width: `${loadPercent}%` }}
            />
          </div>
          <p className="mt-3 text-[10px] tracking-[0.26em] text-[#F4F0E6]/55 uppercase">
            Preparing arrival · {loadPercent}%
          </p>
        </div>
      )}

      {/* Single Full-Screen Pinned Canvas */}
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="AURELLE cinematic hotel arrival"
      />

      {/* Soft edge gradient purely for text legibility */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#141513]/35 via-transparent to-[#141513]/30" />

      {/* SCENE 1 — Bottom Left Exterior Copy (0–10%) */}
      <div
        ref={scene1Ref}
        className="absolute right-5 bottom-[max(2rem,env(safe-area-inset-bottom))] left-5 z-20 max-w-md md:right-auto md:bottom-14 md:left-14"
        style={{ willChange: 'opacity, transform' }}
      >
        <div className="pointer-events-none absolute -inset-6 -z-10 bg-gradient-to-tr from-[#141513]/80 via-[#141513]/40 to-transparent blur-xl md:-inset-8" />
        <h1 className="font-serif text-[38px] leading-[1.03] font-light tracking-tight text-[#F4F0E6] sm:text-5xl md:text-6xl">
          Your arrival
          <br />
          begins here.
        </h1>
        <p className="mt-2.5 font-sans text-xs font-light tracking-wider text-[#F4F0E6]/85 sm:text-sm md:mt-3">
          A timeless address. A personal welcome.
        </p>
        <button
          type="button"
          onClick={() => jumpToProgress(0.30)}
          className="mt-5 cursor-pointer border border-[#F4F0E6]/75 bg-[#141513]/25 px-6 py-2.5 text-[10px] font-medium tracking-[0.24em] text-[#F4F0E6] uppercase backdrop-blur-[2px] transition-colors duration-300 hover:border-[#B89B70] hover:bg-[#F4F0E6] hover:text-[#141513] md:mt-6"
        >
          Step Inside
        </button>
      </div>

      {/* SCENE 3 — Top Right Reception Welcome (28–40%) */}
      <div
        ref={scene3Ref}
        className="pointer-events-none absolute top-[max(4.75rem,calc(env(safe-area-inset-top)+3.5rem))] right-5 z-20 max-w-[230px] text-right opacity-0 sm:max-w-sm md:top-24 md:right-14"
        style={{ willChange: 'opacity, transform' }}
      >
        <div className="absolute -inset-6 -z-10 bg-gradient-to-bl from-[#141513]/72 via-[#141513]/35 to-transparent blur-xl md:-inset-8" />
        <h2 className="font-serif text-[34px] leading-[1.04] font-light text-[#F4F0E6] sm:text-5xl">
          Come in,
          <br />
          you&apos;re home.
        </h2>
        <p className="mt-2 font-sans text-[11px] font-light leading-relaxed tracking-wide text-[#F4F0E6]/85 sm:text-sm md:mt-3">
          A personal welcome, from the moment you arrive.
        </p>
      </div>

      {/* SCENE 4 — Right Half 2x2 Room Cards on landscape, Bottom Grid on portrait (40–58%) */}
      <div
        ref={scene4Ref}
        className={`absolute z-20 opacity-0 ${
          isPortraitUi
            ? 'inset-x-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] mx-auto max-w-[560px]'
            : 'inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] md:inset-x-auto md:top-1/2 md:right-12 md:bottom-auto md:w-[44%] md:max-w-[520px] md:-translate-y-1/2'
        }`}
        style={{ willChange: 'opacity, transform' }}
      >
        <div
          className={`pointer-events-none absolute -inset-6 -z-10 blur-xl ${
            isPortraitUi
              ? 'bg-gradient-to-t from-[#141513]/88 via-[#141513]/55 to-transparent'
              : 'bg-gradient-to-t from-[#141513]/85 via-[#141513]/45 to-transparent md:-inset-8 md:bg-gradient-to-l md:blur-2xl'
          }`}
        />
        <h2
          className={`mb-2.5 font-serif font-light text-[#F4F0E6] ${
            isPortraitUi
              ? 'text-3xl sm:text-4xl'
              : 'text-2xl sm:text-4xl md:mb-5 md:text-5xl'
          }`}
        >
          Choose your stay.
        </h2>

        <div className="grid grid-cols-2 gap-2 sm:gap-3.5">
          {ROOM_CARDS.map((card) => (
            <button
              key={card.id}
              ref={card.featured ? signatureCardRef : undefined}
              type="button"
              onClick={() => jumpToProgress(card.featured ? 0.62 : 0.66)}
              className="group cursor-pointer overflow-hidden rounded-sm border border-[#F4F0E6]/30 bg-[#181A17]/72 p-1.5 text-center backdrop-blur-md transition-colors duration-300 hover:border-[#B89B70]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                <img
                  src={card.image}
                  alt={card.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pt-1.5 pb-0.5 md:pt-2 md:pb-1">
                <p className="truncate font-serif text-[14px] font-normal tracking-wide text-[#F4F0E6] sm:text-lg">
                  {card.name}
                </p>
                <p className="text-[10px] tracking-[0.14em] text-[#F4F0E6]/75">
                  {card.size}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* SCENE 5 — Signature Suite Expanding Zoom Proxy (58–66%) */}
      <div
        ref={zoomProxyRef}
        className="pointer-events-none absolute z-30 hidden overflow-hidden"
        style={{ willChange: 'left, top, width, height, opacity' }}
      >
        <img
          src="/signature.webp"
          alt="Signature Suite expanding"
          className="h-full w-full object-cover"
        />
      </div>

      {/* SCENE 6 — Cream Booking Bar slides up at 85% */}
      <div
        ref={bookingBarRef}
        className="absolute inset-x-3.5 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 mx-auto max-w-4xl opacity-0 md:inset-x-8 md:bottom-10"
        style={{ willChange: 'opacity, transform' }}
      >
        <div className="grid grid-cols-2 items-center gap-3 rounded-sm bg-[#F4F0E6]/95 px-4 py-3.5 text-[#252A25] shadow-2xl backdrop-blur-md md:grid-cols-12 md:gap-5 md:px-8 md:py-5">
          <div className="col-span-1 md:col-span-5">
            <h3 className="font-serif text-xl leading-tight font-normal text-[#183D32] sm:text-2xl md:text-[28px]">
              Signature Suite
            </h3>
            <p className="mt-0.5 text-[9px] font-medium tracking-[0.2em] text-[#252A25]/60 uppercase md:text-[10px] md:tracking-[0.22em]">
              Your private retreat
            </p>
          </div>

          <div className="relative col-span-1 border-l border-[#252A25]/12 pl-3 md:col-span-4 md:pl-6">
            <span className="block text-[8px] font-medium tracking-[0.2em] text-[#252A25]/55 uppercase md:text-[9px] md:tracking-[0.22em]">
              Your Dates
            </span>
            <button
              type="button"
              onClick={() => setDateMenuOpen((prev) => !prev)}
              className="mt-0.5 flex w-full cursor-pointer items-center justify-between text-xs font-medium text-[#183D32] md:mt-1 md:text-sm"
            >
              <span className="inline-flex items-center gap-1.5 md:gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#B89B70] md:h-4 md:w-4" strokeWidth={1.5} />
                <span className="truncate">{dateRange}</span>
              </span>
              <span className="text-[10px] text-[#252A25]/50 md:text-xs">▾</span>
            </button>

            {dateMenuOpen && (
              <div className="absolute right-0 bottom-full left-0 z-40 mb-2 border border-[#252A25]/15 bg-[#F4F0E6] py-1 shadow-lg">
                {DATE_OPTIONS.map((opt) => (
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

          <div className="col-span-2 md:col-span-3 md:text-right">
            <button
              type="button"
              onClick={() => onReserveClick('Signature Suite')}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#252A25] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F0E6] transition-colors hover:bg-[#183D32] md:w-auto md:py-3"
            >
              Book your stay
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
