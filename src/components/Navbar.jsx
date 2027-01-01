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
      // On desktop, stay transparent through the 900vh cinematic canvas; on mobile, switch cleanly after hero
      const threshold = isMobileHero
        ? window.innerHeight * 0.65
        : window.innerHeight * 8.95;
      setPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMobileHero]);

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        pastHero
          ? 'border-b border-[#252A25]/10 bg-[#F4F0E6]/95 backdrop-blur-md'
          : 'pointer-events-none bg-gradient-to-b from-[#141513]/72 via-[#141513]/30 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 md:px-12 md:py-5">
        <button
          type="button"
          onClick={() => onJumpToProgress(0)}
          className={`pointer-events-auto cursor-pointer font-serif text-xl font-normal tracking-[0.28em] uppercase transition-colors md:text-[22px] ${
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

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`pointer-events-auto inline-flex cursor-pointer items-center justify-center p-1 md:hidden ${
            pastHero
              ? 'text-[#183D32]'
              : 'text-[#F4F0E6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]'
          }`}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Minimal Mobile Menu */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-6 flex flex-col gap-4 border border-[#F4F0E6]/20 bg-[#181A17]/95 px-6 py-6 backdrop-blur-md md:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNav(item)}
              className={`cursor-pointer text-left text-xs font-medium tracking-[0.24em] uppercase transition-colors ${
                item.isReserve ? 'text-[#B89B70]' : 'text-[#F4F0E6]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
