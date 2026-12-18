import { useRef, useState } from 'react'
import { CheckCircle2, Send, Loader2, AlertTriangle } from 'lucide-react'
import { SITE, whatsappLink } from '../data/site'
import { trackEvent } from '../lib/analytics'
import { WhatsAppIcon } from './ui'

const PHONE_RE = /^(\+92|0092|0)?3\d{9}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const LINK_RE = /(https?:\/\/|www\.)/i
const MIN_FILL_MS = 3000 // bots submit instantly
const THROTTLE_MS = 30000 // one submission per 30s per browser

export function validateLead(v, { requireEmail = false, fields = [], minMessage = 10 } = {}) {
  const e = {}
  if (!v.name.trim() || v.name.trim().length < 3) e.name = 'Please enter your full name (min 3 characters).'
  const phone = v.phone.replace(/[\s-]/g, '')
  if (!phone) e.phone = 'Phone number is required.'
  else if (!PHONE_RE.test(phone)) e.phone = 'Enter a valid Pakistani mobile number, e.g. 0300 1234567.'
  if (requireEmail && !v.email.trim()) e.email = 'Email is required.'
  else if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (minMessage && (!v.message.trim() || v.message.trim().length < minMessage)) e.message = `Please write a short message (min ${minMessage} characters).`
  else if (LINK_RE.test(v.message)) e.message = 'Please remove web links from your message.'
  for (const f of fields) if (!v[f]) e[f] = 'Please select an option.'
  return e
}

async function deliverLead(lead) {
  // Always keep a local copy (useful while testing).
  try {
    const all = JSON.parse(localStorage.getItem('is:leads') || '[]')
    all.push(lead)
    localStorage.setItem('is:leads', JSON.stringify(all.slice(-50)))
  } catch { /* ignore */ }

  if (!SITE.formEndpoint) {
    await new Promise((r) => setTimeout(r, 600))
    return
  }
  const res = await fetch(SITE.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`)
}

export function Field({ label, error, children, id, required, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink-900">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-[11px] text-ink-400">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}

/** Hidden field that only bots fill in. */
export function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
      </label>
    </div>
  )
}

/**
 * Shared lead form state: validation, spam protection (honeypot, minimum fill time,
 * throttle, link filter) and delivery to SITE.formEndpoint.
 */
export function useLeadForm(initial, opts = {}) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [hp, setHp] = useState('')
  const startedAt = useRef(Date.now())

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const inputProps = (k) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
    className: `input ${errors[k] ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`,
  })

  const submit = (extra = {}) => async (e) => {
    e.preventDefault()
    const errs = validateLead(values, opts)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    // --- spam protection ---
    if (hp) { setStatus('done'); return } // silently drop bots
    if (Date.now() - startedAt.current < MIN_FILL_MS) { setStatus('done'); return }
    const last = Number(localStorage.getItem('is:lastSubmit') || 0)
    if (Date.now() - last < THROTTLE_MS) {
      setErrors({ form: 'You just sent an inquiry. Please wait 30 seconds before sending another, or contact us on WhatsApp.' })
      return
    }

    setStatus('sending')
    try {
      await deliverLead({ ...values, ...extra, page: window.location.href, submittedAt: new Date().toISOString() })
      localStorage.setItem('is:lastSubmit', String(Date.now()))
      trackEvent('generate_lead', { form: extra.source || 'form' })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }
  const reset = () => {
    setValues(initial)
    setStatus('idle')
    startedAt.current = Date.now()
  }
  const honeypot = <Honeypot value={hp} onChange={(e) => setHp(e.target.value)} />
  return { values, errors, status, inputProps, submit, reset, honeypot }
}

export function FormAlerts({ errors, status }) {
  if (errors.form) return <p className="flex gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-800"><AlertTriangle className="h-4 w-4 shrink-0" />{errors.form}</p>
  if (status === 'error')
    return (
      <p className="flex gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Sorry, your message could not be sent. Please try again or contact us on WhatsApp / {SITE.phone}.
      </p>
    )
  return null
}

export function SubmitButton({ status, label = 'Send Inquiry', className = 'btn-navy w-full' }) {
  return (
    <button type="submit" disabled={status === 'sending'} className={`btn ${className}`}>
      {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      {status === 'sending' ? 'Sending…' : label}
    </button>
  )
}

export function SuccessMessage({ name, onReset, waText }) {
  return (
    <div className="fade-up rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
      <h4 className="mt-3 text-lg font-semibold text-ink-900">Thank you{name ? `, ${name.split(' ')[0]}` : ''}!</h4>
      <p className="mt-1 text-sm text-ink-600">Your request has been received. Our team will contact you shortly.</p>
      {!SITE.formEndpoint && <p className="mt-1 text-xs text-ink-400">(Test mode: connect a form endpoint in site settings to receive leads by email.)</p>}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {waText && (
          <a href={whatsappLink(waText)} onClick={() => trackEvent('whatsapp_click', { from: 'form_success' })} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp
          </a>
        )}
        <button onClick={onReset} className="btn btn-outline">Send another</button>
      </div>
    </div>
  )
}

/** Property inquiry form (property pages & real estate services). */
export default function InquiryForm({ property, service, compact = false }) {
  const defaultMsg = property
    ? `I'm interested in "${property.title}" (Ref: ${property.id}). Please share more details.`
    : service ? `I'd like help with ${service.toLowerCase()}.` : ''
  const f = useLeadForm({ name: '', phone: '', email: '', message: defaultMsg })
  const { values, errors, status, inputProps, submit, reset, honeypot } = f

  if (status === 'done') return <SuccessMessage name={values.name} onReset={reset} waText={`Hi, I'm ${values.name}. ${values.message}`} />

  return (
    <form noValidate onSubmit={submit({ propertyId: property?.id, service, source: property ? 'property-inquiry' : 'real-estate-inquiry' })} className="relative space-y-3.5">
      {honeypot}
      <Field label="Full name" id="f-name" error={errors.name} required>
        <input {...inputProps('name')} placeholder="e.g. Ali Khan" autoComplete="name" />
      </Field>
      <Field label="Mobile number" id="f-phone" error={errors.phone} required>
        <input {...inputProps('phone')} type="tel" placeholder="0300 1234567" autoComplete="tel" />
      </Field>
      {!compact && (
        <Field label="Email" id="f-email" error={errors.email}>
          <input {...inputProps('email')} type="email" placeholder="you@example.com" autoComplete="email" />
        </Field>
      )}
      <Field label="Message" id="f-message" error={errors.message} required>
        <textarea {...inputProps('message')} rows={4} />
      </Field>
      <FormAlerts errors={errors} status={status} />
      <SubmitButton status={status} />
    </form>
  )
}
