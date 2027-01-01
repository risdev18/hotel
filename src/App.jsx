import { useCallback, useEffect, useRef, useState } from 'react';
import About from './components/About';
import CinematicExperience from './components/CinematicExperience';
import Experiences from './components/Experiences';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Lightbox from './components/Lightbox';
import MobileLanding from './components/MobileLanding';
import Navbar from './components/Navbar';
import ReservationModal from './components/ReservationModal';
import Testimonials from './components/Testimonials';
import VillaModal from './components/VillaModal';
import Villas from './components/Villas';
import { GALLERY_ITEMS } from './data/resortData';

function detectMobileView() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || window.innerHeight > window.innerWidth * 1.05;
}

export default function App() {
  const jumpFnRef = useRef(() => {});
  const [isMobileView, setIsMobileView] = useState(detectMobileView);
  const [selectedVilla, setSelectedVilla] = useState(null);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationVilla, setReservationVilla] = useState('Signature Suite');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const onResize = () => setIsMobileView(detectMobileView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleRegisterJump = useCallback((fn) => {
    jumpFnRef.current = fn;
  }, []);

  const openReservation = (villaName = 'Signature Suite') => {
    setSelectedVilla(null);
    setReservationVilla(villaName);
    setReservationOpen(true);
  };

  const handleLogoClick = () => {
    if (isMobileView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      jumpFnRef.current(0);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F4F0E6] text-[#252A25]">
      <Navbar
        isMobileHero={isMobileView}
        onJumpToProgress={handleLogoClick}
        onReserveClick={() => openReservation('Signature Suite')}
      />

      <main>
        {isMobileView ? (
          <MobileLanding
            onReserveClick={(villaName) => openReservation(villaName)}
          />
        ) : (
          <CinematicExperience
            onRegisterJump={handleRegisterJump}
            onReserveClick={(villaName) => openReservation(villaName)}
          />
        )}
        <About />
        <Villas onSelectVilla={(villa) => setSelectedVilla(villa)} />
        <Experiences />
        <Gallery onSelectImage={(index) => setLightboxIndex(index)} />
        <Testimonials />
        <FinalCTA onReserveClick={() => openReservation('Signature Suite')} />
      </main>

      <Footer />

      <VillaModal
        villa={selectedVilla}
        onClose={() => setSelectedVilla(null)}
        onReserve={(villaName) => openReservation(villaName)}
      />

      <ReservationModal
        isOpen={reservationOpen}
        initialVilla={reservationVilla}
        onClose={() => setReservationOpen(false)}
      />

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
