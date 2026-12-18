import { Handshake, Star, Users, ThumbsUp } from 'lucide-react'
import { TESTIMONIALS, PARTNERS } from '../data/content'
import { PAGES, tx } from '../data/pages'
import { SITE, whatsappLink } from '../data/site'
import { PageHero, SectionHeading, DemoNote, WhatsAppIcon, Img } from '../components/ui'
import { TestimonialCard, CtaBanner } from '../components/blocks'
import { useSeo } from '../lib/seo'

export default function Clients() {
  useSeo({ title: 'Our Clients — Testimonials & Partnerships', description: `What clients say about ${SITE.name}, and the partners we work with.` })
  const P = PAGES.clients
  const avg = TESTIMONIALS.length ? (TESTIMONIALS.reduce((a, t) => a + Number(t.rating || 0), 0) / TESTIMONIALS.length).toFixed(1) : '5.0'
  return (
    <>
      <PageHero eyebrow={tx(P.hero.eyebrow)} title={tx(P.hero.title)} subtitle={tx(P.hero.subtitle)} image={P.hero.image} />

      <section className="container-x py-14">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { I: Star, v: `${avg} / 5`, l: 'Average client rating*' },
            ...(P.stats || []).map((s, i) => ({ I: i ? ThumbsUp : Users, v: tx(s.value), l: tx(s.label) })),
          ].map(({ I, v, l }, i) => (
            <div key={i} className="flex items-center gap-4 rounded-2xl border border-ink-200 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><I className="h-6 w-6" /></span>
              <div><p className="text-2xl font-bold text-ink-900">{v}</p><p className="text-xs text-ink-500">{l}</p></div>
            </div>
          ))}
        </div>

        <div className="mt-14"><SectionHeading eyebrow="Testimonials" title="What our clients say" /></div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
        <DemoNote className="mt-6" />
        <div className="mt-8 rounded-2xl bg-ink-50 p-6 text-center">
          <p className="font-semibold text-ink-900">Worked with us? We'd love your feedback.</p>
          <a href={whatsappLink(`Hi ${SITE.name}, I'd like to share feedback about my project.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-4"><WhatsAppIcon className="h-4 w-4" /> Send feedback on WhatsApp</a>
        </div>
      </section>

      <section className="bg-ink-50/60 py-16">
        <div className="container-x">
          <SectionHeading center eyebrow={tx(P.partnersHeading.eyebrow)} title={tx(P.partnersHeading.title)} subtitle={tx(P.partnersHeading.subtitle)} />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PARTNERS.map((p, i) => {
              const name = typeof p === 'string' ? p : p.name
              const logo = typeof p === 'string' ? null : p.logo
              return (
                <div key={i} className="flex h-24 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 text-center text-sm font-semibold text-ink-500">
                  {logo ? <Img src={logo} alt={name} className="max-h-16 max-w-full object-contain" /> : <><Handshake className="h-5 w-5 shrink-0 text-brand-500" /> {name}</>}
                </div>
              )
            })}
          </div>
          {!PARTNERS.some((p) => p?.logo) && <p className="mt-4 text-center text-xs text-ink-400">Partner logos will appear here once added.</p>}
        </div>
      </section>

      <CtaBanner image={P.ctaImage} />
    </>
  )
}
