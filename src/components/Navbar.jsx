import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'The Hotel', sectionId: '#about' },
  { label: 'Suites', sectionId: '#villas' },
  { label: 'Experiences', sectionId: '#experiences' },
  { label: 'Gallery', sectionId: '#gallery' },
  { label: 'Reserve', isReserve: true },
];

export default function Navbar({
  isMobileHero = false,
  onJumpToProgress,
  onReserveClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = isMobileHero
        ? window.innerHeight * 2.85
        : window.innerHeight * 8.95;
      setPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobileHero]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (item) => {
    setMobileOpen(false);
    if (item.isReserve) {
      onReserveClick();
      return;
    }
    const target = document.querySelector(item.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          pastHero
            ? 'border-b border-[#252A25]/10 bg-[#F4F0E6]/95 backdrop-blur-md'
            : 'pointer-events-none bg-gradient-to-b from-[#141513]/72 via-[#141513]/28 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 md:px-12 md:py-5">
          <button
            type="button"
            onClick={() => onJumpToProgress(0)}
            className={`pointer-events-auto inline-flex min-h-[44px] cursor-pointer items-center font-serif text-xl font-normal tracking-[0.28em] uppercase transition-colors md:text-[22px] ${
              pastHero
                ? 'text-[#183D32] hover:text-[#B89B70]'
                : 'text-[#F4F0E6] drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] hover:text-[#B89B70]'
            }`}
          >
            AURELLE
          </button>

          {/* Desktop Links */}
          <nav
            className="pointer-events-auto hidden items-center gap-8 md:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item)}
                className={`cursor-pointer text-[11px] font-medium tracking-[0.22em] uppercase transition-colors ${
                  item.isReserve
                    ? pastHero
                      ? 'bg-[#183D32] px-5 py-2 text-[#F4F0E6] hover:bg-[#252A25]'
                      : 'text-[#B89B70] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] hover:text-[#F4F0E6]'
                    : pastHero
                      ? 'text-[#252A25]/85 hover:text-[#183D32]'
                      : 'text-[#F4F0E6]/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] hover:text-[#B89B70]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle (>=44px tap target) */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className={`pointer-events-auto inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center md:hidden ${
              pastHero
                ? 'text-[#183D32]'
                : 'text-[#F4F0E6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]'
            }`}
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu with large links & clear close button */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#183D32] px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] text-[#F4F0E6] md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-2xl tracking-[0.28em] uppercase">
              AURELLE
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-[48px] w-[48px] cursor-pointer items-center justify-center border border-[#F4F0E6]/25 text-[#F4F0E6]"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.filter((i) => !i.isReserve).map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item)}
                className="flex min-h-[56px] cursor-pointer items-center text-left font-serif text-4xl font-light tracking-wide text-[#F4F0E6] transition-colors active:text-[#B89B70]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => handleNav({ isReserve: true })}
            className="h-[52px] w-full cursor-pointer bg-[#B89B70] text-xs font-medium tracking-[0.22em] text-[#141513] uppercase"
          >
            Reserve your stay
          </button>
        </div>
      )}
    </>
  );
}
