import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, Heart, RotateCcw, LayoutGrid } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import { PageHero, DemoNote } from '../components/ui'
import { CITIES, TYPES, PURPOSES, PROPERTIES } from '../data/properties'
import { PAGES, tx } from '../data/pages'
import { filterProperties, PRICE_OPTIONS, SORTS, SOCIETIES } from '../data/filter'
import { useFavorites } from '../context/FavoritesContext'
import { useSeo } from '../lib/seo'

const KEYS = ['q', 'purpose', 'city', 'society', 'location', 'type', 'minPrice', 'maxPrice', 'beds', 'sort', 'favorites']

export default function Properties() {
  useSeo({ title: 'Available Properties for Sale & Rent', description: 'Browse houses, plots, apartments and commercial property for sale and rent in Islamabad, Rawalpindi and Lahore.' })
  const [sp, setSp] = useSearchParams()
  const { ids } = useFavorites()
  const [showFilters, setShowFilters] = useState(false)
  const params = Object.fromEntries(KEYS.map((k) => [k, sp.get(k) || '']))
  const [qDraft, setQDraft] = useState(params.q)

  const results = useMemo(() => filterProperties(params, ids), [sp, ids]) // eslint-disable-line react-hooks/exhaustive-deps

  const locations = useMemo(
    () =>
      [...new Set(PROPERTIES.filter((p) => (!params.city || p.city === params.city) && (!params.society || p.society === params.society)).map((p) => p.location))].sort(),
    [params.city, params.society]
  )

  const update = (patch) => {
    const next = new URLSearchParams(sp)
    Object.entries(patch).forEach(([k, v]) => (v === '' || v == null ? next.delete(k) : next.set(k, v)))
    setSp(next, { replace: true })
  }
  const clearAll = () => {
    setQDraft('')
    setSp({}, { replace: true })
  }

  const activeChips = KEYS.filter((k) => params[k] && k !== 'sort').map((k) => {
    let label = params[k]
    if (k === 'minPrice') label = `Min ${PRICE_OPTIONS.find((o) => o.value === +params[k])?.label || params[k]}`
    if (k === 'maxPrice') label = `Max ${PRICE_OPTIONS.find((o) => o.value === +params[k])?.label || params[k]}`
    if (k === 'beds') label = `${params[k]}+ Beds`
    if (k === 'favorites') label = 'Saved only'
    if (k === 'q') label = `“${params[k]}”`
    if (k === 'purpose') label = `For ${params[k]}`
    return { k, label }
  })

  const Select = ({ label, k, children, onChange }) => (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-900">{label}</span>
      <select className="input cursor-pointer" value={params[k]} onChange={onChange || ((e) => update({ [k]: e.target.value }))}>
        {children}
      </select>
    </label>
  )

  const filters = (
    <div className="space-y-4">
      <div>
        <span className="mb-1.5 block text-xs font-semibold text-ink-900">Purpose</span>
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-ink-50 p-1">
          {['', ...PURPOSES].map((v) => (
            <button
              key={v || 'any'}
              type="button"
              onClick={() => update({ purpose: v, minPrice: '', maxPrice: '' })}
              className={`rounded-md py-2 text-xs font-semibold transition ${params.purpose === v ? 'bg-brand-700 text-white shadow' : 'text-ink-700'}`}
            >
              {v ? (v === 'Sale' ? 'Buy' : 'Rent') : 'All'}
            </button>
          ))}
        </div>
      </div>
      <Select label="City" k="city" onChange={(e) => update({ city: e.target.value, location: '' })}>
        <option value="">All cities</option>
        {CITIES.map((c) => <option key={c}>{c}</option>)}
      </Select>
      <Select label="Society" k="society" onChange={(e) => update({ society: e.target.value, location: '' })}>
        <option value="">All societies</option>
        {SOCIETIES.map((c) => <option key={c}>{c}</option>)}
      </Select>
      <Select label="Location" k="location">
        <option value="">All locations</option>
        {locations.map((l) => <option key={l}>{l}</option>)}
      </Select>
      <Select label="Category" k="type">
        <option value="">All categories</option>
        {TYPES.map((t) => <option key={t}>{t}</option>)}
      </Select>
      <div>
        <span className="mb-1.5 block text-xs font-semibold text-ink-900">Price range (PKR)</span>
        <div className="grid grid-cols-2 gap-2">
          <select aria-label="Minimum price" className="input cursor-pointer" value={params.minPrice} onChange={(e) => update({ minPrice: e.target.value })}>
            <option value="">No min</option>
            {PRICE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <select aria-label="Maximum price" className="input cursor-pointer" value={params.maxPrice} onChange={(e) => update({ maxPrice: e.target.value })}>
            <option value="">No max</option>
            {PRICE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>
      <div>
        <span className="mb-1.5 block text-xs font-semibold text-ink-900">Bedrooms</span>
        <div className="grid grid-cols-5 gap-1">
          {['', '2', '3', '4', '5'].map((b) => (
            <button
              key={b || 'any'}
              type="button"
              onClick={() => update({ beds: b })}
              className={`rounded-md border py-2 text-xs font-semibold transition ${params.beds === b ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-200 text-ink-700 hover:border-ink-400'}`}
            >
              {b ? `${b}+` : 'Any'}
            </button>
          ))}
        </div>
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-ink-200 px-3 py-2.5 text-sm">
        <input type="checkbox" className="h-4 w-4 accent-brand-700" checked={params.favorites === '1'} onChange={(e) => update({ favorites: e.target.checked ? '1' : '' })} />
        <Heart className="h-4 w-4 text-red-500" /> Show saved only ({ids.length})
      </label>
      <button type="button" onClick={clearAll} className="btn btn-outline w-full">
        <RotateCcw className="h-4 w-4" /> Reset filters
      </button>
    </div>
  )

  return (
    <>
      <PageHero eyebrow={tx(PAGES.properties.hero.eyebrow)} title={tx(PAGES.properties.hero.title)} subtitle={tx(PAGES.properties.hero.subtitle)} image={PAGES.properties.hero.image} />

      <section className="container-x py-10">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            update({ q: qDraft.trim() })
          }}
          className="flex gap-2"
          role="search"
        >
          <label className="relative flex-1">
            <span className="sr-only">Search properties</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input className="input h-12 pl-10" value={qDraft} onChange={(e) => setQDraft(e.target.value)} placeholder="Search by area, society or keyword — e.g. DHA, pool, furnished" />
          </label>
          <button type="submit" className="btn btn-green h-12">Search</button>
          <button type="button" onClick={() => setShowFilters(true)} className="btn btn-outline h-12 lg:hidden" aria-label="Open filters">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-ink-200 bg-white p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider"><SlidersHorizontal className="h-4 w-4 text-brand-500" /> Filters</h2>
              {filters}
            </div>
          </aside>

          {/* Mobile drawer */}
          {showFilters && (
            <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
              <div className="absolute inset-0 bg-ink-950/50" onClick={() => setShowFilters(false)} />
              <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-white p-5 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-base font-semibold">Filters</h2>
                  <button onClick={() => setShowFilters(false)} aria-label="Close filters" className="rounded-lg p-2 hover:bg-ink-100"><X className="h-5 w-5" /></button>
                </div>
                {filters}
                <button onClick={() => setShowFilters(false)} className="btn btn-navy mt-3 w-full">Show {results.length} results</button>
              </div>
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-500">
                <strong className="text-ink-900">{results.length}</strong> {results.length === 1 ? 'property' : 'properties'} found
              </p>
              <label className="flex items-center gap-2 text-sm">
                <span className="text-ink-500">Sort by</span>
                <select className="input w-auto cursor-pointer py-2" value={params.sort || 'featured'} onChange={(e) => update({ sort: e.target.value === 'featured' ? '' : e.target.value })}>
                  {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </label>
            </div>

            {activeChips.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {activeChips.map(({ k, label }) => (
                  <button
                    key={k}
                    onClick={() => {
                      if (k === 'q') setQDraft('')
                      update({ [k]: '' })
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-3 py-1 text-xs font-medium text-ink-800 hover:bg-ink-100"
                  >
                    {label} <X className="h-3 w-3" />
                  </button>
                ))}
                <button onClick={clearAll} className="text-xs font-semibold text-brand-600 hover:underline">Clear all</button>
              </div>
            )}

            {results.length ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((p) => <PropertyCard key={p.id} p={p} />)}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-ink-300 px-6 py-16 text-center">
                <LayoutGrid className="mx-auto h-10 w-10 text-ink-300" />
                <h3 className="mt-3 text-lg font-semibold">No properties match your filters</h3>
                <p className="mt-1 text-sm text-ink-500">
                  {params.favorites === '1' && ids.length === 0 ? 'You have not saved any properties yet — tap the heart on a listing to save it.' : 'Try widening your price range or removing a filter.'}
                </p>
                <button onClick={clearAll} className="btn btn-navy mt-5">Reset filters</button>
              </div>
            )}
            <DemoNote className="mt-8" />
          </div>
        </div>
      </section>
    </>
  )
}
