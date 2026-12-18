import { useEffect, useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, MapPin, BedDouble, Bath, Ruler, Building, CalendarDays, Hash, CheckCircle2,
  Phone, Mail, X, Expand, Share2, Navigation, ArrowLeft,
} from 'lucide-react'
import { getProperty, getAgent, formatPrice, formatSize, PROPERTIES } from '../data/properties'
import { SITE, whatsappLink } from '../data/site'
import { Img, DemoNote, WhatsAppIcon, Avatar } from '../components/ui'
import { useSeo } from '../lib/seo'
import PropertyCard, { FavoriteButton } from '../components/PropertyCard'
import InquiryForm from '../components/InquiryForm'
import NotFound from './NotFound'

function Gallery({ images, title }) {
  const [idx, setIdx] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const n = images.length
  const go = useCallback((d) => setIdx((i) => (i + d + n) % n), [n])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox, go])

  const arrow = 'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow-lg transition hover:bg-white'

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-100 sm:aspect-[16/9]">
        <Img key={idx} src={images[idx]} alt={`${title} — photo ${idx + 1}`} className="fade-up h-full w-full object-cover" loading="eager" />
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} className={`${arrow} left-4`} aria-label="Previous photo"><ChevronLeft /></button>
            <button onClick={() => go(1)} className={`${arrow} right-4`} aria-label="Next photo"><ChevronRight /></button>
          </>
        )}
        <button onClick={() => setLightbox(true)} className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-lg bg-ink-950/70 px-3 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-brand-800">
          <Expand className="h-3.5 w-3.5" /> View fullscreen · {idx + 1}/{n}
        </button>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setIdx(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`aspect-[4/3] overflow-hidden rounded-lg ring-2 transition ${i === idx ? 'ring-gold-500' : 'opacity-70 ring-transparent hover:opacity-100'}`}
          >
            <Img src={src.replace('w=1200', 'w=300')} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-4" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={() => setLightbox(false)}>
          <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close gallery"><X /></button>
          <Img src={images[idx].replace('w=1200', 'w=1800')} alt={`${title} — photo ${idx + 1}`} className="max-h-[85vh] max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
          {n > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); go(-1) }} className={`${arrow} left-4`} aria-label="Previous photo"><ChevronLeft /></button>
              <button onClick={(e) => { e.stopPropagation(); go(1) }} className={`${arrow} right-4`} aria-label="Next photo"><ChevronRight /></button>
            </>
          )}
          <p className="absolute bottom-5 text-sm text-white/80">{idx + 1} / {n}</p>
        </div>
      )}
    </div>
  )
}

export default function PropertyDetails() {
  const { id } = useParams()
  const p = getProperty(id)
  const [copied, setCopied] = useState(false)

  useSeo({ title: p ? `${p.title} — ${p.location}` : 'Property not found', description: p?.description, image: p?.images[0] })

  if (!p) return <NotFound />
  const agent = getAgent(p.agentId)
  const similar = PROPERTIES.filter((x) => x.id !== p.id && (x.city === p.city || x.type === p.type)).slice(0, 3)
  const waMsg = `Assalam o Alaikum, I'm interested in "${p.title}" in ${p.location} (${formatPrice(p)}). Ref: ${p.id}. Is it still available?`

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: p.title, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch { /* user cancelled */ }
  }

  const facts = [
    { icon: Building, label: 'Type', value: p.type },
    { icon: Ruler, label: 'Size', value: `${formatSize(p.marla)}${p.sqft ? ` · ${p.sqft.toLocaleString()} sq ft` : ''}` },
    { icon: BedDouble, label: 'Bedrooms', value: p.beds || '—' },
    { icon: Bath, label: 'Bathrooms', value: p.baths || '—' },
    { icon: CalendarDays, label: 'Year built', value: p.yearBuilt || 'N/A' },
    { icon: Hash, label: 'Reference', value: p.id.slice(0, 18).toUpperCase() },
  ]

  return (
    <div className="container-x py-8 sm:py-10">
      <nav className="flex items-center gap-2 text-xs text-ink-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-ink-900">Home</Link> /
        <Link to="/properties" className="hover:text-ink-900">Properties</Link> /
        <span className="truncate text-ink-900">{p.title}</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-md px-2 py-1 text-[11px] font-bold uppercase ${p.purpose === 'Rent' ? 'bg-brand-700 text-white' : 'bg-gold-500 text-ink-900'}`}>For {p.purpose}</span>
            <span className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">{p.status}{SITE.showSampleNotice ? ' (demo)' : ''}</span>
          </div>
          <h1 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">{p.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-ink-500"><MapPin className="h-4 w-4 text-brand-500" />{p.location}</p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-3xl font-bold text-ink-900">{formatPrice(p)}</p>
          <p className="text-xs text-ink-400">Fictional demo price</p>
          <div className="mt-3 flex gap-2 sm:justify-end">
            <FavoriteButton id={p.id} className="border border-ink-200" />
            <button onClick={share} className="flex h-9 items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 text-xs font-semibold text-ink-900 shadow hover:border-brand-500">
              <Share2 className="h-4 w-4" /> {copied ? 'Link copied!' : 'Share'}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-8">
          <Gallery images={p.images} title={p.title} />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-ink-200 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink-50 text-ink-700"><Icon className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs text-ink-500">{label}</p>
                  <p className="truncate text-sm font-semibold text-ink-900">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <section>
            <h2 className="font-heading text-2xl font-semibold">Description</h2>
            <p className="mt-3 leading-relaxed text-ink-600">{p.description}</p>
          </section>

          <section className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-semibold">Features</h2>
              <ul className="mt-4 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-ink-600"><CheckCircle2 className="h-4 w-4 text-brand-500" />{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold">Amenities</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.amenities.map((a) => (
                  <li key={a} className="rounded-full bg-ink-50 px-3 py-1.5 text-xs font-medium text-ink-800">{a}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-semibold">Location</h2>
            <div className="relative mt-4 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-2xl border border-ink-200 bg-ink-50"
              style={{ backgroundImage: 'linear-gradient(#d5dcd6 1px, transparent 1px), linear-gradient(90deg, #d5dcd6 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
              <div className="absolute left-0 top-1/3 h-3 w-full -rotate-6 bg-white/90" />
              <div className="absolute left-1/3 top-0 h-full w-3 rotate-12 bg-white/90" />
              <div className="relative flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-700 text-gold-400 shadow-xl ring-8 ring-gold-400/20"><MapPin className="h-7 w-7" /></span>
                <p className="mt-3 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-ink-900 shadow">{p.location}</p>
                <p className="mt-1 text-xs text-ink-500">Map placeholder — interactive map to be integrated</p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location + ', Pakistan')}`}
                target="_blank" rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-ink-900 shadow hover:text-brand-600"
              >
                <Navigation className="h-3.5 w-3.5" /> Open area in Google Maps
              </a>
            </div>
          </section>

          <DemoNote />
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {agent && (
            <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
              <p className="eyebrow">Listing agent</p>
              <div className="mt-3 flex items-center gap-3">
                <Avatar name="I S" photo={agent.photo} className="h-16 w-16 text-lg ring-2 ring-gold-400" />
                <div>
                  <p className="font-semibold text-ink-900">{agent.name}</p>
                  <p className="text-xs text-ink-500">{agent.role}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="btn btn-navy px-3"><Phone className="h-4 w-4" /> Call</a>
                <a href={whatsappLink(waMsg, agent.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-3">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
              </div>
              <a href={`mailto:${agent.email}?subject=${encodeURIComponent('Inquiry: ' + p.title)}`} className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-900">
                <Mail className="h-3.5 w-3.5" /> {agent.email}
              </a>
            </div>
          )}

          <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Request details</h3>
            <p className="mb-4 mt-1 text-xs text-ink-500">Get the price, documents and a site visit slot.</p>
            <InquiryForm property={p} />
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <div className="flex items-end justify-between">
            <h2 className="font-heading text-3xl font-semibold">Similar properties</h2>
            <Link to="/properties" className="inline-flex items-center gap-1 text-sm font-semibold text-ink-900 hover:text-brand-600"><ArrowLeft className="h-4 w-4" /> Back to listings</Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <PropertyCard key={s.id} p={s} />)}
          </div>
        </section>
      )}

      {/* Mobile sticky action bar */}
      <div className="h-16 lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-ink-200 bg-white p-3 lg:hidden">
        <a href={`tel:${(agent?.phone || '').replace(/\s/g, '')}`} className="btn btn-navy flex-1"><Phone className="h-4 w-4" /> Call</a>
        <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp flex-1"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
      </div>
    </div>
  )
}
