import { RESORT_IMAGES } from '../data/resortData';
import { EditorialReveal, ImageReveal } from './MotionPrimitives';
import ResortImage from './ResortImage';

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F4F0E6] py-24 text-[#252A25] md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Editorial Photograph */}
          <div className="lg:col-span-7">
            <ImageReveal className="group relative overflow-hidden bg-[#183D32]/10">
              <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[5/4]">
                <ResortImage
                  src={RESORT_IMAGES.about}
                  alt="Aurelle coastal infinity pool framed by tropical palms"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#252A25]/15 pt-3 text-[11px] tracking-[0.2em] text-[#252A25]/65 uppercase">
                <span>South Lagoon Atoll</span>
                <span>18 Private Villas</span>
              </div>
            </ImageReveal>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-5 lg:pl-4">
            <EditorialReveal>
              <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
                The Philosophy
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.03em] text-[#183D32] sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
                A WORLD AWAY FROM THE EVERYDAY.
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <div className="my-7 h-px w-16 bg-[#B89B70]" />
              <p className="font-sans text-base leading-relaxed font-light text-[#252A25]/85">
                Cradled between emerald coastal palms and an unbroken sapphire
                horizon, AURELLE is conceived as an intimate sanctuary of
                stillness. Here, natural limestone, weathered teak, and open-air
                pavilions surrender gently to the cadence of the tide.
              </p>
              <p className="mt-5 font-sans text-base leading-relaxed font-light text-[#252A25]/80">
                Inspired by the timeless grace of the Maldives, Bali, and the
                Seychelles, every stay is unhurried—guided by warm intuition,
                restorative rituals, and quiet luxury that lingers long after
                departure.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.22}>
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#252A25]/15 pt-7 sm:gap-4">
                <div>
                  <p className="font-serif text-2xl font-light text-[#183D32] sm:text-3xl">
                    42
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.14em] text-[#252A25]/70 uppercase sm:text-[11px] sm:tracking-[0.16em]">
                    Hectares Reserve
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-light text-[#183D32] sm:text-3xl">
                    18
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.14em] text-[#252A25]/70 uppercase sm:text-[11px] sm:tracking-[0.16em]">
                    Private Villas
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-light text-[#183D32] sm:text-3xl">
                    360°
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.14em] text-[#252A25]/70 uppercase sm:text-[11px] sm:tracking-[0.16em]">
                    Ocean Horizon
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
