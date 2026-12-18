import { useSearchParams } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Navigation, HardHat, Home as HomeIcon, MessageSquare } from 'lucide-react'
import { SITE, whatsappLink } from '../data/site'
import { PAGES, tx } from '../data/pages'
import { PageHero, WhatsAppIcon } from '../components/ui'
import { Field, useLeadForm, SuccessMessage, FormAlerts, SubmitButton } from '../components/InquiryForm'
import QuoteForm from '../components/QuoteForm'
import InquiryForm from '../components/InquiryForm'
import { trackEvent } from '../lib/analytics'
import { useSeo } from '../lib/seo'

const SUBJECTS = ['Construction', 'Renovation', 'Buying property', 'Selling property', 'Property consultation', 'Marketing', 'Other']

function GeneralForm() {
  const { values, errors, status, inputProps, submit, reset, honeypot } = useLeadForm(
    { name: '', phone: '', email: '', subject: '', message: '' },
    { fields: ['subject'] }
  )
  if (status === 'done') return <SuccessMessage name={values.name} onReset={reset} waText={`Hi, I'm ${values.name}. ${values.subject}: ${values.message}`} />
  return (
    <form noValidate onSubmit={submit({ source: 'contact-general' })} className="relative grid gap-4 sm:grid-cols-2">
      {honeypot}
      <Field label="Full name" id="f-name" error={errors.name} required><input {...inputProps('name')} placeholder="e.g. Ali Khan" autoComplete="name" /></Field>
      <Field label="Mobile / WhatsApp" id="f-phone" error={errors.phone} required><input {...inputProps('phone')} type="tel" placeholder="0300 1234567" autoComplete="tel" /></Field>
      <Field label="Email" id="f-email" error={errors.email}><input {...inputProps('email')} type="email" placeholder="you@example.com" autoComplete="email" /></Field>
      <Field label="Subject" id="f-subject" error={errors.subject} required>
        <select {...inputProps('subject')}><option value="">Select…</option>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Message" id="f-message" error={errors.message} required><textarea {...inputProps('message')} rows={5} placeholder="How can we help you?" /></Field>
      </div>
      <div className="space-y-3 sm:col-span-2">
        <FormAlerts errors={errors} status={status} />
        <SubmitButton status={status} label="Send Message" className="btn-green w-full sm:w-auto" />
      </div>
    </form>
  )
}

const TABS = [
  { key: 'general', label: 'General inquiry', icon: MessageSquare },
  { key: 'quote', label: 'Construction quote', icon: HardHat },
  { key: 'property', label: 'Property inquiry', icon: HomeIcon },
]

export default function Contact() {
  useSeo({ title: 'Contact Us', description: `Contact ${SITE.name} for construction quotes, property inquiries and consultation. Call, WhatsApp or visit our office.` })
  const [sp, setSp] = useSearchParams()
  const tab = TABS.some((t) => t.key === sp.get('type')) ? sp.get('type') : 'general'

  const contacts = [
    { I: Phone, l: 'Phone', v: SITE.phone, href: SITE.phoneHref },
    { I: WhatsAppIcon, l: 'WhatsApp', v: SITE.phone, href: whatsappLink(`Assalam o Alaikum ${SITE.name}, I have an inquiry.`), ext: true },
    { I: Mail, l: 'Email', v: SITE.email, href: `mailto:${SITE.email}` },
    { I: MapPin, l: 'Office', v: SITE.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`, ext: true },
  ]

  return (
    <>
      <PageHero eyebrow={tx(PAGES.contact.hero.eyebrow)} title={tx(PAGES.contact.hero.title)} subtitle={tx(PAGES.contact.hero.subtitle)} image={PAGES.contact.hero.image} />

      <section className="container-x -mt-10 relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contacts.map(({ I, l, v, href, ext }) => (
          <a key={l} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            onClick={() => l === 'WhatsApp' && trackEvent('whatsapp_click', { from: 'contact_card' })}
            className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-lg shadow-ink-900/5 ring-1 ring-ink-200 transition hover:ring-brand-500">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${l === 'WhatsApp' ? 'bg-[#25D366] text-white' : 'bg-brand-700 text-gold-400'}`}><I className="h-5 w-5" /></span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink-500">{l}</span>
              <span className="mt-0.5 block break-words text-sm font-semibold text-ink-900">{v}</span>
            </span>
          </a>
        ))}
      </section>

      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_380px]">
        <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap gap-2 border-b border-ink-100 pb-5" role="tablist">
            {TABS.map(({ key, label, icon: I }) => (
              <button key={key} role="tab" aria-selected={tab === key} onClick={() => setSp(key === 'general' ? {} : { type: key }, { replace: true })}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${tab === key ? 'bg-brand-700 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'}`}>
                <I className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
          <div className="pt-6">
            {tab === 'general' && <GeneralForm />}
            {tab === 'quote' && <QuoteForm />}
            {tab === 'property' && <InquiryForm service="Property buying / selling" />}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl bg-brand-700 p-6 text-brand-100">
            <h2 className="flex items-center gap-2 font-heading text-xl font-semibold text-white"><Clock className="h-5 w-5 text-gold-400" /> Business hours</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SITE.hours.map((h) => <li key={h.days} className="flex justify-between gap-4 border-b border-white/10 pb-2"><span>{h.days}</span><span className="font-semibold text-white">{h.time}</span></li>)}
            </ul>
            <a href={whatsappLink(`Assalam o Alaikum ${SITE.name}, I'd like to book a consultation.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-6 w-full">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us anytime
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-ink-200">
            <iframe
              title={`${SITE.name} office location`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=14&output=embed`}
              className="aspect-[4/3] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white p-3 text-sm font-semibold text-ink-900 hover:text-brand-600">
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
        </aside>
      </section>
    </>
  )
}
