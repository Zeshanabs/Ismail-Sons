import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Phone, ArrowRight, Info } from 'lucide-react'
import { CONSTRUCTION_SERVICES, REAL_ESTATE_SERVICES } from '../data/services'
import { PORTFOLIO } from '../data/portfolio'
import { PROPERTIES } from '../data/properties'
import { SITE, whatsappLink } from '../data/site'
import { Img, PageHero, SectionHeading, WhatsAppIcon, Icon, DemoNote } from '../components/ui'
import { ProcessSteps, CheckList, ProjectCard } from '../components/blocks'
import PropertyCard from '../components/PropertyCard'
import QuoteForm from '../components/QuoteForm'
import InquiryForm from '../components/InquiryForm'
import NotFound from './NotFound'
import { useSeo } from '../lib/seo'

const GROUPS = {
  construction: { list: CONSTRUCTION_SERVICES, base: '/construction', label: 'Construction' },
  'real-estate': { list: REAL_ESTATE_SERVICES, base: '/real-estate', label: 'Real Estate' },
}

/** Shared template for every construction and real estate service page. */
export default function ServiceDetail({ group }) {
  const { slug } = useParams()
  const g = GROUPS[group]
  const s = g.list.find((x) => x.slug === slug)
  useSeo({
    title: s ? `${s.title} in Islamabad & Rawalpindi` : 'Not found',
    description: s ? `${s.short} ${SITE.name} — ${g.label.toLowerCase()} services in Islamabad and Rawalpindi.` : undefined,
    image: s?.hero,
  })
  if (!s) return <NotFound />

  const related = group === 'construction' ? PORTFOLIO.filter((p) => p.type === s.title).slice(0, 3) : []
  const others = g.list.filter((x) => x.slug !== s.slug)

  return (
    <>
      <PageHero eyebrow={g.label} title={s.title} subtitle={s.short} image={s.hero} />
      <nav className="container-x flex items-center gap-1.5 py-4 text-xs text-ink-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-ink-900">Home</Link><ChevronRight className="h-3 w-3" />
        <Link to={g.base} className="hover:text-ink-900">{g.label}</Link><ChevronRight className="h-3 w-3" />
        <span className="text-ink-900">{s.title}</span>
      </nav>

      <div className="container-x grid gap-10 pb-16 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-14">
          {/* Explanation */}
          <section>
            <SectionHeading eyebrow="Overview" title={`Our ${s.title.toLowerCase()} service`} />
            <p className="mt-5 text-lg leading-relaxed text-ink-600">{s.intro}</p>
            {s.commissionNote && (
              <p className="mt-4 flex gap-2 rounded-lg bg-ink-50 p-4 text-sm text-ink-800"><Info className="h-4 w-4 shrink-0" />{s.commissionNote}</p>
            )}
          </section>

          {/* Process */}
          <section>
            <SectionHeading eyebrow="How it works" title="Our process" />
            <div className="mt-6"><ProcessSteps steps={s.process} /></div>
          </section>

          {/* Deliverables */}
          <section className="rounded-2xl bg-ink-50/70 p-6 sm:p-8">
            <SectionHeading eyebrow="What you get" title="Deliverables" />
            <div className="mt-6"><CheckList items={s.deliverables} /></div>
          </section>

          {/* Photos */}
          <section>
            <SectionHeading eyebrow="Gallery" title="Project photographs" />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {s.gallery.map((src, i) => (
                <Img key={src + i} src={src.replace('w=1200', 'w=600')} alt={`${s.title} photo ${i + 1}`} className={`w-full rounded-xl object-cover ${i === 0 ? 'col-span-2 row-span-2 aspect-square sm:aspect-auto sm:h-full' : 'aspect-[4/3]'}`} />
              ))}
            </div>
            <DemoNote className="mt-4" />
          </section>

          {related.length > 0 && (
            <section>
              <SectionHeading eyebrow="Case studies" title={`Recent ${s.title.toLowerCase()} projects`} />
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{related.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
            </section>
          )}

          {group === 'real-estate' && (
            <section>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading eyebrow="Available now" title="Available properties" />
                <Link to="/properties" className="btn btn-outline">View all <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {PROPERTIES.filter((p) => p.featured).slice(0, 3).map((p) => <PropertyCard key={p.id} p={p} />)}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar form */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">{s.form === 'quote' ? 'Request a quotation' : 'Talk to a property consultant'}</h2>
            <p className="mb-4 mt-1 text-xs text-ink-500">{s.form === 'quote' ? 'Free site visit and estimate — no obligation.' : 'We usually reply within one business hour.'}</p>
            {s.form === 'quote' ? <QuoteForm service={s.title} columns={1} /> : <InquiryForm service={s.title} />}
          </div>
          <div className="rounded-2xl bg-brand-700 p-5 text-white">
            <p className="text-sm text-brand-100">Prefer to talk now?</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={SITE.phoneHref} className="btn bg-white px-3 text-ink-900"><Phone className="h-4 w-4" /> Call</a>
              <a href={whatsappLink(`Hi ${SITE.name}, I'm interested in your ${s.title} service.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-3"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
          <div className="rounded-2xl border border-ink-200 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Other {g.label.toLowerCase()} services</h3>
            <ul className="mt-3 space-y-1">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`${g.base}/${o.slug}`} className="flex items-center gap-3 rounded-lg p-2 text-sm text-ink-600 hover:bg-ink-50 hover:text-ink-900">
                    <Icon name={o.icon} className="h-4 w-4 text-brand-500" /> {o.title}
                  </Link>
                </li>
              ))}
              {group === 'real-estate' && (
                <li><Link to="/properties" className="flex items-center gap-3 rounded-lg p-2 text-sm text-ink-600 hover:bg-ink-50 hover:text-ink-900"><Icon name="Home" className="h-4 w-4 text-brand-500" /> Available Properties</Link></li>
              )}
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
