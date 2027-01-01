import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/resortData';
import { EditorialReveal, ImageReveal } from './MotionPrimitives';
import ResortImage from './ResortImage';

export default function Gallery({ onSelectImage }) {
  return (
    <section
      id="gallery"
      className="bg-[#F4F0E6] py-16 text-[#252A25] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <EditorialReveal>
            <p className="text-[11px] font-medium tracking-[0.3em] text-[#B89B70] uppercase">
              Visual Journal
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light tracking-[0.03em] text-[#183D32] sm:text-5xl">
              LIFE AT AURELLE
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.1}>
            <p className="max-w-md font-sans text-sm leading-relaxed font-light text-[#252A25]/75">
              A quiet study of sun-washed architecture, mirror-still pools, and
              coastal dining. Select any frame to view in detail.
            </p>
          </EditorialReveal>
        </div>

        {/* Asymmetrical Photography Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <ImageReveal key={item.id} delay={0.05 * idx} className={item.span}>
              <button
                type="button"
                onClick={() => onSelectImage(idx)}
                aria-label={`Open gallery image: ${item.title}`}
                className="group relative block h-full w-full cursor-pointer overflow-hidden bg-[#183D32]/10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32]"
              >
                <ResortImage
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#183D32]/0 transition-colors duration-500 group-hover:bg-[#183D32]/35" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <div className="text-[#FFFFFF]">
                    <span className="block text-[10px] tracking-[0.25em] text-[#F4F0E6]/85 uppercase">
                      {item.category}
                    </span>
                    <span className="font-serif text-xl font-normal tracking-wide">
                      {item.title}
                    </span>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center bg-[#F4F0E6]/90 text-[#183D32]">
                    <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </button>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
