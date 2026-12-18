import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../data/site'

let loaded = false

function load() {
  if (loaded || !SITE.gaId || window.location.protocol === 'file:') return false
  loaded = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) } // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date())
  window.gtag('config', SITE.gaId, { send_page_view: false })
  return true
}

/** Sends a GA4 page_view on every route change (only when SITE.gaId is set). */
export function useAnalytics() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    load()
    if (window.gtag && SITE.gaId) {
      window.gtag('event', 'page_view', { page_path: pathname + search, page_title: document.title })
    }
  }, [pathname, search])
}

/** Track conversions such as form submits and WhatsApp clicks. */
export function trackEvent(name, params = {}) {
  if (window.gtag && SITE.gaId) window.gtag('event', name, params)
}
