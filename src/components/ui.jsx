import defaultLogo from '../assets/logo.png'
import { useState } from 'react'
import {
  Home as HomeIcon, Info, Building2, BrickWall, Hammer, KeyRound, Tag, MessagesSquare, Handshake, Megaphone,
  MonitorSmartphone, ListChecks, Target, ChartLine, Camera, ShieldCheck, Award, Clock, Users, Circle,
  HardHat, Wallet, FileCheck2, BadgeCheck, MapPin, Ruler, ClipboardCheck, Star, ThumbsUp, Wrench, PaintRoller,
  Truck, Landmark, Calculator, FileText, Briefcase, Sun, Leaf, Phone, Heart, Sparkles, Layers, Warehouse, Store,
} from 'lucide-react'

const Icons = {
  Home: HomeIcon, Building2, BrickWall, Hammer, KeyRound, Tag, MessagesSquare, Handshake, Megaphone,
  MonitorSmartphone, ListChecks, Target, LineChart: ChartLine, Camera, ShieldCheck, Award, Clock, Users, Circle,
  HardHat, Wallet, FileCheck2, BadgeCheck, MapPin, Ruler, ClipboardCheck, Star, ThumbsUp, Wrench, PaintRoller,
  Truck, Landmark, Calculator, FileText, Briefcase, Sun, Leaf, Phone, Heart, Sparkles, Layers, Warehouse, Store,
}
/** Icon names that can be chosen in the admin portal. */
export const ICON_NAMES = Object.keys(Icons).filter((n) => n !== 'Circle')
import { SITE } from '../data/site'
import { resolveSrc } from '../lib/cms'

/** Image with graceful fallback if the remote photo fails to load. */
export function Img({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(null)
  if (failed === src || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-brand-800 to-brand-600 text-gold-400 ${className}`}
      >
        <HomeIcon className="h-10 w-10 opacity-70" />
      </div>
    )
  }
  return <img src={resolveSrc(src)} alt={alt} loading="lazy" onError={() => setFailed(src)} className={className} {...rest} />
}

export function SectionHeading({ eyebrow, title, subtitle, center = false, light = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-2 font-heading text-3xl font-semibold sm:text-4xl ${light ? 'text-white' : ''}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-base ${light ? 'text-brand-100' : 'text-ink-500'}`}>{subtitle}</p>}
    </div>
  )
}

/** Lucide icon by name (used by data files). */
export function Icon({ name, className = 'h-5 w-5' }) {
  const C = Icons[name] || Icons.Circle
  return <C className={className} />
}

/** Initials avatar used until real team photos are added. */
export function Avatar({ name, photo, className = 'h-16 w-16 text-lg' }) {
  if (photo) return <Img src={photo} alt={name} className={`rounded-full object-cover ${className}`} />
  const initials = name.includes('to be added') ? 'I&S' : name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-brand-700 font-heading font-semibold text-gold-400 ${className}`} aria-hidden="true">
      {initials}
    </span>
  )
}

/** Notice shown while sample content is in use (toggle with SITE.showSampleNotice). */
export function DemoNote({ className = '' }) {
  if (!SITE.showSampleNotice) return null
  return (
    <p className={`flex items-start gap-2 rounded-lg border border-gold-200 bg-gold-50 px-3 py-2 text-xs text-gold-700 ${className}`}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>{SITE.sampleNotice}</span>
    </p>
  )
}

export function PageHero({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative overflow-hidden bg-brand-700">
      {image && <Img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 to-brand-800/60" />
      <div className="container-x relative py-16 sm:py-20">
        <p className="eyebrow text-gold-400">{eyebrow}</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-brand-100">{subtitle}</p>}
      </div>
    </section>
  )
}

/** Small WhatsApp glyph (Lucide has no brand icons). */
export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.3l5.7-1.5a11.3 11.3 0 0 0 5.74 1.47h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  )
}

/** Company logo — uses Site settings → Logo, or the standard logo. */
export function BrandLogo({ className = 'h-12 w-auto', alt }) {
  return <Img src={SITE.logo || defaultLogo} alt={alt ?? `${SITE.name} logo`} loading="eager" className={`shrink-0 object-contain ${className}`} />
}
