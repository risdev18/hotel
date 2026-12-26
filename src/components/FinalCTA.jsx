import { RESORT_IMAGES } from '../data/resortData';
import { EditorialReveal } from './MotionPrimitives';
import ResortImage from './ResortImage';

export default function FinalCTA({ onReserveClick }) {
  return (
    <section className="relative flex min-h-[72vh] w-full items-center justify-center overflow-hidden bg-[#183D32]">
      <ResortImage
        src={RESORT_IMAGES.finalCta}
        alt="Tropical sunset horizon at Aurelle resort"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#183D32]/85 via-[#252A25]/45 to-[#252A25]/40" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-24 text-center text-[#FFFFFF]">
        <EditorialReveal>
          <p className="text-[11px] font-medium tracking-[0.35em] text-[#F4F0E6]/85 uppercase">
            Begin Your Journey
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.05em] text-[#FFFFFF] sm:text-5xl md:text-6xl">
            YOUR ESCAPE IS CALLING.
          </h2>
          <p className="mx-auto mt-5 max-w-lg font-sans text-base font-light tracking-wide text-[#F4F0E6]/90">
            Discover a destination where every moment becomes a memory.
          </p>

          <button
            type="button"
            onClick={onReserveClick}
            className="mt-10 cursor-pointer bg-[#B89B70] px-10 py-4 text-[11px] font-medium tracking-[0.24em] text-[#252A25] uppercase transition-all duration-300 hover:bg-[#F4F0E6]"
          >
            Reserve Your Stay
          </button>
        </EditorialReveal>
      </div>
    </section>
  );
}
