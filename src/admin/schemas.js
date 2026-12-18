// Describes every editable section of the website for the admin portal.
// Field types: text, textarea, number, bool, select, icon, image, images, strings, list, object, blocks, date, slug.
import { formatPKR, formatSize } from '../data/properties.js'

const T = (key, label, extra = {}) => ({ key, label, type: 'text', ...extra })
const TA = (key, label, extra = {}) => ({ key, label, type: 'textarea', ...extra })
const IMG = (key, label, extra = {}) => ({ key, label, type: 'image', ...extra })
const heading = (key, label, withSubtitle = true) => ({
  key, label, type: 'object',
  fields: [T('eyebrow', 'Small label above'), T('title', 'Heading'), ...(withSubtitle ? [TA('subtitle', 'Sub-heading', { rows: 2 })] : [])],
})
const hero = { key: 'hero', label: 'Page banner', type: 'object', fields: [T('eyebrow', 'Small label'), T('title', 'Title'), TA('subtitle', 'Subtitle', { rows: 2 }), IMG('image', 'Background photo')] }
const steps = (key, label) => ({ key, label, type: 'list', itemLabel: 'step', fields: [T('t', 'Step title'), TA('d', 'Description', { rows: 2 })], titleKey: 't' })
const iconItems = (key, label) => ({ key, label, type: 'list', itemLabel: 'item', fields: [{ key: 'icon', label: 'Icon', type: 'icon' }, T('t', 'Title'), TA('d', 'Description', { rows: 2 })], titleKey: 't' })
const cta = { key: 'cta', label: 'Call-to-action banner', type: 'object', fields: [T('title', 'Heading'), TA('text', 'Text', { rows: 2 }), IMG('image', 'Background photo')] }
const stat = (withIcon) => ({ type: 'list', itemLabel: 'figure', titleKey: 'label', fields: [...(withIcon ? [{ key: 'icon', label: 'Icon', type: 'icon' }] : []), T('value', 'Figure', { hint: 'e.g. 150+ or {years}+' }), T('label', 'Label')] })

const TOKENS_HINT = 'You can write {name}, {years}, {founded} or {areas} in any text: they are replaced with the values from Site settings.'

// ------------------------------------------------------------------------------------------------
// Services
// ------------------------------------------------------------------------------------------------
const serviceFields = (formDefault) => [
  T('title', 'Service name', { required: true }),
  { key: 'slug', label: 'Web address (slug)', type: 'slug', from: 'title', required: true },
  TA('short', 'Short description', { rows: 2, hint: 'Shown on service cards and in the page banner.' }),
  { key: 'icon', label: 'Icon', type: 'icon' },
  IMG('hero', 'Main photo', { hint: 'Used on the service card and as the page banner.' }),
  TA('intro', 'Overview text', { rows: 5 }),
  steps('process', 'Process steps'),
  { key: 'deliverables', label: 'Deliverables', type: 'strings', itemLabel: 'deliverable' },
  { key: 'gallery', label: 'Photo gallery', type: 'images' },
  { key: 'form', label: 'Form on this page', type: 'select', options: [{ value: 'quote', label: 'Construction quote form' }, { value: 'property', label: 'Property inquiry form' }], default: formDefault },
  TA('commissionNote', 'Commission note (optional)', { rows: 2 }),
]

export const SECTIONS = [
  // ---------------------------------------------------------------- Website
  {
    id: 'site', group: 'Website', label: 'Site settings', icon: 'Settings', kind: 'object', path: ['site'],
    intro: 'Company name, contact details, opening hours, registrations and service areas used across the whole website.',
    fields: [
      { key: '_company', type: 'divider', label: 'Company' },
      T('name', 'Company name', { required: true }), T('legalName', 'Legal name'), T('tagline', 'Tagline', { hint: 'Shown in the browser tab title on the home page.' }),
      IMG('logo', 'Logo', { hint: 'Leave empty to use the standard Ismail Sons Builders logo. A square or round PNG with a transparent background works best.' }),
      { key: 'yearsExperience', label: 'Years of experience', type: 'number' }, { key: 'foundedYear', label: 'Year founded', type: 'number' },
      T('domain', 'Website address', { hint: 'e.g. https://www.ismailandsons.pk (used for Google and sharing links)' }),
      { key: '_contact', type: 'divider', label: 'Contact' },
      T('phone', 'Phone (as shown)'), T('phoneHref', 'Phone link', { hint: 'e.g. tel:+923001234567' }),
      T('whatsapp', 'WhatsApp number', { hint: 'International format without + or spaces, e.g. 923001234567' }),
      T('email', 'Email'), TA('address', 'Office address', { rows: 2 }), T('mapQuery', 'Google Maps search text', { hint: 'What to search on the map, e.g. the office address.' }),
      { key: 'hours', label: 'Opening hours', type: 'list', itemLabel: 'row', titleKey: 'days', fields: [T('days', 'Days'), T('time', 'Time')] },
      { key: 'credentials', label: 'Registrations & credentials', type: 'list', itemLabel: 'registration', titleKey: 'label', fields: [T('label', 'Name'), T('value', 'Number / details')] },
      { key: 'serviceAreas', label: 'Service areas', type: 'strings', itemLabel: 'area' },
      { key: 'social', label: 'Social media links', type: 'object', fields: [T('facebook', 'Facebook'), T('instagram', 'Instagram'), T('youtube', 'YouTube'), T('linkedin', 'LinkedIn')] },
      { key: '_tech', type: 'divider', label: 'Forms, analytics & notices' },
      T('formEndpoint', 'Form endpoint URL', { hint: 'Where inquiry forms are sent (Formspree, Web3Forms or your own API). Empty = only saved in the visitor’s browser.' }),
      T('gaId', 'Google Analytics ID', { hint: 'e.g. G-XXXXXXXXXX. Empty = analytics off.' }),
      { key: 'showSampleNotice', label: 'Show “sample content” notices', type: 'bool' },
      TA('sampleNotice', 'Sample content notice text', { rows: 2 }),
    ],
  },
  {
    id: 'page-home', group: 'Pages', label: 'Home page', icon: 'Home', kind: 'object', path: ['pages', 'home'], view: '/', intro: TOKENS_HINT,
    fields: [
      { key: 'sections', label: 'Show or hide sections', type: 'object', fields: [
        { key: 'intro', label: 'Introduction & experience', type: 'bool' }, { key: 'services', label: 'Main services', type: 'bool' },
        { key: 'projects', label: 'Featured projects', type: 'bool' }, { key: 'properties', label: 'Featured properties', type: 'bool' },
        { key: 'why', label: 'Why choose us', type: 'bool' }, { key: 'testimonials', label: 'Testimonials', type: 'bool' },
        { key: 'locations', label: 'Service locations', type: 'bool' }, { key: 'contact', label: 'Contact / quote form', type: 'bool' },
      ] },
      { key: 'hero', label: 'Hero (top banner)', type: 'object', fields: [
        T('badge', 'Small badge text'), T('title', 'Heading (white part)'), T('highlight', 'Heading (gold part)'), TA('text', 'Text', { rows: 3 }),
        { key: 'animated', label: 'Animated construction background', type: 'bool', hint: 'On: moving construction-site scene. Off: the background photo below is used instead.' },
        IMG('image', 'Background photo'),
        T('primaryLabel', 'Gold button text', { hint: 'Leave empty to hide the button.' }), T('primaryLink', 'Gold button link'),
        T('secondaryLabel', 'Second button text', { hint: 'Leave empty to hide the button.' }), T('secondaryLink', 'Second button link'),
      ] },
      { key: 'intro', label: 'Introduction & experience', type: 'object', fields: [
        T('eyebrow', 'Small label above'), T('title', 'Heading'), IMG('image', 'Photo'),
        { key: 'paragraphs', label: 'Paragraphs', type: 'strings', multiline: true, itemLabel: 'paragraph' },
        { key: 'stats', label: 'Figures', ...stat(true) },
      ] },
      { key: 'services', label: 'Main services', type: 'object', fields: [
        T('eyebrow', 'Small label above'), T('title', 'Heading'), TA('subtitle', 'Sub-heading', { rows: 2 }),
        { key: 'pillars', label: 'Service blocks', type: 'list', itemLabel: 'block', titleKey: 'title', fields: [
          { key: 'icon', label: 'Icon', type: 'icon' }, T('title', 'Title'), TA('text', 'Text', { rows: 2 }), T('link', 'Link', { hint: 'e.g. /construction' }), IMG('image', 'Photo'),
        ] },
      ] },
      heading('projects', 'Featured projects heading'),
      heading('properties', 'Featured properties heading'),
      { key: 'why', label: 'Why choose us', type: 'object', fields: [T('eyebrow', 'Small label above'), T('title', 'Heading'), TA('subtitle', 'Sub-heading', { rows: 2 }), iconItems('items', 'Reasons')] },
      heading('testimonials', 'Testimonials heading', false),
      heading('locations', 'Service locations heading'),
      { key: 'contact', label: 'Contact section', type: 'object', fields: [T('eyebrow', 'Small label above'), T('title', 'Heading'), TA('subtitle', 'Sub-heading', { rows: 2 }), T('whatsappMessage', 'WhatsApp message text')] },
    ],
  },
  {
    id: 'page-about', group: 'Pages', label: 'About page', icon: 'Info', kind: 'object', path: ['pages', 'about'], view: '/about', intro: TOKENS_HINT,
    fields: [
      hero,
      { key: 'intro', label: 'Introduction', type: 'object', fields: [T('eyebrow', 'Small label above'), T('title', 'Heading'), { key: 'paragraphs', label: 'Paragraphs', type: 'strings', multiline: true, itemLabel: 'paragraph' }, { key: 'images', label: 'Photos (2)', type: 'images', max: 2 }] },
      { key: 'stats', label: 'Figures strip', ...stat(false) },
      TA('mission', 'Our mission', { rows: 3 }), TA('vision', 'Our vision', { rows: 3 }),
      heading('teamHeading', 'Team heading'),
      IMG('ctaImage', 'Bottom banner photo'),
    ],
    note: 'Values, history and team members are edited in their own sections in the menu.',
  },
  {
    id: 'page-construction', group: 'Pages', label: 'Construction page', icon: 'HardHat', kind: 'object', path: ['pages', 'construction'], view: '/construction', intro: TOKENS_HINT,
    fields: [
      hero, heading('servicesHeading', 'Services heading', false),
      { key: 'features', label: 'Residential & commercial section', type: 'object', fields: [T('eyebrow', 'Small label above'), T('title', 'Heading'), { key: 'images', label: 'Photos (2)', type: 'images', max: 2 }, iconItems('items', 'Points')] },
      heading('projectsHeading', 'Projects heading', false), heading('quote', 'Quote form section'),
    ],
  },
  {
    id: 'page-realestate', group: 'Pages', label: 'Real estate page', icon: 'KeyRound', kind: 'object', path: ['pages', 'realEstate'], view: '/real-estate', intro: TOKENS_HINT,
    fields: [hero, heading('servicesHeading', 'Services heading', false), heading('processHeading', 'Process heading', false), heading('featuredHeading', 'Featured properties heading', false), cta],
    note: 'The process steps shown here are those of the first real estate service.',
  },
  {
    id: 'page-marketing', group: 'Pages', label: 'Marketing page', icon: 'Megaphone', kind: 'object', path: ['pages', 'marketing'], view: '/marketing', intro: TOKENS_HINT,
    fields: [
      hero, heading('servicesHeading', 'Services heading', false),
      { key: 'strategy', label: 'Strategy section', type: 'object', fields: [T('eyebrow', 'Small label above'), T('title', 'Heading'), TA('subtitle', 'Sub-heading', { rows: 2 }), { key: 'images', label: 'Photos (3)', type: 'images', max: 3 }, { key: 'points', label: 'Points', type: 'strings', itemLabel: 'point' }] },
      heading('processHeading', 'Process heading', false), heading('form', 'Form section'),
    ],
  },
  { id: 'page-portfolio', group: 'Pages', label: 'Projects page', icon: 'Layers', kind: 'object', path: ['pages', 'portfolio'], view: '/projects', fields: [hero, { key: 'government', label: 'Government projects page — top banner', type: 'object', fields: hero.fields }, { key: 'private', label: 'Private projects page — top banner', type: 'object', fields: hero.fields }, cta] },
  { id: 'page-properties', group: 'Pages', label: 'Properties page', icon: 'Building2', kind: 'object', path: ['pages', 'properties'], view: '/properties', fields: [hero] },
  {
    id: 'page-clients', group: 'Pages', label: 'Clients page', icon: 'Users', kind: 'object', path: ['pages', 'clients'], view: '/clients',
    fields: [hero, { key: 'stats', label: 'Figures (shown after the average rating)', ...stat(false) }, heading('partnersHeading', 'Partners heading'), IMG('ctaImage', 'Bottom banner photo')],
  },
  { id: 'page-blog', group: 'Pages', label: 'Blog page', icon: 'FileText', kind: 'object', path: ['pages', 'blog'], view: '/blog', fields: [hero] },
  { id: 'page-contact', group: 'Pages', label: 'Contact page', icon: 'Phone', kind: 'object', path: ['pages', 'contact'], view: '/contact', fields: [hero] },
  { id: 'page-cta', group: 'Pages', label: 'Default bottom banner', icon: 'Sparkles', kind: 'object', path: ['pages', 'cta'], fields: [T('title', 'Heading'), TA('text', 'Text', { rows: 2 })], intro: 'The banner shown at the bottom of pages that do not set their own text.' },

  // ---------------------------------------------------------------- Services
  {
    id: 'constructionServices', group: 'Services', label: 'Construction services', icon: 'HardHat', kind: 'list', path: ['constructionServices'],
    titleKey: 'title', subtitleKey: 'short', imageKey: 'hero', slugKey: 'slug', itemLabel: 'service', view: (s) => `/construction/${s.slug}`,
    fields: serviceFields('quote'),
    intro: 'Each service gets its own page, menu link and card on the home and construction pages.',
  },
  {
    id: 'realEstateServices', group: 'Services', label: 'Real estate services', icon: 'KeyRound', kind: 'list', path: ['realEstateServices'],
    titleKey: 'title', subtitleKey: 'short', imageKey: 'hero', slugKey: 'slug', itemLabel: 'service', view: (s) => `/real-estate/${s.slug}`,
    fields: serviceFields('property'),
  },
  {
    id: 'marketingServices', group: 'Services', label: 'Marketing services', icon: 'Megaphone', kind: 'list', path: ['marketingServices'],
    titleKey: 'title', subtitleKey: 'text', itemLabel: 'service', view: () => '/marketing',
    fields: [{ key: 'icon', label: 'Icon', type: 'icon' }, T('title', 'Title', { required: true }), TA('text', 'Description', { rows: 3 })],
  },
  {
    id: 'marketingProcess', group: 'Services', label: 'Marketing process', icon: 'ListChecks', kind: 'list', path: ['marketingProcess'],
    titleKey: 't', subtitleKey: 'd', itemLabel: 'step', view: () => '/marketing',
    fields: [T('t', 'Step title', { required: true }), TA('d', 'Description', { rows: 2 })],
  },

  // ---------------------------------------------------------------- Projects & properties
  {
    id: 'portfolio', group: 'Projects & properties', label: 'Projects (portfolio)', icon: 'Layers', kind: 'list', path: ['portfolio'],
    titleKey: 'name', subtitleKey: 'location', imageKey: 'cover', slugKey: 'slug', itemLabel: 'project', view: (p) => `/projects/${p.slug}`,
    fields: [
      T('name', 'Project name', { required: true }), { key: 'slug', label: 'Web address (slug)', type: 'slug', from: 'name', required: true },
      T('location', 'Location'), T('type', 'Type of work', { hint: 'e.g. House Construction' }),
      { key: 'category', label: 'Sector', type: 'select', options: ['Government', 'Private'], hint: 'Decides whether the project is listed under Government Projects or Private Projects.' },
      { key: 'status', label: 'Status', type: 'select', options: ['Completed', 'In Progress', 'Upcoming'] },
      { key: 'year', label: 'Year', type: 'number' }, T('duration', 'Duration'), T('area', 'Area / size'), T('client', 'Client'),
      { key: 'featured', label: 'Show on home page', type: 'bool' },
      IMG('cover', 'Cover photo'), TA('summary', 'Summary', { rows: 3 }),
      { key: 'scope', label: 'Scope of work', type: 'strings', itemLabel: 'item' },
      IMG('before', 'Before photo'), IMG('after', 'After photo'),
      { key: 'stages', label: 'Construction stages', type: 'list', itemLabel: 'stage', titleKey: 'title', fields: [T('title', 'Stage'), TA('text', 'Description', { rows: 2 }), IMG('image', 'Photo')] },
      { key: 'record', label: 'Record time (optional)', type: 'object', fields: [T('done', 'Completed in (number)', { hint: 'e.g. 9' }), T('agreed', 'Agreed time (number)', { hint: 'e.g. 14' }), T('unit', 'Unit', { hint: 'e.g. months' }), T('text', 'Short line', { hint: 'Shown on the project page and card' })] },
      { key: 'highlight', label: 'Highlight photo (optional)', type: 'object', fields: [IMG('image', 'Photo'), T('title', 'Heading'), TA('text', 'Caption', { rows: 2 })] },
      { key: 'journey', label: 'Project journey (animated timeline)', type: 'list', itemLabel: 'phase', titleKey: 'title', hint: 'Start to finish. Each phase shows its photos as an animated slideshow. When filled, it replaces "Construction stages".', fields: [T('title', 'Phase'), T('date', 'Date (optional)'), TA('text', 'Description', { rows: 2 }), { key: 'images', label: 'Photos', type: 'images' }] },
      { key: 'final', label: 'Final photos', type: 'images' },
    ],
  },
  {
    id: 'properties', group: 'Projects & properties', label: 'Properties', icon: 'Building2', kind: 'list', path: ['properties'],
    titleKey: 'title', subtitleKey: 'location', imageKey: 'images', slugKey: 'id', itemLabel: 'property', view: (p) => `/properties/${p.id}`,
    fields: [
      T('title', 'Title', { required: true }), { key: 'id', label: 'Web address (slug)', type: 'slug', from: 'title', required: true },
      { key: 'purpose', label: 'Purpose', type: 'select', options: ['Sale', 'Rent'] },
      { key: 'type', label: 'Type', type: 'select', options: (c) => c.propertyTypes },
      { key: 'city', label: 'City', type: 'select', options: (c) => c.propertyCities },
      T('location', 'Location', { hint: 'e.g. DHA Phase 2, Islamabad' }),
      { key: 'society', label: 'Society (for filters)', type: 'select', options: ['DHA', 'Bahria Town', 'Gulberg Greens', 'Islamabad Sectors', 'Gulberg', 'Other'] },
      { key: 'price', label: 'Price (PKR)', type: 'number', hint: (v) => (v ? `= PKR ${formatPKR(Number(v))}` : 'Full amount in rupees; monthly rent for rentals.') },
      { key: 'marla', label: 'Size (marla)', type: 'number', hint: (v) => (v ? `= ${formatSize(Number(v))} (20 marla = 1 kanal)` : '20 marla = 1 kanal') },
      { key: 'sqft', label: 'Covered area (sq ft, optional)', type: 'number' },
      { key: 'beds', label: 'Bedrooms', type: 'number' }, { key: 'baths', label: 'Bathrooms', type: 'number' }, { key: 'yearBuilt', label: 'Year built', type: 'number' },
      { key: 'status', label: 'Status', type: 'select', options: ['Available', 'Under Offer', 'Sold', 'Rented'] },
      { key: 'featured', label: 'Featured (home page)', type: 'bool' },
      { key: 'agentId', label: 'Contact desk', type: 'select', options: (c) => c.desks.map((d) => ({ value: d.id, label: d.name })) },
      { key: 'images', label: 'Photos (first one is the cover)', type: 'images' },
      TA('description', 'Description', { rows: 5 }),
      { key: 'features', label: 'Features', type: 'strings', itemLabel: 'feature' },
      { key: 'amenities', label: 'Amenities', type: 'strings', itemLabel: 'amenity' },
    ],
  },
  { id: 'propertyCities', group: 'Projects & properties', label: 'Property cities', icon: 'MapPin', kind: 'strings', path: ['propertyCities'], itemLabel: 'city' },
  { id: 'propertyTypes', group: 'Projects & properties', label: 'Property types', icon: 'Tag', kind: 'strings', path: ['propertyTypes'], itemLabel: 'type' },
  {
    id: 'desks', group: 'Projects & properties', label: 'Property contact desks', icon: 'Phone', kind: 'list', path: ['desks'],
    titleKey: 'name', subtitleKey: 'phone', imageKey: 'photo', slugKey: 'id', itemLabel: 'desk',
    fields: [T('name', 'Name', { required: true }), { key: 'id', label: 'ID', type: 'slug', from: 'name', required: true }, T('role', 'Role'), T('phone', 'Phone'), T('whatsapp', 'WhatsApp', { hint: 'e.g. 923001234567' }), T('email', 'Email'), IMG('photo', 'Photo (optional)')],
  },

  // ---------------------------------------------------------------- Content
  {
    id: 'posts', group: 'Content', label: 'Blog posts', icon: 'FileText', kind: 'list', path: ['posts'],
    titleKey: 'title', subtitleKey: 'date', imageKey: 'image', slugKey: 'slug', itemLabel: 'post', view: (p) => `/blog/${p.slug}`,
    fields: [
      T('title', 'Title', { required: true }), { key: 'slug', label: 'Web address (slug)', type: 'slug', from: 'title', required: true },
      T('category', 'Category', { hint: 'e.g. Construction, Real Estate, Marketing' }), { key: 'date', label: 'Date', type: 'date' }, T('readTime', 'Reading time', { hint: 'e.g. 5 min' }),
      IMG('image', 'Cover photo'), TA('excerpt', 'Short summary', { rows: 2 }),
      { key: 'body', label: 'Article', type: 'blocks' },
    ],
  },
  {
    id: 'testimonials', group: 'Content', label: 'Testimonials', icon: 'Star', kind: 'list', path: ['testimonials'],
    titleKey: 'name', subtitleKey: 'role', itemLabel: 'testimonial',
    fields: [T('name', 'Client name', { required: true }), T('role', 'Project / location'), TA('quote', 'What they said', { rows: 4 }), { key: 'rating', label: 'Rating', type: 'select', options: [5, 4, 3, 2, 1].map((n) => ({ value: n, label: `${n} stars` })) }],
  },
  {
    id: 'partners', group: 'Content', label: 'Partners & suppliers', icon: 'Handshake', kind: 'list', path: ['partners'],
    titleKey: 'name', imageKey: 'logo', itemLabel: 'partner', view: () => '/clients',
    fields: [T('name', 'Name', { required: true }), IMG('logo', 'Logo (optional)')],
  },
  {
    id: 'team', group: 'Content', label: 'Team', icon: 'Users', kind: 'list', path: ['team'],
    titleKey: 'name', subtitleKey: 'role', imageKey: 'photo', itemLabel: 'team member', view: () => '/about',
    fields: [T('name', 'Name', { required: true }), T('role', 'Role'), IMG('photo', 'Photo (optional)'), TA('bio', 'Short bio', { rows: 3 })],
  },
  {
    id: 'values', group: 'Content', label: 'Company values', icon: 'ShieldCheck', kind: 'list', path: ['values'],
    titleKey: 't', subtitleKey: 'd', itemLabel: 'value', view: () => '/about',
    fields: [{ key: 'icon', label: 'Icon', type: 'icon' }, T('t', 'Value', { required: true }), TA('d', 'Description', { rows: 2 })],
  },
  {
    id: 'milestones', group: 'Content', label: 'Company history', icon: 'Clock', kind: 'list', path: ['milestones'],
    titleKey: 'year', subtitleKey: 'text', itemLabel: 'milestone', view: () => '/about',
    fields: [T('year', 'Year', { required: true }), TA('text', 'What happened', { rows: 2 })],
  },
]

export const getSection = (id) => SECTIONS.find((s) => s.id === id)

/** A blank item for a list section, with sensible defaults. */
export function blankItem(fields) {
  const out = {}
  for (const f of fields) {
    if (f.type === 'divider') continue
    if (f.default !== undefined) out[f.key] = f.default
    else if (['strings', 'images', 'list', 'blocks'].includes(f.type)) out[f.key] = []
    else if (f.type === 'object') out[f.key] = blankItem(f.fields)
    else if (f.type === 'bool') out[f.key] = false
    else if (f.type === 'number') out[f.key] = ''
    else if (f.type === 'image') out[f.key] = ''
    else if (f.type === 'date') out[f.key] = new Date().toISOString().slice(0, 10)
    else if (f.type === 'select') out[f.key] = ''
    else out[f.key] = ''
  }
  return out
}

export const slugify = (s) =>
  String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)
