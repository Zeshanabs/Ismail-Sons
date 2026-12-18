import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Zap, MapPin, Building, Landmark, CalendarDays, Clock, Ruler, User, CheckCircle2, X } from 'lucide-react'
import { getProject, PORTFOLIO, PROJECT_SECTORS } from '../data/portfolio'
import { Img, SectionHeading } from '../components/ui'
import { BeforeAfter, CheckList, ProjectCard } from '../components/blocks'
import QuoteForm from '../components/QuoteForm'
import ProjectJourney, { RecordTime } from '../components/ProjectJourney'
import NotFound from './NotFound'
import { useSeo } from '../lib/seo'

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  const [zoom, setZoom] = useState(null)
  const [slide, setSlide] = useState(0)
  const heroSlides = p?.journey?.length ? [p.cover, ...p.journey.flatMap((j) => j.images || [])].filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 6) : []
  useEffect(() => {
    setSlide(0)
    if (heroSlides.length < 2 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setSlide((n) => (n + 1) % heroSlides.length), 5000)
    return () => clearInterval(t)
  }, [slug, heroSlides.length])
  useSeo({
    title: p ? `${p.name} — ${p.location}` : 'Project not found',
    description: p?.summary,
    image: p?.cover,
  })
  if (!p) return <NotFound />

  const facts = [
    { I: Landmark, l: 'Sector', v: p.category },
    { I: MapPin, l: 'Location', v: p.location },
    { I: Building, l: 'Project type', v: p.type },
    { I: CheckCircle2, l: 'Status', v: p.status },
    { I: CalendarDays, l: 'Year', v: p.year },
    { I: Clock, l: 'Duration', v: p.duration },
    { I: Ruler, l: 'Size', v: p.area },
    { I: User, l: 'Client', v: p.client },
  ].filter((f) => f.v !== '' && f.v != null)
  const sector = PROJECT_SECTORS.find((s) => s.key === p.category)
  const others = PORTFOLIO.filter((x) => x.slug !== p.slug)
  const more = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 3)
  const stages = (p.stages || []).filter((s) => s.image)
  const photos = (p.final || []).filter(Boolean)
  const journey = (p.journey || []).filter((j) => j.title)
  const hl = p.highlight?.image ? p.highlight : null
  const gallery = photos.length > 0 && (
    <section>
      <SectionHeading eyebrow="Gallery" title="Project photos" />
      <div className={`mt-6 grid grid-cols-2 gap-3 ${journey.length ? 'lg:grid-cols-3' : ''}`}>
        {photos.map((src, i) => {
          const wide = !journey.length && (i === 0 || (i === photos.length - 1 && photos.length % 2 === 0))
          return (
            <button key={src + i} onClick={() => setZoom(src)} className={`overflow-hidden rounded-xl ${wide ? 'col-span-2' : ''}`} aria-label={`Enlarge photo ${i + 1}`}>
              <Img src={src} alt={`${p.name} photo ${i + 1}`} className={`w-full object-cover transition hover:scale-105 ${wide ? 'aspect-[16/8]' : 'aspect-[4/3]'}`} />
            </button>
          )
        })}
      </div>
    </section>
  )

  return (
    <>
      <section className="relative overflow-hidden bg-brand-800">
        {heroSlides.length > 1 ? heroSlides.map((src, i) => (
          <div key={src} className={`pj-hero-slide absolute inset-0 overflow-hidden ${i === slide ? 'on opacity-45' : 'opacity-0'}`} aria-hidden={i !== slide}>
            <Img src={src} alt={i === 0 ? p.name : ''} className="h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        )) : <Img src={p.cover} alt={p.name} className="absolute inset-0 h-full w-full object-cover opacity-35" loading="eager" />}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-900/30" />
        <div className="container-x relative pb-14 pt-24 sm:pt-32">
          <nav className="flex items-center gap-1.5 text-xs text-brand-200" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Home</Link><ChevronRight className="h-3 w-3" />
            <Link to="/projects" className="hover:text-white">Our Projects</Link><ChevronRight className="h-3 w-3" />
            {sector && <><Link to={`/projects/${sector.slug}`} className="hover:text-white">{sector.label}</Link><ChevronRight className="h-3 w-3" /></>}
            <span className="text-white">{p.name}</span>
          </nav>
          <span className={`mt-5 inline-block rounded-md px-2.5 py-1 text-xs font-bold uppercase ${p.status === 'Completed' ? 'bg-emerald-500 text-white' : 'bg-gold-500 text-ink-900'}`}>{p.status}</span>
          {p.record?.done && <span className="ml-2 mt-5 inline-flex items-center gap-1 rounded-md bg-gold-500 px-2.5 py-1 text-xs font-bold uppercase text-ink-900"><Zap className="h-3.5 w-3.5" />Record time · {p.record.done} {p.record.unit || 'months'}</span>}
          <h1 className="mt-3 font-heading text-4xl font-semibold text-white sm:text-5xl">{p.name}</h1>
          {p.location && <p className="mt-2 flex items-center gap-1.5 text-brand-100"><MapPin className="h-4 w-4 text-gold-400" />{p.location}</p>}
        </div>
      </section>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-14">
          <section>
            <SectionHeading eyebrow={sector ? sector.label : 'Project'} title="Project overview" />
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{p.summary}</p>
            {p.record?.done && p.record?.agreed && <div className="mt-8"><RecordTime r={p.record} /></div>}
          </section>

          {p.scope?.length > 0 && <section>
            <SectionHeading eyebrow="Scope of work" title="What we delivered" />
            <div className="mt-6"><CheckList items={p.scope} /></div>
          </section>}

          {p.before && p.after && <section>
            <SectionHeading eyebrow="Before & after" title="The transformation" subtitle="Drag the slider to compare." />
            <div className="mt-6"><BeforeAfter before={p.before} after={p.after} alt={p.name} /></div>
          </section>}

          {hl && <section className="overflow-hidden rounded-2xl bg-brand-900 text-white shadow-lg">
            <button onClick={() => setZoom(hl.image)} className="block w-full overflow-hidden" aria-label="Enlarge highlight photo">
              <Img src={hl.image} alt={hl.text || hl.title || p.name} className="aspect-[16/9] w-full object-cover transition duration-700 hover:scale-105" />
            </button>
            <div className="border-t-4 border-gold-500 p-6">
              {hl.title && <p className="font-heading text-xl font-semibold text-gold-400">{hl.title}</p>}
              {hl.text && <p className="mt-2 leading-relaxed text-brand-100">{hl.text}</p>}
            </div>
          </section>}

          {!journey.length && stages.length > 0 && <section>
            <SectionHeading eyebrow="Work stages" title="How the project progressed" />
            <ol className="mt-8 space-y-8">
              {stages.map((s, i) => (
                <li key={s.title} className="grid gap-5 sm:grid-cols-[220px_1fr]">
                  <button onClick={() => setZoom(s.image)} className="overflow-hidden rounded-xl" aria-label={`Enlarge photo: ${s.title}`}>
                    <Img src={s.image.replace('w=1200', 'w=500')} alt={s.title} className="aspect-[4/3] w-full object-cover transition hover:scale-105" />
                  </button>
                  <div className="relative border-l-2 border-brand-300 pl-6">
                    <span className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-ink-900">{i + 1}</span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Stage {i + 1}</p>
                    <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-ink-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>}

          {!journey.length && gallery}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Project details</h2>
            <dl className="mt-4 divide-y divide-ink-100">
              {facts.map(({ I, l, v }) => (
                <div key={l} className="flex items-start gap-3 py-2.5">
                  <I className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <dt className="w-24 shrink-0 text-xs text-ink-500">{l}</dt>
                  <dd className="text-sm font-medium text-ink-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Want a similar project?</h2>
            <p className="mb-4 mt-1 text-xs text-ink-500">Get a free estimate for your plot.</p>
            <QuoteForm service={p.type} columns={1} />
          </div>
        </aside>
      </div>

      {journey.length > 0 && (
        <section className="border-t border-ink-100 bg-gradient-to-b from-ink-50/70 to-white py-16 sm:py-20">
          <div className="container-x">
            <SectionHeading eyebrow="From foundation to finish" title="The project journey" subtitle="Follow the build phase by phase — scroll down and the timeline fills as the work progresses. Click any photo to enlarge it." center />
            <div className="mt-10"><ProjectJourney phases={journey} name={p.name} onZoom={setZoom} /></div>
            {gallery && <div className="mt-20">{gallery}</div>}
          </div>
        </section>
      )}

      <section className="bg-ink-50/60 py-16">
        <div className="container-x">
          <h2 className="font-heading text-3xl font-semibold">More projects</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{more.map((x) => <ProjectCard key={x.slug} p={x} />)}</div>
        </div>
      </section>

      {zoom && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-4" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
          <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white" aria-label="Close"><X /></button>
          <Img src={zoom.replace('w=1200', 'w=1800').replace('w=500', 'w=1800')} alt="" className="max-h-[85vh] max-w-full rounded-lg object-contain" />
        </div>
      )}
    </>
  )
}
