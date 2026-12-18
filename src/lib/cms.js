// Content store behind the admin portal.
//
// The site's default content lives in src/data/*.js. Changes made in the admin portal are saved to
// src/data/cms.json (when the admin runs on the local dev server) and applied on top of those
// defaults when the site starts. The data modules are updated in place, so every page that imports
// them shows the edited content.
import { SITE } from '../data/site.js'
import { PAGES } from '../data/pages.js'
import { CONSTRUCTION_SERVICES, REAL_ESTATE_SERVICES, MARKETING_SERVICES, MARKETING_PROCESS } from '../data/services.js'
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from '../data/portfolio.js'
import { PROPERTIES, AGENTS, CITIES, TYPES, refreshLocations } from '../data/properties.js'
import { POSTS } from '../data/blog.js'
import { TESTIMONIALS, PARTNERS, TEAM, VALUES, MILESTONES } from '../data/content.js'
import saved from '../data/cms.json'

/** Admin portal settings. The default password is "admin123": change it in Admin → Password. */
export const ADMIN = {
  passwordHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
}
export const DEFAULT_PASSWORD_HASH = ADMIN.passwordHash

/** Every editable collection, keyed by the name used in cms.json. */
export const STORE = {
  site: SITE,
  pages: PAGES,
  constructionServices: CONSTRUCTION_SERVICES,
  realEstateServices: REAL_ESTATE_SERVICES,
  marketingServices: MARKETING_SERVICES,
  marketingProcess: MARKETING_PROCESS,
  portfolio: PORTFOLIO,
  portfolioCategories: PORTFOLIO_CATEGORIES,
  properties: PROPERTIES,
  propertyCities: CITIES,
  propertyTypes: TYPES,
  desks: AGENTS,
  posts: POSTS,
  testimonials: TESTIMONIALS,
  partners: PARTNERS,
  team: TEAM,
  values: VALUES,
  milestones: MILESTONES,
  admin: ADMIN,
}

const clone = (v) => JSON.parse(JSON.stringify(v))

/** Built-in content before any admin edits (used by "Reset to default"). */
export const DEFAULTS = clone(STORE)

const DRAFT_KEY = 'is:cms'

/** Recursively merges saved objects over defaults so new default fields still appear. */
function merge(base, over) {
  if (Array.isArray(over) || over === null || typeof over !== 'object') return over
  if (base === null || typeof base !== 'object' || Array.isArray(base)) return over
  const out = { ...base }
  for (const k of Object.keys(over)) out[k] = merge(base[k], over[k])
  return out
}

/** Writes content into the live data modules (in place, so existing imports see it). */
export function applyContent(data) {
  for (const key of Object.keys(STORE)) {
    const target = STORE[key]
    const value = data?.[key] === undefined ? DEFAULTS[key] : merge(DEFAULTS[key], data[key])
    if (Array.isArray(target)) {
      target.splice(0, target.length, ...clone(value))
    } else {
      for (const k of Object.keys(target)) delete target[k]
      Object.assign(target, clone(value))
    }
  }
  refreshLocations()
}

/** Current live content as a plain object (what the admin edits). */
export function snapshot() {
  return clone(STORE)
}

/** Only the parts that differ from the defaults (what gets saved). */
export function diffFromDefaults(content) {
  const out = {}
  for (const key of Object.keys(STORE)) {
    if (JSON.stringify(content[key]) !== JSON.stringify(DEFAULTS[key])) out[key] = content[key]
  }
  return out
}

// ---------------------------------------------------------------------------------------------
// Saving: on the local dev server the admin writes src/data/cms.json; anywhere else it can only
// keep a draft in this browser and offer the file for download.
// ---------------------------------------------------------------------------------------------
let mode = 'browser'
export const getMode = () => mode

export function readDraft() {
  try {
    const d = localStorage.getItem(DRAFT_KEY)
    return d ? JSON.parse(d) : null
  } catch {
    return null
  }
}

/** Called once before the site renders. */
export async function initCms() {
  let data = saved
  if (import.meta.env.DEV) {
    try {
      const res = await fetch('/__cms/content', { cache: 'no-store' })
      if (res.ok) {
        data = await res.json()
        mode = 'file'
      }
    } catch { /* not running on the dev server */ }
  }
  const draft = mode === 'browser' ? readDraft() : null
  applyContent(draft || data)
}

export async function saveContent(content) {
  const data = diffFromDefaults(content)
  if (mode === 'file') {
    const res = await fetch('/__cms/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error(`Save failed (${res.status})`)
    localStorage.removeItem(DRAFT_KEY)
  } else {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data))
  }
  applyContent(data)
  return data
}

export function discardDraft() {
  localStorage.removeItem(DRAFT_KEY)
  applyContent(saved)
}

/** Uploads an image. Returns a path ("uploads/…") on the dev server, or a data URL elsewhere. */
export async function uploadImage(file) {
  const dataUrl = await shrinkImage(file)
  if (mode === 'file') {
    const res = await fetch('/__cms/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: file.name, dataUrl }),
    })
    if (!res.ok) throw new Error(`Upload failed (${res.status})`)
    return (await res.json()).path
  }
  return dataUrl
}

/** Resizes large photos (max 1920px, JPEG) so pages stay fast. */
function shrinkImage(file, max = 1920) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the file'))
    reader.onload = () => {
      const src = reader.result
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') return resolve(src)
      const img = new Image()
      img.onerror = () => reject(new Error('That file is not an image'))
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        if (scale === 1 && file.size < 400 * 1024) return resolve(src)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#fff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      img.src = src
    }
    reader.readAsDataURL(file)
  })
}

/** Turns a stored image value into a usable src (uploaded files live in /uploads). */
export function resolveSrc(src) {
  if (!src || typeof src !== 'string') return src
  if (src.startsWith('uploads/') || src.startsWith('projects/')) return window.location.protocol === 'file:' ? src : `/${src}`
  return src
}

export async function hashPassword(pw) {
  if (window.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw))
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
  }
  // Fallback for very old browsers / insecure contexts
  let h = 0
  for (const c of pw) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0
  return `weak-${h}`
}
