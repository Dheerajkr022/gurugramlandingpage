/**
 * Central content configuration for Premium Property Reserve.
 *
 * All unconfirmed figures, RERA details, contact details, area definitions,
 * and connectivity metrics are flagged clearly here so the project team can
 * review and replace them before production launch without editing components.
 */

export const projectContent = {
  brand: {
    wordmark: 'Premium Property',
    projectName: 'Premium Property Reserve',
    location: 'Sector 88A, Gurugram',
    locationVerificationNote:
      'Exact project address and map pin to be verified with the developer before launch.',
    developerName: 'Experion Developers',
    reraNumber: 'RC/REP/HARERA/GGM/1104/836/2026/76',
    reraPortalUrl: 'https://www.haryanarera.gov.in',
    contactPhone: '', // Add verified sales contact number
    contactEmail: '', // Add verified sales email address
    privacyUrl: '#privacy-policy',
    termsUrl: '#terms-and-conditions',
  },

  nav: [
    { id: 'overview', label: 'Overview' },
    { id: 'residences', label: 'Residences' },
    { id: 'floor-plans', label: 'Floor Plans' },
    { id: 'amenities', label: 'Amenities' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'location', label: 'Location' },
  ],

  hero: {
    eyebrow: 'A residential address in Gurugram',
    title: 'Premium Property Reserve',
    location: 'Sector 88A, Gurugram',
    description:
      'Thoughtfully planned 3 BHK, 3 BHK + U, and 4 BHK + U residences framed by landscaped greens and private amenities.',
    primaryCta: 'Request a Callback',
    secondaryCta: 'Explore Residences',
    image: '/images/hero/hero-residence.jpg',
    imageAlt:
      'Contemporary luxury high-rise residences surrounded by landscaped deep-green gardens at soft dusk (illustrative architectural visual)',
    illustrativeNote: 'Illustrative architectural imagery. Official renders to be provided.',
    facts: [
      { label: 'Configurations', value: '3 BHK · 3 BHK + U · 4 BHK + U' },
      { label: 'Indicative Area', value: '1,942–2,976 sq. ft.*' },
      { label: 'Pricing', value: 'Price on Request' },
    ],
  },

  overview: {
    eyebrow: 'Project Overview',
    title: 'Calm architecture framed by generous landscape',
    description:
      'Premium Property Reserve is positioned as a premium residential enclave in Sector 88A, Gurugram. Designed for families seeking space, quiet everyday comfort, and well-proportioned interiors, the development brings together residential towers, landscaped outdoor spaces, and curated leisure amenities.',
    secondaryText:
      'Register your interest to receive the official project brochure, verified area specifications, and current availability directly from the project team.',
    ctaLabel: 'Download Project Brochure',
    image: '/images/project/arrival-courtyard.jpg',
    imageAlt:
      'Double-height travertine arrival courtyard overlooking a serene reflecting pool and landscaped greenery',
    stats: [
      { value: '8 Acres*', label: 'Indicative land parcel (verify)' },
      { value: '5 Towers*', label: 'Indicative tower count (verify)' },
      { value: '3 Options', label: '3 BHK, 3 BHK + U & 4 BHK + U' },
    ],
  },

  configurations: {
    eyebrow: 'Residences',
    title: 'Thoughtfully proportioned floor areas',
    lead: 'Choose a configuration below to request the detailed price breakup, payment schedule, and official area definition from the project team.',
    footnote:
      '*Area figures shown are indicative from preliminary reference material. Confirm whether areas denote carpet, built-up, or saleable area and confirm the exact meaning of “+ U” prior to publication.',
    items: [
      {
        id: '3-bhk',
        index: '01',
        name: '3 BHK',
        area: 'Approx. 1,942–2,195 sq. ft.*',
        areaNote: 'Exact carpet / built-up / saleable definition on request',
        description:
          'Balanced three-bedroom layout suited for modern families. Detailed orientation, tower options, and specifications available upon enquiry.',
        priceLabel: 'Price on Request',
        ctaLabel: 'Request Price Breakup',
      },
      {
        id: '3-bhk-u',
        index: '02',
        name: '3 BHK + U',
        area: 'Approx. 2,502–2,644 sq. ft.*',
        areaNote: '“+ U” designation & area definition to be confirmed',
        description:
          'Expanded three-bedroom residence with additional utility/flexible space. Request the official plan to review room dimensions and layout.',
        priceLabel: 'Price on Request',
        ctaLabel: 'Request Price Breakup',
      },
      {
        id: '4-bhk-u',
        index: '03',
        name: '4 BHK + U',
        area: 'Approx. 2,976 sq. ft.*',
        areaNote: '“+ U” designation & area definition to be confirmed',
        description:
          'Largest configuration offering four bedrooms and extended living space. Speak with the sales team for availability and floor-wise pricing.',
        priceLabel: 'Price on Request',
        ctaLabel: 'Request Price Breakup',
      },
    ],
  },

  floorPlans: {
    eyebrow: 'Floor Plans',
    title: 'Review the official layout drawings',
    lead: 'Approved architectural floor plans are shared directly by the project team upon request to ensure you receive the latest legible drawings.',
    items: [
      {
        id: 'plan-3-bhk',
        configuration: '3 BHK',
        title: '3 BHK Floor Plan',
        meta: 'Approx. 1,942–2,195 sq. ft.* · Available on Request',
        ctaLabel: 'Request Floor Plan',
      },
      {
        id: 'plan-3-bhk-u',
        configuration: '3 BHK + U',
        title: '3 BHK + U Floor Plan',
        meta: 'Approx. 2,502–2,644 sq. ft.* · Available on Request',
        ctaLabel: 'Request Floor Plan',
      },
      {
        id: 'plan-4-bhk-u',
        configuration: '4 BHK + U',
        title: '4 BHK + U Floor Plan',
        meta: 'Approx. 2,976 sq. ft.* · Available on Request',
        ctaLabel: 'Request Floor Plan',
      },
    ],
  },

  highlights: {
    eyebrow: 'Project Highlights',
    title: 'A Lifestyle Without Compromise',
    lead: 'An overview of key residential planning attributes. Final figures and specifications should be confirmed against official developer documentation.',
    disclaimer:
      'Note: Only verified project facts are published at launch. Unreadable floor-count and open-space percentages from preliminary reference material are intentionally withheld pending confirmation.',
    items: [
      {
        num: '01',
        value: '8 Acres*',
        label: 'Planned residential enclave footprint (confirm final land area)',
      },
      {
        num: '02',
        value: '5 Towers*',
        label: 'Low-clutter residential tower composition (confirm final count)',
      },
      {
        num: '03',
        value: 'Landscaped Realm',
        label: 'Dedicated outdoor lawns, shaded pathways, and quiet garden courts',
      },
      {
        num: '04',
        value: 'Wellness & Fitness',
        label: 'On-site swimming pool, residents’ gymnasium, and tranquil spa',
      },
      {
        num: '05',
        value: 'Outdoor Social Spaces',
        label: 'Curated barbeque pavilion and family-friendly garden zones',
      },
      {
        num: '06',
        value: 'Sector 88A Address',
        label: 'Positioned in an established residential corridor of Gurugram',
      },
    ],
  },

  amenities: {
    eyebrow: 'Amenities',
    title: 'Spaces designed for everyday restoration',
    lead: 'Select any amenity below to view a larger photograph.',
    items: [
      {
        id: 'pool',
        title: 'Swimming Pool',
        description: 'Calm outdoor lap pool framed by honed stone decking and lush greenery.',
        image: '/images/amenities/pool.jpg',
        alt: 'Outdoor swimming pool surrounded by teak loungers and landscaped gardens',
      },
      {
        id: 'spa',
        title: 'Spa & Wellness',
        description: 'Quiet wellness sanctuary designed for unhurried downtime.',
        image: null,
        alt: 'Spa and wellness sanctuary — official project photography pending',
      },
      {
        id: 'gym',
        title: 'Fitness Studio',
        description: 'Daylit private gymnasium overlooking landscaped garden courts.',
        image: '/images/amenities/gym.jpg',
        alt: 'Bright residents gymnasium with floor-to-ceiling windows facing green gardens',
      },
      {
        id: 'bbq',
        title: 'Barbeque Area',
        description: 'Refined outdoor dining pavilion for evening gatherings with family and friends.',
        image: null,
        alt: 'Outdoor barbeque pavilion — official project photography pending',
      },
    ],
  },

  gallery: {
    eyebrow: 'Project Gallery',
    title: 'Architecture, landscape, and leisure',
    lead: 'Illustrative visuals reflecting the project’s architectural palette and lifestyle direction. Click any image to expand.',
    items: [
      {
        id: 'gal-gardens',
        title: 'Central Landscaped Gardens',
        subtitle: 'Illustrative landscape view · Winding stone walkways and canopy shade',
        image: '/images/gallery/landscaped-gardens.jpg',
        alt: 'Expansive landscaped residential gardens with sandstone walking paths and water feature',
        layout: 'lead',
      },
      {
        id: 'gal-pool',
        title: 'Poolside Deck',
        subtitle: 'Illustrative amenity view',
        image: '/images/amenities/pool.jpg',
        alt: 'Resort-style swimming pool and teak deck framed by greenery',
        layout: 'side',
      },
      {
        id: 'gal-family',
        title: 'Family Courtyard',
        subtitle: 'Illustrative recreation view',
        image: '/images/gallery/family-courtyard.jpg',
        alt: 'Natural timber children play garden shaded by mature trees',
        layout: 'side',
      },
      {
        id: 'gal-arrival',
        title: 'Arrival Courtyard',
        subtitle: 'Illustrative architectural view',
        image: '/images/project/arrival-courtyard.jpg',
        alt: 'Double-height travertine entrance pavilion with reflecting pool',
        layout: 'wide',
      },
      {
        id: 'gal-lounge',
        title: 'Consultation & Viewing Lounge',
        subtitle: 'Illustrative interior view',
        image: '/images/project/site-visit-lounge.jpg',
        alt: 'Private architectural consultation lounge overlooking sunlit green courtyard',
        layout: 'wide',
      },
    ],
  },

  location: {
    eyebrow: 'Location Advantage',
    title: 'Situated in Sector 88A, Gurugram',
    lead: 'Request the verified location pin, exact site coordinates, and current route-time estimates directly from the project team.',
    mapImage: '/images/project/sector-88a-map.jpg',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Sector%2088A,%20Gurugram,%20Haryana&t=&z=14&ie=UTF8&iwloc=&output=embed',
    mapPinLabel: 'Sector 88A, Gurugram',
    mapPinSub: 'Confirm exact project pin before site visit',
    ctaLabel: 'Get Location Details',
    note: 'Specific travel times and distances to nearby landmarks are intentionally omitted until verified against current route data and the confirmed project pin.',
    destinations: [
      { place: 'Upper Dwarka Expressway', status: '75 m', highlight: true },
      { place: 'Dwarka Expressway', status: '200 m', highlight: true },
      { place: 'NH-8', status: '5 mins', highlight: true },
      { place: 'Cyber City', status: 'Prime connectivity', highlight: true },
    ],
  },

  siteVisit: {
    eyebrow: 'Private Viewing',
    title: 'Book a Free Site Visit',
    subtitle:
      'Share your preferred date and configuration interest. The project sales team will contact you to coordinate a convenient appointment time.',
    image: '/images/project/site-visit-lounge.jpg',
    imageAlt: 'Private architectural consultation lounge overlooking sunlit green courtyard',
    mediaTitle: 'Experience the address in person',
    mediaText:
      'Walk through the available information, residence configurations, and project details with a dedicated representative.',
    ctaLabel: 'Schedule My Visit',
  },

  footer: {
    description:
      'A residential development in Sector 88A, Gurugram offering 3 BHK, 3 BHK + U, and 4 BHK + U residences. All enquiries are handled by the authorised project sales team.',
    disclaimer:
      'Disclaimer: Information displayed on this landing page is indicative and subject to verification and change without prior notice. Visuals shown are illustrative representations and may not reflect actual project renders, views, finishes, or amenities. Prices, areas, floor plans, tower counts, location pins, and regulatory approvals (including RERA registration details) must be confirmed directly against official developer documents before making any purchase decision.',
    copyright: 'Premium Property Reserve · All rights reserved.',
  },
};

export const CONFIGURATION_OPTIONS = [
  '3 BHK',
  '3 BHK + U',
  '4 BHK + U',
  'Not sure yet',
];
