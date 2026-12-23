import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calculator, Phone, Mail, MapPin } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'
import QuoteForm from '../components/QuoteForm'
import { ProjectCard, ServiceCard, TestimonialCard, ServiceAreas } from '../components/blocks'
import { Img, SectionHeading, DemoNote, WhatsAppIcon, Icon } from '../components/ui'
import { PROPERTIES } from '../data/properties'
import { PORTFOLIO } from '../data/portfolio'
import HeroScene from '../components/HeroScene'
import { TESTIMONIALS } from '../data/content'
import { CONSTRUCTION_SERVICES, REAL_ESTATE_SERVICES } from '../data/services'
import { PAGES, tx } from '../data/pages'
import { SITE, whatsappLink } from '../data/site'
import { useSeo } from '../lib/seo'
import { trackEvent } from '../lib/analytics'

// The three stages acted out by the animated hero, with roughly how long each one lasts.
const STAGES = [['Grey structure', '6s'], ['Finishing', '6s'], ['Handover', '9s']]

export default function Home() {
  const [stage, setStage] = useState(0)
  useSeo({
    description: `${SITE.name}: construction company and real estate agency in Islamabad & Rawalpindi. House construction, grey structure, renovation, property buying, selling and marketing.`,
    image: PAGES.home.hero.image,
  })
  const H = PAGES.home
  const show = H.sections || {}
  const projects = PORTFOLIO.filter((p) => p.featured).slice(0, 3)
  const properties = PROPERTIES.filter((p) => p.featured).slice(0, 3)

  return (
    <>
      {/* 1. HERO */}
      <section className={`relative isolate overflow-hidden bg-[#042419] ${H.hero.animated !== false ? 'hero-fit' : ''}`}>
        {H.hero.animated !== false ? (
          <>
            <HeroScene onStage={setStage} className="absolute inset-x-0 bottom-0 -z-10 h-72 w-full sm:h-96 xl:h-full" />
            {/* keeps the text readable without dulling the scene */}
            <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#042419]/90 from-20% via-[#042419]/60 via-45% to-transparent to-65% xl:block [mask-image:linear-gradient(to_bottom,black_65%,transparent_88%)]" />
            <div className="absolute inset-x-0 bottom-52 -z-10 h-24 bg-gradient-to-b from-[#042419] from-25% to-transparent sm:bottom-76 xl:hidden" />
          </>
        ) : (
          <>
            <Img src={H.hero.image} alt={`${SITE.name} construction`} className="absolute inset-0 -z-10 h-full w-full object-cover" loading="eager" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/95 via-brand-950/75 to-brand-900/40" />
          </>
        )}
        <div className={`container-x xl:pt-10 xl:pb-32 ${H.hero.animated !== false ? 'pt-14 pb-80 sm:pt-20 sm:pb-[26rem]' : 'py-24'}`}>
          <div className="fade-up max-w-3xl">
            <p className="text-sm font-semibold text-gold-300 sm:text-base">{tx(H.hero.badge)}</p>
            <h1 className="mt-4 font-heading text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-[3.7rem]">
              {tx(H.hero.title)} <span className="mt-3 block text-2xl font-semibold leading-snug tracking-normal text-gold-300 sm:text-[2.1rem]">{tx(H.hero.highlight)}</span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg">
              {tx(H.hero.text)}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {H.hero.primaryLabel && <Link to={H.hero.primaryLink || '/contact?type=quote'} className="btn btn-gold px-6 py-3.5 text-base"><Calculator className="h-5 w-5" /> {tx(H.hero.primaryLabel)}</Link>}
              {H.hero.secondaryLabel && <Link to={H.hero.secondaryLink || '/properties'} className="btn border border-white/60 bg-[#042419]/50 px-6 py-3.5 text-base text-white hover:border-gold-400 hover:text-gold-400">{tx(H.hero.secondaryLabel)} <ArrowRight className="h-5 w-5" /></Link>}
            </div>
            {H.hero.animated !== false && (
              <ol className="mt-10 grid max-w-md grid-cols-3 gap-3" aria-label="How a project moves forward">
                {STAGES.map(([label, t], i) => (
                  <li key={label} className={`hero-stage text-sm font-semibold transition-colors duration-500 ${i < stage ? 'is-done text-white/70' : i === stage ? 'is-now text-gold-300' : 'text-white/60'}`} style={{ '--t': t }}>
                    <i /><span className="mt-2 block">{label}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>

      {/* 2-3. INTRO + EXPERIENCE */}
      {show.intro !== false && <section className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div className="relative">
          <Img src={H.intro.image} alt={`${SITE.name} on site`} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
          <div className="absolute -bottom-8 -right-2 rounded-2xl bg-brand-700 p-6 text-center text-white shadow-2xl sm:-right-8">
            <p className="font-heading text-5xl font-semibold text-gold-400">{SITE.yearsExperience}+</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-brand-100">Years of<br />Experience</p>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow={tx(H.intro.eyebrow)} title={tx(H.intro.title)} />
          <div className="mt-5 space-y-4 leading-relaxed text-ink-600">
            {(H.intro.paragraphs || []).map((para, i) => <p key={i}>{tx(para)}</p>)}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-5">
            {(H.intro.stats || []).map(({ icon, value, label }, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name={icon} className="h-5 w-5" /></span>
                <div>
                  <dd className="text-2xl font-bold text-ink-900">{tx(value)}</dd>
                  <dt className="text-xs text-ink-500">{tx(label)}</dt>
                </div>
              </div>
            ))}
          </dl>
          {SITE.showSampleNotice && <p className="mt-3 text-[11px] text-ink-400">* Figures marked with an asterisk are placeholders — confirm before launch.</p>}
          <Link to="/about" className="btn btn-navy mt-7">About our company <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>}

      {/* 4. MAIN SERVICES */}
      {show.services !== false && <section className="bg-ink-50/60 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading center eyebrow={tx(H.services.eyebrow)} title={tx(H.services.title)} subtitle={tx(H.services.subtitle)} />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {(H.services.pillars || []).map(({ icon, title, text, link, image }, i) => (
              <Link key={i} to={link || '/'} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-200 transition hover:shadow-xl">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute bottom-0 left-6 flex h-14 w-14 translate-y-1/2 items-center justify-center rounded-2xl bg-gold-500 text-ink-900 shadow-lg"><Icon name={icon} className="h-6 w-6" /></span>
                </div>
                <div className="p-6 pt-10">
                  <h3 className="font-heading text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 group-hover:text-brand-600">Explore {title.toLowerCase()} <ArrowRight className="h-4 w-4" /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONSTRUCTION_SERVICES.map((s) => <ServiceCard key={s.slug} s={s} base="/construction" />)}
          </div>
        </div>
      </section>}

      {/* 5. FEATURED CONSTRUCTION PROJECTS */}
      {show.projects !== false && projects.length > 0 && <section className="container-x py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={tx(H.projects.eyebrow)} title={tx(H.projects.title)} subtitle={tx(H.projects.subtitle)} />
          <Link to="/projects" className="btn btn-outline">View all projects <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </section>}

      {/* 6. FEATURED PROPERTIES */}
      {show.properties !== false && <section className="bg-ink-50/60 py-16 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={tx(H.properties.eyebrow)} title={tx(H.properties.title)} subtitle={tx(H.properties.subtitle)} />
            <Link to="/properties" className="btn btn-outline">All properties <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {REAL_ESTATE_SERVICES.map((s) => (
              <Link key={s.slug} to={`/real-estate/${s.slug}`} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-800 ring-1 ring-ink-200 hover:ring-brand-500">{s.title}</Link>
            ))}
          </div>
          <DemoNote className="mt-6" />
        </div>
      </section>}

      {/* 7. WHY CHOOSE US */}
      {show.why !== false && <section className="bg-brand-800 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading light center eyebrow={tx(H.why.eyebrow)} title={tx(H.why.title)} subtitle={tx(H.why.subtitle)} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(H.why.items || []).map(({ icon, t, d }, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400"><Icon name={icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-semibold text-white">{tx(t)}</h3>
                <p className="mt-1 text-sm text-brand-200">{tx(d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {/* 8. TESTIMONIALS */}
      {show.testimonials !== false && TESTIMONIALS.length > 0 && <section className="container-x py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={tx(H.testimonials.eyebrow)} title={tx(H.testimonials.title)} />
          <Link to="/clients" className="btn btn-outline">More reviews <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </section>}

      {/* 9. SERVICE LOCATIONS */}
      {show.locations !== false && <section className="bg-ink-50/60 py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow={tx(H.locations.eyebrow)} title={tx(H.locations.title)} subtitle={tx(H.locations.subtitle)} />
          <ServiceAreas />
        </div>
      </section>}

      {/* 10. CONTACT FORM */}
      {show.contact !== false && <section className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading eyebrow={tx(H.contact.eyebrow)} title={tx(H.contact.title)} subtitle={tx(H.contact.subtitle)} />
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-700 text-gold-400"><Phone className="h-4 w-4" /></span><a href={SITE.phoneHref} className="font-semibold text-ink-900">{SITE.phone}</a></li>
            <li className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-700 text-gold-400"><Mail className="h-4 w-4" /></span><a href={`mailto:${SITE.email}`} className="font-semibold text-ink-900">{SITE.email}</a></li>
            <li className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-700 text-gold-400"><MapPin className="h-4 w-4" /></span><span className="text-ink-600">{SITE.address}</span></li>
          </ul>
          {/* 11. WHATSAPP */}
          <a
            href={whatsappLink(tx(H.contact.whatsappMessage))}
            onClick={() => trackEvent('whatsapp_click', { from: 'home_contact' })}
            target="_blank" rel="noopener noreferrer"
            className="btn btn-whatsapp mt-8"
          >
            <WhatsAppIcon className="h-5 w-5" /> Chat with us on WhatsApp
          </a>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-sm sm:p-8">
          <QuoteForm />
        </div>
      </section>}
    </>
  )
}
