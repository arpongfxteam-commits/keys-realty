export interface PropertyItem {
  id: string;
  title: string;
  suburb: string;
  price: string;
  numericPrice: number;
  status: 'FOR SALE' | 'FOR RENT' | 'SOLD';
  openHome?: string;
  beds: number;
  baths: number;
  cars: number;
  image: string;
  description: string;
  agentName: string;
  agentPhone: string;
  features: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  phone: string;
  email: string;
  linkedin: string;
  hasBackgroundFill?: boolean;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string; action?: 'appraisal' | 'contact' | 'properties' }[];
}

export const NAV_LEFT_LINKS = [
  { label: 'BUY', href: '#featured-properties', tab: 'SALES' as const },
  { label: 'RENT', href: '#featured-properties', tab: 'RENTALS' as const },
  { label: 'SOLD', href: '#featured-properties', tab: 'SOLD' as const },
  { label: 'APPRAISALS', href: '#appraisal', action: 'appraisal' as const },
];

export const NAV_RIGHT_LINKS = [
  { label: 'ABOUT', href: '#welcome' },
  { label: 'OUR TEAM', href: '#our-team' },
  { label: 'CONTACT', href: '#contact', action: 'contact' as const },
  { label: '(07) 5591 1977', href: 'tel:0755911977' },
];

export const HERO_TABS = ['SALES', 'RENTALS', 'SOLD'] as const;
export type HeroTab = (typeof HERO_TABS)[number];

export const FILTER_OPTIONS = {
  listingType: ['BUY', 'RENT', 'SOLD'],
  minPrice: ['MIN PRICE', '$750,000', '$1,000,000', '$1,500,000', '$2,000,000'],
  maxPrice: ['MAX PRICE', '$1,500,000', '$2,000,000', '$3,000,000', '$5,000,000+'],
  beds: ['BED', '1+', '2+', '3+', '4+'],
  baths: ['BATH', '1+', '2+', '3+'],
  cars: ['CAR', '1+', '2+', '3+'],
};

/**
 * Single fact sheet. Only figures that can be checked against a public source.
 * Do not add years in business, sales counts or sales volume until confirmed by
 * the agency (their site currently says 30 years in one place and 35 in another).
 */
export const PROOF = {
  rating: '5.0',
  reviewCount: 393,
  source: 'RateMyAgent',
  sourceUrl:
    'https://www.ratemyagent.com.au/real-estate-agency/keys-realty-ah185/sales/overview',
  checked: 'Nov 2026',
} as const;

export interface Review {
  /** Reviewer first name only, exactly as shown on RateMyAgent. */
  name: string;
  role: 'Seller' | 'Buyer' | 'Landlord';
  /** Suburb or building, e.g. "Main Beach". */
  location: string;
  /** Month and year of the review, e.g. "Oct 2026". */
  date: string;
  /** Agent the review is for. */
  agent: string;
  /** Verbatim review text from RateMyAgent. Never paraphrase or invent. */
  text: string;
}

/**
 * Real reviews only, copied verbatim from the public RateMyAgent profile (recent,
 * not from the COVID lockdown period). Leave empty until real ones are added;
 * the Reviews section renders the verified rating summary on its own.
 */
export const REVIEWS: Review[] = [];

export const FEATURED_PROPERTIES: PropertyItem[] = [
  {
    id: '9b-3540-main-beach',
    title: '9B/3540 MAIN BEACH PARADE',
    suburb: 'MAIN BEACH, QLD',
    price: '$1,295,000',
    numericPrice: 1295000,
    status: 'FOR SALE',
    openHome: 'OPEN SAT 28 NOV · 9:00AM',
    beds: 2,
    baths: 2,
    cars: 1,
    image: '/assets/prop-9b-3540-main-beach.png',
    description:
      'Elevated coastal residence capturing ocean breezes along Main Beach Parade, steps from surf club, dining on Tedder Avenue, and golden sands.',
    agentName: 'Adam Keys',
    agentPhone: '(07) 5591 1977',
    features: ['Direct Beachfront Aspect', 'Ocean View Balcony', 'Resort Pool & Tennis', 'Secure Basement Parking'],
  },
  {
    id: '14-vaggelas-crescent',
    title: '14 VAGGELAS CRESCENT',
    suburb: 'BIGGERA WATERS, QLD',
    price: 'Contact Agent',
    numericPrice: 2200000,
    status: 'FOR SALE',
    openHome: 'OPEN SAT 28 NOV · 11:00AM',
    beds: 5,
    baths: 3,
    cars: 2,
    image: '/assets/prop-14-vaggelas.png',
    description:
      'Expansive contemporary waterfront residence designed for effortless indoor-outdoor entertaining beside the swimming pool and private pontoon.',
    agentName: 'Jim Keys',
    agentPhone: '(07) 5591 1977',
    features: ['Waterfront Entertaining', 'Inground Pool', 'Five Generous Bedrooms', 'Double Lock-Up Garage'],
  },
  {
    id: '11-3554-main-beach',
    title: '11/3554 MAIN BEACH PARADE',
    suburb: 'MAIN BEACH, QLD',
    price: '$1,595,000 NEG',
    numericPrice: 1595000,
    status: 'FOR SALE',
    openHome: 'OPEN SAT 28 NOV · 10:00AM',
    beds: 3,
    baths: 2,
    cars: 1,
    image: '/assets/prop-11-3554-main-beach.png',
    description:
      'Sunlit three-bedroom apartment framed by tropical palms and shimmering Coral Sea vistas on one of Main Beach’s most sought-after strips.',
    agentName: 'Angie Croy',
    agentPhone: '(07) 5591 1977',
    features: ['Three Bedrooms', 'Ocean & Palm Outlook', 'Wraparound Balcony', 'Boutique Building'],
  },
  {
    id: '14-3554-main-beach',
    title: '14/3554 MAIN BEACH PARADE',
    suburb: 'MAIN BEACH, QLD',
    price: '$1,450,000',
    numericPrice: 1450000,
    status: 'FOR SALE',
    openHome: 'OPEN SAT 28 NOV · 9:30AM',
    beds: 2,
    baths: 2,
    cars: 1,
    image: '/assets/prop-14-3554-main-beach.png',
    description:
      'Bright coastal balcony living with direct ocean glimpses, crisp finishes, and effortless proximity to Tedder Avenue cafes and light rail.',
    agentName: 'Julia Keen',
    agentPhone: '(07) 5591 1977',
    features: ['Ocean-Facing Terrace', 'Open Plan Living', 'Ducted Air Conditioning', 'Walk to Tedder Ave'],
  },
  {
    id: '23-sophie-avenue',
    title: '23 SOPHIE AVENUE',
    suburb: 'BROADBEACH WATERS, QLD',
    price: '$1,995,000 NEG',
    numericPrice: 1995000,
    status: 'FOR SALE',
    beds: 3,
    baths: 2,
    cars: 4,
    image: '/assets/prop-23-sophie.png',
    description:
      'Prime Broadbeach Waters canal parcel showcasing sweeping skyline views toward Surfers Paradise and four-car accommodation.',
    agentName: 'Brett Green',
    agentPhone: '(07) 5591 1977',
    features: ['Skyline & Canal Views', 'Four-Car Accommodation', 'Wide Water Frontage', 'Minutes to Pacific Fair'],
  },
  {
    id: '1-46-cronin-avenue',
    title: '1/46 CRONIN AVENUE',
    suburb: 'MAIN BEACH, QLD',
    price: '$2,850,000',
    numericPrice: 2850000,
    status: 'FOR SALE',
    openHome: 'OPEN SAT 28 NOV · 12:00PM',
    beds: 3,
    baths: 3,
    cars: 2,
    image: '/assets/prop-1-46-cronin.png',
    description:
      'Architectural villa-scale residence on prestigious Cronin Avenue featuring curved wrought-iron balcony detailing and private courtyards.',
    agentName: 'Adam Keys',
    agentPhone: '(07) 5591 1977',
    features: ['Cronin Avenue Prestige', 'Three Ensuited Bedrooms', 'Private Villa Entry', 'Double Garage'],
  },
  {
    id: '180-8-admiralty-drive',
    title: '180/8 ADMIRALTY DRIVE',
    suburb: 'PARADISE WATERS, QLD',
    price: '$1,450 per week',
    numericPrice: 1450000,
    status: 'FOR RENT',
    openHome: 'INSPECT BY APPOINTMENT',
    beds: 3,
    baths: 2,
    cars: 2,
    image: '/assets/prop-14-3554-main-beach.png',
    description:
      'Sun-filled Broadwater and city skyline residence in a prestigious Paradise Waters tower with resort pools, marina berth access, and 24-hour security.',
    agentName: 'Mel Stanwell',
    agentPhone: '(07) 5591 1977',
    features: ['Broadwater Views', 'Resort Amenities', 'Three Spacious Bedrooms', 'Two Car Bays'],
  },
  {
    id: '402-25-breaker-street',
    title: '402/25 BREAKER STREET',
    suburb: 'MAIN BEACH, QLD',
    price: '$1,280 per week',
    numericPrice: 1280000,
    status: 'FOR RENT',
    openHome: 'AVAILABLE NOW',
    beds: 2,
    baths: 2,
    cars: 1,
    image: '/assets/prop-9b-3540-main-beach.png',
    description:
      'Boutique coastal apartment moments from Main Beach surf and Tedder Avenue cafés, freshly appointed for long-term executive living.',
    agentName: 'Mel Stanwell',
    agentPhone: '(07) 5591 1977',
    features: ['Walk to Beach', 'North-East Balcony', 'Furnished Option', 'Secure Car Space'],
  },
  {
    id: '12-35-tedder-avenue',
    title: '12/35 TEDDER AVENUE',
    suburb: 'MAIN BEACH, QLD',
    price: '$1,650 per week',
    numericPrice: 1650000,
    status: 'FOR RENT',
    beds: 3,
    baths: 2,
    cars: 2,
    image: '/assets/prop-11-3554-main-beach.png',
    description:
      'Elevated Tedder Avenue residence offering generous balconies, coastal cross-breezes, and immediate access to Main Beach village dining.',
    agentName: 'Mel Stanwell',
    agentPhone: '(07) 5591 1977',
    features: ['Tedder Ave Village', 'Full-Size Kitchen', 'Ducted Climate', 'Two Tandem Bays'],
  },
  {
    id: '25-12-commodore-drive',
    title: '25/12 COMMODORE DRIVE',
    suburb: 'PARADISE WATERS, QLD',
    price: 'SOLD · $1,495,000',
    numericPrice: 1495000,
    status: 'SOLD',
    beds: 3,
    baths: 2,
    cars: 2,
    image: '/assets/prop-23-sophie.png',
    description:
      'Oversized 182sqm three-bedroom residence with leafy ocean and Broadwater aspects, sold by Keys Realty following strong interstate buyer demand.',
    agentName: 'Adam Keys',
    agentPhone: '(07) 5591 1977',
    features: ['182sqm Floorplan', 'Ocean & River Views', 'Sold Prior to Auction', 'Two Car Spaces'],
  },
  {
    id: '9-1-cronin-avenue',
    title: '9/1 CRONIN AVENUE',
    suburb: 'MAIN BEACH, QLD',
    price: 'SOLD · $1,820,000',
    numericPrice: 1820000,
    status: 'SOLD',
    beds: 2,
    baths: 2,
    cars: 2,
    image: '/assets/prop-1-46-cronin.png',
    description:
      'Highly renovated ground-floor residence with two private courtyards, positioned between the Broadwater and Main Beach surf.',
    agentName: 'Angie Croy',
    agentPhone: '(07) 5591 1977',
    features: ['Dual Courtyards', 'Bespoke Renovation', 'Boutique Complex', 'Two Garage Spaces'],
  },
  {
    id: '167-12-commodore-drive',
    title: '167/12 COMMODORE DRIVE',
    suburb: 'PARADISE WATERS, QLD',
    price: 'SOLD · $2,350,000',
    numericPrice: 2350000,
    status: 'SOLD',
    beds: 3,
    baths: 2,
    cars: 2,
    image: '/assets/prop-14-vaggelas.png',
    description:
      'Level-30 sky residence with prized north aspect and panoramic coastal views across Main Beach and the Broadwater.',
    agentName: 'Jim Keys',
    agentPhone: '(07) 5591 1977',
    features: ['Level 30 Panorama', 'North Aspect', '200sqm Residence', 'Double Security Parking'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'adam-keys',
    name: 'Adam Keys',
    role: 'Director',
    bio: 'Adam leads the Keys Realty team from our Main Beach office, guiding every sale from appraisal to settlement.',
    image: '/assets/team-jim-welcome.png',
    phone: 'tel:0755911977',
    email: 'mailto:adam@keysrealty.com.au',
    linkedin: 'https://www.linkedin.com',
  },
  {
    id: 'jim-keys',
    name: 'Jim Keys',
    role: 'Principal / Licensee',
    bio: 'Principal Licensee bringing decades of Gold Coast negotiation insight and long-standing relationships across Main Beach towers.',
    image: '/assets/team-jim-keys.png',
    phone: 'tel:0755911977',
    email: 'mailto:jim@keysrealty.com.au',
    linkedin: 'https://www.linkedin.com',
  },
  {
    id: 'angie-croy',
    name: 'Angie Croy',
    role: 'Licensed Real Estate Agent',
    bio: 'Dedicated apartment specialist guiding Main Beach sellers and interstate buyers through transparent, results-driven campaigns.',
    image: '/assets/team-angie-croy.png',
    phone: 'tel:0755911977',
    email: 'mailto:angie@keysrealty.com.au',
    linkedin: 'https://www.linkedin.com',
  },
  {
    id: 'brett-green',
    name: 'Brett Green',
    role: 'Salesperson',
    bio: 'Deep local expertise across Main Beach and Broadbeach Waters residences, focused on clear communication and strong outcomes.',
    image: '/assets/team-brett-green.png',
    phone: 'tel:0755911977',
    email: 'mailto:brett@keysrealty.com.au',
    linkedin: 'https://www.linkedin.com',
  },
  {
    id: 'julia-keen',
    name: 'Julia Keen',
    role: 'Licensed Real Estate Agent',
    bio: 'Trusted Main Beach adviser known for attentive campaign management and strong buyer networks along the coastal strip.',
    image: '/assets/team-julia-keen.png',
    phone: 'tel:0755911977',
    email: 'mailto:julia@keysrealty.com.au',
    linkedin: 'https://www.linkedin.com',
  },
  {
    id: 'mel-stanwell',
    name: 'Mel Stanwell',
    role: 'Senior Property Manager',
    bio: 'Oversees Main Beach rental portfolios with routine inspections, responsive maintenance, and dedicated landlord support.',
    image: '/assets/team-mel-stanwell.png',
    phone: 'tel:0755911977',
    email: 'mailto:rentals@keysrealty.com.au',
    linkedin: 'https://www.linkedin.com',
    hasBackgroundFill: true,
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Properties',
    links: [
      { label: 'Buy', href: '#featured-properties', action: 'properties' },
      { label: 'Rent', href: '#featured-properties', action: 'properties' },
      { label: 'Sold', href: '#featured-properties', action: 'properties' },
      { label: 'Appraisals', href: '#appraisal', action: 'appraisal' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'About', href: '#welcome' },
      { label: 'Our Team', href: '#our-team' },
      { label: 'Market Updates', href: '#newsletter' },
    ],
  },
  {
    title: 'Main Beach',
    links: [
      { label: '3 / 13 Tedder Ave', href: '#contact', action: 'contact' },
      { label: 'Main Beach QLD 4217', href: '#contact', action: 'contact' },
      { label: 'Mon–Fri 9am–5pm', href: '#contact', action: 'contact' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: '(07) 5591 1977', href: 'tel:0755911977' },
      { label: '(07) 5591 1266', href: 'tel:0755911266' },
      { label: 'info@keysrealty.com.au', href: 'mailto:info@keysrealty.com.au' },
      { label: 'Contact Us', href: '#contact', action: 'contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#newsletter' },
      { label: 'Terms & Conditions', href: '#footer' },
      { label: 'Disclaimer', href: '#footer' },
      { label: 'Accessibility', href: '#footer' },
      { label: 'Agency Licence', href: '#footer' },
    ],
  },
];
