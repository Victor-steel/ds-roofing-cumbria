/**
 * DS Roofing Cumbria Ltd: every business detail used on the site lives here.
 *
 * Only facts supplied by DS Roofing go in this file. If something is missing,
 * it is set to null and shows on the site as a clearly marked TODO.
 * Change a detail here once and it updates on every page.
 */

export const business = {
  name: 'DS Roofing Cumbria Ltd',
  shortName: 'DS Roofing',
  legalName: 'DS ROOFING CUMBRIA LIMITED',
  companyNumber: '16320325',
  companyJurisdiction: 'Registered in England & Wales',
  url: 'https://dsroofingcumbria.co.uk',
  email: 'dsroofingcumbria@outlook.com',
  facebook: 'https://www.facebook.com/NEWDSROOFINGPAGE',
  address: {
    street: '6 Rye Close',
    town: 'Carlisle',
    postcode: 'CA2 4SZ',
    country: 'GB',
  },
  registeredOfficeAddress: 'Briar Lea House, Brampton Road, Longtown, Carlisle, CA6 5TN',
  phones: {
    mobile: {
      label: 'Mobile',
      display: '07388 614453',
      href: 'tel:+447388614453',
      intl: '+447388614453',
    },
    office: {
      label: 'Office',
      display: '01228 272745',
      href: 'tel:+441228272745',
      intl: '+441228272745',
    },
  },
  availability: 'Available 24/7',
} as const;

export const registeredOffice = `${business.address.street}, ${business.address.town}, ${business.address.postcode}`;

export type ServiceImage = { label: string; alt: string };

export type Service = {
  slug: string;
  href: string;
  /** Full name, used in headings and menus */
  name: string;
  /** Lower-case name used in sentences, e.g. "More about flat roofs" */
  short: string;
  summary: string;
  image: ServiceImage;
};

export const services: Service[] = [
  {
    slug: 'new-roofs',
    href: '/new-roofs/',
    name: 'New Roofs & Re-roofs',
    short: 'new roofs',
    summary: 'Complete new roofs and full re-roofs in natural slate or concrete tile.',
    image: {
      label: 'Job photo: a finished new roof or re-roof',
      alt: 'Completed full slate roof replacement on a stone property by DS Roofing Cumbria',
    },
  },
  {
    slug: 'slate-roofing',
    href: '/slate-roofing/',
    name: 'Slate Roofing',
    short: 'slate roofing',
    summary: 'Natural slate roofs fitted, re-slated and repaired for lasting weather protection.',
    image: {
      label: 'Job photo: slate roof work',
      alt: 'Freshly laid natural slate roof slope and ventilated ridge by DS Roofing Cumbria',
    },
  },
  {
    slug: 'tiled-roofing',
    href: '/tiled-roofing/',
    name: 'Tiled Roofing',
    short: 'tiled roofing',
    summary: 'Concrete and clay tiled roofs fitted with dry ridge and dry verge systems.',
    image: {
      label: 'Job photo: tiled roof work',
      alt: 'Completed tiled pitched roof with dry ridge detailing by DS Roofing Cumbria',
    },
  },
  {
    slug: 'flat-roofs',
    href: '/flat-roofs/',
    name: 'Flat Roofs',
    short: 'flat roofs',
    summary: 'Approved installers of GRP fibreglass and built-up felt systems, plus EPDM rubber.',
    image: {
      label: 'Job photo: a GRP, felt or EPDM flat roof',
      alt: 'Completed grey GRP fibreglass flat roof with perimeter trims by DS Roofing Cumbria',
    },
  },
  {
    slug: 'roof-repairs',
    href: '/roof-repairs/',
    name: 'Roof Repairs',
    short: 'roof repairs',
    summary: '24/7 emergency leak call-outs, slipped slates, lead work and chimney repairs.',
    image: {
      label: 'Job photo: a roof repair',
      alt: 'Hand-dressed lead valley, step flashing and slate repair by DS Roofing Cumbria',
    },
  },
  {
    slug: 'roofline',
    href: '/roofline/',
    name: 'Roofline',
    short: 'roofline work',
    summary: 'UPVC fascias, soffits, bargeboards, cladding and guttering installed neatly.',
    image: {
      label: 'Job photo: new fascias, soffits and guttering',
      alt: 'New white UPVC soffits, fascias and rainwater guttering fitted by DS Roofing Cumbria',
    },
  },
];

/** Options for the "What do you need?" dropdown on the quote form */
export const quoteServices = [
  'New roof or re-roof',
  'Slate roofing',
  'Tiled roofing',
  'Flat roof (GRP, felt or EPDM)',
  'Roof repair',
  'Emergency leak repair',
  'Lead work',
  'Chimney repair',
  'Re-pointing',
  'Dry ridge or dry verge',
  'Fascias, soffits, bargeboards or cladding',
  'Guttering',
  'Roof maintenance',
  'Something else or not sure',
];

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'About', href: '/about/' },
  // "Services" drop-down is added by the header, between About and Areas
  { label: 'Areas covered', href: '/areas-covered/' },
  { label: 'Projects', href: '/gallery/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Contact', href: '/contact/' },
];

export const companyLinks: NavItem[] = [
  { label: 'About us', href: '/about/' },
  { label: 'Areas covered', href: '/areas-covered/' },
  { label: 'Completed projects', href: '/gallery/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy & cookies', href: '/privacy/' },
];

export type IconName =
  | 'phone'
  | 'check'
  | 'shield'
  | 'clock'
  | 'pound'
  | 'award'
  | 'calendar'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'mail'
  | 'map-pin'
  | 'facebook'
  | 'card';

export type TrustStat = {
  icon: IconName;
  stat: string;
  label: string;
  countTo?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

/** Full-width key metrics & commitments strip directly below the hero */
export const trustBar: TrustStat[] = [
  { icon: 'calendar', stat: '20+', label: "Years' experience", countTo: 20, suffix: '+' },
  { icon: 'award', stat: '4.9★', label: 'Google rating · 46 reviews', countTo: 4.9, decimals: 1, suffix: '★' },
  { icon: 'check', stat: '500+', label: 'Roofs completed', countTo: 500, suffix: '+' },
  { icon: 'pound', stat: '£0', label: 'Call-out charge' },
  { icon: 'card', stat: 'Card', label: 'Visa, Mastercard & cash' },
  { icon: 'shield', stat: '100%', label: 'Insured & guaranteed', countTo: 100, suffix: '%' },
];

/** Distinct credentials for the "Why choose DS Roofing" section (avoids repeating the hero strip) */
export const companyHighlights: string[] = [
  'City & Guilds qualified, CHAS accredited and CITB trained',
  'Staff hold NVQs in roofing and CSCS/IPAF cards',
  'Available 24/7 for emergency leak repairs',
  "10-year manufacturer's warranty on cladding and EPDM products",
  'Pay by Visa, Mastercard, debit card or cash on completion',
  'Lots of repeat customers across Cumbria & SW Scotland',
];

/** Full list of reasons to choose DS Roofing */
export const trustPoints: string[] = [
  "Over 20 years' experience",
  'City & Guilds qualified, CHAS accredited and CITB trained',
  'Staff hold NVQs in roofing and CSCS/IPAF cards',
  'Fully insured',
  '100% satisfaction guarantee, and all our work is guaranteed',
  'No call-out charge',
  'Only a 10% deposit on new roofs; balance paid on completion',
  "10-year manufacturer's warranty on cladding and EPDM products",
  'Pay by Visa, Mastercard, debit card or cash',
  'Lots of repeat customers',
];

/** Accreditation logos to add (placeholders until the files arrive) */
export const accreditations = ['City & Guilds', 'CHAS', 'CITB'];

/** Google Business Profile summary as supplied */
export const googleProfile = {
  businessName: 'DS ROOFING CUMBRIA LIMITED',
  rating: '4.9',
  reviewCount: 46,
  url: 'https://www.google.com/search?q=DS+ROOFING+CUMBRIA+LIMITED+Carlisle+reviews',
} as const;

export type Review = {
  quote: string;
  name: string;
  area: string;
  /** Where the review was posted. 'google' shows the Google logo on the card. */
  source?: 'google';
  /** Star rating the customer gave (1 to 5). Leave out if unknown. */
  stars?: number;
};

/** Customer reviews, word for word as supplied. Do not edit the wording. */
export const reviews: Review[] = [
  {
    quote:
      'Very satisfied with the work carried out by DS Roofing; very prompt initial response and work undertaken. From start to finish professional, friendly and courteous....and, came in under budget. Will use this company again and would highly recommend.',
    name: 'Elizabeth',
    area: 'DG14',
    source: 'google',
    stars: 5,
  },
  {
    quote:
      'Very experienced tradesmen. Talked me through the job and kept the price very reasonable. Excellent job will recommend to anyone. Will be using this firm again.',
    name: 'John',
    area: 'CA2',
    source: 'google',
    stars: 5,
  },
  {
    quote:
      'Came out quick as I explained I was desperate rained in for two days. DS roofing have sorted it and no more leaks. Great quality roofers. Glad I used DS roofing thankyou.',
    name: 'Rebecca',
    area: 'CA1',
    source: 'google',
    stars: 5,
  },
  {
    quote:
      'We contacted DS ROOFING after we saw we had a roof tile missing and water was leaking in, they came out same day and fixed the tile saving us getting a wet loft. We have used a few times since and they always do a good professional job.',
    name: 'Terry',
    area: 'CA6',
    source: 'google',
    stars: 5,
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Where are you based?',
    a: 'Carlisle, covering all of Cumbria, South West Scotland and beyond.',
  },
  {
    q: 'Is your work insured and guaranteed?',
    a: 'Yes, fully insured with our own 100% satisfaction guarantee.',
  },
  {
    q: 'Do you charge a call-out fee or take a deposit?',
    a: 'There is no call-out fee and no money up front for repairs. On full new roofs, we take a 10% deposit, with the remaining balance paid on completion.',
  },
  {
    q: 'Can you handle all types of roofing?',
    a: 'Yes, we have the staff and equipment for slate, tile, flat roofs, repairs, chimneys and roofline work.',
  },
  {
    q: 'Do you cover emergencies?',
    a: "Yes, we're available 24/7.",
  },
];

export const areas = {
  base: 'Carlisle',
  towns: ['Carlisle', 'Penrith', 'Workington', 'Whitehaven', 'Maryport', 'Keswick'],
  borderTowns: ['Brampton', 'Longtown', 'Gretna', 'Dumfries', 'Haltwhistle'],
  regions: ['All of Cumbria', 'South West Scotland'],
  radius: 'roughly within 50 miles of Carlisle',
};

export type BeforeAfterJob = {
  id: number;
  title: string;
  location: string | null;
  beforeLabel: 'Before' | 'During';
  afterLabel: 'After';
  problem: string;
  solution: string;
  caption: string;
};

/**
 * Before/after featured projects for the home page.
 * `location` remains `null` until DS Roofing confirms the exact town for each job.
 */
export const beforeAfterJobs: BeforeAfterJob[] = [
  {
    id: 2,
    title: 'Full tiled re-roof & chimney flashing',
    location: null,
    beforeLabel: 'Before',
    afterLabel: 'After',
    problem: 'Old roof tiles were weathered and damaged.',
    solution: 'Stripped and fitted a full new interlocking tiled roof with fresh lead chimney flashing.',
    caption: 'Tiled re-roof with new lead chimney flashing',
  },
  {
    id: 3,
    title: 'Chimney stack brickwork rebuild',
    location: null,
    beforeLabel: 'Before',
    afterLabel: 'After',
    problem: 'Upper chimney brickwork and mortar cap had deteriorated and spalled.',
    solution: 'Crumbling courses rebuilt in new brick and sealed with a weather-tight coping.',
    caption: 'Chimney stack brickwork rebuild and new coping',
  },
];

export type RoofingMaterial = {
  id: string;
  category: 'pitched' | 'flat';
  name: string;
  imageAlt: string;
  lifespan: string;
  cost: '£' | '££' | '£££';
  durabilityTicks: 1 | 2 | 3 | 4;
  durabilityLevel: 'Very high' | 'High' | 'Good' | 'Moderate';
  durabilityNote: string;
  weight: string;
  bestFor: string;
  limitation: string;
};

/** Brief, manufacturer-aligned comparison of the roof coverings DS Roofing installs */
export const roofingMaterials: RoofingMaterial[] = [
  {
    id: 'natural-slate',
    category: 'pitched',
    name: 'Natural slate',
    imageAlt: 'Newly laid natural grey slate roof slope',
    lifespan: '60–100+ years',
    cost: '£££',
    durabilityTicks: 4,
    durabilityLevel: 'Very high',
    durabilityNote: 'Low water absorption; resists frost and wind',
    weight: 'Medium',
    bestFor: 'Period cottages & traditional homes',
    limitation: 'Higher upfront cost; individual slates can crack under foot traffic.',
  },
  {
    id: 'clay-tiles',
    category: 'pitched',
    name: 'Clay tiles',
    imageAlt: 'Terracotta clay interlocking pitched roof tiles',
    lifespan: '60–80+ years',
    cost: '££',
    durabilityTicks: 3,
    durabilityLevel: 'High',
    durabilityNote: 'Fired clay; holds colour and weather resistance',
    weight: 'Heavy',
    bestFor: 'Character & heritage properties',
    limitation: 'Heavy roof load; traditional plain clay profiles need steeper pitches.',
  },
  {
    id: 'concrete-tiles',
    category: 'pitched',
    name: 'Concrete tiles',
    imageAlt: 'Completed charcoal concrete tiled pitched roof',
    lifespan: '40–60 years',
    cost: '£',
    durabilityTicks: 2,
    durabilityLevel: 'Good',
    durabilityNote: 'Strong interlocking profile; surface weathers slowly',
    weight: 'Heavy',
    bestFor: 'Modern & budget pitched roofs',
    limitation: 'Heavy load on roof timbers; surface finish dulls gradually with age.',
  },
  {
    id: 'epdm-rubber',
    category: 'flat',
    name: 'EPDM rubber',
    imageAlt: 'Completed dark grey flat roof surface with dressed lead flashing',
    lifespan: '30–50 years',
    cost: '££',
    durabilityTicks: 2,
    durabilityLevel: 'Good',
    durabilityNote: 'Flexible single sheet; resists UV and frost movement',
    weight: 'Very light',
    bestFor: 'Extensions & larger flat roofs',
    limitation: 'Can puncture from sharp debris; complex upstands need careful detailing.',
  },
  {
    id: 'grp-fibreglass',
    category: 'flat',
    name: 'GRP fibreglass',
    imageAlt: 'Seamless grey GRP fibreglass flat roof with formed edge trims',
    lifespan: '25–35 years',
    cost: '££',
    durabilityTicks: 2,
    durabilityLevel: 'Good',
    durabilityNote: 'Seamless rigid shell; handles light foot traffic',
    weight: 'Light',
    bestFor: 'Dormers, bays & porches',
    limitation: 'Needs dry weather during installation; less suited to very wide spans.',
  },
  {
    id: 'torch-on-felt',
    category: 'flat',
    name: 'Torch-on felt',
    imageAlt: 'Multi-layer mineral cap sheet torch-on felt flat roof',
    lifespan: '15–25 years',
    cost: '£',
    durabilityTicks: 1,
    durabilityLevel: 'Moderate',
    durabilityNote: 'Multi-layer bitumen; seams weather sooner in sun',
    weight: 'Light–medium',
    bestFor: 'Garages & budget flat roofs',
    limitation: 'Shorter service life than EPDM or GRP; joints wear faster in direct UV.',
  },
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
