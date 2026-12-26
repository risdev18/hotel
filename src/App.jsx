import { useCallback, useRef, useState } from 'react';
import About from './components/About';
import CinematicExperience from './components/CinematicExperience';
import Experiences from './components/Experiences';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Lightbox from './components/Lightbox';
import Navbar from './components/Navbar';
import ReservationModal from './components/ReservationModal';
import Testimonials from './components/Testimonials';
import VillaModal from './components/VillaModal';
import Villas from './components/Villas';
import { GALLERY_ITEMS } from './data/resortData';

export default function App() {
  const jumpFnRef = useRef(() => {});
  const [selectedVilla, setSelectedVilla] = useState(null);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationVilla, setReservationVilla] = useState('Signature Suite');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleRegisterJump = useCallback((fn) => {
    jumpFnRef.current = fn;
  }, []);

  const openReservation = (villaName = 'Signature Suite') => {
    setSelectedVilla(null);
    setReservationVilla(villaName);
    setReservationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F0E6] text-[#252A25]">
      <Navbar
        onJumpToProgress={(p) => jumpFnRef.current(p)}
        onReserveClick={() => openReservation('Signature Suite')}
      />

      <main>
        <CinematicExperience
          onRegisterJump={handleRegisterJump}
          onReserveClick={(villaName) => openReservation(villaName)}
        />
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
