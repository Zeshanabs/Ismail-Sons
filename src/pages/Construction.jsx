import { CONSTRUCTION_SERVICES } from '../data/services'
import { PORTFOLIO } from '../data/portfolio'
import { PAGES, tx } from '../data/pages'
import { SITE } from '../data/site'
import { PageHero, SectionHeading, Img, Icon } from '../components/ui'
import { ServiceCard, ProjectCard } from '../components/blocks'
import QuoteForm from '../components/QuoteForm'
import { useSeo } from '../lib/seo'
import { Link } from 'react-router-dom'

export default function Construction() {
  useSeo({
    title: 'Construction Services — Residential & Commercial',
    description: `House construction, commercial construction, grey structure and renovation in Islamabad & Rawalpindi by ${SITE.name}.`,
    image: PAGES.construction.hero.image,
  })
  const P = PAGES.construction
  return (
    <>
      <PageHero eyebrow={tx(P.hero.eyebrow)} title={tx(P.hero.title)} subtitle={tx(P.hero.subtitle)} image={P.hero.image} />

      <section className="container-x py-16">
        <SectionHeading eyebrow={tx(P.servicesHeading.eyebrow)} title={tx(P.servicesHeading.title)} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CONSTRUCTION_SERVICES.map((s) => <ServiceCard key={s.slug} s={s} base="/construction" />)}
        </div>
      </section>

      <section className="bg-ink-50/60 py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            {(P.features.images || []).slice(0, 2).map((src, i) => (
              <Img key={i} src={src} alt={i ? 'Commercial construction' : 'Residential construction'} className={`aspect-[3/4] w-full rounded-2xl object-cover ${i === 1 ? 'mt-10' : ''}`} />
            ))}
          </div>
          <div>
            <SectionHeading eyebrow={tx(P.features.eyebrow)} title={tx(P.features.title)} />
            <div className="mt-8 space-y-6">
              {(P.features.items || []).map(({ icon, t, d }, i) => (
                <div key={i} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-gold-400"><Icon name={icon} className="h-5 w-5" /></span>
                  <div><h3 className="font-semibold">{tx(t)}</h3><p className="text-sm text-ink-500">{tx(d)}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={tx(P.projectsHeading.eyebrow)} title={tx(P.projectsHeading.title)} />
          <Link to="/projects" className="btn btn-outline">All projects</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section id="quote" className="bg-brand-800 py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading light eyebrow={tx(P.quote.eyebrow)} title={tx(P.quote.title)} subtitle={tx(P.quote.subtitle)} />
          <div className="rounded-2xl bg-white p-6 sm:p-8"><QuoteForm /></div>
        </div>
      </section>
    </>
  )
}
