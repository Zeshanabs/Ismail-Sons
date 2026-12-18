import { Link } from 'react-router-dom'
import { Landmark, Home as HomeIcon, ArrowRight } from 'lucide-react'
import { PORTFOLIO, PROJECT_SECTORS } from '../data/portfolio'
import { PAGES, tx } from '../data/pages'
import { SITE } from '../data/site'
import { PageHero } from '../components/ui'
import { ProjectCard, CtaBanner } from '../components/blocks'
import { useSeo } from '../lib/seo'

const ICONS = { Government: Landmark, Private: HomeIcon }

function SectorTabs({ sector }) {
  const tab = (active) => `rounded-full px-4 py-2 text-sm font-semibold transition ${active ? 'bg-brand-700 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'}`
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Project sectors">
      <Link to="/projects" className={tab(!sector)} aria-current={!sector ? 'page' : undefined}>All projects</Link>
      {PROJECT_SECTORS.map((s) => (
        <Link key={s.key} to={`/projects/${s.slug}`} className={tab(sector === s.key)} aria-current={sector === s.key ? 'page' : undefined}>{s.label}</Link>
      ))}
    </nav>
  )
}

const Grid = ({ list }) => (
  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
  </div>
)

export default function Portfolio({ sector }) {
  const info = sector ? PROJECT_SECTORS.find((s) => s.key === sector) : null
  const page = PAGES.portfolio
  const hero = (info && page[info.slug]) || page.hero
  const list = sector ? PORTFOLIO.filter((p) => p.category === sector) : PORTFOLIO
  useSeo({
    title: info ? `${info.label} — Construction Portfolio` : 'Our Projects — Construction Portfolio',
    description: info
      ? `${info.label} completed by ${SITE.name}: ${list.map((p) => p.name).join(', ')}.`
      : `Government and private construction and renovation projects completed by ${SITE.name}.`,
    image: hero.image,
  })

  return (
    <>
      <PageHero eyebrow={tx(hero.eyebrow)} title={tx(hero.title)} subtitle={tx(hero.subtitle)} image={hero.image} />
      <section className="container-x py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectorTabs sector={sector} />
          <p className="text-sm text-ink-500"><strong className="text-ink-900">{list.length}</strong> projects</p>
        </div>

        {sector ? (
          <>
            <Grid list={list} />
            {list.length === 0 && <p className="mt-10 rounded-2xl border border-dashed border-ink-300 p-10 text-center text-ink-500">No projects in this section yet.</p>}
          </>
        ) : (
          PROJECT_SECTORS.map((s) => {
            const items = PORTFOLIO.filter((p) => p.category === s.key)
            if (!items.length) return null
            const I = ICONS[s.key] || Landmark
            return (
              <div key={s.key} className="mt-12">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-gold-400"><I className="h-5 w-5" /></span>
                    <h2 className="font-heading text-2xl font-semibold sm:text-3xl">{s.label}</h2>
                  </div>
                  <Link to={`/projects/${s.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
                    View all {items.length} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <Grid list={items} />
              </div>
            )
          })
        )}
      </section>
      <CtaBanner image={page.cta.image} title={tx(page.cta.title)} text={tx(page.cta.text)} />
    </>
  )
}
