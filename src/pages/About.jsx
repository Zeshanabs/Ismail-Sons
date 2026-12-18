import { Link } from 'react-router-dom'
import { Target, Eye, BadgeCheck, HardHat, Building2, Megaphone, FileBadge } from 'lucide-react'
import { SITE } from '../data/site'
import { TEAM, VALUES, MILESTONES } from '../data/content'
import { PAGES, tx } from '../data/pages'
import { Img, PageHero, SectionHeading, Icon, Avatar } from '../components/ui'
import { ServiceAreas, CtaBanner } from '../components/blocks'
import { useSeo } from '../lib/seo'

export default function About() {
  useSeo({
    title: 'About Us',
    description: `Learn about ${SITE.name}: ${SITE.yearsExperience}+ years of construction, real estate and property marketing in Islamabad and Rawalpindi.`,
  })
  const P = PAGES.about
  return (
    <>
      <PageHero eyebrow={tx(P.hero.eyebrow)} title={tx(P.hero.title)} subtitle={tx(P.hero.subtitle)} image={P.hero.image} />

      {/* Introduction & history */}
      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={tx(P.intro.eyebrow)} title={tx(P.intro.title)} />
          <div className="mt-5 space-y-4 leading-relaxed text-ink-600">
            {(P.intro.paragraphs || []).map((para, i) => <p key={i}>{tx(para)}</p>)}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[[HardHat, 'Construction'], [Building2, 'Real Estate'], [Megaphone, 'Marketing']].map(([I, t]) => (
              <div key={t} className="flex items-center gap-3 rounded-xl border border-ink-200 p-4">
                <I className="h-6 w-6 text-brand-500" /><span className="text-sm font-semibold text-ink-900">{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {(P.intro.images || []).slice(0, 2).map((src, i) => (
            <Img key={i} src={src} alt={`${SITE.name} photo ${i + 1}`} className={`aspect-[3/4] w-full rounded-2xl object-cover ${i === 1 ? 'mt-10' : ''}`} />
          ))}
        </div>
      </section>

      {/* Experience strip */}
      <section className="bg-brand-800 py-14">
        <div className="container-x grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {(P.stats || []).map(({ value, label }, i) => (
            <div key={i}>
              <p className="font-heading text-4xl font-semibold text-gold-400">{tx(value)}</p>
              <p className="mt-1 text-sm text-brand-200">{tx(label)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, vision, values */}
      <section className="container-x py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-700 p-8 text-white">
            <Target className="h-8 w-8 text-gold-400" />
            <h2 className="mt-4 font-heading text-2xl font-semibold text-white">Our Mission</h2>
            <p className="mt-2 text-brand-100">{tx(P.mission)}</p>
          </div>
          <div className="rounded-2xl bg-brand-50 p-8 ring-1 ring-brand-200">
            <Eye className="h-8 w-8 text-brand-600" />
            <h2 className="mt-4 font-heading text-2xl font-semibold">Our Vision</h2>
            <p className="mt-2 text-ink-600">{tx(P.vision)}</p>
          </div>
        </div>
        <h2 className="mt-16 text-center font-heading text-3xl font-semibold">Our values</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <div key={i} className="rounded-2xl border border-ink-200 p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-ink-50 text-ink-800"><Icon name={v.icon} className="h-6 w-6" /></span>
              <h3 className="mt-4 font-semibold">{v.t}</h3>
              <p className="mt-1 text-sm text-ink-500">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* History timeline */}
      <section className="bg-ink-50/60 py-16">
        <div className="container-x">
          <SectionHeading center eyebrow="Company history" title="Our journey" />
          <ol className="relative mx-auto mt-10 max-w-2xl border-l-2 border-brand-300 pl-8">
            {MILESTONES.map((m, i) => (
              <li key={i} className="relative mb-8 last:mb-0">
                <span className="absolute -left-[41px] top-0.5 h-4 w-4 rounded-full border-4 border-white bg-brand-600 ring-2 ring-brand-200" />
                <p className="font-heading text-xl font-semibold text-ink-900">{m.year}</p>
                <p className="mt-1 text-sm text-ink-600">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="container-x py-16">
        <SectionHeading center eyebrow={tx(P.teamHeading.eyebrow)} title={tx(P.teamHeading.title)} subtitle={tx(P.teamHeading.subtitle)} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <div key={i} className="rounded-2xl border border-ink-200 bg-white p-6 text-center shadow-sm">
              <Avatar name={m.name} photo={m.photo} className="mx-auto h-24 w-24 text-2xl" />
              <h3 className="mt-4 text-lg font-semibold">{m.name}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{m.role}</p>
              <p className="mt-2 text-sm text-ink-500">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials + areas */}
      <section className="bg-ink-50/60 py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Registration" title="Registration & credentials" />
            <ul className="mt-6 divide-y divide-ink-200 rounded-2xl border border-ink-200 bg-white">
              {SITE.credentials.map((c, i) => (
                <li key={i} className="flex items-start gap-3 p-4">
                  <FileBadge className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{c.label}</p>
                    <p className="text-sm text-ink-500">{c.value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-500"><BadgeCheck className="h-4 w-4 text-emerald-600" /> Copies of registrations are available on request.</p>
          </div>
          <div>
            <SectionHeading eyebrow="Areas of operation" title="Where we operate" />
            <div className="mt-6"><ServiceAreas /></div>
            <Link to="/contact" className="btn btn-navy mt-8">Contact our office</Link>
          </div>
        </div>
      </section>

      <CtaBanner image={P.ctaImage} />
    </>
  )
}
