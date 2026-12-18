import { Field, useLeadForm, SuccessMessage, FormAlerts, SubmitButton } from './InquiryForm'
import { CONSTRUCTION_SERVICES } from '../data/services'
import { SITE } from '../data/site'

const PLOT_SIZES = ['3 Marla', '5 Marla', '7 Marla', '8 Marla', '10 Marla', '12 Marla', '1 Kanal', '2 Kanal', 'Commercial plot', 'Other']
const BUDGETS = ['Under PKR 50 Lakh', 'PKR 50 Lakh – 1 Crore', 'PKR 1 – 2 Crore', 'PKR 2 – 5 Crore', 'PKR 5 Crore +', 'Not sure yet']
const TIMELINES = ['Immediately', 'Within 3 months', '3 – 6 months', 'Just exploring']

/** Construction quotation request form. */
export default function QuoteForm({ service, columns = 2 }) {
  const f = useLeadForm(
    { name: '', phone: '', email: '', service: service || '', plotSize: '', location: '', floors: '', budget: '', timeline: '', message: '' },
    { fields: ['service', 'plotSize'], minMessage: 0 }
  )
  const { values, errors, status, inputProps, submit, reset, honeypot } = f

  if (status === 'done') {
    return (
      <SuccessMessage
        name={values.name}
        onReset={reset}
        waText={`Hi ${SITE.name}, I'm ${values.name}. I need a quote for ${values.service} on a ${values.plotSize} plot${values.location ? ` in ${values.location}` : ''}. ${values.message}`}
      />
    )
  }

  const grid = columns === 2 ? 'sm:grid-cols-2' : ''
  return (
    <form noValidate onSubmit={submit({ source: 'construction-quote' })} className={`relative grid gap-4 ${grid}`}>
      {honeypot}
      <Field label="Full name" id="f-name" error={errors.name} required>
        <input {...inputProps('name')} placeholder="e.g. Ali Khan" autoComplete="name" />
      </Field>
      <Field label="Mobile / WhatsApp" id="f-phone" error={errors.phone} required>
        <input {...inputProps('phone')} type="tel" placeholder="0300 1234567" autoComplete="tel" />
      </Field>
      <Field label="Service required" id="f-service" error={errors.service} required>
        <select {...inputProps('service')}>
          <option value="">Select service…</option>
          {CONSTRUCTION_SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
        </select>
      </Field>
      <Field label="Plot size" id="f-plotSize" error={errors.plotSize} required>
        <select {...inputProps('plotSize')}>
          <option value="">Select size…</option>
          {PLOT_SIZES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Plot location" id="f-location">
        <input {...inputProps('location')} placeholder="e.g. Bahria Town Phase 8" />
      </Field>
      <Field label="Number of floors" id="f-floors">
        <select {...inputProps('floors')}>
          <option value="">Select…</option>
          {['Single storey', 'Double storey', 'Double storey + basement', 'Triple storey', 'Commercial (G+)'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Estimated budget" id="f-budget">
        <select {...inputProps('budget')}>
          <option value="">Select…</option>
          {BUDGETS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="When do you want to start?" id="f-timeline">
        <select {...inputProps('timeline')}>
          <option value="">Select…</option>
          {TIMELINES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <div className={columns === 2 ? 'sm:col-span-2' : ''}>
        <Field label="Email (optional)" id="f-email" error={errors.email}>
          <input {...inputProps('email')} type="email" placeholder="you@example.com" autoComplete="email" />
        </Field>
      </div>
      <div className={columns === 2 ? 'sm:col-span-2' : ''}>
        <Field label="Project details (optional)" id="f-message" error={errors.message} hint="Covered area, material + labour or labour only, drawings available, etc.">
          <textarea {...inputProps('message')} rows={3} />
        </Field>
      </div>
      <div className={`space-y-3 ${columns === 2 ? 'sm:col-span-2' : ''}`}>
        <FormAlerts errors={errors} status={status} />
        <SubmitButton status={status} label="Request Free Quote" className="btn-green w-full" />
        <p className="text-center text-[11px] text-ink-400">Free site visit & estimate · No obligation</p>
      </div>
    </form>
  )
}
