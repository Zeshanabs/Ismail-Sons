// ============================================================================
//  ISMAIL SONS BUILDERS — central site settings ("CMS" for business details)
//  ⚠️ Phone numbers, emails, address and registration numbers below are
//  PLACEHOLDERS. Replace them with the real, verified details before launch.
// ============================================================================
export const SITE = {
  name: 'Ismail Sons Builders',
  legalName: 'Ismail Sons Builders',
  tagline: 'Construction · Real Estate · Marketing',
  logo: '', // empty = the standard Ismail Sons Builders logo (src/assets/logo.png)
  domain: 'https://www.ismailandsons.pk', // used for canonical URLs & sitemap
  yearsExperience: 10, // shown on the site — confirm before launch
  foundedYear: 2016,

  phone: '0321 5738761',
  phoneHref: 'tel:+923215738761',
  whatsapp: '923215738761', // international format, no "+" (used for wa.me links)
  email: 'ismailsons58@gmail.com',
  address: 'Opposite Gate 1, DHA Phase 2, GT Road, Islamabad',
  mapQuery: 'DHA Phase 2 Gate 1, GT Road, Islamabad', // Google Maps search / embed
  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
    { days: 'Sunday', time: 'By appointment' },
  ],
  credentials: [
    { label: 'SECP Company Registration', value: 'XXXXXXX (to be added)' },
    { label: 'NTN', value: 'XXXXXXX-X (to be added)' },
    { label: 'PEC Contractor Licence', value: 'C-X category (to be added)' },
    { label: 'Real estate / society dealer registrations', value: 'To be added' },
  ],
  serviceAreas: [
    'Islamabad', 'Rawalpindi', 'Bahria Town', 'DHA Islamabad', 'Gulberg Greens',
    'B-17 / Multi Gardens', 'Top City-1', 'Park View City', 'Faisal Town', 'Capital Smart City',
  ],
  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#',
    linkedin: '#',
  },

  // ---- integrations (leave empty to disable) ----
  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'
  gaId: '',
  // Form endpoint that accepts JSON POSTs, e.g. a Formspree / Web3Forms / your own API URL.
  // When empty, leads are only stored in the visitor's browser (for testing).
  formEndpoint: '',

  // Set to false once all sample projects, properties and testimonials are replaced with real ones.
  showSampleNotice: true,
  sampleNotice:
    'Sample content: projects, properties, prices and testimonials shown are placeholders until Ismail Sons Builders adds its real portfolio.',
}

export function whatsappLink(message, number = SITE.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
