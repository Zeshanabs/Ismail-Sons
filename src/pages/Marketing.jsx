import { MARKETING_SERVICES, MARKETING_PROCESS } from '../data/services'
import { PAGES, tx } from '../data/pages'
import { SITE } from '../data/site'
import { Img, PageHero, SectionHeading, Icon } from '../components/ui'
import { ProcessSteps, CheckList } from '../components/blocks'
import InquiryForm from '../components/InquiryForm'
import { useSeo } from '../lib/seo'

export default function Marketing() {
  useSeo({
    title: 'Real Estate Marketing — Promotion, Digital Ads & Lead Generation',
    description: `Property promotion, digital marketing, listing campaigns, lead generation and photography for property owners and developers by ${SITE.name}.`,
    image: PAGES.marketing.hero.image,
  })
  const P = PAGES.marketing
  const imgs = P.strategy.images || []
  return (
    <>
      <PageHero eyebrow={tx(P.hero.eyebrow)} title={tx(P.hero.title)} subtitle={tx(P.hero.subtitle)} image={P.hero.image} />

      <section className="container-x py-16">
        <SectionHeading center eyebrow={tx(P.servicesHeading.eyebrow)} title={tx(P.servicesHeading.title)} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MARKETING_SERVICES.map((m, i) => (
            <div key={i} className="group rounded-2xl border border-ink-200 bg-white p-7 transition hover:border-brand-500 hover:shadow-xl hover:shadow-ink-900/5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-700 text-gold-400 transition group-hover:bg-gold-500 group-hover:text-ink-900"><Icon name={m.icon} className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink-50/60 py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            {imgs.slice(0, 3).map((src, i) => (
              <Img key={i} src={src} alt={['Property photography', 'Drone videography', 'Digital campaign'][i]} className={`w-full rounded-2xl object-cover ${i === 2 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}`} />
            ))}
          </div>
          <div>
            <SectionHeading eyebrow={tx(P.strategy.eyebrow)} title={tx(P.strategy.title)} subtitle={tx(P.strategy.subtitle)} />
            <div className="mt-6">
              <CheckList cols={1} items={(P.strategy.points || []).map(tx)} />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <SectionHeading center eyebrow={tx(P.processHeading.eyebrow)} title={tx(P.processHeading.title)} />
        <div className="mt-10"><ProcessSteps steps={MARKETING_PROCESS} /></div>
      </section>

      <section className="bg-brand-800 py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr]">
          <SectionHeading light eyebrow={tx(P.form.eyebrow)} title={tx(P.form.title)} subtitle={tx(P.form.subtitle)} />
          <div className="rounded-2xl bg-white p-6 sm:p-8"><InquiryForm service="Real estate marketing" /></div>
        </div>
      </section>
    </>
  )
}
