import { useEffect, useRef, useState } from 'react'
import { Zap, BadgeCheck, BrickWall, Building2, CalendarDays, ClipboardCheck, Flag, Grid3x3, Shovel, ShieldCheck, Images } from 'lucide-react'
import { Img } from './ui'

// Animated "foundation to finish" timeline for a project's `journey` phases.
// Each phase fades in as it scrolls into view, its photos cross-fade with a slow
// zoom, and a gold line fills down the timeline as the visitor scrolls.

const ICONS = [
  [/ceremony|ground|stone/i, Flag],
  [/excavat|dig|trench/i, Shovel],
  [/termite|treat|water/i, ShieldCheck],
  [/steel|rebar|reinforc/i, Grid3x3],
  [/masonry|brick|plinth/i, BrickWall],
  [/grey|structure|slab|roof/i, Building2],
  [/inspect|visit|review/i, ClipboardCheck],
  [/complet|hand|finish/i, BadgeCheck],
]
const iconFor = (t = '') => (ICONS.find(([re]) => re.test(t)) || [null, Flag])[1]

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function PhotoStack({ images, alt, active, onZoom }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!active || images.length < 2 || reduced()) return
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 3800)
    return () => clearInterval(t)
  }, [active, images.length])
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-900 shadow-lg ring-1 ring-black/5">
      {images.map((src, n) => (
        <button
          key={src + n}
          type="button"
          onClick={() => onZoom(src)}
          aria-label={`Enlarge photo ${n + 1} of ${alt}`}
          tabIndex={n === i ? 0 : -1}
          className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <Img src={src} alt={`${alt} — photo ${n + 1}`} className={`h-full w-full object-cover ${n === i && active ? 'pj-kenburns' : ''}`} />
        </button>
      ))}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
      {images.length > 1 && (
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {images.map((_, n) => (
            <button key={n} type="button" onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`}
              className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/60 hover:bg-white'}`} />
          ))}
        </div>
      )}
      <span className="pointer-events-none absolute bottom-2.5 right-3 flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
        <Images className="h-3 w-3" />{images.length}
      </span>
    </div>
  )
}

function Phase({ ph, i, total, onZoom, name, seen }) {
  const Icon = iconFor(ph.title)
  const images = (ph.images || []).filter(Boolean)
  const last = i === total - 1
  const flip = i % 2 === 1
  return (
    <li data-phase id={`phase-${i + 1}`} className={`relative grid scroll-mt-28 gap-5 pl-14 lg:grid-cols-2 lg:gap-14 lg:pl-0 ${seen ? 'pj-in' : 'pj-out'}`}>
      {/* marker on the line */}
      <span className={`absolute left-0 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white shadow-md transition-colors duration-700 lg:left-1/2 lg:-translate-x-1/2 ${seen ? (last ? 'bg-gold-500 text-ink-900' : 'bg-brand-700 text-white') : 'bg-ink-200 text-ink-500'}`}>
        <Icon className="h-4.5 w-4.5" aria-hidden />
        {seen && <span className="pj-ping absolute inset-0 rounded-full" aria-hidden />}
      </span>

      <div className={`${flip ? 'lg:order-2 lg:pl-10' : 'lg:pr-10 lg:text-right'} pj-text`}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Phase {String(i + 1).padStart(2, '0')}</p>
        <h3 className="mt-1 font-heading text-2xl font-semibold">{ph.title}</h3>
        {ph.date && <p className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-gold-800`}><CalendarDays className="h-3.5 w-3.5" />{ph.date}</p>}
        <p className="mt-3 leading-relaxed text-ink-600">{ph.text}</p>
      </div>

      <div className={`${flip ? 'lg:order-1 lg:pr-10' : 'lg:pl-10'} pj-media`}>
        {images.length > 0 ? (
          <PhotoStack images={images} alt={`${name} — ${ph.title}`} active={seen} onZoom={onZoom} />
        ) : (
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white shadow-lg">
            <div className="pj-shine absolute inset-0" aria-hidden />
            <BadgeCheck className="h-12 w-12 text-gold-400" aria-hidden />
            <p className="mt-4 font-heading text-2xl font-semibold">Project delivered</p>
            <p className="mt-1 text-brand-100">Built by Ismail Sons Builders for {name.includes('Hostel') ? 'the students of tomorrow' : 'our client'}.</p>
          </div>
        )}
      </div>
    </li>
  )
}

export default function ProjectJourney({ phases, name, onZoom }) {
  const wrap = useRef(null)
  const chips = useRef(null)
  const [fill, setFill] = useState(0)
  const [shown, setShown] = useState(-1) // highest phase index revealed so far
  useEffect(() => {
    const onScroll = () => {
      const el = wrap.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      setFill(Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height)))
      // reveal every phase whose top has come into the lower part of the screen (or passed it)
      let max = -1
      el.querySelectorAll('[data-phase]').forEach((li, n) => { if (li.getBoundingClientRect().top < vh * 0.85) max = n })
      setShown((s) => Math.max(s, max))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  const current = Math.min(phases.length - 1, Math.floor(fill * phases.length))
  useEffect(() => {
    const box = chips.current
    const a = box?.querySelectorAll('a')[current]
    if (box && a && fill > 0) box.scrollTo({ left: a.offsetLeft - box.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' })
  }, [current, fill > 0])

  return (
    <div>
      {/* phase chips: a quick map of the whole journey */}
      <div ref={chips} className="pj-chips sticky top-20 z-20 -mx-2 mb-10 overflow-x-auto rounded-2xl border border-ink-200 bg-white/90 px-2 py-2 shadow-sm backdrop-blur">
        <ol className="flex min-w-max items-center gap-1">
          {phases.map((ph, i) => {
            const Icon = iconFor(ph.title)
            const on = i <= current && fill > 0
            return (
              <li key={i} className="flex items-center">
                <a href={`#phase-${i + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`phase-${i + 1}`)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }) }}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${i === current && fill > 0 ? 'bg-brand-700 text-white' : on ? 'text-brand-700' : 'text-ink-400 hover:text-ink-700'}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden />{ph.title}
                </a>
                {i < phases.length - 1 && <span className={`mx-0.5 h-px w-4 transition-colors ${i < current ? 'bg-brand-500' : 'bg-ink-200'}`} aria-hidden />}
              </li>
            )
          })}
        </ol>
      </div>

      <div ref={wrap} className="relative">
        {/* timeline line + animated fill */}
        <span className="absolute bottom-0 left-5 top-0 w-1 -translate-x-1/2 rounded-full bg-ink-100 lg:left-1/2" aria-hidden />
        <span className="absolute left-5 top-0 w-1 origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-600 via-brand-500 to-gold-500 transition-[height] duration-200 lg:left-1/2" style={{ height: `${fill * 100}%` }} aria-hidden />
        <ol className="space-y-16 lg:space-y-24">
          {phases.map((ph, i) => <Phase key={i} ph={ph} i={i} total={phases.length} onZoom={onZoom} name={name} seen={i <= shown} />)}
        </ol>
      </div>
    </div>
  )
}

// "Completed in X against an agreed Y" — two bars that grow when scrolled into view.
export function RecordTime({ r }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window) || reduced()) return setOn(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const done = Number(r.done), agreed = Number(r.agreed), unit = r.unit || 'months'
  const saved = agreed - done
  const pct = agreed > 0 ? Math.round((done / agreed) * 100) : 100
  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-white shadow-lg sm:p-8">
      <div className="pj-shine absolute inset-0" aria-hidden />
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-400"><Zap className="h-4 w-4" />Built in record time</p>
          <p className="mt-2 font-heading text-3xl font-semibold sm:text-4xl">{done} {unit} <span className="text-lg font-medium text-brand-200">instead of {agreed}</span></p>
        </div>
        {saved > 0 && <div className="rounded-xl bg-gold-500 px-4 py-2 text-center text-ink-900">
          <p className="font-heading text-2xl font-bold leading-none">{saved}</p>
          <p className="mt-1 text-[11px] font-bold uppercase">{unit} early</p>
        </div>}
      </div>
      <div className="relative mt-6 space-y-3 text-sm">
        <div>
          <div className="mb-1 flex justify-between text-brand-200"><span>Agreement time</span><span>{agreed} {unit}</span></div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-white/35 transition-[width] duration-[1400ms] ease-out" style={{ width: on ? '100%' : '0%' }} /></div>
        </div>
        <div>
          <div className="mb-1 flex justify-between font-semibold"><span className="text-gold-300">Completed by Ismail Sons Builders</span><span>{done} {unit}</span></div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-[width] delay-500 duration-[1400ms] ease-out" style={{ width: on ? `${pct}%` : '0%' }} /></div>
        </div>
      </div>
      {r.text && <p className="relative mt-5 text-sm text-brand-100">{r.text}</p>}
    </div>
  )
}
