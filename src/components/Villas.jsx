import { ArrowUpRight, Users } from 'lucide-react';
import { VILLAS } from '../data/resortData';
import { EditorialReveal, ImageReveal } from './MotionPrimitives';
import ResortImage from './ResortImage';

export default function Villas({ onSelectVilla }) {
  return (
    <section
      id="villas"
      className="border-t border-[#252A25]/10 bg-[#FFFFFF] py-24 text-[#252A25] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <EditorialReveal>
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
              Accommodations
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light tracking-[0.03em] text-[#183D32] sm:text-5xl">
              PRIVATE VILLAS &amp; SANCTUARIES
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.1}>
            <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#252A25]/75">
              Each residence is thoughtfully sited for complete privacy, framed
              by organic textures and seamless indoor-outdoor living.
            </p>
          </EditorialReveal>
        </div>

        {/* Three Villa Cards */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {VILLAS.map((villa, idx) => (
            <ImageReveal
              key={villa.id}
              delay={0.08 * idx}
              className="group flex flex-col justify-between bg-[#F4F0E6]/45 transition-colors duration-500 hover:bg-[#F4F0E6]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#183D32]/10">
                  <ResortImage
                    src={villa.image}
                    alt={villa.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-7 pb-6">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-[#252A25]/65 uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#B89B70]" strokeWidth={1.5} />
                      {villa.capacity}
                    </span>
                    <span>{villa.size}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-normal tracking-wide text-[#183D32] sm:text-[28px]">
                    {villa.name}
                  </h3>

                  <p className="mt-3 font-sans text-sm leading-relaxed font-light text-[#252A25]/80">
                    {villa.shortDescription}
                  </p>
                </div>
              </div>

              <div className="mx-7 mb-7 flex items-center justify-between border-t border-[#252A25]/12 pt-5">
                <div>
                  <span className="block text-[10px] tracking-[0.2em] text-[#252A25]/55 uppercase">
                    Starting from
                  </span>
                  <span className="font-serif text-xl font-medium text-[#183D32]">
                    {villa.pricePerNight}
                    <span className="font-sans text-xs font-light text-[#252A25]/60">
                      {' '}
                      / night
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectVilla(villa)}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#183D32]/30 px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#183D32] uppercase transition-all duration-300 hover:border-[#183D32] hover:bg-[#183D32] hover:text-[#F4F0E6]"
                >
                  View Details
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
