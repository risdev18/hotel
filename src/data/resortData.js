export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const RESORT_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=85',
  welcome: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=85',
  about: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85',
  finalCta: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85',
  fallback: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
};

export const NAV_LINKS = [
  { label: 'The Resort', href: '#about' },
  { label: 'Villas', href: '#villas' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
];

export const VILLAS = [
  {
    id: 'ocean-view-villa',
    name: 'Ocean View Villa',
    tagline: 'Elevated timber pavilion above the turquoise reef',
    shortDescription:
      'Suspended gracefully above crystalline shallows, featuring hand-carved teak interiors, a sun-drenched deck, and uninterrupted horizon views.',
    fullDescription:
      'Designed to dissolve the boundary between architecture and sea, the Ocean View Villa pairs warm Indonesian teak with breezy linen drapery. Wake to gentle lagoon currents, lounge on your cantilevered sun terrace, and descend directly into warm coral waters.',
    capacity: '2 Guests',
    size: '145 sq. m.',
    pricePerNight: '₹85,000',
    image:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1600&q=85',
    amenities: [
      'Private cantilevered sun deck with reef ladder',
      'Deep soaking limestone bathtub overlooking the horizon',
      'Dedicated island host & daily breakfast in-villa',
      'Bespoke organic linen bedding & pillow menu',
    ],
  },
  {
    id: 'private-pool-residence',
    name: 'Private Pool Residence',
    tagline: 'Secluded tropical courtyard with an infinity plunge pool',
    shortDescription:
      'Framed by fragrant frangipani gardens and volcanic stone walls, offering an intimate infinity pool, outdoor rain shower, and shaded daybed pavilion.',
    fullDescription:
      'Tucked within lush coastal flora for absolute stillness, the Private Pool Residence is an oasis of natural stone, woven rattan, and filtered sunlight. Spend unhurried afternoons beside your temperature-controlled infinity pool and dine beneath a canopy of stars.',
    capacity: '2–4 Guests',
    size: '220 sq. m.',
    pricePerNight: '₹1,25,000',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
    amenities: [
      '12-metre private infinity pool & sunken lounge',
      'Open-air garden pavilion with dual rain showers',
      'Private cellar curated with biodynamic wines',
      'Complimentary sunset wellness ritual for two',
    ],
  },
  {
    id: 'beachfront-sanctuary',
    name: 'Beachfront Sanctuary',
    tagline: 'Direct powder-sand access & two-pavilion coastal estate',
    shortDescription:
      'Our signature coastal estate opening directly onto a private crescent of white sand, complete with dining sala, expansive pool, and personal butler.',
    fullDescription:
      'Positioned on the quietest stretch of the island’s western shore, the Beachfront Sanctuary is crafted for families or discerning travellers seeking effortless space. Two interconnected sleeping pavilions frame a mirror-still pool that meets the Indian Ocean.',
    capacity: '4–6 Guests',
    size: '380 sq. m.',
    pricePerNight: '₹1,95,000',
    image:
      'https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?auto=format&fit=crop&w=1600&q=85',
    amenities: [
      'Private stretch of beachfront with shaded cabanas',
      '24-hour dedicated sanctuary butler & private chef on call',
      'Two master bedroom suites with oceanfront terraces',
      'Private sunset dhoni excursion included per stay',
    ],
  },
];

export const SHOWCASE_SUITES = [
  ...VILLAS,
  {
    id: 'sunset-overwater-suite',
    name: 'Sunset Overwater Suite',
    tagline: 'Panoramas of amber dusk above the western lagoon',
    shortDescription:
      'An expansive overwater retreat featuring a sunken ocean hammock, infinity plunge pool, and private sunset deck.',
    fullDescription:
      'Set at the farthest tip of our timber jetty, the Sunset Overwater Suite offers uninterrupted 270-degree views of the Indian Ocean as day softens into gold.',
    capacity: '2 Guests',
    size: '260 sq. m.',
    pricePerNight: '₹1,65,000',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=85',
    amenities: [
      'Private overwater infinity plunge pool & sun net',
      'Direct lagoon access & sunset champagne service',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'wellness-spa',
    title: 'Wellness & Spa',
    subtitle: 'Holistic Rituals',
    description:
      'Overwater treatment pavilions offering Ayurvedic therapies, sound healing, and botanical steam rituals.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'ocean-adventures',
    title: 'Ocean Adventures',
    subtitle: 'Reef & Lagoon',
    description:
      'Guided marine biologist snorkelling, serene paddleboarding at dawn, and private reef diving.',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'private-dining',
    title: 'Private Dining',
    subtitle: 'Coastal Gastronomy',
    description:
      'Candlelit sandbank tasting menus crafted from line-caught seafood and island-foraged herbs.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'sunset-escapes',
    title: 'Sunset Escapes',
    subtitle: 'Golden Hour Sails',
    description:
      'Unwind aboard our handcrafted wooden yacht with champagne as amber skies melt into the sea.',
    image:
      'https://images.unsplash.com/photo-1576682046480-da199ed1cf03?auto=format&fit=crop&w=1600&q=85',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Horizon Infinity Pool',
    category: 'Resort',
    span: 'md:col-span-7 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-[540px]',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: 'g2',
    title: 'Turquoise Lagoon Walkways',
    category: 'Villas',
    span: 'md:col-span-5 aspect-[4/3] md:h-[260px]',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'g3',
    title: 'Open-Air Villa Living',
    category: 'Villas',
    span: 'md:col-span-5 aspect-[4/3] md:h-[260px]',
    image:
      'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'g4',
    title: 'Palm-Fringed Poolside Terrace',
    category: 'Swimming Pool',
    span: 'md:col-span-4 aspect-[4/3] md:h-[320px]',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'g5',
    title: 'Secluded Ivory Shoreline',
    category: 'Beach',
    span: 'md:col-span-4 aspect-[4/3] md:h-[320px]',
    image:
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'g6',
    title: 'Lantern-Lit Coastal Pavilion',
    category: 'Dining',
    span: 'md:col-span-4 aspect-[4/3] md:h-[320px]',
    image:
      'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1400&q=85',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Time seems to soften the moment your boat touches the jetty. Waking to the sound of the reef from our timber terrace felt like stepping into another rhythm of life.',
    guest: 'Ananya & Vikram Mehta',
    origin: 'Mumbai — Private Pool Residence',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Aurelle understands restraint. Nothing feels loud or hurried—just warm limestone, salt air, and the quiet intuition of a team who anticipates every wish.',
    guest: 'Elena Lindqvist',
    origin: 'Stockholm — Ocean View Villa',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Our sandbank dinner beneath a canopy of stars and the morning reef swim with the marine biologist remain the finest travel memories we have ever shared.',
    guest: 'Rohan Kapoor',
    origin: 'New Delhi — Beachfront Sanctuary',
    rating: 5,
  },
];
