// Blog posts. Add a new object to publish a post — it appears at /blog/<slug>.
// Body blocks: { h: 'Heading' } | { p: 'Paragraph' } | { list: ['item', ...] }
import { C } from './images.js'

export const POSTS = [
  {
    slug: 'grey-structure-cost-per-square-foot-guide',
    title: 'Grey Structure Cost Per Square Foot: What Affects the Price?',
    category: 'Construction',
    date: '2026-11-20',
    readTime: '6 min',
    image: C.grey,
    excerpt: 'Understand the factors behind grey structure rates — steel, cement, labour, design and site conditions — before you sign a contract.',
    body: [
      { p: 'The grey structure is usually 40–50% of the total cost of building a house. Because rates change with material prices, it is important to understand what is included before comparing quotations.' },
      { h: 'What is included in grey structure?' },
      { list: ['Excavation and foundation', 'Columns, beams and slabs (RCC work)', 'Brick masonry', 'Electrical conduits and plumbing lines', 'Roof waterproofing'] },
      { h: 'Factors that affect the rate' },
      { list: ['Current steel and cement prices', 'Number of floors and basement', 'Structural design and steel quantity', 'Material + labour vs labour-only contract', 'Site access and soil condition'] },
      { h: 'Our advice' },
      { p: 'Always ask for an itemised BOQ, the brands of steel and cement, and a stage-wise payment plan. Ask for a current per-square-foot rate based on your drawings rather than relying on an old figure.' },
    ],
  },
  {
    slug: 'documents-to-check-before-buying-property-in-pakistan',
    title: '7 Documents to Check Before Buying Property in Pakistan',
    category: 'Real Estate',
    date: '2026-10-28',
    readTime: '5 min',
    image: C.signing,
    excerpt: 'A practical checklist to verify ownership, dues and approvals before paying a token.',
    body: [
      { p: 'Most property disputes can be avoided with proper verification before payment. Here are the documents we check for every client.' },
      { list: ['Allotment / transfer letter or registry', 'Fard / ownership record (for non-society land)', 'Society NDC (No Demand Certificate)', 'Approved building map (for houses)', 'Society or authority NOC/approval status', 'Seller CNIC and ownership match', 'Utility bills and dues clearance'] },
      { h: 'Verify with the society' },
      { p: 'Always confirm the file or plot status directly with the society office. A good consultant will do this for you before any token is paid.' },
    ],
  },
  {
    slug: 'build-or-buy-a-house',
    title: 'Build or Buy? Choosing the Right Option for Your Family',
    category: 'Construction',
    date: '2026-09-15',
    readTime: '7 min',
    image: C.house,
    excerpt: 'Comparing cost, time, quality and customization when deciding between building a new house or buying a ready one.',
    body: [
      { p: 'Buying a ready house is fast; building gives you control over design and quality. The right choice depends on your budget, timeline and how involved you want to be.' },
      { h: 'Building makes sense when' },
      { list: ['You already own a plot', 'You want a custom layout', 'You care about structure quality you can verify', 'You can wait 10–14 months'] },
      { h: 'Buying makes sense when' },
      { list: ['You need to move soon', 'You find a well-built house at a fair price', 'You prefer not to manage construction'] },
      { p: 'Our team can give you a side-by-side comparison for your exact budget and location.' },
    ],
  },
  {
    slug: 'how-to-market-your-property-online',
    title: 'How to Market Your Property Online and Get Serious Buyers',
    category: 'Marketing',
    date: '2026-08-30',
    readTime: '5 min',
    image: C.camera,
    excerpt: 'Photos, pricing, listings and ads — what actually brings genuine buyer inquiries.',
    body: [
      { p: 'Most buyers start their search online. Good marketing means more inquiries, faster sales and better prices.' },
      { list: ['Use bright, professional photos and a walkthrough video', 'Price realistically based on recent deals', 'Write clear titles with size, location and key features', 'Run targeted social ads by city and budget', 'Respond to WhatsApp inquiries quickly'] },
      { p: 'Our marketing team manages all of this for owners, builders and developers.' },
    ],
  },
]

export const getPost = (slug) => POSTS.find((p) => p.slug === slug)
export const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
