// Service page content. Edit text here to update the Construction, Real Estate and Marketing pages.
import { C } from './images.js'

export const CONSTRUCTION_SERVICES = [
  {
    slug: 'house-construction',
    title: 'House Construction',
    short: 'Turnkey homes from 5 marla to 2 kanal — design, approvals, grey structure and finishing.',
    icon: 'Home',
    hero: C.house,
    intro:
      'We build complete family homes on a turnkey basis: one contract, one team and one point of responsibility from the first drawing to the day you receive the keys. Every home is built to approved drawings with quality materials and regular site supervision by our engineers.',
    process: [
      { t: 'Site visit & consultation', d: 'We visit your plot, understand your family needs and budget, and check society bylaws.' },
      { t: 'Design & approvals', d: 'Architectural, structural and MEP drawings, 3D elevation and society/CDA/RDA map approval.' },
      { t: 'Detailed estimate (BOQ)', d: 'Itemised bill of quantities with material brands and a payment schedule linked to stages.' },
      { t: 'Grey structure', d: 'Excavation, foundation, columns, slabs, brickwork, plumbing & electrical conduits.' },
      { t: 'Finishing', d: 'Plaster, flooring, woodwork, kitchens, bathrooms, paint, fixtures and electrical fittings.' },
      { t: 'Handover', d: 'Final inspection, snag list closure, completion documents and warranty.' },
    ],
    deliverables: [
      'Architectural & structural drawings', '3D front elevation', 'Map approval support', 'Itemised BOQ & schedule',
      'Weekly progress photos & reports', 'Quality-tested steel, cement & concrete', 'Snag-free handover', '1-year structural & workmanship warranty',
    ],
    gallery: [C.house, C.site, C.structure, C.living, C.kitchenNew, C.house2],
    form: 'quote',
  },
  {
    slug: 'commercial-construction',
    title: 'Commercial Construction',
    short: 'Plazas, shops, offices and mixed-use buildings delivered on schedule.',
    icon: 'Building2',
    hero: C.plaza,
    intro:
      'From single-shop buildings to multi-storey plazas and offices, we deliver commercial projects with tight schedules, strict quality control and compliance with building codes and authority requirements.',
    process: [
      { t: 'Feasibility & planning', d: 'Plot study, permitted floors, rental/sale feasibility and project budget.' },
      { t: 'Design & approvals', d: 'Architecture, structure, fire safety, lifts and MEP design with authority approvals.' },
      { t: 'Procurement', d: 'Competitive sourcing of steel, cement, glazing, lifts and building services.' },
      { t: 'Construction', d: 'Basement, frame structure, façade and services with daily site supervision.' },
      { t: 'Fit-out & finishing', d: 'Shop fronts, office fit-outs, common areas and parking.' },
      { t: 'Commissioning & handover', d: 'Testing of electrical, plumbing, fire and lift systems, then handover.' },
    ],
    deliverables: [
      'Feasibility report', 'Approved drawings', 'Project schedule (Gantt)', 'Material test reports',
      'Monthly progress reports', 'Façade & fit-out works', 'Completion certificate support', 'As-built drawings',
    ],
    gallery: [C.plaza, C.crane, C.frame, C.facade, C.office, C.concrete],
    form: 'quote',
  },
  {
    slug: 'grey-structure-construction',
    title: 'Grey Structure Construction',
    short: 'Strong, code-compliant structures — material + labour or labour-only contracts.',
    icon: 'BrickWall',
    hero: C.grey,
    intro:
      'The grey structure is the skeleton of your building and the part you can never change later. We build it right: correct steel, proper curing, accurate levels and complete conduit work — with either material + labour or labour-only rates per square foot.',
    process: [
      { t: 'Layout & excavation', d: 'Accurate layout as per drawings, excavation and soil compaction.' },
      { t: 'Foundation & DPC', d: 'Footings/raft, plinth beams and damp-proof course with anti-termite treatment.' },
      { t: 'Columns, beams & slabs', d: 'Steel fixing checked by engineer before each pour; ready-mix or site-mix concrete.' },
      { t: 'Brick masonry', d: 'First-class bricks, proper mortar ratio and line/level checks.' },
      { t: 'Conduits & piping', d: 'Electrical conduits, plumbing and sewerage lines embedded before plaster.' },
      { t: 'Curing & inspection', d: 'Disciplined curing, cube tests and engineer sign-off at each stage.' },
    ],
    deliverables: [
      'Per-sq-ft rate (material + labour or labour only)', 'Steel & concrete as per structural drawings', 'Cube & slump test records',
      'Stage-wise inspection checklist', 'Termite proofing', 'Electrical & plumbing conduits', 'Roof waterproofing', 'Photo log of each stage',
    ],
    gallery: [C.grey, C.brick, C.concrete, C.frame, C.workers, C.site],
    form: 'quote',
  },
  {
    slug: 'renovation-remodeling',
    title: 'Renovation & Remodeling',
    short: 'Kitchens, bathrooms, elevations, extra floors and complete home makeovers.',
    icon: 'Hammer',
    hero: C.renovate,
    intro:
      'Give your existing home or office a new life. We handle everything from a single kitchen or bathroom to complete makeovers, new elevations, additional floors and structural repairs — with minimal disruption to your family.',
    process: [
      { t: 'Inspection', d: 'Survey of the existing structure, dampness, wiring and plumbing condition.' },
      { t: 'Design options', d: 'Layouts, material boards and 3D views so you see the result before work starts.' },
      { t: 'Fixed quotation', d: 'Clear scope and price, with timeline and phase plan if you are living on site.' },
      { t: 'Demolition & repair', d: 'Careful removal, structural repairs and waterproofing.' },
      { t: 'Remodeling', d: 'New tiles, woodwork, kitchens, bathrooms, ceilings, lighting and paint.' },
      { t: 'Clean handover', d: 'Debris removal, deep clean and walkthrough.' },
    ],
    deliverables: [
      'Before/after design proposal', 'Fixed-price quotation', 'Kitchen & bathroom remodeling', 'Front elevation upgrades',
      'Additional floor construction', 'Seepage & waterproofing solutions', 'Electrical & plumbing upgrades', 'Debris removal & cleaning',
    ],
    gallery: [C.renovate, C.kitchenNew, C.interior, C.tiles, C.tools, C.living],
    form: 'quote',
  },
]

export const REAL_ESTATE_SERVICES = [
  {
    slug: 'property-buying',
    title: 'Property Buying',
    short: 'Find the right house, plot or commercial unit at the right price.',
    icon: 'KeyRound',
    hero: C.keys,
    intro:
      'Tell us your budget, preferred location and purpose — living or investment — and we shortlist verified options, arrange visits, negotiate on your behalf and manage the complete transfer process.',
    process: [
      { t: 'Requirement call', d: 'Budget, location, size (marla/kanal), purpose and timeline.' },
      { t: 'Shortlisting', d: 'Verified options with prices, documents status and our honest advice.' },
      { t: 'Site visits', d: 'Accompanied visits or live video tours for overseas clients.' },
      { t: 'Due diligence', d: 'Ownership, dues, NDC, map and society record verification.' },
      { t: 'Negotiation & token', d: 'Best price negotiation and a proper token/bayana agreement.' },
      { t: 'Transfer', d: 'Society/registry transfer, payments and possession.' },
    ],
    deliverables: ['Verified shortlist', 'Document verification', 'Price negotiation', 'Sale agreement drafting', 'Transfer & possession support', 'Overseas buyer support'],
    gallery: [C.house2, C.house3, C.villa, C.living],
    form: 'property',
  },
  {
    slug: 'property-selling',
    title: 'Property Selling',
    short: 'Sell faster at a fair price with professional marketing and genuine buyers.',
    icon: 'Tag',
    hero: C.realestate,
    intro:
      'We value your property realistically, market it professionally to our buyer network and online audiences, screen buyers, and handle negotiation and paperwork until the transfer is complete.',
    process: [
      { t: 'Free valuation', d: 'Market-based price estimate using recent deals in your area.' },
      { t: 'Preparation', d: 'Professional photos/video and advice on small fixes that raise value.' },
      { t: 'Marketing', d: 'Listings on major portals, social media ads and our buyer database.' },
      { t: 'Buyer screening', d: 'Only serious, financially-ready buyers visit your property.' },
      { t: 'Negotiation', d: 'We negotiate to protect your price and terms.' },
      { t: 'Closing', d: 'Agreement, payments and transfer handled end-to-end.' },
    ],
    deliverables: ['Free valuation report', 'Photography & video', 'Portal & social listings', 'Buyer screening', 'Negotiation', 'Transfer documentation'],
    gallery: [C.realestate, C.house, C.camera, C.signing],
    form: 'property',
  },
  {
    slug: 'property-consultation',
    title: 'Property Consultation',
    short: 'Independent advice on where, when and what to buy, build or invest in.',
    icon: 'MessagesSquare',
    hero: C.meeting2,
    intro:
      'Not sure whether to buy a plot or a house, which society is safe, or whether building is better than buying? Our consultants give clear, independent advice based on market data and years of local experience.',
    process: [
      { t: 'Book a session', d: 'In-office, phone or video consultation.' },
      { t: 'Understand goals', d: 'Budget, risk appetite, timeline and family needs.' },
      { t: 'Market analysis', d: 'Price trends, society status, development progress and legal risks.' },
      { t: 'Recommendation', d: 'A written recommendation with options and expected returns.' },
    ],
    deliverables: ['Society legal-status check', 'Price trend analysis', 'Buy vs build comparison', 'Investment plan', 'Written recommendation'],
    gallery: [C.meeting2, C.planning, C.city, C.dashboard],
    form: 'property',
  },
  {
    slug: 'commission-based-services',
    title: 'Commission-Based Property Services',
    short: 'Transparent, success-based commission — you pay only when the deal closes.',
    icon: 'Handshake',
    hero: C.signing,
    intro:
      'Our buying, selling and renting services work on a clear, pre-agreed commission paid only on successful completion. No hidden charges — the commission rate and what it covers are written in our agreement before we start.',
    process: [
      { t: 'Agreement', d: 'Written mandate stating commission rate, scope and duration.' },
      { t: 'Work begins', d: 'Marketing, sourcing, visits and negotiation at no upfront cost.' },
      { t: 'Deal closes', d: 'Commission becomes due only after the token/transfer as agreed.' },
    ],
    deliverables: ['Written commission agreement', 'No upfront fees', 'Sale, purchase & rental deals', 'Full documentation support', 'Receipts for all payments'],
    gallery: [C.signing, C.keys, C.meeting, C.realestate],
    form: 'property',
    commissionNote: 'Commission rates follow common market practice and are confirmed in writing for each mandate.',
  },
]

export const MARKETING_SERVICES = [
  { icon: 'Megaphone', title: 'Property Promotion', text: 'Eye-catching promotion of individual properties and projects across online and offline channels — banners, brochures, standees and site branding.' },
  { icon: 'MonitorSmartphone', title: 'Digital Marketing', text: 'Facebook, Instagram, YouTube and Google campaigns targeted by city, society, budget and overseas Pakistani audiences.' },
  { icon: 'ListChecks', title: 'Property Listing Campaigns', text: 'Professional listings on leading property portals with optimised titles, photos and pricing, refreshed regularly for top placement.' },
  { icon: 'Target', title: 'Lead Generation', text: 'Landing pages, lead forms and WhatsApp funnels that bring genuine buyer and tenant inquiries — tracked and qualified by our team.' },
  { icon: 'LineChart', title: 'Marketing Strategy', text: 'Launch strategy, pricing, positioning and budget planning for builders, developers and property owners.' },
  { icon: 'Camera', title: 'Photography & Videography', text: 'Professional photos, walkthrough videos, drone shots and reels that make properties stand out. (Confirm availability.)' },
]

export const MARKETING_PROCESS = [
  { t: 'Discovery', d: 'We study your property or project, target buyers and competition.' },
  { t: 'Strategy', d: 'Channels, budget, messaging and timeline agreed with you.' },
  { t: 'Content', d: 'Photography, video, ad creatives and listing copy.' },
  { t: 'Launch', d: 'Portal listings, social ads and WhatsApp campaigns go live.' },
  { t: 'Leads & follow-up', d: 'Our team qualifies and follows up every inquiry.' },
  { t: 'Reporting', d: 'Weekly report on reach, leads, visits and results.' },
]
