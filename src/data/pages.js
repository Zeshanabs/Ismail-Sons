// Text and images for each page's fixed sections. All of this can be edited from the admin portal (/admin).
// In any text you can write {name}, {years}, {founded} or {areas}. The site replaces them with the
// company name, years of experience, year founded and number of service areas from Site settings.
import { C } from './images.js'
import { SITE } from './site.js'

export const PAGES = {
  home: {
    sections: { intro: true, services: true, projects: true, properties: true, why: true, testimonials: true, locations: true, contact: true },
    hero: {
      animated: true, // animated construction-site background (off = use the photo)
      badge: 'Construction · Real Estate · Property Marketing',
      title: 'Building Your Vision.',
      highlight: 'Creating Real Estate Opportunities.',
      text: 'From the foundation of your dream home to buying, selling and marketing property — {name} delivers quality construction and trusted real estate services across Islamabad and Rawalpindi.',
      image: C.house,
      primaryLabel: 'Get a Construction Quote',
      primaryLink: '/contact?type=quote',
      secondaryLabel: 'Explore Properties',
      secondaryLink: '/properties',
    },
    intro: {
      eyebrow: 'Welcome to {name}',
      title: 'One trusted partner to build, buy and sell property',
      image: C.engineer,
      paragraphs: [
        'Since {founded}, {name} has helped families, investors and businesses turn plots into homes and property into opportunity. Our construction team builds homes and commercial buildings to approved designs, while our real estate and marketing teams help clients buy and sell with confidence.',
        'Every project is backed by qualified supervision, transparent costing and regular progress reporting.',
      ],
      stats: [
        { icon: 'Award', value: '{years}+', label: 'Years of experience' },
        { icon: 'HardHat', value: '150+', label: 'Projects delivered*' },
        { icon: 'Users', value: '500+', label: 'Satisfied clients*' },
        { icon: 'MapPin', value: '{areas}+', label: 'Areas served' },
      ],
    },
    services: {
      eyebrow: 'What we do',
      title: 'Our main services',
      subtitle: 'Three specialised divisions working together for your project.',
      pillars: [
        { icon: 'HardHat', title: 'Construction', text: 'House, commercial and grey structure construction plus renovation — engineer-supervised, quality-tested and on schedule.', link: '/construction', image: C.site },
        { icon: 'Building2', title: 'Real Estate', text: 'Buy, sell and invest with verified properties, honest consultation and complete transfer support.', link: '/real-estate', image: C.keys },
        { icon: 'Megaphone', title: 'Marketing', text: 'Property promotion, digital campaigns, listings and lead generation for owners, builders and developers.', link: '/marketing', image: C.laptop },
      ],
    },
    projects: { eyebrow: 'Our portfolio', title: 'Featured construction projects', subtitle: 'Government and private works — renovations, institutional buildings and family homes.' },
    properties: { eyebrow: 'Real estate', title: 'Featured properties', subtitle: 'Houses, plots and commercial property available through our real estate team.' },
    why: {
      eyebrow: 'Why choose us',
      title: 'Why choose {name}?',
      subtitle: 'What our clients value most about working with us.',
      items: [
        { icon: 'ShieldCheck', t: 'Quality you can verify', d: 'Tested steel, cement and concrete with stage-wise engineer inspections.' },
        { icon: 'Wallet', t: 'Transparent pricing', d: 'Itemised BOQ, written agreements and no hidden costs.' },
        { icon: 'Clock', t: 'On-time delivery', d: 'Realistic schedules and weekly progress updates with photos.' },
        { icon: 'FileCheck2', t: 'Approvals & paperwork', d: 'Map approvals, NOCs and property transfers handled for you.' },
        { icon: 'BadgeCheck', t: 'One company, every step', d: 'Buy a plot, build your home and sell or rent it — all with one trusted team.' },
        { icon: 'Users', t: 'Overseas client support', d: 'Video updates and remote management for overseas Pakistanis.' },
      ],
    },
    testimonials: { eyebrow: 'Testimonials', title: 'What our clients say' },
    locations: { eyebrow: 'Service locations', title: 'Where we work', subtitle: 'Construction and real estate services across the twin cities and leading housing societies.' },
    contact: {
      eyebrow: 'Free consultation',
      title: 'Get your free construction quote',
      subtitle: 'Share your plot details and our engineer will contact you with an estimate and a free site visit.',
      whatsappMessage: 'Assalam o Alaikum {name}, I need a construction quote.',
    },
  },

  about: {
    hero: { eyebrow: 'About us', title: 'About {name}', subtitle: '{years}+ years of building homes, commercial spaces and real estate opportunities.', image: C.blueprint },
    intro: {
      eyebrow: 'Company introduction',
      title: 'Who we are',
      paragraphs: [
        '{name} is a family-run construction and real estate company based in Rawalpindi/Islamabad. We bring construction, property dealing and property marketing under one roof, so our clients can buy land, build on it and sell or rent it with a single trusted partner.',
        'Founded in {founded}, the company began with residential construction and has grown into a multi-disciplinary firm handling house and commercial construction, grey structure contracts, renovation, property buying and selling, consultation and digital property marketing.',
      ],
      images: [C.workers, C.meeting],
    },
    stats: [
      { value: '{years}+', label: 'Years of experience' },
      { value: '{founded}', label: 'Year founded' },
      { value: '3', label: 'Service divisions' },
      { value: '{areas}+', label: 'Areas of operation' },
    ],
    mission: 'To deliver quality construction and honest real estate services that give every client lasting value, peace of mind and a home they are proud of.',
    vision: 'To be the most trusted name in construction and real estate in the twin cities — known for quality, transparency and on-time delivery.',
    teamHeading: { eyebrow: 'Management', title: 'Our leadership team', subtitle: 'Experienced professionals leading construction, real estate and marketing.' },
    ctaImage: C.house2,
  },

  construction: {
    hero: { eyebrow: 'Construction', title: 'Residential & commercial construction', subtitle: 'Turnkey homes, commercial buildings, grey structure contracts and renovation — built right, on time and on budget.', image: C.site },
    servicesHeading: { eyebrow: 'Our services', title: 'Construction services' },
    features: {
      eyebrow: 'Residential & commercial',
      title: 'Built on engineering, not guesswork',
      images: [C.house, C.plaza],
      items: [
        { icon: 'Ruler', t: 'Residential', d: 'Homes from 5 marla to 2 kanal, farmhouses and housing batches — with or without finishing.' },
        { icon: 'HardHat', t: 'Commercial', d: 'Plazas, shops, offices and mixed-use buildings with complete MEP and façade works.' },
        { icon: 'ClipboardCheck', t: 'Quality control', d: 'Material tests, stage-wise inspection checklists and engineer sign-off.' },
        { icon: 'ShieldCheck', t: 'Warranty', d: 'Structural and workmanship warranty with every turnkey project.' },
      ],
    },
    projectsHeading: { eyebrow: 'Portfolio', title: 'Recent construction projects' },
    quote: { eyebrow: 'Free estimate', title: 'Request a construction quote', subtitle: 'Tell us about your plot and project — our engineer will call you with an estimate and arrange a free site visit.' },
  },

  realEstate: {
    hero: { eyebrow: 'Real estate', title: 'Property buying, selling & consultation', subtitle: 'Verified properties, honest advice and complete transfer support — for local and overseas clients.', image: C.keys },
    servicesHeading: { eyebrow: 'Our services', title: 'Real estate services' },
    processHeading: { eyebrow: 'How we work', title: 'A safe, documented process' },
    featuredHeading: { eyebrow: 'Featured', title: 'Featured properties' },
    cta: { title: 'Want to sell your property?', text: 'Get a free valuation and let our marketing team find serious buyers.', image: C.realestate },
  },

  marketing: {
    hero: { eyebrow: 'Real estate marketing', title: 'Marketing that sells property', subtitle: 'We help owners, builders and developers reach the right buyers — and turn interest into genuine leads.', image: C.dashboard },
    servicesHeading: { eyebrow: 'Our marketing services', title: 'Everything you need to promote property' },
    strategy: {
      eyebrow: 'Marketing strategy',
      title: 'A plan built around your property',
      subtitle: 'Every campaign starts with understanding who will buy and how they search.',
      images: [C.camera, C.drone, C.laptop],
      points: [
        'Target audience by city, society, budget and overseas markets',
        'Pricing and positioning based on current market data',
        'Channel mix: property portals, Facebook, Instagram, YouTube, Google and WhatsApp',
        'Professional photos, walkthrough videos and drone shots',
        'Landing pages and lead forms connected to our sales team',
        'Weekly reporting on reach, leads, site visits and results',
      ],
    },
    processHeading: { eyebrow: 'Process', title: 'How a campaign runs' },
    form: { eyebrow: 'Get started', title: 'Market your property or project', subtitle: "Tell us what you want to promote — we'll suggest a plan and budget." },
  },

  portfolio: {
    hero: { eyebrow: 'Portfolio', title: 'Our projects', subtitle: 'Government and private construction and renovation works completed by {name}.', image: 'projects/main-auditorium-renovation-college-of-eme/02.jpg' },
    government: { eyebrow: 'Government projects', title: 'Government projects', subtitle: 'Construction and renovation works for the NUST College of EME and other government institutions.', image: 'projects/main-auditorium-renovation-college-of-eme/01.jpg' },
    private: { eyebrow: 'Private projects', title: 'Private projects', subtitle: 'Houses built for private clients in Bahria Town and DHA.', image: 'projects/1-kanal-house-bahria-town-phase-8/05.jpg' },
    cta: { title: 'Have a project in mind?', text: 'Share your plans and get a free estimate from our engineers.', image: C.house2 },
  },

  properties: {
    hero: { eyebrow: 'Real estate', title: 'Available properties', subtitle: 'Houses, plots, apartments and commercial property for sale and rent — offered through {name}.', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=75' },
  },

  clients: {
    hero: { eyebrow: 'Our clients', title: 'Testimonials & partnerships', subtitle: 'Families, investors, overseas Pakistanis and businesses who trust us with their projects.', image: C.meeting2 },
    stats: [
      { value: '500+', label: 'Clients served*' },
      { value: '90%', label: 'Come through referrals*' },
    ],
    partnersHeading: { eyebrow: 'Partnerships', title: 'Our partners & suppliers', subtitle: 'We work with reliable suppliers, professionals and developers to deliver quality.' },
    ctaImage: C.house,
  },

  blog: {
    hero: { eyebrow: 'Blog', title: 'Construction & property insights', subtitle: 'Practical guides on building, buying, selling and marketing property in Pakistan.', image: C.planning },
  },

  contact: {
    hero: { eyebrow: 'Contact us', title: "Let's talk about your project", subtitle: 'Request a quote, ask about a property or book a consultation — we reply within one business hour.', image: C.meeting },
  },

  cta: {
    title: 'Planning to build, buy or sell?',
    text: 'Talk to our team today for a free consultation, site visit or property valuation.',
  },
}

/** Replaces {name}, {years}, {founded} and {areas} in admin-editable text. */
export function tx(s) {
  if (s == null) return ''
  return String(s)
    .replaceAll('{name}', SITE.name)
    .replaceAll('{years}', SITE.yearsExperience)
    .replaceAll('{founded}', SITE.foundedYear)
    .replaceAll('{areas}', SITE.serviceAreas.length)
}
