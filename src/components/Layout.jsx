import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, MapPin, Heart, Clock, ChevronDown, ChevronRight, HardHat } from 'lucide-react'
import { SITE, whatsappLink } from '../data/site'
import { CONSTRUCTION_SERVICES, REAL_ESTATE_SERVICES } from '../data/services'
import { PROJECT_SECTORS } from '../data/portfolio'
import { useFavorites } from '../context/FavoritesContext'
import { trackEvent } from '../lib/analytics'
import { WhatsAppIcon, BrandLogo } from './ui'

export const getNav = () => [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  {
    to: '/construction',
    label: 'Construction',
    children: [
      { to: '/construction', label: 'All construction services' },
      ...CONSTRUCTION_SERVICES.map((s) => ({ to: `/construction/${s.slug}`, label: s.title })),
    ],
  },
  {
    to: '/real-estate',
    label: 'Real Estate',
    children: [
      { to: '/real-estate', label: 'All real estate services' },
      ...REAL_ESTATE_SERVICES.map((s) => ({ to: `/real-estate/${s.slug}`, label: s.title })),
      { to: '/properties', label: 'Available Properties' },
    ],
  },
  { to: '/marketing', label: 'Marketing' },
  {
    to: '/projects',
    label: 'Our Projects',
    children: [
      { to: '/projects', label: 'All projects' },
      ...PROJECT_SECTORS.map((s) => ({ to: `/projects/${s.slug}`, label: s.label })),
    ],
  },
  { to: '/clients', label: 'Our Clients' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
]

export function Logo({ light = false }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <BrandLogo alt="" className="h-12 w-auto drop-shadow-sm" />
      <span className="leading-tight">
        <span className={`block whitespace-nowrap font-heading text-xl font-semibold ${light ? 'text-white' : 'text-ink-900'}`}>{SITE.name}</span>
      </span>
    </Link>
  )
}

function Dropdown({ item, pathname }) {
  const [open, setOpen] = useState(false)
  const timer = useRef()
  const active = pathname.startsWith(item.to) || (item.to === '/real-estate' && pathname.startsWith('/properties'))
  useEffect(() => setOpen(false), [pathname]) // eslint-disable-line react-hooks/set-state-in-effect
  return (
    <div
      className="relative"
      onMouseEnter={() => { clearTimeout(timer.current); setOpen(true) }}
      onMouseLeave={() => { timer.current = setTimeout(() => setOpen(false), 120) }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false) }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 whitespace-nowrap py-2 text-sm font-medium transition hover:text-ink-900 ${active ? 'text-ink-900' : 'text-ink-500'}`}
      >
        {item.label} <ChevronDown className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`} />
        {active && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-gold-500" />}
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2">
          <div className="overflow-hidden rounded-xl border border-ink-200 bg-white py-2 shadow-xl">
            {item.children.map((c) => (
              <NavLink
                key={c.to + c.label}
                to={c.to}
                end
                className={({ isActive }) => `block px-4 py-2 text-sm transition hover:bg-ink-50 ${isActive ? 'font-semibold text-ink-900' : 'text-ink-600'}`}
              >
                {c.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { ids } = useFavorites()
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false) // eslint-disable-line react-hooks/set-state-in-effect
  }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkCls = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-sm font-medium transition hover:text-ink-900 ${
      isActive ? 'text-ink-900 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-gold-500' : 'text-ink-500'
    }`

  return (
    <>
      <div className="bg-brand-800 text-[11px] text-brand-100 sm:text-xs">
        <div className="container-x flex items-center justify-between gap-4 py-2">
          <p className="flex min-w-0 items-center gap-1.5 truncate">
            <HardHat className="h-3.5 w-3.5 shrink-0 text-gold-400" />
            <span className="truncate">{SITE.yearsExperience}+ years building homes & property opportunities in Islamabad & Rawalpindi</span>
          </p>
          <div className="hidden shrink-0 items-center gap-5 md:flex">
            <a href={SITE.phoneHref} className="flex items-center gap-1.5 hover:text-gold-400"><Phone className="h-3.5 w-3.5" /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 hover:text-gold-400"><Mail className="h-3.5 w-3.5" /> {SITE.email}</a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition ${scrolled ? 'border-ink-200 shadow-sm' : 'border-transparent'}`}>
        <div className="container-x flex items-center justify-between gap-6 py-3 2xl:max-w-[88rem]">
          <Logo />
          <nav className="hidden min-w-0 items-center gap-5 xl:flex 2xl:gap-6" aria-label="Main">
            {getNav().map((n) =>
              n.children ? (
                <Dropdown key={n.to} item={n} pathname={pathname} />
              ) : (
                <NavLink key={n.to} to={n.to} end={n.end} className={linkCls}>{n.label}</NavLink>
              )
            )}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/properties?favorites=1"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-900 hover:border-brand-500 sm:flex"
              aria-label={`Saved properties (${ids.length})`}
            >
              <Heart className="h-4.5 w-4.5" />
              {ids.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-ink-900">{ids.length}</span>
              )}
            </Link>
            <Link to="/contact?type=quote" className="btn btn-green hidden whitespace-nowrap px-4 py-2.5 sm:inline-flex xl:hidden 2xl:inline-flex">Get a Quote</Link>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-900 xl:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="max-h-[calc(100vh-120px)] overflow-y-auto border-t border-ink-100 bg-white xl:hidden" aria-label="Mobile">
            <div className="container-x flex flex-col py-3">
              {getNav().map((n) =>
                n.children ? (
                  <div key={n.to}>
                    <button
                      onClick={() => setExpanded(expanded === n.to ? null : n.to)}
                      aria-expanded={expanded === n.to}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-ink-700"
                    >
                      {n.label} <ChevronDown className={`h-4 w-4 text-ink-400 transition ${expanded === n.to ? 'rotate-180' : ''}`} />
                    </button>
                    {expanded === n.to && (
                      <div className="mb-2 ml-3 border-l-2 border-brand-200 pl-3">
                        {n.children.map((c) => (
                          <NavLink key={c.to + c.label} to={c.to} end className={({ isActive }) => `block rounded-md px-3 py-2 text-sm ${isActive ? 'bg-ink-50 font-semibold text-ink-900' : 'text-ink-600'}`}>
                            {c.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium ${isActive ? 'bg-ink-50 text-ink-900' : 'text-ink-700'}`}>
                    {n.label} <ChevronRight className="h-4 w-4 text-ink-300" />
                  </NavLink>
                )
              )}
              <Link to="/contact?type=quote" className="btn btn-green mt-3">Get a Construction Quote</Link>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}

function Footer() {
  const col = 'text-sm font-semibold uppercase tracking-wider text-white'
  return (
    <footer className="bg-brand-800 text-brand-100">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-200">
            {SITE.name} is a construction, real estate and property marketing company serving Islamabad, Rawalpindi and
            surrounding housing societies for over {SITE.yearsExperience} years.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            {Object.entries(SITE.social).map(([k, href]) => (
              <a key={k} href={href} className="rounded-full border border-white/15 px-3 py-1.5 capitalize hover:border-gold-400 hover:text-gold-400">{k}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 className={col}>Construction</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {CONSTRUCTION_SERVICES.map((s) => <li key={s.slug}><Link to={`/construction/${s.slug}`} className="hover:text-gold-400">{s.title}</Link></li>)}
          </ul>
          <h4 className={`${col} mt-6`}>Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[['/about', 'About Us'], ['/projects', 'Our Projects'], ['/clients', 'Our Clients'], ['/blog', 'Blog']].map(([to, l]) => <li key={to}><Link to={to} className="hover:text-gold-400">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className={col}>Real Estate</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {REAL_ESTATE_SERVICES.map((s) => <li key={s.slug}><Link to={`/real-estate/${s.slug}`} className="hover:text-gold-400">{s.title}</Link></li>)}
            <li><Link to="/properties" className="hover:text-gold-400">Available Properties</Link></li>
            <li><Link to="/marketing" className="hover:text-gold-400">Property Marketing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className={col}>Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 shrink-0 text-gold-400" />{SITE.address}</li>
            <li className="flex gap-2.5"><Phone className="h-4 w-4 shrink-0 text-gold-400" /><a href={SITE.phoneHref} className="hover:text-gold-400">{SITE.phone}</a></li>
            <li className="flex gap-2.5"><Mail className="h-4 w-4 shrink-0 text-gold-400" /><a href={`mailto:${SITE.email}`} className="break-all hover:text-gold-400">{SITE.email}</a></li>
            <li className="flex gap-2.5"><Clock className="h-4 w-4 shrink-0 text-gold-400" /><span>{SITE.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-brand-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          {SITE.showSampleNotice && <p className="max-w-xl sm:text-right">{SITE.sampleNotice}</p>}
        </div>
      </div>
    </footer>
  )
}

function WhatsAppFab() {
  const { pathname } = useLocation()
  const onDetails = /^\/properties\/[^/]+/.test(pathname)
  return (
    <a
      href={whatsappLink(`Assalam o Alaikum ${SITE.name}, I'd like to discuss a construction / property requirement.`)}
      onClick={() => trackEvent('whatsapp_click', { from: 'floating_button', page: pathname })}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-5 right-5 z-50 ${onDetails ? 'max-lg:hidden' : ''} flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:scale-105`}
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
