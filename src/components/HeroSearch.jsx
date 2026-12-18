import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Building, Wallet, Landmark } from 'lucide-react'
import { CITIES, TYPES, PROPERTIES } from '../data/properties'
import { BUDGETS } from '../data/filter'

export default function HeroSearch() {
  const navigate = useNavigate()
  const [purpose, setPurpose] = useState('Sale')
  const [city, setCity] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [budget, setBudget] = useState('')
  const [q, setQ] = useState('')

  const locations = useMemo(
    () => [...new Set(PROPERTIES.filter((p) => !city || p.city === city).map((p) => p.location))].sort(),
    [city]
  )

  const onSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    params.set('purpose', purpose)
    if (city) params.set('city', city)
    if (location) params.set('location', location)
    if (type) params.set('type', type)
    if (q.trim()) params.set('q', q.trim())
    if (budget !== '') {
      const b = BUDGETS[purpose][Number(budget)]
      if (b.min) params.set('minPrice', b.min)
      if (b.max) params.set('maxPrice', b.max)
    }
    navigate(`/properties?${params}`)
  }

  const sel = 'input pl-9 cursor-pointer'

  return (
    <form onSubmit={onSubmit} className="w-full rounded-2xl bg-white p-4 shadow-2xl shadow-ink-900/30 sm:p-5">
      <div className="mb-4 flex gap-1 rounded-lg bg-ink-50 p-1 sm:inline-flex" role="tablist" aria-label="Purpose">
        {[
          ['Sale', 'Buy'],
          ['Rent', 'Rent'],
        ].map(([v, label]) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={purpose === v}
            onClick={() => {
              setPurpose(v)
              setBudget('')
            }}
            className={`flex-1 rounded-md px-6 py-2 text-sm font-semibold transition ${purpose === v ? 'bg-brand-700 text-white shadow' : 'text-ink-700 hover:text-ink-900'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1fr_1fr_auto]">
        <label className="relative">
          <span className="sr-only">City</span>
          <Landmark className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-500" />
          <select className={sel} value={city} onChange={(e) => { setCity(e.target.value); setLocation('') }}>
            <option value="">All Cities</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="relative">
          <span className="sr-only">Location</span>
          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-500" />
          <select className={sel} value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">All Locations</option>
            {locations.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className="relative">
          <span className="sr-only">Property type</span>
          <Building className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-500" />
          <select className={sel} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All Types</option>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="relative">
          <span className="sr-only">Budget</span>
          <Wallet className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-500" />
          <select className={sel} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Any Budget</option>
            {BUDGETS[purpose].map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
          </select>
        </label>
        <button type="submit" className="btn btn-green sm:col-span-2 lg:col-span-1">
          <Search className="h-4 w-4" /> Search
        </button>
      </div>
      <label className="relative mt-3 block">
        <span className="sr-only">Keyword</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
        <input className="input pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Keyword, e.g. pool, corner, furnished, park facing…" />
      </label>
    </form>
  )
}
