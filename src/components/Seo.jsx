import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildHead, resolveSiteUrl } from '../../seo.config.js'

const SITE_URL = resolveSiteUrl(import.meta.env.VITE_SITE_URL)
const GSC_CODE = String(import.meta.env.VITE_GSC_VERIFICATION_CODE || '').trim()

function upsertMeta(attribute, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href, hreflang) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(graph) {
  const id = 'seo-jsonld'
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

/**
 * Applique les métadonnées de la route courante (navigation interne).
 * Le rendu statique utilise la même configuration via seo.config.js.
 */
export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const head = buildHead(pathname, SITE_URL)

    document.title = head.title
    document.documentElement.lang = 'fr'

    upsertMeta('name', 'description', head.description)
    upsertMeta('name', 'robots', head.robots)
    if (GSC_CODE) upsertMeta('name', 'google-site-verification', GSC_CODE)
    upsertLink('canonical', head.canonical)
    upsertLink('alternate', head.canonical, 'fr')
    upsertLink('alternate', head.canonical, 'x-default')

    upsertMeta('property', 'og:type', head.type)
    upsertMeta('property', 'og:site_name', head.siteName)
    upsertMeta('property', 'og:locale', head.locale)
    upsertMeta('property', 'og:title', head.title)
    upsertMeta('property', 'og:description', head.description)
    upsertMeta('property', 'og:url', head.canonical)
    upsertMeta('property', 'og:image', head.image)
    upsertMeta('property', 'og:image:alt', head.imageAlt)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', head.title)
    upsertMeta('name', 'twitter:description', head.description)
    upsertMeta('name', 'twitter:image', head.image)
    upsertMeta('name', 'twitter:image:alt', head.imageAlt)

    upsertJsonLd(head.graph)
  }, [pathname])

  return null
}
