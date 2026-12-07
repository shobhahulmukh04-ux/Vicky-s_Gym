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
    'Fat Loss' | 'Strength & Hypertrophy' | 'Functional & Track' | "Women's Wellness" | 'Recovery & Mobility'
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
  category: 'Floor' | 'Strength' | 'Track' | 'Recovery' | 'Nutrition';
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
  category: 'Membership' | 'Trial' | 'Recovery' | 'Timings';
}

export const SITE_CONFIG = {
  brandName: 'SYRO',
  legalName: 'SYRO Innovative Fitness',
  alternateName: 'Syro Fitness Mumbai',
  instagramHandle: '@syrofitness',
  instagramUrl: 'https://www.instagram.com/syrofitness/',
  clubStandard: {
    badge: '4.9★ Rated Luxury Wellness Club',
    locationsSummary: 'Mindspace Malad West · Thakur Village Kandivali East',
    pillars: 'Strength · Contrast Recovery · SYRO Eats',
  },
  domain: 'https://www.syrofitness.in',
  email: 'concierge@syrofitness.in',
  // Verified public club desk phones for Mindspace Malad West & Thakur Village Kandivali East
  primaryPhoneDisplay: '+91 90826 76005',
  primaryPhoneHref: 'tel:+919082676005',
  secondaryPhoneDisplay: '+91 72080 72191',
  secondaryPhoneHref: 'tel:+917208072191',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919082676005',
  hoursSummary: 'Mon–Sat: 6:00 AM – 11:00 PM · Sun: 7:00 AM – 9:00 PM',
  peakHours: '7:00 PM – 9:30 PM',
  announcementBar:
    'Private Club Walkthroughs Open — Mindspace Malad West & Thakur Village · +91 90826 76005',
  demoBannerNote:
    'Interactive architectural flagship preview crafted exclusively for SYRO Innovative Fitness.',
  hero: {
    eyebrow: 'MINDSPACE MALAD WEST · THAKUR VILLAGE KANDIVALI EAST',
    headline: 'Architecture of strength, contrast recovery & longevity.',
    subhead:
      'Next-generation biomechanical strength floors, an indoor running track, dedicated yoga studio, ice plunge, red-light Himalayan salt-brick sauna, and SYRO Eats nutrition bar — designed without crowding.',
    primaryCta: 'Book Private Club Tour',
    secondaryCta: 'Call +91 90826 76005',
    videoSrc: '/assets/aistudio/gemini_generated_video_b6f151c6_26662937.mp4',
    posterSrc: '/images/syro-hero-club.jpg',
  },
  trustStats: [
    { value: 4.9, suffix: '★', decimals: 1, label: 'Member Rating', detail: 'Top-rated across Malad & Kandivali' },
    { value: 2, suffix: '', label: 'Mumbai Sanctuaries', detail: 'Mindspace Malad W & Thakur Village' },
    { value: 6, suffix: '', label: 'Curated Zones', detail: 'Strength, Track, Yoga, Ice, Sauna & Cafe' },
    { value: 100, suffix: '%', label: 'Uncrowded Floor', detail: 'Expansive architectural spacing' },
  ],
  valuePillars: [
    {
      index: '01',
      title: 'Contrast Recovery',
      headline: 'Ice plunge & red-light salt sauna',
      description:
        'Accelerate nervous-system recovery between heavy sessions inside our monolithic cold-plunge bath and warm Himalayan salt-brick red-light sauna chamber.',
      metric: 'Ice Plunge + Red-Light Sauna',
    },
    {
      index: '02',
      title: 'Indoor Running Track',
      headline: 'Sprint lanes & sled conditioning',
      description:
        'A dedicated architectural indoor running and functional sled lane built for athletic conditioning, intervals, and hybrid endurance beyond static treadmills.',
      metric: 'Dedicated Sprint Track',
    },
    {
      index: '03',
      title: 'SYRO Eats Bar',
      headline: 'In-house performance nutrition',
      description:
        'Refuel immediately after training with macro-calibrated protein bowls, cold-pressed elixirs, ceremonial matcha, and specialty coffee without leaving the club.',
      metric: 'In-Club Health Cafe',
    },
    {
      index: '04',
      title: 'Mind-Body & Precision Iron',
      headline: 'Next-gen biomechanics & yoga room',
      description:
        'Expansive floor spacing stocked with imported biomechanical strength hardware alongside a serene acoustic yoga studio and spotless sanitized locker suites.',
      metric: 'Zero-Crowd Architecture',
    },
  ],
} as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Flex Monthly',
    price: 5500,
    priceFormatted: '₹5,500',
    effectiveMonthly: '₹5,500 / month',
    duration: '1 Month',
    tagline: 'Unrestricted access to the strength floor, indoor running track, and yoga studio.',
    inclusions: [
      'Full access to imported strength & cardio floor',
      'Indoor running track & dedicated yoga studio',
      '1-on-1 Day-1 biomechanical orientation & assessment',
      'Luxury sanitized locker suites, rain showers & towel service',
    ],
    ctaLabel: 'Request Private Tour',
  },
  {
    id: 'quarterly',
    name: 'Performance Quarter',
    price: 13500,
    priceFormatted: '₹13,500',
    effectiveMonthly: '₹4,500 / month',
    duration: '3 Months',
    popular: true,
    tagline: 'Our signature 90-day rhythm pairing strength blocks with contrast recovery.',
    inclusions: [
      'Everything in Flex Monthly membership included',
      'Contrast Recovery access: Ice Plunge & Red-Light Salt Sauna',
      'Monthly body-composition & strength review with senior coach',
      'Member privilege pricing at SYRO Eats Nutrition Bar',
    ],
    ctaLabel: 'Claim VIP First-Visit Pass',
  },
  {
    id: 'half-yearly',
    name: 'Longevity Half-Year',
    price: 22000,
    priceFormatted: '₹22,000',
    effectiveMonthly: '₹3,667 / month',
    duration: '6 Months',
    tagline: 'Structured recomposition, recovery cadence, and Mindspace executive convenience.',
    inclusions: [
      'Full Performance Quarter access across strength & recovery',
      'Save 33% compared to month-to-month club privileges',
      '2 complimentary SYRO Eats nutrition consultations',
      'Priority booking for yoga & functional track sessions',
    ],
    ctaLabel: 'Schedule Club Walkthrough',
  },
  {
    id: 'annual',
    name: 'Founders Annual',
    price: 36000,
    priceFormatted: '₹36,000',
    effectiveMonthly: '₹3,000 / month',
    duration: '12 Months',
    tagline: 'All-access luxury training & recovery — under ₹100 per day across the year.',
    inclusions: [
      'Dual-club access: Mindspace Malad West & Thakur Village',
      'Unlimited Ice Plunge, Red-Light Salt Sauna & Yoga Sanctuary',
      'Quarterly performance diagnostics & mobility programming',
      '45% annual savings + 2 complimentary guest day passes',
    ],
    ctaLabel: 'Apply After Club Tour',
  },
];

export const DAY_PASS_INFO = {
  priceFormatted: 'Complimentary',
  provider: 'Private Concierge',
  headline: 'Prefer to experience the floor, ice plunge, and SYRO Eats before joining? Reserve a private walkthrough.',
  details: 'Includes a 60-minute floor workout, recovery suite preview, and bespoke membership consultation.',
};

export const EQUIPMENT_GALLERY: GalleryItem[] = [
  {
    id: 'eq-main-floor',
    title: 'Mindspace Flagship Architectural Floor',
    caption: 'Mindspace, Malad West · Honed basalt floors, imported strength racks, and uncrowded spacing.',
    branch: 'Mindspace (Malad West)',
    category: 'Floor',
    image: '/images/syro-hero-club.jpg',
    alt: 'Architectural luxury strength floor inside SYRO Innovative Fitness Mindspace Malad West',
    aspect: 'wide',
  },
  {
    id: 'eq-running-track',
    title: 'Indoor Sprint & Conditioning Track',
    caption: 'Mindspace & Thakur Village · Recessed-light dark turf lane for prowler sleds, sprints & hybrid work.',
    branch: 'Mindspace (Malad West)',
    category: 'Track',
    image: '/images/syro-running-track.jpg',
    alt: 'Luxury indoor running and sled conditioning track lane at SYRO Innovative Fitness',
    aspect: 'tall',
  },
  {
    id: 'eq-recovery-suite',
    title: 'Ice Plunge & Red-Light Salt-Brick Sauna',
    caption: 'Mindspace Flagship · Cold-immersion stone plunge paired with warm Himalayan salt-brick sauna.',
    branch: 'Mindspace (Malad West)',
    category: 'Recovery',
    image: '/images/syro-recovery-suite.jpg',
    alt: 'Monolithic basalt stone ice plunge tub beside glowing Himalayan salt-brick red-light sauna at SYRO',
    aspect: 'standard',
  },
  {
    id: 'eq-syro-eats',
    title: 'SYRO Eats — In-Club Nutrition Bar',
    caption: 'Mindspace, Malad West · Dark travertine counter serving high-protein bowls, matcha & cold-press fuel.',
    branch: 'Mindspace (Malad West)',
    category: 'Nutrition',
    image: '/images/syro-eats-lounge.jpg',
    alt: 'Minimalist luxury SYRO Eats nutrition cafe counter with bowls, espresso, and matcha',
    aspect: 'wide',
  },
  {
    id: 'eq-strength-biomechanics',
    title: 'Imported Biomechanical Strength Bay',
    caption: 'Thakur Village, Kandivali East · Precision cable stacks, knurled dumbbells & Olympic platforms.',
    branch: 'Thakur Village (Kandivali East)',
    category: 'Strength',
    image: '/images/equipment-strength.jpg',
    alt: 'Precision dual cable crossover and heavy dumbbell rack inside SYRO Thakur Village',
    aspect: 'standard',
  },
  {
    id: 'eq-coach-floor',
    title: 'Private Coaching & Mind-Body Studio',
    caption: 'Thakur Village & Mindspace · Dedicated personal training mechanics, mobility & yoga room.',
    branch: 'Thakur Village (Kandivali East)',
    category: 'Floor',
    image: '/images/coach-session.jpg',
    alt: 'Senior performance coach guiding precision pressing mechanics inside SYRO Innovative Fitness',
    aspect: 'standard',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'coach-kabir',
    name: 'Kabir Malhotra',
    role: 'Head of Strength & Biomechanics',
    branch: 'Mindspace (Malad West)',
    experienceYears: 9,
    specialties: ['Strength & Hypertrophy', 'Fat Loss'],
    certifications: ['NSCA-CSCS Certified', 'K11 Master Strength Coach'],
    quote:
      'Luxury equipment only matters when paired with immaculate mechanics. We design training blocks that make executives stronger at 45 than they were at 25.',
    image: '/images/coach-session.jpg',
    imageAlt: 'Kabir Malhotra coaching controlled strength mechanics on the SYRO floor',
    placeholderNote: 'Illustrative coaching profile — customize with SYRO’s verified trainer roster prior to launch.',
  },
  {
    id: 'coach-meera',
    name: 'Meera Deshpande',
    role: 'Yoga, Mobility & Recovery Lead',
    branch: 'Mindspace (Malad West)',
    experienceYears: 7,
    specialties: ["Women's Wellness", 'Recovery & Mobility'],
    certifications: ['E-RYT 500 Yoga Alliance', 'Contrast Therapy & Breathwork Specialist'],
    quote:
      'Pairing heavy lifting with deliberate breathwork, red-light salt sauna, and cold plunge transforms sleep quality within two weeks.',
    image: '/images/syro-recovery-suite.jpg',
    imageAlt: 'Recovery sanctuary with ice plunge and Himalayan salt sauna led by Meera Deshpande',
    placeholderNote: 'Illustrative coaching profile — customize with SYRO’s verified trainer roster prior to launch.',
  },
  {
    id: 'coach-dev',
    name: 'Devansh Rathod',
    role: 'Track & Hybrid Conditioning Coach',
    branch: 'Thakur Village (Kandivali East)',
    experienceYears: 8,
    specialties: ['Functional & Track', 'Strength & Hypertrophy'],
    certifications: ['EXOS Performance Specialist', 'EREPS Level 4 Coach'],
    quote:
      'Twenty crisp minutes on our indoor sprint track with sled drives and carries delivers conditioning no stationary bike can replicate.',
    image: '/images/syro-running-track.jpg',
    imageAlt: 'Indoor architectural running and conditioning track coached by Devansh Rathod',
    placeholderNote: 'Illustrative coaching profile — customize with SYRO’s verified trainer roster prior to launch.',
  },
  {
    id: 'coach-ananya',
    name: 'Ananya Iyer',
    role: 'Performance Nutrition & Recomposition Lead',
    branch: 'Thakur Village (Kandivali East)',
    experienceYears: 6,
    specialties: ['Fat Loss', "Women's Wellness", 'Recovery & Mobility'],
    certifications: ['ISSN Sports Nutritionist', 'INFS Master Coach'],
    quote:
      'Between SYRO Eats post-workout fuel and realistic weekday macro planning, corporate schedules stop derailing your physique.',
    image: '/images/syro-eats-lounge.jpg',
    imageAlt: 'SYRO Eats nutrition counter curated by Ananya Iyer',
    placeholderNote: 'Illustrative coaching profile — customize with SYRO’s verified trainer roster prior to launch.',
  },
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'story-vikram',
    memberLabel: 'Vikram S.',
    locality: 'Mindspace, Malad West',
    branch: 'Mindspace (Malad West)',
    duration: '16 Weeks',
    goalResult: 'Dropped 11 kg & reversed chronic desk-posture back stiffness',
    quote:
      'Walking over from Link Road at 7 AM, lifting on an uncrowded floor, hitting the ice plunge, and grabbing a protein bowl at SYRO Eats completely rewired my workday.',
    program: 'Executive Strength + Contrast Recovery',
    imageBefore: '/images/syro-hero-club.jpg',
    imageAfter: '/images/syro-recovery-suite.jpg',
    illustrativeDemo: true,
  },
  {
    id: 'story-natasha',
    memberLabel: 'Natasha K.',
    locality: 'Thakur Village, Kandivali East',
    branch: 'Thakur Village (Kandivali East)',
    duration: '5 Months',
    goalResult: 'Built lean athletic strength & halved post-workout fatigue',
    quote:
      'Spotless changing suites, zero crowded-gym chaos, and coaches who actually care about form and recovery. Easily the finest wellness space in suburban Mumbai.',
    program: "Women's Strength + Yoga Sanctuary",
    imageBefore: '/images/syro-running-track.jpg',
    imageAfter: '/images/syro-eats-lounge.jpg',
    illustrativeDemo: true,
  },
  {
    id: 'story-rohit',
    memberLabel: 'Rohit M.',
    locality: 'New Link Road, Malad West',
    branch: 'Mindspace (Malad West)',
    duration: '4 Months',
    goalResult: 'Added 30 kg to deadlift & dropped 3.5 inches off waist',
    quote:
      'Having latest-gen biomechanical machines, an indoor track, and a Himalayan salt red-light sauna in one club makes SYRO feel like an international private club.',
    program: 'Hypertrophy + Track Conditioning',
    imageBefore: '/images/equipment-strength.jpg',
    imageAfter: '/images/coach-session.jpg',
    illustrativeDemo: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'Hugely spacious layout with latest-generation strength and cardio gear — never feels overcrowded even during evening hours. Easily sets a new luxury benchmark on New Link Road.',
    author: 'Aarav M.',
    locality: 'Mindspace, Malad West',
    rating: 5,
    source: 'Public Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-2',
    quote:
      'The recovery zone with ice plunge and red-light Himalayan salt sauna is unreal for Mumbai. Add SYRO Eats right inside the club and you genuinely look forward to every session.',
    author: 'Rhea D.',
    locality: 'Malad West',
    rating: 5,
    source: 'Public Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-3',
    quote:
      'Spotless, sanitized restrooms and changing rooms, dedicated yoga room, indoor running track, and genuinely attentive trainers. Worth every rupee over crowded chain gyms.',
    author: 'Karan P.',
    locality: 'Thakur Village, Kandivali East',
    rating: 5,
    source: 'Public Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-4',
    quote:
      'Modern architectural interiors, calm acoustic lighting, and high-tech machines that feel smooth on the joints. The Vishnu Shivam Mall club is a breath of fresh air.',
    author: 'Nisha T.',
    locality: 'Kandivali East',
    rating: 5,
    source: 'Public Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'faq-recovery',
    category: 'Recovery',
    question: 'Are the Ice Plunge and Red-Light Salt-Brick Sauna included in memberships?',
    answer:
      'Yes — contrast recovery access (cold plunge and Himalayan salt-brick red-light sauna) is integrated into our Performance Quarter, Longevity Half-Year, and Founders Annual club memberships. Ask our concierge during your private tour for single-session trial availability.',
  },
  {
    id: 'faq-locations',
    category: 'Membership',
    question: 'Where are SYRO Innovative Fitness clubs located in Mumbai?',
    answer:
      'We operate two flagship sanctuaries: Mindspace Malad West (4th Floor, Link House, Chincholi Bunder, New Link Road) and Thakur Village Kandivali East (1st Floor, Vishnu Shivam Mall, Dattani Park). Founders Annual members enjoy seamless dual-club privileges.',
  },
  {
    id: 'faq-trial',
    category: 'Trial',
    question: 'Can I book a private walkthrough and trial session before joining?',
    answer:
      'Absolutely. Reserve a complimentary private club walkthrough online in under 60 seconds, choose Mindspace or Thakur Village, and experience the strength floor, indoor track, yoga room, and SYRO Eats with zero obligation.',
  },
  {
    id: 'faq-eats',
    category: 'Recovery',
    question: 'What is SYRO Eats, and do I need a separate pass to use it?',
    answer:
      'SYRO Eats is our in-house performance nutrition cafe crafting macro-balanced protein bowls, fresh recovery smoothies, ceremonial matcha, and specialty coffee right inside the club. Quarterly, Half-Yearly, and Annual members receive exclusive member pricing.',
  },
  {
    id: 'faq-crowds',
    category: 'Timings',
    question: 'Does the floor get overcrowded during peak Mindspace office hours?',
    answer:
      'SYRO is purposefully engineered around expansive floor architecture, generous machine spacing, and multiple strength bays so you are not waiting in line for racks or benches — even during the 7:00 PM – 9:30 PM weekday rush.',
  },
];

export const EXTENDED_FAQS: FaqItem[] = [
  ...HOMEPAGE_FAQS,
  {
    id: 'faq-beginner',
    category: 'Trial',
    question: 'I am returning after a break from training. Will a coach build my starter routine?',
    answer:
      'Yes. Every new member receives a guided biomechanical orientation covering machine setup, posture alignment, and a sustainable weekly split tailored to your work schedule.',
  },
  {
    id: 'faq-hours',
    category: 'Timings',
    question: 'What are SYRO club operating hours?',
    answer:
      'Both clubs operate Monday to Saturday from 6:00 AM to 11:00 PM and Sunday from 7:00 AM to 9:00 PM. Morning (6:00–9:30 AM) and midday (11:00 AM–4:30 PM) sessions offer our quietest acoustic experience.',
  },
  {
    id: 'faq-yoga',
    category: 'Recovery',
    question: 'Is there a dedicated yoga room separate from the weight floor?',
    answer:
      'Yes. Our dedicated Mind-Body Yoga Studio is acoustically insulated from the free-weight floor for uninterrupted mobility, breathwork, and restorative flow classes.',
  },
  {
    id: 'faq-payments',
    category: 'Membership',
    question: 'What payment options are accepted at the concierge desk?',
    answer:
      'We accept UPI, corporate & personal credit/debit cards, NEFT/IMPS, and select corporate wellness reimbursements.',
  },
];

export const NAV_LINKS = [
  { label: 'Clubs', href: '/locations' },
  { label: 'Membership', href: '/pricing' },
  { label: 'Coaches', href: '/trainers' },
  { label: 'Sanctuary', href: '/gallery' },
  { label: 'Journal', href: '/blog' },
] as const;
