export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  effectiveMonthly: string;
  duration: string;
  popular?: boolean;
  tagline: string;
  inclusions: string[];
  ctaLabel: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  branch: string;
  experienceYears: number;
  specialties: Array<
    'Fat Loss' | 'Strength & Hypertrophy' | 'Functional & Turf' | "Women's Fitness" | 'Mobility & Rehab'
  >;
  certifications: string[];
  quote: string;
  image: string;
  imageAlt: string;
  placeholderNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  branch: string;
  category: 'Floor' | 'Strength' | 'Cardio' | 'Turf' | 'Recovery';
  image: string;
  alt: string;
  aspect: 'wide' | 'tall' | 'standard';
}

export interface TransformationStory {
  id: string;
  memberLabel: string;
  locality: string;
  branch: string;
  duration: string;
  goalResult: string;
  quote: string;
  program: string;
  imageBefore: string;
  imageAfter: string;
  illustrativeDemo: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  locality: string;
  rating: number;
  source: string;
  verifiedPublicReview?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Pricing' | 'Trial' | 'Facilities' | 'Timings';
}

export const SITE_CONFIG = {
  brandName: "Vicky's Gym",
  legalName: "Vicky's Gym & Fitness Centre",
  alternateName: "Vicky's Fitness Center",
  proprietor: 'Vivek Bapu Kadam',
  trademark: {
    appId: '4116149',
    classNo: 'Class 41',
    registeredSince: 'March 2019',
    validUntil: 'March 2029',
  },
  domain: 'https://www.vickysgym.in',
  email: 'vivekkadam7070@gmail.com',
  // Public listing phone for Dahisar East primary desk; documented in docs/BUILD_NOTES.md for owner verification
  primaryPhoneDisplay: '+91 98334 87070',
  primaryPhoneHref: 'tel:+919833487070',
  secondaryPhoneDisplay: '+91 95945 67070',
  secondaryPhoneHref: 'tel:+919594567070',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919833487070',
  hoursSummary: 'Mon–Sat: 6:00 AM – 11:00 PM · Sun: 7:00 AM – 1:00 PM',
  peakHours: '6:30 PM – 9:30 PM',
  announcementBar:
    'Free Trial This Week — Kokanipada & C.S. Road · Call +91 98334 87070',
  demoBannerNote:
    'Interactive client presentation preview built for Vicky’s Gym & Fitness Centre.',
  hero: {
    eyebrow: 'DAHISAR EAST · SINCE 2019',
    headline: "Dahisar's Most Trusted Gym — Start Your Free Trial Today",
    subhead:
      'Certified trainers, fully air-conditioned floors, an outdoor synthetic turf lane, steam recovery, and honest plans from ₹3,000/month. Walk in today — no pressure, no lock-in stress.',
    primaryCta: 'Book Your Free Trial',
    secondaryCta: 'Call +91 98334 87070',
    videoSrc: '/assets/aistudio/gemini_generated_video_b6f151c6_26662937.mp4',
    posterSrc: '/images/hero-gym-floor.jpg',
  },
  trustStats: [
    { value: 7, suffix: '+', label: 'Years Training', detail: 'Registered trademark since 2019' },
    { value: 4, suffix: '', label: 'Mumbai Locations', detail: 'Dahisar East, West & Malad East' },
    { value: 4.3, suffix: '★', decimals: 1, label: 'Average Rating', detail: '245+ reviews across directories' },
    { value: 500, suffix: '+', label: 'Members Guided', detail: 'Beginners to competitive lifters' },
  ],
  valuePillars: [
    {
      index: '01',
      title: 'AC Comfort',
      headline: 'Train cool year-round',
      description:
        'Climate-controlled training floors engineered for Mumbai humidity so your last working set feels as sharp as your warm-up.',
      metric: 'Full-floor HVAC',
    },
    {
      index: '02',
      title: 'Certified Trainers',
      headline: 'Coaching matched to your goal',
      description:
        'Floor coaches who know your name, check your barbell mechanics, and build realistic plans for fat loss, muscle gain, or returning after a break.',
      metric: 'Form-first floor coaching',
    },
    {
      index: '03',
      title: 'Functional Turf Lane',
      headline: 'Sleds, ropes, and sprints outdoors',
      description:
        'Dedicated synthetic turf zone outfitted with prowler sleds, heavy battle ropes, kettlebells, and conditioning drills rarely found in neighbourhood gyms.',
      metric: 'Sled + conditioning lane',
    },
    {
      index: '04',
      title: 'Steam & Recovery',
      headline: 'Hot/cold showers and steam room',
      description:
        'Unwind after heavy training with clean locker rooms, hot and cold showers, hydration stations, a supplements desk, and a detox steam room.',
      metric: 'Post-workout recovery',
    },
  ],
} as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 3000,
    priceFormatted: '₹3,000',
    effectiveMonthly: '₹3,000 / month',
    duration: '1 Month',
    tagline: 'Flexible month-to-month access with zero lock-in stress.',
    inclusions: [
      'Full AC floor, free weights & selectorized machines',
      'Cardio studio & functional turf lane access',
      'Free day-1 orientation & movement check',
      'Clean lockers, showers & hydration station',
    ],
    ctaLabel: 'Start With Free Trial',
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: 5500,
    priceFormatted: '₹5,500',
    effectiveMonthly: '₹1,833 / month',
    duration: '3 Months',
    popular: true,
    tagline: 'Our most popular choice — 90 days is where real strength habits stick.',
    inclusions: [
      'Everything in Monthly plan included',
      'Save 39% compared to paying month-to-month',
      'Steam room recovery access & locker facility',
      'Monthly progress review with a floor coach',
    ],
    ctaLabel: 'Claim Free Trial First',
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    price: 8000,
    priceFormatted: '₹8,000',
    effectiveMonthly: '₹1,333 / month',
    duration: '6 Months',
    tagline: 'Built for steady fat loss or structured strength progression.',
    inclusions: [
      'Everything in Quarterly plan included',
      'Save 55% compared to monthly billing',
      'Diet & nutrition consultation starter session',
      'Priority scheduling for trainer form checks',
    ],
    ctaLabel: 'Book Free Trial',
  },
  {
    id: 'annual',
    name: 'Annual',
    price: 11000,
    priceFormatted: '₹11,000',
    effectiveMonthly: '₹917 / month',
    duration: '12 Months',
    tagline: 'Best long-term value — train for under ₹31 per day all year.',
    inclusions: [
      'All-access AC floor, cardio studio & turf lane',
      'Steam room, hot/cold showers & secure lockers',
      'Quarterly body-composition & goal check-ins',
      '69% savings vs. standard monthly renewal',
    ],
    ctaLabel: 'Lock In After Free Trial',
  },
];

export const DAY_PASS_INFO = {
  priceFormatted: '₹49',
  provider: 'FlexIndia',
  headline: 'Not ready to commit? Try a single day for ₹49 via FlexIndia — or book a complimentary trial directly with us.',
  details: 'Full single-day floor access with indoor athletic shoes and a personal towel.',
};

export const EQUIPMENT_GALLERY: GalleryItem[] = [
  {
    id: 'eq-cable-crossover',
    title: 'Dual Cable Crossover & Heavy Dumbbell Rack',
    caption: 'Kokanipada Branch · Precision cable stack and knurled dumbbells for hypertrophy & isolation work.',
    branch: 'Kokanipada (Dahisar East)',
    category: 'Strength',
    image: '/images/equipment-strength.jpg',
    alt: 'Dual cable crossover machine and heavy dumbbell rack inside Vicky’s Gym Kokanipada, Dahisar East',
    aspect: 'wide',
  },
  {
    id: 'eq-turf-lane',
    title: 'Functional Turf Lane & Prowler Sled',
    caption: 'Maratha Colony & Kokanipada · Synthetic conditioning turf with weighted sleds, battle ropes, and kettlebells.',
    branch: 'Kokanipada (Dahisar East)',
    category: 'Turf',
    image: '/images/functional-turf.jpg',
    alt: 'Functional synthetic turf lane with prowler sled, battle ropes, and kettlebells at Vicky’s Gym Dahisar East',
    aspect: 'tall',
  },
  {
    id: 'eq-cardio-steam',
    title: 'Cardio Studio & Detox Steam Recovery',
    caption: 'C.S. Road Branch · Commercial treadmills, spin bikes, and dedicated steam room recovery suite.',
    branch: 'C.S. Road (Dahisar East)',
    category: 'Recovery',
    image: '/images/cardio-steam.jpg',
    alt: 'Dark air-conditioned cardio studio with treadmills, spin bikes, and stone steam room entrance at Vicky’s Gym C.S. Road',
    aspect: 'standard',
  },
  {
    id: 'eq-main-floor',
    title: 'Air-Conditioned Free-Weight Floor',
    caption: 'Kokanipada Flagship · Olympic power racks, deadlift platforms, and plate-loaded presses.',
    branch: 'Kokanipada (Dahisar East)',
    category: 'Floor',
    image: '/images/hero-gym-floor.jpg',
    alt: 'Wide view of air-conditioned main training floor with squat racks and barbells at Vicky’s Gym Dahisar East',
    aspect: 'wide',
  },
  {
    id: 'eq-coach-floor',
    title: 'One-on-One Form Coaching Zone',
    caption: 'C.S. Road Branch · Dedicated coaching benches where certified trainers guide beginners safely.',
    branch: 'C.S. Road (Dahisar East)',
    category: 'Floor',
    image: '/images/coach-session.jpg',
    alt: 'Certified trainer guiding a gym member through dumbbell shoulder press form at Vicky’s Gym Dahisar East',
    aspect: 'standard',
  },
  {
    id: 'eq-conditioning',
    title: 'Kettlebell & Athletic Conditioning Bay',
    caption: 'Malad East Branch · Open rubberized mat zone for swings, core stability, and mobility drills.',
    branch: 'Malad East',
    category: 'Cardio',
    image: '/images/transformation-editorial.jpg',
    alt: 'Member training with cast-iron kettlebells on dark rubberized gym floor at Vicky’s Gym Malad East',
    aspect: 'standard',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'coach-rohan',
    name: 'Rohan Deshmukh',
    role: 'Head Strength & Floor Coach',
    branch: 'Kokanipada (Dahisar East)',
    experienceYears: 8,
    specialties: ['Strength & Hypertrophy', 'Fat Loss'],
    certifications: ['K11 Certified Personal Trainer', 'Strength Mechanics Specialist'],
    quote:
      'Good lifting is quiet, controlled, and consistent. My job is making sure your first squat feels safe and your hundredth feels effortless.',
    image: '/images/coach-session.jpg',
    imageAlt: 'Rohan Deshmukh coaching dumbbell press mechanics on the Vicky’s Gym floor',
    placeholderNote: 'Demo coach profile — replace with verified staff roster prior to live launch.',
  },
  {
    id: 'coach-sneha',
    name: 'Sneha Kulkarni',
    role: 'Women’s Fitness & Metabolic Coach',
    branch: 'C.S. Road (Dahisar East)',
    experienceYears: 6,
    specialties: ["Women's Fitness", 'Fat Loss', 'Mobility & Rehab'],
    certifications: ['ACE Certified Fitness Coach', 'Pre/Post-Natal Exercise Foundations'],
    quote:
      'Most women avoid the weight room only because nobody showed them how to start. Within two weeks here, you will own every rack on the floor.',
    image: '/images/transformation-editorial.jpg',
    imageAlt: 'Sneha Kulkarni demonstrating kettlebell conditioning technique',
    placeholderNote: 'Demo coach profile — replace with verified staff roster prior to live launch.',
  },
  {
    id: 'coach-vikram',
    name: 'Vikram Sawant',
    role: 'Functional Turf & Conditioning Coach',
    branch: 'Kokanipada (Dahisar East)',
    experienceYears: 7,
    specialties: ['Functional & Turf', 'Strength & Hypertrophy'],
    certifications: ['EREPS Level 4 Trainer', 'Functional Conditioning & Sled Coach'],
    quote:
      'Twenty focused minutes on our turf lane with sled pushes and ropes beats an hour of staring at a treadmill screen.',
    image: '/images/functional-turf.jpg',
    imageAlt: 'Functional conditioning turf lane coached by Vikram Sawant',
    placeholderNote: 'Demo coach profile — replace with verified staff roster prior to live launch.',
  },
  {
    id: 'coach-arjun',
    name: 'Arjun Nair',
    role: 'Beginner Onboarding & Mobility Lead',
    branch: 'Malad East',
    experienceYears: 5,
    specialties: ['Mobility & Rehab', 'Fat Loss'],
    certifications: ['INFS Nutrition & Exercise Coach', 'Corrective Mobility Specialist'],
    quote:
      'If you work a 9-to-7 desk job along the Western Express Highway, we fix your posture and energy first — the physique follows naturally.',
    image: '/images/equipment-strength.jpg',
    imageAlt: 'Strength and mobility training zone at Vicky’s Gym Malad East',
    placeholderNote: 'Demo coach profile — replace with verified staff roster prior to live launch.',
  },
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'story-rahul',
    memberLabel: 'Rahul K.',
    locality: 'Kokanipada, Dahisar East',
    branch: 'Kokanipada (Dahisar East)',
    duration: '5 Months',
    goalResult: 'Lost 14 kg & built a 3-day strength routine',
    quote:
      'I walked in nervous after four years at a desk. The trainers never pushed gimmicks — just honest form checks and a routine I could stick to before work.',
    program: 'Strength + Sustainable Fat Loss',
    imageBefore: '/images/hero-gym-floor.jpg',
    imageAfter: '/images/coach-session.jpg',
    illustrativeDemo: true,
  },
  {
    id: 'story-priya',
    memberLabel: 'Priya M.',
    locality: 'C.S. Road, Dahisar East',
    branch: 'C.S. Road (Dahisar East)',
    duration: '6 Months',
    goalResult: 'Rebuilt stamina & mastered free-weight lifting',
    quote:
      'Clean AC floor, respectful crowd, and coaches who actually adjust your posture instead of staring at their phones. Morning sessions changed my energy completely.',
    program: "Women's Strength & Conditioning",
    imageBefore: '/images/cardio-steam.jpg',
    imageAfter: '/images/transformation-editorial.jpg',
    illustrativeDemo: true,
  },
  {
    id: 'story-siddharth',
    memberLabel: 'Siddharth P.',
    locality: 'Malad East',
    branch: 'Malad East',
    duration: '4 Months',
    goalResult: 'Added 25 kg to deadlift & dropped waist size by 3 inches',
    quote:
      'Having proper cable crossovers, heavy dumbbells, and turf sleds at ₹5,500 a quarter is unbeatable value in northern Mumbai.',
    program: 'Strength & Turf Conditioning',
    imageBefore: '/images/equipment-strength.jpg',
    imageAfter: '/images/functional-turf.jpg',
    illustrativeDemo: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'Really bang for buck gym. Decently sized with adequate equipment. Trainers are approachable and the crowd is decent as well.',
    author: 'Rushikesh K.',
    locality: 'Dahisar East',
    rating: 5,
    source: 'Fitpass Review · Apr 2026',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-2',
    quote:
      'The gym is equipped with modern machines and the trainers are great at motivating attendees. The management and coaches keep a warm personal rapport — very welcoming.',
    author: 'Mayura A.',
    locality: 'Dahisar East',
    rating: 5,
    source: 'Google Review',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-3',
    quote:
      'Excellent workout experience with a great ambience and motivating vibe. The trainers are attentive, knowledgeable, and genuinely invested in your consistency.',
    author: 'Rajat J.',
    locality: 'Dahisar East (2-Year Member)',
    rating: 5,
    source: 'Fitpass Review · Dec 2025',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-4',
    quote:
      'Great equipment, motivating trainers, and a spacious floor. Clean changing rooms, steam recovery, and functional turf area make it worth every rupee.',
    author: 'Sandhya K.',
    locality: 'Dahisar East',
    rating: 5,
    source: 'Google Review',
    verifiedPublicReview: true,
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'faq-fees',
    category: 'Pricing',
    question: 'What are the monthly membership fees at Vicky’s Gym?',
    answer:
      'Plans start at ₹3,000 for 1 month, ₹5,500 for 3 months (₹1,833/month), ₹8,000 for 6 months (₹1,333/month), and ₹11,000 for a full year (₹917/month). You can also experience a single day pass for ₹49 via FlexIndia or book a complimentary trial directly with us.',
  },
  {
    id: 'faq-lockin',
    category: 'Pricing',
    question: 'Is there any long-term lock-in or hidden registration contract?',
    answer:
      'No lock-in stress. You choose the billing cycle that suits you — from a single month to an annual plan — with full transparency on what is included before you pay a single rupee.',
  },
  {
    id: 'faq-trial',
    category: 'Trial',
    question: 'Is a free trial really available before I join?',
    answer:
      'Yes. Book a free trial slot online in under two minutes, pick your nearest branch (Kokanipada, C.S. Road, Maratha Colony, Dahisar West, or Malad East), and walk in for a floor tour plus an introductory workout with our coaches — zero obligation.',
  },
  {
    id: 'faq-ladies',
    category: 'Timings',
    question: 'Is the gym comfortable for women, and are ladies timings available?',
    answer:
      'Yes. Vicky’s Gym maintains a respectful, well-supervised AC training floor with dedicated ladies changing rooms, locker facilities, and steam recovery access. Mid-morning and afternoon slots (10:30 AM – 4:30 PM) are especially calm; ask our desk on WhatsApp for branch-specific women’s batch timings.',
  },
  {
    id: 'faq-parking',
    category: 'Facilities',
    question: 'Do your branches have parking, showers, lockers, and steam rooms?',
    answer:
      'Yes. Our branches feature air-conditioned floors, secure lockers, clean changing rooms, hot and cold showers, hydration stations, a detox steam room, and convenient two-wheeler/nearby parking access. Please bring clean indoor athletic shoes and a personal workout towel.',
  },
];

export const EXTENDED_FAQS: FaqItem[] = [
  ...HOMEPAGE_FAQS,
  {
    id: 'faq-beginner',
    category: 'Trial',
    question: 'I have never stepped into a gym before. Will a trainer guide me?',
    answer:
      'Absolutely. Every new member starts with a guided floor orientation where a certified trainer explains machine safety, basic form, and a simple 3-day starter schedule so you never feel lost.',
  },
  {
    id: 'faq-hours',
    category: 'Timings',
    question: 'What are your opening hours and peak crowd times?',
    answer:
      'We are open Monday to Saturday from 6:00 AM to 11:00 PM (5:30 AM at C.S. Road) and Sunday from 7:00 AM to 1:00 PM. Evening peak hours are 6:30 PM to 9:30 PM; if you prefer an ultra-quiet floor, mornings between 7:30 AM and 11:00 AM or afternoons are ideal.',
  },
  {
    id: 'faq-pt',
    category: 'Facilities',
    question: 'Are floor trainers included, or do I need Personal Training?',
    answer:
      'General floor guidance and form checks are included with every membership. If you want dedicated 1-on-1 programming, custom diet consultations, and accountability sessions, optional Personal Training packages are available at the front desk.',
  },
  {
    id: 'faq-payments',
    category: 'Pricing',
    question: 'What payment modes do you accept?',
    answer:
      'All branches accept UPI (GPay, PhonePe, Paytm), debit/credit cards, and cash at the reception desk.',
  },
];

export const NAV_LINKS = [
  { label: 'Locations', href: '/locations' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Trainers', href: '/trainers' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
] as const;
