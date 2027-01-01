import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/resortData';
import { EditorialReveal } from './MotionPrimitives';

export default function Testimonials() {
  return (
    <section className="border-t border-[#252A25]/10 bg-[#FFFFFF] py-16 text-[#252A25] md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-14">
        <EditorialReveal className="text-center">
          <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
            Guest Reflections
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light tracking-[0.03em] text-[#183D32] sm:text-5xl">
            WHISPERS FROM THE ISLAND
          </h2>
        </EditorialReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <EditorialReveal
              key={item.id}
              delay={0.1 * idx}
              className="flex flex-col justify-between border-t border-[#252A25]/15 bg-[#F4F0E6]/45 p-8"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#B89B70]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="h-3.5 w-3.5 fill-[#B89B70] text-[#B89B70]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                <blockquote className="mt-6 font-serif text-xl leading-relaxed font-normal italic text-[#183D32] sm:text-[22px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 border-t border-[#252A25]/10 pt-4">
                <p className="font-sans text-sm font-medium tracking-wide text-[#252A25]">
                  {item.guest}
                </p>
                <p className="mt-0.5 text-xs tracking-wider text-[#252A25]/60">
                  {item.origin}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>

        <p className="mt-10 text-center text-[11px] tracking-[0.18em] text-[#252A25]/45 uppercase">
          Illustrative guest reflections · Portfolio demonstration content
        </p>
      </div>
    </section>
  );
}
