import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../data/site'
import { resolveSrc } from './cms'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

/** Per-page <title>, description, Open Graph tags and canonical URL. */
export function useSeo({ title, description, image, path }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = title ? `${title} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline}`
    document.title = full
    const desc =
      description ||
      `${SITE.name} — trusted construction, real estate and property marketing company in Islamabad & Rawalpindi.`
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:type', 'website')
    if (image && !image.startsWith('data:')) {
      const src = resolveSrc(image)
      setMeta('property', 'og:image', src.startsWith('/') ? `${SITE.domain}${src}` : src)
    }
    const p = path ?? pathname
    setCanonical(`${SITE.domain}${p}`)
  }, [title, description, image, path, pathname])
}
