export interface BranchLocation {
  slug: 'malad-west-mindspace' | 'kandivali-east-thakur-village';
  shortName: string;
  chipLabel: string;
  branchSelectValue: 'Mindspace (Malad West)' | 'Thakur Village (Kandivali East)';
  h1: string;
  metaTitle: string;
  metaDescription: string;
  area: string;
  address: string;
  landmark: string;
  postalCode: string;
  phoneDisplay: string;
  phoneHref: string;
  hoursWeekday: string;
  hoursSunday: string;
  weekdayOpens: string;
  weekdayCloses: string;
  sundayOpens: string;
  sundayCloses: string;
  peakHours: string;
  rating: string;
  reviewCountLabel: string;
  geo: { lat: number; lng: number };
  mapsQuery: string;
  sameAs: string[];
  heroImage: string;
  heroAlt: string;
  aboutHeading: string;
  aboutNarrative: string[];
  highlights: string[];
  gallery: Array<{ src: string; alt: string; caption: string }>;
  trainerSpotlight: {
    name: string;
    role: string;
    experience: string;
    quote: string;
    image: string;
  };
  localTestimonial: {
    quote: string;
    author: string;
    locality: string;
    source: string;
  };
  howToReach: {
    metro: string;
    roadAndAuto: string;
    parking: string;
  };
  isPrimary?: boolean;
}

/**
 * Single source of truth for SYRO Innovative Fitness Mumbai club locations.
 */
export const LOCATIONS: BranchLocation[] = [
  {
    slug: 'malad-west-mindspace',
    shortName: 'Mindspace Flagship',
    chipLabel: 'Mindspace Malad W',
    branchSelectValue: 'Mindspace (Malad West)',
    h1: 'Luxury Gym in Mindspace, Malad West — SYRO Flagship Sanctuary',
    metaTitle: 'Luxury Gym in Mindspace, Malad West',
    metaDescription:
      'Visit SYRO Innovative Fitness at Link House, Mindspace, New Link Road, Malad West. Ice plunge, red-light salt sauna, indoor running track, yoga room & SYRO Eats.',
    area: 'Malad West · Mindspace',
    address:
      '4th Floor, Link House, Mindspace, Chincholi Bunder, New Link Road, Malad West, Mumbai 400064',
    landmark: '4th Floor, Link House, New Link Road — steps from Mindspace & Inorbit',
    postalCode: '400064',
    phoneDisplay: '+91 90826 76005',
    phoneHref: 'tel:+919082676005',
    hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
    hoursSunday: 'Sun: 7:00 AM – 9:00 PM',
    weekdayOpens: '06:00',
    weekdayCloses: '23:00',
    sundayOpens: '07:00',
    sundayCloses: '21:00',
    peakHours: '7:00 PM – 9:30 PM',
    rating: '4.9★',
    reviewCountLabel: 'Top-rated Malad West wellness club',
    geo: { lat: 19.1802, lng: 72.8357 },
    mapsQuery:
      'Syro Fitness Innovative 4th Floor Link House Mindspace Chincholi Bunder New Link Road Malad West Mumbai 400064',
    sameAs: ['https://www.instagram.com/syrofitness/'],
    heroImage: '/images/syro-hero-club.jpg',
    heroAlt:
      'Architectural twilight training floor inside SYRO Innovative Fitness Mindspace, Malad West',
    aboutHeading: 'An architectural performance & recovery club above New Link Road',
    aboutNarrative: [
      'Occupying an expansive floor on the 4th level of Link House in Mindspace, Chincholi Bunder, SYRO Malad West was engineered for Mumbai professionals who refuse to choose between serious strength training and true recovery hospitality. Wide circulation lanes, imported biomechanical hardware, and calibrated acoustic lighting eliminate the cramped chaos of conventional suburban gyms.',
      'Beyond the free-weight and cardio decks, members move effortlessly from our indoor running and sled track into an acoustically insulated yoga sanctuary, reset inside the cold ice-plunge bath and Himalayan red-light salt-brick sauna, and refuel at SYRO Eats before returning to Mindspace or heading home.',
    ],
    highlights: [
      'Contrast Recovery Sanctuary: cold ice plunge & red-light Himalayan salt-brick sauna',
      'Dedicated architectural indoor running track with weighted sled conditioning',
      'SYRO Eats in-house nutrition cafe serving protein bowls, matcha & coffee',
      'Latest-generation imported strength & cardio biomechanics with zero-crowd layout',
      'Dedicated acoustically calm Yoga & Mind-Body Studio',
      'Spotless sanitized luxury locker suites, rain showers & concierge desk',
    ],
    gallery: [
      {
        src: '/images/syro-hero-club.jpg',
        alt: 'Main architectural training floor at SYRO Mindspace Malad West',
        caption: 'Link House 4th Floor — expansive uncrowded strength deck',
      },
      {
        src: '/images/syro-recovery-suite.jpg',
        alt: 'Ice plunge tub and Himalayan salt-brick red-light sauna at SYRO Malad West',
        caption: 'Contrast Recovery Suite — cold plunge & red-light salt sauna',
      },
      {
        src: '/images/syro-running-track.jpg',
        alt: 'Indoor sprint and running track with recessed floor lights at SYRO',
        caption: 'Indoor sprint & sled conditioning track',
      },
      {
        src: '/images/syro-eats-lounge.jpg',
        alt: 'SYRO Eats nutrition bar counter inside Mindspace club',
        caption: 'SYRO Eats — in-club performance nutrition bar',
      },
    ],
    trainerSpotlight: {
      name: 'Kabir Malhotra',
      role: 'Head of Strength & Biomechanics · Mindspace',
      experience: '9 years coaching · NSCA-CSCS',
      quote:
        'Whether you train at 6:30 AM before market open or decompress at 8:30 PM with ice plunge and sauna, every square foot here is built for measurable longevity.',
      image: '/images/coach-session.jpg',
    },
    localTestimonial: {
      quote:
        'Hugely spacious, immaculate hygiene, an actual ice plunge and salt-brick sauna, plus SYRO Eats right inside. Nothing else on New Link Road comes close.',
      author: 'Aarav M.',
      locality: 'Mindspace, Malad West',
      source: 'Verified Public Review · 4.9★',
    },
    howToReach: {
      metro: '3 minutes from Bangur Nagar Metro Station and 5 minutes from Malad West Metro (Line 2A).',
      roadAndAuto:
        'Located directly on New Link Road inside Link House, Chincholi Bunder — immediate access from Mindspace IT Park & Inorbit Mall.',
      parking:
        'Convenient building & Link House commercial parking access for members driving in from Malad, Goregaon, and Lokhandwala.',
    },
    isPrimary: true,
  },
  {
    slug: 'kandivali-east-thakur-village',
    shortName: 'Thakur Village Club',
    chipLabel: 'Thakur Village',
    branchSelectValue: 'Thakur Village (Kandivali East)',
    h1: 'Luxury Gym in Thakur Village, Kandivali East — SYRO Innovative Fitness',
    metaTitle: 'Luxury Gym in Thakur Village, Kandivali East',
    metaDescription:
      'Train at SYRO Innovative Fitness, 1st Floor Vishnu Shivam Mall, Dattani Park, Thakur Village, Kandivali East. Spacious luxury floor, track, yoga & recovery.',
    area: 'Kandivali East · Thakur Village',
    address:
      '1st Floor, Vishnu Shivam Mall, Dattani Park, Thakur Village, Kandivali East, Mumbai 400101',
    landmark: '1st Floor, Vishnu Shivam Mall, Dattani Park — Thakur Village hub',
    postalCode: '400101',
    phoneDisplay: '+91 72080 72191',
    phoneHref: 'tel:+917208072191',
    hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
    hoursSunday: 'Sun: 7:00 AM – 9:00 PM',
    weekdayOpens: '06:00',
    weekdayCloses: '23:00',
    sundayOpens: '07:00',
    sundayCloses: '21:00',
    peakHours: '7:00 PM – 9:30 PM',
    rating: '4.9★',
    reviewCountLabel: 'Premier Thakur Village wellness sanctuary',
    geo: { lat: 19.2116, lng: 72.8736 },
    mapsQuery:
      'Syro Innovative Fitness 1st Floor Vishnu Shivam Mall Dattani Park Thakur Village Kandivali East Mumbai 400101',
    sameAs: ['https://www.instagram.com/syrofitness/'],
    heroImage: '/images/syro-running-track.jpg',
    heroAlt:
      'Indoor conditioning track and architectural strength studio at SYRO Thakur Village, Kandivali East',
    aboutHeading: 'Thakur Village’s expansive sanctuary for strength, yoga & longevity',
    aboutNarrative: [
      'Situated on the 1st floor of Vishnu Shivam Mall in Dattani Park, SYRO Thakur Village brings international club architecture directly to Kandivali East. Members step off the Western Express Highway corridor into a wide, uncluttered training environment with imported strength stations, free-weight platforms, and dedicated conditioning zones.',
      'From early-morning executive sessions to calm midday women’s strength and restorative yoga classes, every detail — climate control, restroom sanitation, trainer attentiveness, and recovery guidance — is maintained at hospitality-grade precision.',
    ],
    highlights: [
      'Expansive, zero-crowd floor layout inside Vishnu Shivam Mall, Dattani Park',
      'Latest-generation imported strength, plate-loaded & precision cable systems',
      'Indoor functional track & hybrid conditioning zone',
      'Dedicated Yoga & Mobility Sanctuary with serene acoustics',
      'Spotless sanitized luxury changing suites, lockers & showers',
      'Seamless dual-club upgrade access to Mindspace Malad West recovery suite',
    ],
    gallery: [
      {
        src: '/images/syro-running-track.jpg',
        alt: 'Indoor sprint and sled conditioning lane at SYRO Thakur Village',
        caption: 'Indoor functional track & athletic conditioning lane',
      },
      {
        src: '/images/equipment-strength.jpg',
        alt: 'Imported strength cables and dumbbell bays at SYRO Kandivali East',
        caption: 'Precision strength machines & knurled free-weight floor',
      },
      {
        src: '/images/syro-recovery-suite.jpg',
        alt: 'Contrast recovery experience across the SYRO club network',
        caption: 'Contrast recovery & wellness standard',
      },
      {
        src: '/images/coach-session.jpg',
        alt: 'Senior coach guiding form inside SYRO Thakur Village',
        caption: '1-on-1 biomechanical coaching & movement calibration',
      },
    ],
    trainerSpotlight: {
      name: 'Devansh Rathod',
      role: 'Track & Hybrid Conditioning Coach · Thakur Village',
      experience: '8 years coaching · EXOS Certified',
      quote:
        'Thakur Village members appreciate discipline without ego. We combine structured barbell progression with indoor track work so every 50-minute session counts.',
      image: '/images/syro-running-track.jpg',
    },
    localTestimonial: {
      quote:
        'Spacious floor, immaculate changing rooms, high-tech machines, and coaches who actually understand biomechanics. Easily the cleanest and most refined gym in Thakur Village.',
      author: 'Karan P.',
      locality: 'Thakur Village, Kandivali East',
      source: 'Verified Public Review · 4.9★',
    },
    howToReach: {
      metro: '6 minutes from Poisar Metro Station and 7 minutes from Magathane Metro (Line 7).',
      roadAndAuto:
        'Inside Vishnu Shivam Mall at Dattani Park, Thakur Village — direct 2-minute access off Western Express Highway.',
      parking:
        'Dedicated mall basement & compound parking at Vishnu Shivam Mall for effortless car and two-wheeler arrival.',
    },
  },
];

export const ADDITIONAL_NETWORK_AREAS = [
  {
    name: 'Mindspace Concierge & Recovery Desk',
    address: '4th Floor, Link House, Chincholi Bunder, New Link Road, Malad West 400064',
    hours: 'Mon–Sat 6:00 AM – 11:00 PM · Sun 7:00 AM – 9:00 PM',
    phone: '+91 90826 76005 / +91 74909 55321',
    status: 'Ice Plunge · Red-Light Sauna · SYRO Eats',
  },
  {
    name: 'Thakur Village Mall Sanctuary',
    address: '1st Floor, Vishnu Shivam Mall, Dattani Park, Thakur Village, Kandivali East 400101',
    hours: 'Mon–Sat 6:00 AM – 11:00 PM · Sun 7:00 AM – 9:00 PM',
    phone: '+91 72080 72191',
    status: '4.9★ · Expansive Luxury Floor',
  },
];

export function getLocationBySlug(slug: string): BranchLocation | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
