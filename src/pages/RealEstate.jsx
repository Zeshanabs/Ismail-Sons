import { Link } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { REAL_ESTATE_SERVICES } from '../data/services'
import { PROPERTIES } from '../data/properties'
import { PAGES, tx } from '../data/pages'
import { SITE } from '../data/site'
import { PageHero, SectionHeading, DemoNote } from '../components/ui'
import { ServiceCard, ProcessSteps, CtaBanner } from '../components/blocks'
import PropertyCard from '../components/PropertyCard'
import HeroSearch from '../components/HeroSearch'
import { useSeo } from '../lib/seo'

export default function RealEstate() {
  useSeo({
    title: 'Real Estate Services — Buy, Sell & Invest',
    description: `Property buying, selling, consultation and commission-based real estate services in Islamabad & Rawalpindi by ${SITE.name}.`,
    image: PAGES.realEstate.hero.image,
  })
  const P = PAGES.realEstate
  return (
    <>
      <PageHero eyebrow={tx(P.hero.eyebrow)} title={tx(P.hero.title)} subtitle={tx(P.hero.subtitle)} image={P.hero.image} />

      <section className="container-x -mt-10 relative z-10">
        <HeroSearch />
      </section>

      <section className="container-x py-16">
        <SectionHeading eyebrow={tx(P.servicesHeading.eyebrow)} title={tx(P.servicesHeading.title)} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REAL_ESTATE_SERVICES.map((s) => <ServiceCard key={s.slug} s={s} base="/real-estate" />)}
        </div>
        <Link to="/properties" className="group mt-6 flex items-center justify-between rounded-2xl bg-brand-700 p-6 text-white">
          <span className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500 text-ink-900"><Search className="h-6 w-6" /></span>
            <span>
              <span className="block text-lg font-semibold">Available Properties</span>
              <span className="text-sm text-brand-200">Browse {PROPERTIES.length} houses, plots, apartments and commercial units with filters.</span>
            </span>
          </span>
          <ArrowRight className="h-5 w-5 text-gold-400 transition group-hover:translate-x-1" />
        </Link>
      </section>

      <section className="bg-ink-50/60 py-16">
        <div className="container-x">
          <SectionHeading center eyebrow={tx(P.processHeading.eyebrow)} title={tx(P.processHeading.title)} />
          <div className="mt-10">
            <ProcessSteps steps={REAL_ESTATE_SERVICES[0]?.process || []} />
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={tx(P.featuredHeading.eyebrow)} title={tx(P.featuredHeading.title)} />
          <Link to="/properties" className="btn btn-outline">All properties <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.filter((p) => p.featured).slice(0, 6).map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
        <DemoNote className="mt-6" />
      </section>

      <CtaBanner image={P.cta.image} title={tx(P.cta.title)} text={tx(P.cta.text)} />
    </>
  )
}
