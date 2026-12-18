import { useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight, Star, Quote, CheckCircle2, MoveHorizontal } from 'lucide-react'
import { Img, Icon } from './ui'
import { SITE } from '../data/site'
import { PAGES } from '../data/pages'

export function ProjectCard({ p }) {
  return (
    <Link to={`/projects/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img src={p.cover} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className={`absolute left-3 top-3 rounded-md px-2 py-1 text-[11px] font-bold uppercase ${p.status === 'Completed' ? 'bg-emerald-500 text-white' : 'bg-gold-500 text-ink-900'}`}>{p.status}</span>
        {p.category && <span className="absolute right-3 top-3 rounded-md bg-white/95 px-2 py-1 text-[11px] font-bold uppercase text-brand-700">{p.category}</span>}
        {p.record?.done && <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-gold-500 px-2 py-1 text-[11px] font-bold uppercase text-ink-900 shadow">⚡ Record time · {p.record.done} {p.record.unit || 'months'}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{p.type}</p>
        <h3 className="mt-1 text-lg font-semibold text-ink-900 group-hover:text-brand-600">{p.name}</h3>
        {p.location && <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500"><MapPin className="h-3.5 w-3.5 text-brand-500" />{p.location}</p>}
        <p className="mt-3 line-clamp-2 text-sm text-ink-500">{p.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-ink-900">
          View project <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function ServiceCard({ s, base }) {
  return (
    <Link to={`${base}/${s.slug}`} className="group flex flex-col rounded-2xl border border-ink-200 bg-white p-6 transition hover:border-brand-500 hover:shadow-xl hover:shadow-ink-900/5">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-700 text-gold-400 transition group-hover:bg-gold-500 group-hover:text-ink-900">
        <Icon name={s.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{s.short}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 group-hover:text-brand-600">
        Learn more <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  )
}

export function TestimonialCard({ t }) {
  return (
    <figure className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink-200">
      <Quote className="h-7 w-7 text-gold-400" />
      <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < t.rating ? 'fill-gold-500 text-gold-500' : 'text-ink-200'}`} />)}
      </div>
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">“{t.quote}”</blockquote>
      <figcaption className="mt-5 border-t border-ink-100 pt-4">
        <span className="block text-sm font-semibold text-ink-900">{t.name}</span>
        <span className="block text-xs text-ink-500">{t.role}</span>
      </figcaption>
    </figure>
  )
}

export function ServiceAreas({ dark = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SITE.serviceAreas.map((a) => (
        <span key={a} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium ${dark ? 'bg-white/10 text-white' : 'bg-ink-50 text-ink-800'}`}>
          <MapPin className="h-3.5 w-3.5 text-brand-500" /> {a}
        </span>
      ))}
    </div>
  )
}

export function ProcessSteps({ steps }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.t} className="relative rounded-2xl border border-ink-200 bg-white p-6">
          <span className="font-heading text-4xl font-semibold text-gold-400/70">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-2 text-base font-semibold">{s.t}</h3>
          <p className="mt-1 text-sm text-ink-500">{s.d}</p>
        </li>
      ))}
    </ol>
  )
}

export function CheckList({ items, cols = 2 }) {
  return (
    <ul className={`grid gap-3 ${cols === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((d) => (
        <li key={d} className="flex items-start gap-2.5 text-sm text-ink-600"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{d}</li>
      ))}
    </ul>
  )
}

/** Draggable before/after comparison slider (mouse, touch and keyboard). */
export function BeforeAfter({ before, after, alt = '' }) {
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  const move = useCallback((clientX) => {
    const r = ref.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])
  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    move(e.clientX)
  }
  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl bg-ink-100"
      onPointerDown={onPointerDown}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
    >
      <Img src={after} alt={`${alt} — after`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Img src={before} alt={`${alt} — before`} className="absolute inset-0 h-full w-full object-cover grayscale-[30%]" draggable={false} />
      </div>
      <span className="absolute left-3 top-3 rounded bg-ink-950/75 px-2 py-1 text-xs font-bold uppercase text-white">Before</span>
      <span className="absolute right-3 top-3 rounded bg-gold-500 px-2 py-1 text-xs font-bold uppercase text-ink-900">After</span>
      <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <button
          type="button"
          role="slider"
          aria-label="Drag to compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
            if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
          }}
          className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink-900 shadow-lg"
        >
          <MoveHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export function CtaBanner({ image, title = PAGES.cta.title, text = PAGES.cta.text }) {
  return (
    <section className="container-x py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-brand-700 px-6 py-12 sm:px-12">
        {image && <Img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />}
        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
            <p className="mt-2 max-w-xl text-brand-100">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact?type=quote" className="btn btn-gold">Get a Construction Quote</Link>
            <Link to="/properties" className="btn border border-white/25 text-white hover:border-gold-400 hover:text-gold-400">Explore Properties</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
