import { EXPERIENCES } from '../data/resortData';
import { EditorialReveal, ImageReveal } from './MotionPrimitives';
import ResortImage from './ResortImage';

export default function Experiences() {
  return (
    <section
      id="experiences"
      className="bg-[#183D32] py-16 text-[#F4F0E6] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <EditorialReveal>
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
              Curated Moments
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light tracking-[0.03em] text-[#F4F0E6] sm:text-5xl">
              ISLAND EXPERIENCES
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.1}>
            <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#F4F0E6]/75">
              From dawn lagoon voyages to twilight spa rituals, every encounter
              is tailored to the natural rhythm of the island.
            </p>
          </EditorialReveal>
        </div>

        {/* Four Visual Experiences */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {EXPERIENCES.map((exp, idx) => (
            <ImageReveal
              key={exp.id}
              delay={0.07 * idx}
              className="group relative overflow-hidden bg-[#252A25]"
            >
              <div className="aspect-[16/11] w-full overflow-hidden">
                <ResortImage
                  src={exp.image}
                  alt={exp.title}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>

              {/* Subtle Editorial Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#183D32]/90 via-[#183D32]/25 to-transparent transition-opacity duration-500" />

              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="text-[10px] font-medium tracking-[0.28em] text-[#B89B70] uppercase">
                  {exp.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light tracking-wide text-[#FFFFFF] sm:text-[34px]">
                  {exp.title}
                </h3>
                <p className="mt-2.5 max-w-md font-sans text-sm leading-relaxed font-light text-[#F4F0E6]/85">
                  {exp.description}
                </p>
              </div>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
