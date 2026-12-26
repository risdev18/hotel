import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, ChevronLeft } from 'lucide-react';
import { SHOWCASE_SUITES } from '../data/resortData';

gsap.registerPlugin(ScrollTrigger);

const ARRIVAL_SCENES = {
  exterior:
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=85',
  driveway:
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1920&q=85',
  reception:
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1920&q=85',
  lobby:
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1920&q=85',
};

const STAGE_LABELS = [
  '01 Exterior & Gate',
  '02 Arrival Driveway',
  '03 Reception Welcome',
  '04 Grand Lobby',
];

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function drawCoverImage(ctx, img, w, h, zoom = 1, offsetX = 0, offsetY = 0, alpha = 1) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = w / h;
  let drawW, drawH;
  if (canvasRatio > imgRatio) {
    drawW = w * zoom;
    drawH = (w / imgRatio) * zoom;
  } else {
    drawH = h * zoom;
    drawW = h * imgRatio * zoom;
  }
  const x = (w - drawW) / 2 + offsetX;
  const y = (h - drawH) / 2 + offsetY;
  ctx.drawImage(img, x, y, drawW, drawH);
  ctx.restore();
}

function drawEntranceGates(ctx, w, h, openProgress) {
  // Gate opens from 0 -> 1; leaves clear architectural portal as camera pushes in
  if (openProgress >= 0.995) return;

  const portalW = Math.min(w * 0.44, 520);
  const portalH = Math.min(h * 0.62, 540);
  const portalX = (w - portalW) / 2;
  const portalY = h * 0.24;

  // Warm interior light spill widening as gates part
  const lightAlpha = lerp(0.08, 0.48, openProgress) * (1 - openProgress * 0.7);
  const spillGrad = ctx.createRadialGradient(
    w / 2,
    portalY + portalH * 0.65,
    10,
    w / 2,
    portalY + portalH * 0.65,
    portalW * (0.4 + openProgress * 0.9)
  );
  spillGrad.addColorStop(0, `rgba(244, 224, 180, ${lightAlpha})`);
  spillGrad.addColorStop(1, 'rgba(24, 61, 50, 0)');
  ctx.fillStyle = spillGrad;
  ctx.fillRect(0, 0, w, h);

  // Two articulated gate panels with perspective foreshortening
  const halfW = portalW / 2;
  const swingAngle = openProgress * (Math.PI * 0.46);
  const panelWidth = Math.max(4, halfW * Math.cos(swingAngle));
  const perspectiveShift = Math.sin(swingAngle) * 26;
  const gateAlpha = 1 - Math.max(0, (openProgress - 0.8) / 0.2);

  ctx.save();
  ctx.globalAlpha = gateAlpha;

  const drawPanel = (isLeft) => {
    const xOuter = isLeft ? portalX : portalX + portalW;
    const xInner = isLeft ? xOuter + panelWidth : xOuter - panelWidth;

    // Cast shadow on stone forecourt
    ctx.fillStyle = `rgba(18, 22, 18, ${0.42 * (1 - openProgress * 0.6)})`;
    ctx.beginPath();
    ctx.moveTo(xOuter, portalY + portalH);
    ctx.lineTo(xInner, portalY + portalH + perspectiveShift * 0.8);
    ctx.lineTo(xInner + (isLeft ? -28 : 28), portalY + portalH + 46);
    ctx.lineTo(xOuter, portalY + portalH + 18);
    ctx.closePath();
    ctx.fill();

    // Carved teak & dark bronze gate body
    const grad = ctx.createLinearGradient(xOuter, portalY, xInner, portalY);
    grad.addColorStop(0, '#22261F');
    grad.addColorStop(0.5, '#183D32');
    grad.addColorStop(1, '#1A1E18');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(xOuter, portalY);
    ctx.lineTo(xInner, portalY - perspectiveShift * 0.35);
    ctx.lineTo(xInner, portalY + portalH + perspectiveShift * 0.35);
    ctx.lineTo(xOuter, portalY + portalH);
    ctx.closePath();
    ctx.fill();

    // Champagne-gold architectural frame & vertical lattice bars
    ctx.strokeStyle = 'rgba(184, 155, 112, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const bars = 4;
    for (let i = 1; i < bars; i++) {
      const t = i / bars;
      const bx = lerp(xOuter, xInner, t);
      const topY = lerp(portalY, portalY - perspectiveShift * 0.35, t);
      const botY = lerp(portalY + portalH, portalY + portalH + perspectiveShift * 0.35, t);
      ctx.beginPath();
      ctx.moveTo(bx, topY + 14);
      ctx.lineTo(bx, botY - 14);
      ctx.strokeStyle = 'rgba(184, 155, 112, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  };

  drawPanel(true);
  drawPanel(false);
  ctx.restore();
}

function drawArrivalVehicle(ctx, w, h, driveProgress) {
  // Vehicle approaches from gate into porte-cochère (driveProgress: 0 -> 1)
  if (driveProgress <= 0 || driveProgress >= 1) return;

  const fadeIn = clamp01(driveProgress / 0.14);
  const fadeOut = clamp01((1 - driveProgress) / 0.16);
  const alpha = Math.min(fadeIn, fadeOut);

  // Vanishing point trajectory
  const scale = lerp(0.32, 1.08, driveProgress);
  const cx = w * lerp(0.54, 0.5, driveProgress);
  const cy = h * lerp(0.62, 0.78, driveProgress);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Ground reflection & shadow
  const shadowGrad = ctx.createRadialGradient(0, 32, 10, 0, 32, 165);
  shadowGrad.addColorStop(0, 'rgba(12, 15, 12, 0.85)');
  shadowGrad.addColorStop(1, 'rgba(12, 15, 12, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 34, 165, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm LED headlight beams projecting forward
  const beamGrad = ctx.createRadialGradient(0, 20, 8, 0, 60, 210);
  beamGrad.addColorStop(0, 'rgba(255, 240, 205, 0.42)');
  beamGrad.addColorStop(1, 'rgba(255, 240, 205, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(-70, 12);
  ctx.lineTo(-140, 95);
  ctx.lineTo(140, 95);
  ctx.lineTo(70, 12);
  ctx.closePath();
  ctx.fill();

  // Sleek luxury SUV/sedan front-three-quarter silhouette
  const bodyGrad = ctx.createLinearGradient(0, -58, 0, 28);
  bodyGrad.addColorStop(0, '#2B302C');
  bodyGrad.addColorStop(0.5, '#171A17');
  bodyGrad.addColorStop(1, '#0E100E');

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-105, 18);
  ctx.lineTo(-100, -14);
  ctx.lineTo(-68, -48);
  ctx.lineTo(68, -48);
  ctx.lineTo(100, -14);
  ctx.lineTo(105, 18);
  ctx.quadraticCurveTo(0, 28, -105, 18);
  ctx.closePath();
  ctx.fill();

  // Windshield reflection
  const glassGrad = ctx.createLinearGradient(-55, -44, 55, -14);
  glassGrad.addColorStop(0, 'rgba(184, 155, 112, 0.35)');
  glassGrad.addColorStop(0.5, 'rgba(244, 240, 230, 0.18)');
  glassGrad.addColorStop(1, 'rgba(24, 61, 50, 0.4)');
  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.moveTo(-60, -42);
  ctx.lineTo(60, -42);
  ctx.lineTo(82, -16);
  ctx.lineTo(-82, -16);
  ctx.closePath();
  ctx.fill();

  // Headlights
  ctx.fillStyle = '#FFF5DF';
  ctx.fillRect(-88, -2, 26, 6);
  ctx.fillRect(62, -2, 26, 6);

  // Champagne-gold grille accent
  ctx.strokeStyle = 'rgba(184, 155, 112, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-32, -3, 64, 14);

  ctx.restore();
}

export default function CinematicArrival({ onReserveClick }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef({});
  const progressRef = useRef(0);

  const [activeStage, setActiveStage] = useState(0);
  const [selectedSuite, setSelectedSuite] = useState(null);
  const [dateRange, setDateRange] = useState('14 – 18 Oct');
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const dateOptions = [
    '14 – 18 Oct',
    '22 – 27 Oct',
    '04 – 09 Nov',
    '18 – 23 Dec',
  ];

  useEffect(() => {
    // Preload all 4 arrival scene photographs for smooth scrub rendering
    Object.entries(ARRIVAL_SCENES).forEach(([key, src]) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = src;
      img.onload = () => {
        imagesRef.current[key] = img;
        renderFrame(progressRef.current);
      };
      imagesRef.current[key] = img;
    });

    const renderFrame = (p) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const imgs = imagesRef.current;

      // Stage 1: 0.00 -> 0.28 (Exterior + Gate Opening + Forward Push)
      // Stage 2: 0.24 -> 0.54 (Driveway + Vehicle Entering)
      // Stage 3: 0.50 -> 0.78 (Reception Arrival + Staff Welcome)
      // Stage 4: 0.74 -> 1.00 (Grand Lobby + Suite Cards)

      if (p < 0.30) {
        const t1 = clamp01(p / 0.28);
        const zoom = lerp(1.0, 1.28, t1);
        drawCoverImage(ctx, imgs.exterior, w, h, zoom, 0, 0, 1);
        drawEntranceGates(ctx, w, h, clamp01(t1 * 1.15));
      }

      if (p >= 0.22 && p < 0.56) {
        const fadeIn = clamp01((p - 0.22) / 0.08);
        const t2 = clamp01((p - 0.24) / 0.28);
        const zoom = lerp(1.0, 1.22, t2);
        drawCoverImage(ctx, imgs.driveway, w, h, zoom, 0, 0, fadeIn);
        drawArrivalVehicle(ctx, w, h, t2);
      }

      if (p >= 0.48 && p < 0.80) {
        const fadeIn = clamp01((p - 0.48) / 0.08);
        const t3 = clamp01((p - 0.50) / 0.26);
        const zoom = lerp(1.02, 1.18, t3);
        const panX = lerp(-14, 10, t3);
        drawCoverImage(ctx, imgs.reception, w, h, zoom, panX, 0, fadeIn);
      }

      if (p >= 0.72) {
        const fadeIn = clamp01((p - 0.72) / 0.08);
        const t4 = clamp01((p - 0.74) / 0.26);
        const zoom = lerp(1.0, 1.14, t4);
        drawCoverImage(ctx, imgs.lobby, w, h, zoom, 0, 0, fadeIn);
      }

      // Atmospheric architectural vignette
      const vig = ctx.createLinearGradient(0, 0, 0, h);
      vig.addColorStop(0, 'rgba(24, 61, 50, 0.42)');
      vig.addColorStop(0.5, 'rgba(37, 42, 37, 0.16)');
      vig.addColorStop(1, 'rgba(24, 61, 50, 0.68)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      ctx.restore();
    };

    const ctxGsap = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=3800',
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          renderFrame(self.progress);

          if (self.progress < 0.25) setActiveStage(0);
          else if (self.progress < 0.50) setActiveStage(1);
          else if (self.progress < 0.75) setActiveStage(2);
          else setActiveStage(3);
        },
      });

      const onResize = () => {
        renderFrame(progressRef.current);
        trigger.refresh();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }, containerRef);

    renderFrame(0);
    return () => ctxGsap.revert();
  }, []);

  const jumpToStage = (stageIndex) => {
    const targetProgress = [0.02, 0.36, 0.62, 0.88][stageIndex];
    const st = ScrollTrigger.getAll().find(
      (t) => t.trigger === containerRef.current
    );
    if (st) {
      const scrollTarget = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#183D32] text-[#FFFFFF]"
    >
      {/* Scroll-Scrubbed Canvas Stage */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-label="Cinematic hotel arrival sequence"
      />

      {/* Selected Suite Overlay when user clicks a card in Stage 4 */}
      {selectedSuite && (
        <div className="absolute inset-0 z-20">
          <img
            src={selectedSuite.image}
            alt={selectedSuite.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#183D32]/75 via-transparent to-[#252A25]/45" />
        </div>
      )}

      {/* Stage-Synchronized Editorial Overlays */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-24 pb-8 md:px-10 lg:px-14">
        {/* Top Row: Stage Indicator */}
        <div className="flex items-center justify-between">
          <div className="hidden items-center gap-4 sm:flex">
            {STAGE_LABELS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setSelectedSuite(null);
                  jumpToStage(idx);
                }}
                className={`cursor-pointer text-[10px] tracking-[0.22em] uppercase transition-colors ${
                  activeStage === idx && !selectedSuite
                    ? 'font-medium text-[#B89B70]'
                    : 'text-[#F4F0E6]/55 hover:text-[#FFFFFF]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-[10px] tracking-[0.25em] text-[#F4F0E6]/75 uppercase sm:ml-auto">
            Scroll to travel inside ↓
          </span>
        </div>

        {/* Middle / Bottom Stage Content */}
        {!selectedSuite ? (
          <div className="relative flex flex-1 items-end pb-4">
            {/* Stage 1: Exterior & Gate */}
            <div
              className={`max-w-xl transition-all duration-500 ${
                activeStage === 0
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none absolute bottom-4 translate-y-4 opacity-0'
              }`}
            >
              <h1 className="font-serif text-5xl leading-[1.03] font-light text-[#FFFFFF] sm:text-6xl md:text-7xl">
                A stay worth
                <br />
                arriving for.
              </h1>
              <p className="mt-4 font-sans text-sm font-light tracking-wide text-[#F4F0E6]/85 sm:text-base">
                Scroll to part the gates and enter AURELLE.
              </p>
              <button
                type="button"
                onClick={() => jumpToStage(1)}
                className="mt-6 cursor-pointer border border-[#F4F0E6]/75 bg-[#252A25]/35 px-7 py-3 text-[11px] font-medium tracking-[0.22em] text-[#FFFFFF] uppercase backdrop-blur-sm transition-colors hover:bg-[#F4F0E6] hover:text-[#252A25]"
              >
                Step Inside
              </button>
            </div>

            {/* Stage 2: Vehicle Entering Driveway */}
            <div
              className={`max-w-md transition-all duration-500 ${
                activeStage === 1
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none absolute bottom-4 translate-y-4 opacity-0'
              }`}
            >
              <p className="text-[10px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
                Private Arrival
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-[1.08] font-light text-[#FFFFFF] sm:text-5xl">
                Through the palms,
                <br />
                into stillness.
              </h2>
            </div>

            {/* Stage 3: Reception & Staff Welcome (Top-Right like video) */}
            <div
              className={`ml-auto self-start pt-8 text-right transition-all duration-500 ${
                activeStage === 2
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none absolute top-8 right-0 translate-y-4 opacity-0'
              }`}
            >
              <h2 className="font-serif text-5xl leading-[1.04] font-light text-[#FFFFFF] sm:text-6xl">
                Make yourself
                <br />
                at home.
              </h2>
              <p className="mt-3 font-sans text-sm font-light tracking-wide text-[#F4F0E6]/85">
                A personal welcome, from the moment you arrive.
              </p>
            </div>

            {/* Stage 4: Grand Lobby + 2x2 Frosted Villa Grid (Right-Aligned like video) */}
            <div
              className={`ml-auto w-full max-w-xl self-center transition-all duration-500 ${
                activeStage === 3
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none absolute right-0 translate-y-6 opacity-0'
              }`}
            >
              <h2 className="font-serif text-4xl leading-[1.06] font-light text-[#FFFFFF] sm:text-5xl">
                Find your kind
                <br />
                of stay.
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3.5 sm:gap-4">
                {SHOWCASE_SUITES.map((suite) => (
                  <button
                    key={suite.id}
                    type="button"
                    onClick={() => setSelectedSuite(suite)}
                    className="group cursor-pointer overflow-hidden rounded-sm border border-[#F4F0E6]/35 bg-[#252A25]/55 p-2 text-center backdrop-blur-md transition-all duration-300 hover:border-[#B89B70] hover:bg-[#183D32]/80"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={suite.image}
                        alt={suite.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-2 pb-1">
                      <p className="font-serif text-base font-normal tracking-wide text-[#FFFFFF] sm:text-lg">
                        {suite.name}
                      </p>
                      <p className="text-[11px] tracking-[0.14em] text-[#F4F0E6]/75">
                        {suite.size} · {suite.pricePerNight}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Floating Bottom Frosted-Ivory Booking Bar (Video Scene 4) */
          <div className="mt-auto w-full pb-2">
            <button
              type="button"
              onClick={() => setSelectedSuite(null)}
              className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[11px] tracking-[0.2em] text-[#F4F0E6]/90 uppercase transition-colors hover:text-[#B89B70]"
            >
              <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Back to Lobby
            </button>

            <div className="grid grid-cols-1 items-center gap-4 rounded-sm bg-[#F4F0E6]/95 p-5 text-[#252A25] backdrop-blur-md md:grid-cols-12 md:gap-6 md:px-8 md:py-5">
              <div className="md:col-span-5">
                <h3 className="font-serif text-2xl font-normal text-[#183D32] sm:text-3xl">
                  {selectedSuite.name}
                </h3>
                <p className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-[#252A25]/65 uppercase">
                  Your Private Retreat · {selectedSuite.pricePerNight} / Night
                </p>
              </div>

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

              <div className="md:col-span-3 md:text-right">
                <button
                  type="button"
                  onClick={() => onReserveClick(selectedSuite.name)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#183D32] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F4F0E6] transition-colors hover:bg-[#252A25] md:w-auto"
                >
                  Book your stay
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
