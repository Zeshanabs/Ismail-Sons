import { PROPERTIES } from './properties'

export const PRICE_OPTIONS = [
  { label: 'PKR 1 Lakh', value: 100000 },
  { label: 'PKR 2 Lakh', value: 200000 },
  { label: 'PKR 5 Lakh', value: 500000 },
  { label: 'PKR 10 Lakh', value: 1000000 },
  { label: 'PKR 50 Lakh', value: 5000000 },
  { label: 'PKR 1 Crore', value: 10000000 },
  { label: 'PKR 2 Crore', value: 20000000 },
  { label: 'PKR 3 Crore', value: 30000000 },
  { label: 'PKR 5 Crore', value: 50000000 },
  { label: 'PKR 10 Crore', value: 100000000 },
  { label: 'PKR 20 Crore', value: 200000000 },
]

export const BUDGETS = {
  Sale: [
    { label: 'Under 3 Crore', min: 0, max: 30000000 },
    { label: '3 – 5 Crore', min: 30000000, max: 50000000 },
    { label: '5 – 10 Crore', min: 50000000, max: 100000000 },
    { label: '10 – 20 Crore', min: 100000000, max: 200000000 },
    { label: '20 Crore +', min: 200000000, max: '' },
  ],
  Rent: [
    { label: 'Under 2 Lakh / month', min: 0, max: 200000 },
    { label: '2 – 5 Lakh / month', min: 200000, max: 500000 },
    { label: '5 Lakh + / month', min: 500000, max: '' },
  ],
}

export const SOCIETIES = ['DHA', 'Bahria Town', 'Gulberg Greens', 'Islamabad Sectors', 'Gulberg']

export const SORTS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'size-desc', label: 'Size: largest first' },
  { value: 'newest', label: 'Newest built' },
]

/** Filter + sort properties from a plain params object (as read from the URL). */
export function filterProperties(params, favoriteIds = []) {
  const q = (params.q || '').trim().toLowerCase()
  const min = Number(params.minPrice) || 0
  const max = Number(params.maxPrice) || Infinity
  const beds = Number(params.beds) || 0

  let list = PROPERTIES.filter((p) => {
    if (params.favorites === '1' && !favoriteIds.includes(p.id)) return false
    if (params.purpose && p.purpose !== params.purpose) return false
    if (params.city && p.city !== params.city) return false
    if (params.location && p.location !== params.location) return false
    if (params.society && p.society !== params.society) return false
    if (params.type && p.type !== params.type) return false
    if (p.price < min || p.price > max) return false
    if (beds && p.beds < beds) return false
    if (q) {
      const hay = `${p.title} ${p.location} ${p.city} ${p.society} ${p.type} ${p.description}`.toLowerCase()
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false
    }
    return true
  })

  const sort = params.sort || 'featured'
  list = [...list].sort((a, b) => {
    switch (sort) {
      case 'price-asc': return a.price - b.price
      case 'price-desc': return b.price - a.price
      case 'size-desc': return b.marla - a.marla
      case 'newest': return (b.yearBuilt || 0) - (a.yearBuilt || 0)
      default: return Number(b.featured) - Number(a.featured)
    }
  })
  return list
}
