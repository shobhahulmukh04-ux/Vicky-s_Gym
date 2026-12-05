export interface BranchLocation {
  slug: 'dahisar-east-kokanipada' | 'dahisar-east-cs-road' | 'malad-east';
  shortName: string;
  chipLabel: string;
  branchSelectValue:
    | 'Kokanipada (Dahisar East)'
    | 'C.S. Road (Dahisar East)'
    | 'Malad East';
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
 * Single source of truth for all active location landing pages.
 *
 * HOW TO ADD BRANCH 4 & 5:
 * 1. Dahisar West (Confirmed: Pool Bridge / near River View Party Hall, Bapu Bagve Rd, Kandarpada, 400068,
 *    phone +91 95945 67070, 4.8★ across 30+ reviews): add an object with slug 'dahisar-west' here and create
 *    app/locations/dahisar-west/page.tsx importing <LocationPageView location={...} />.
 * 2. Borivali East (UNCONFIRMED — verify with proprietor Vivek Bapu Kadam before publishing a branch address;
 *    currently served via the Kokanipada / C.S. Road Dahisar East catchment ~10 minutes from Borivali Station).
 */
export const LOCATIONS: BranchLocation[] = [
  {
    slug: 'dahisar-east-kokanipada',
    shortName: 'Kokanipada Flagship',
    chipLabel: 'Kokanipada',
    branchSelectValue: 'Kokanipada (Dahisar East)',
    h1: "Gym in Kokanipada, Dahisar East — Vicky's Flagship Branch",
    metaTitle: 'Gym in Kokanipada, Dahisar East',
    metaDescription:
      'Visit Vicky’s Gym Kokanipada near Godavari School, Dahisar East. AC floors, turf lane, steam room & trainers from ₹3,000/mo. Book a free trial.',
    area: 'Dahisar East',
    address:
      'Shop 03 & 04, Shelke Chawl, Near Godavari School, Opp SP Banquet Hall, Ashok Nagar, Kokanipada, Dahisar East, Mumbai 400068',
    landmark: 'Steps from Godavari School, opposite SP Banquet Hall, Ashok Nagar',
    postalCode: '400068',
    phoneDisplay: '+91 98334 87070',
    phoneHref: 'tel:+919833487070',
    hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
    hoursSunday: 'Sun: 7:00 AM – 1:00 PM',
    weekdayOpens: '06:00',
    weekdayCloses: '23:00',
    sundayOpens: '07:00',
    sundayCloses: '13:00',
    peakHours: '6:30 PM – 9:30 PM',
    rating: '4.3★',
    reviewCountLabel: '245+ network reviews',
    geo: { lat: 19.253553, lng: 72.861795 },
    mapsQuery:
      "Vicky's Gym Ashok Nagar Kokanipada near Godavari School Dahisar East Mumbai 400068",
    sameAs: [
      'https://www.justdial.com/Mumbai/Vickys-Fitness-Center-Near-Malganokar-Hospital-Dahisar-East-Mumbai-Mah-Above-Pragati-Hospital-Opposite-Jay-Apartment-Dahisar-East/022PXX22-XX22-100305145637-N8A7_BZDET',
      'https://www.growfitter.com/mumbai/gym/vicky-s-fitness-center-dahisar-east',
    ],
    heroImage: '/images/hero-gym-floor.jpg',
    heroAlt:
      "Air-conditioned main strength training floor at Vicky's Gym Kokanipada, Dahisar East",
    aboutHeading: 'Built for serious daily training in the heart of Ashok Nagar',
    aboutNarrative: [
      'Located steps from Godavari School and directly opposite SP Banquet Hall in Ashok Nagar, Kokanipada, our flagship Dahisar East facility has anchored neighbourhood strength training since 2019. Rather than cramming treadmills into a low-ceiling room, the floor is zoned cleanly for heavy free weights, dual cable crossovers, selectorized machines, and an outdoor-style synthetic turf lane where members push sleds and run battle-rope intervals.',
      'Commuters heading toward Western Express Highway or Dahisar East Metro train early from 6:00 AM, while college students and professionals fill the late evening window up to 11:00 PM. Certified floor trainers stay active during every shift to spot beginners, refine barbell posture, and run body-composition check-ins — backed by clean lockers, hot/cold showers, a supplements desk, and a detox steam room.',
    ],
    highlights: [
      'Full-floor air-conditioning designed for humid Mumbai evenings',
      'Dedicated synthetic functional turf lane with prowler sleds & battle ropes',
      'Commercial dual cable crossover, Olympic squat racks & heavy dumbbell line',
      'Detox steam room, hot/cold showers, secure lockers & hydration station',
      'Certified floor coaches plus optional 1-on-1 Personal Training & diet guidance',
      'Open until 11:00 PM Mon–Sat for late-shift professionals',
    ],
    gallery: [
      {
        src: '/images/hero-gym-floor.jpg',
        alt: 'Olympic power racks and main AC training floor at Kokanipada branch',
        caption: 'Main AC strength floor — Olympic racks & deadlift platforms',
      },
      {
        src: '/images/functional-turf.jpg',
        alt: 'Synthetic turf lane with prowler sled and battle ropes at Kokanipada',
        caption: 'Functional conditioning turf lane — sleds, ropes & sprints',
      },
      {
        src: '/images/equipment-strength.jpg',
        alt: 'Dual cable crossover and dumbbell rack at Kokanipada Dahisar East',
        caption: 'Dual cable crossover & heavy knurled dumbbell zone',
      },
      {
        src: '/images/cardio-steam.jpg',
        alt: 'Cardio studio and steam recovery suite at Kokanipada branch',
        caption: 'Cardio bay & post-workout steam recovery',
      },
    ],
    trainerSpotlight: {
      name: 'Rohan Deshmukh',
      role: 'Head Strength & Floor Coach · Kokanipada',
      experience: '8 years coaching · K11 Certified',
      quote:
        'Whether you are lifting for the very first time in Ashok Nagar or chasing a 140 kg deadlift, we build your form from day one so you stay injury-free.',
      image: '/images/coach-session.jpg',
    },
    localTestimonial: {
      quote:
        'The gym has all the right free weights and functional turf space without charging Bandra prices. Trainers in Kokanipada actually know your routine and push you cleanly.',
      author: 'Rahul K.',
      locality: 'Kokanipada, Dahisar East',
      source: 'Verified Branch Member',
    },
    howToReach: {
      metro: '6 minutes by auto from Dahisar East Metro Station (Line 7) and 10 minutes from Ovaripada Metro.',
      roadAndAuto:
        'Direct share-auto connectivity from Dahisar Railway Station East; ask for Godavari School / SP Banquet Hall in Ashok Nagar.',
      parking:
        'Dedicated two-wheeler parking bay outside the compound and calm street-side parking for early morning and afternoon batches.',
    },
    isPrimary: true,
  },
  {
    slug: 'dahisar-east-cs-road',
    shortName: 'C.S. Road Studio',
    chipLabel: 'C.S. Road',
    branchSelectValue: 'C.S. Road (Dahisar East)',
    h1: "Gym on C.S. Road, Dahisar East — Vicky's Fitness Center",
    metaTitle: 'Gym on C.S. Road, Dahisar East',
    metaDescription:
      'Train at Vicky’s Fitness Center, Satyam Building near Corporation Bank, C.S. Road, Dahisar East. Opens 5:30 AM. Book a free trial today.',
    area: 'Dahisar East',
    address:
      'Shop No. 5, Satyam Building, Near Corporation Bank, Chhatrapati Shivaji (C.S.) Road, Dahisar East, Mumbai 400068',
    landmark: 'Satyam Building, right beside Corporation Bank on C.S. Road',
    postalCode: '400068',
    phoneDisplay: '+91 98334 87070',
    phoneHref: 'tel:+919833487070',
    hoursWeekday: 'Mon–Sat: 5:30 AM – 11:00 PM',
    hoursSunday: 'Sun: 9:00 AM – 1:00 PM',
    weekdayOpens: '05:30',
    weekdayCloses: '23:00',
    sundayOpens: '09:00',
    sundayCloses: '13:00',
    peakHours: '6:30 PM – 9:30 PM',
    rating: '4.3★',
    reviewCountLabel: 'Rated 4.0–4.8★ across directories',
    geo: { lat: 19.25128, lng: 72.85942 },
    mapsQuery:
      "Vicky's Fitness Center Satyam Building Chhatrapati Shivaji Road Dahisar East Mumbai 400068",
    sameAs: [
      'https://www.growfitter.com/mumbai/gym/vicky-s-fitness-center-dahisar-east',
    ],
    heroImage: '/images/cardio-steam.jpg',
    heroAlt:
      "Cardio studio and air-conditioned training floor at Vicky's Fitness Center, C.S. Road, Dahisar East",
    aboutHeading: 'Early 5:30 AM starts right off Chhatrapati Shivaji Road',
    aboutNarrative: [
      'Positioned inside Satyam Building near Corporation Bank on Chhatrapati Shivaji Road, our C.S. Road branch is built for Dahisar East commuters and nearby Anand Nagar residents who want a fast, reliable workout before catching the Western Line train. Doors open at 5:30 AM Monday through Saturday — giving early risers a quiet, freshly cooled cardio studio and uninterrupted access to plate-loaded presses and selectorized machines.',
      'Members love this location for its approachable community energy: beginners never feel rushed off a bench, women enjoy calm mid-morning coaching windows with dedicated changing rooms, and returning lifters get the full dumbbell line plus dual cable stacks without leaving the neighbourhood. Transparent plans start at ₹3,000/month with zero surprise joining fees.',
    ],
    highlights: [
      'Earliest opening in the network — 5:30 AM Mon–Sat for office commuters',
      'Full commercial cardio row (treadmills, ellipticals & spin bikes)',
      'Selectorized pin-loaded machines ideal for safe beginner progression',
      'Dedicated ladies changing room, secure lockers & clean shower facilities',
      'Supplements desk & nutrition consultation available on site',
      '2-minute walk from major C.S. Road bus stops and auto stands',
    ],
    gallery: [
      {
        src: '/images/cardio-steam.jpg',
        alt: 'Cardio studio treadmills and spin bikes at C.S. Road branch',
        caption: 'Air-conditioned cardio studio — treadmills & spin bikes',
      },
      {
        src: '/images/coach-session.jpg',
        alt: 'Personal trainer guiding a member on C.S. Road floor',
        caption: 'Dedicated form coaching for beginners & returning lifters',
      },
      {
        src: '/images/equipment-strength.jpg',
        alt: 'Strength equipment and cable crossover at C.S. Road Dahisar East',
        caption: 'Dual cable crossover & selectorized strength line',
      },
      {
        src: '/images/transformation-editorial.jpg',
        alt: 'Women’s strength and kettlebell conditioning session at C.S. Road',
        caption: 'Approachable women’s strength & conditioning environment',
      },
    ],
    trainerSpotlight: {
      name: 'Sneha Kulkarni',
      role: 'Women’s Fitness & Metabolic Coach · C.S. Road',
      experience: '6 years coaching · ACE Certified',
      quote:
        'Our C.S. Road crowd is respectful, punctual, and encouraging. Morning and mid-day sessions are perfect if you want focused coaching without rush.',
      image: '/images/transformation-editorial.jpg',
    },
    localTestimonial: {
      quote:
        'Being right next to Corporation Bank on C.S. Road means I have zero excuses. I train at 6:00 AM, shower, and still make my 8:15 fast local.',
      author: 'Mayura A.',
      locality: 'C.S. Road, Dahisar East',
      source: 'Public Google Review',
    },
    howToReach: {
      metro: '5 minutes from Dahisar East Metro Station and 4 minutes walk from Dahisar Railway Station East.',
      roadAndAuto:
        'Located directly on C.S. Road inside Satyam Building near Corporation Bank; easily reachable by BEST bus routes along Western Express Highway.',
      parking:
        'Two-wheeler parking adjacent to Satyam Building and convenient side-lane access off C.S. Road.',
    },
  },
  {
    slug: 'malad-east',
    shortName: 'Malad East Branch',
    chipLabel: 'Malad East',
    branchSelectValue: 'Malad East',
    h1: "Gym in Malad East — Vicky's Gym & Fitness Centre",
    metaTitle: 'Gym in Malad East',
    metaDescription:
      'Serious strength training in Malad East with Western Express Highway access. AC floor, heavy weights, cardio & trainers from ₹3,000/mo.',
    area: 'Malad East',
    address:
      'Above Rashmin Cake Shop, Malad East (Quick access from Western Express Highway), Mumbai 400097',
    landmark: 'Malad East, near Western Express Highway access (above Rashmin Cake Shop)',
    postalCode: '400097',
    phoneDisplay: '+91 98334 87070',
    phoneHref: 'tel:+919833487070',
    hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
    hoursSunday: 'Sun: 7:00 AM – 1:00 PM',
    weekdayOpens: '06:00',
    weekdayCloses: '23:00',
    sundayOpens: '07:00',
    sundayCloses: '13:00',
    peakHours: '6:30 PM – 9:30 PM',
    rating: '4.4★',
    reviewCountLabel: 'Trusted Malad East neighbourhood branch',
    geo: { lat: 19.1869, lng: 72.8599 },
    mapsQuery: "Vicky's Gym Malad East Mumbai 400097",
    sameAs: ['https://www.justdial.com/Mumbai/Vickys-Gym-Malad-East'],
    heroImage: '/images/equipment-strength.jpg',
    heroAlt: "Heavy dumbbells and dual cable crossover inside Vicky's Gym Malad East",
    aboutHeading: 'Neighbourhood iron built for Malad East & highway commuters',
    aboutNarrative: [
      'Serving professionals commuting from Goregaon, Mindspace, and NESCO as well as long-time Malad East residents, our Malad East location brings the exact Vicky’s Gym training standard south along the Western Express Highway corridor. Inside, you get an air-conditioned strength floor stocked with heavy dumbbells, plate-loaded presses, cable crossovers, and a dedicated conditioning zone — all maintained cleanly without chain-gym sales pressure.',
      'Because many Malad East members train right after a demanding 9-to-7 office day, our coaches specialize in efficient 45-minute strength and posture programs that reverse desk stiffness and deliver steady body recomposition. Walk in for a free trial session and see why members stay year after year at ₹11,000 annually.',
    ],
    highlights: [
      'Fast access from Western Express Highway & Kurar / Dindoshi Metro stations',
      'Full free-weight section, plate-loaded leg press & dual cable crossover',
      'Express 45-minute desk-worker strength & mobility programming',
      'Air-conditioned floor, clean lockers, showers & hydration station',
      'Certified floor coaches focused on posture & sustainable fat loss',
      'Honest plans from ₹3,000/month with ₹49 single-day FlexIndia pass option',
    ],
    gallery: [
      {
        src: '/images/equipment-strength.jpg',
        alt: 'Dual cable crossover and free weights at Vicky’s Gym Malad East',
        caption: 'Strength studio — dual cable stack & heavy dumbbells',
      },
      {
        src: '/images/transformation-editorial.jpg',
        alt: 'Kettlebell conditioning bay at Vicky’s Gym Malad East',
        caption: 'Open conditioning floor for kettlebells & metabolic work',
      },
      {
        src: '/images/hero-gym-floor.jpg',
        alt: 'Air-conditioned rack area at Malad East branch',
        caption: 'Air-conditioned rack & barbell lifting zone',
      },
      {
        src: '/images/coach-session.jpg',
        alt: 'Certified coach spotting a member at Malad East',
        caption: 'Hands-on beginner onboarding & posture coaching',
      },
    ],
    trainerSpotlight: {
      name: 'Arjun Nair',
      role: 'Beginner Onboarding & Mobility Lead · Malad East',
      experience: '5 years coaching · INFS Certified',
      quote:
        'You do not need two hours a day to transform your energy. Give us 45 focused minutes four times a week and we will handle the plan.',
      image: '/images/coach-session.jpg',
    },
    localTestimonial: {
      quote:
        'Switched here after paying double at a crowded corporate chain in Goregaon. Better dumbbells, cooler AC, and zero pushy PT upsells.',
      author: 'Siddharth P.',
      locality: 'Malad East',
      source: 'Verified Branch Member',
    },
    howToReach: {
      metro: 'Quick auto ride from Kurar Metro Station and Dindoshi Metro Station (Line 7).',
      roadAndAuto:
        'Minutes off the Western Express Highway in Malad East (above Rashmin Cake Shop); easy auto access from Malad Railway Station East.',
      parking:
        'Convenient two-wheeler parking near the entrance; call reception for evening car-parking guidance.',
    },
  },
];

export const ADDITIONAL_NETWORK_AREAS = [
  {
    name: 'Maratha Colony (Dahisar East)',
    address: 'Chudasma Compound, Ramkumar Thakur Road, Maratha Colony, Dahisar East 400068',
    hours: 'Mon–Sat 6:00 AM – 11:00 PM · Sun 7:00 AM – 1:00 PM',
    phone: '+91 98334 87070',
    status: 'Active Branch',
  },
  {
    name: 'Dahisar West (Kandarpada)',
    address: 'Pool Bridge, Bapu Bagve Rd, Opp. Dahisar Bridge / Near River View Party Hall, Dahisar West 400068',
    hours: 'Mon–Sat 6:00 AM – 11:00 PM · Sun 9:00 AM – 1:00 PM',
    phone: '+91 95945 67070',
    status: 'Active Branch · 4.8★',
  },
];

export function getLocationBySlug(slug: string): BranchLocation | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
