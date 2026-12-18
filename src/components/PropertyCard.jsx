import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MapPin, BedDouble, Bath, Ruler, ChevronLeft, ChevronRight, Camera } from 'lucide-react'
import { formatPrice, formatSize } from '../data/properties'
import { useFavorites } from '../context/FavoritesContext'
import { Img } from './ui'

export function FavoriteButton({ id, className = '' }) {
  const { isFavorite, toggle } = useFavorites()
  const fav = isFavorite(id)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
      aria-pressed={fav}
      aria-label={fav ? 'Remove from saved properties' : 'Save property'}
      title={fav ? 'Saved' : 'Save'}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow transition hover:scale-110 ${className}`}
    >
      <Heart className={`h-4.5 w-4.5 transition ${fav ? 'fill-red-500 text-red-500' : 'text-ink-900'}`} />
    </button>
  )
}

export default function PropertyCard({ p }) {
  const [idx, setIdx] = useState(0)
  const n = p.images.length
  const go = (e, d) => {
    e.preventDefault()
    e.stopPropagation()
    setIdx((i) => (i + d + n) % n)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10">
      <Link to={`/properties/${p.id}`} className="relative block aspect-[4/3] overflow-hidden bg-ink-100">
        <Img src={p.images[idx]} alt={`${p.title} — photo ${idx + 1}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex gap-2">
          <span className={`rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wide ${p.purpose === 'Rent' ? 'bg-white text-ink-900' : 'bg-gold-500 text-ink-900'}`}>
            For {p.purpose}
          </span>
          {p.featured && <span className="rounded-md bg-brand-700/90 px-2 py-1 text-[11px] font-semibold text-gold-300">Featured</span>}
        </div>
        <FavoriteButton id={p.id} className="absolute right-3 top-3" />

        {n > 1 && (
          <>
            <button onClick={(e) => go(e, -1)} aria-label="Previous photo" className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow transition group-hover:opacity-100 max-md:opacity-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={(e) => go(e, 1)} aria-label="Next photo" className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow transition group-hover:opacity-100 max-md:opacity-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <p className="text-lg font-bold text-white drop-shadow">{formatPrice(p)}</p>
          <span className="flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5 text-[11px] text-white">
            <Camera className="h-3 w-3" /> {idx + 1}/{n}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{p.type}</p>
        <h3 className="mt-1 line-clamp-2 text-base font-semibold text-ink-900">
          <Link to={`/properties/${p.id}`} className="hover:text-brand-600">{p.title}</Link>
        </h3>
        <p className="mb-4 mt-1.5 flex items-center gap-1.5 text-sm text-ink-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-500" /> {p.location}
        </p>
        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-ink-100 pt-4 text-xs text-ink-600">
          <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-brand-600" />{p.beds ? `${p.beds} Beds` : '—'}</span>
          <span className="flex items-center gap-1.5"><Bath className="h-4 w-4 text-brand-600" />{p.baths ? `${p.baths} Baths` : '—'}</span>
          <span className="flex items-center gap-1.5"><Ruler className="h-4 w-4 text-brand-600" />{formatSize(p.marla)}</span>
        </div>
      </div>
    </article>
  )
}
