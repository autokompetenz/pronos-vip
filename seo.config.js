/**
 * Référencement — source de vérité unique pour le client et le rendu statique.
 * Aucun accès à window/document/process ici : ce module est importé des deux côtés.
 *
 * Domaine : définir la variable d'environnement SITE_URL au build
 * (`SITE_URL=https://www.1xbetcompterusse.com npm run build`) ou changer DEFAULT_SITE_URL.
 *
 * Vérification Google Search Console : définir VITE_GSC_VERIFICATION_CODE au build
 * pour injecter la balise <meta name="google-site-verification"> sur toutes les pages.
 */
export const DEFAULT_SITE_URL = 'https://www.1xbetcompterusse.com'

export const SITE_NAME = 'COMPTE 1XBET RUSSE'
export const LOCALE = 'fr_FR'
export const OG_IMAGE = '/images/og-image.jpg'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const ICON_512 = '/images/icon-512.png'
export const TELEGRAM_URL = 'https://t.me/pronosfifa_bet'
export const PHONE = '+1 (971) 865-9629'

export const FAQ = [
  {
    q: 'Faut-il un dépôt important pour commencer ?',
    a: 'Non, vous pouvez démarrer dès 10 000 FCFA selon l’objectif choisi.',
  },
  {
    q: 'La commission s’applique-t-elle en cas de perte ?',
    a: 'Absolument pas. La commission de 25 % est prélevée uniquement sur les bénéfices nets générés.',
  },
  {
    q: 'Quand et comment puis-je retirer mes gains ?',
    a: 'Dès que l’objectif est complété, vous retirez vous-même vos gains en 5 à 10 minutes via Mobile Money.',
  },
  {
    q: 'Puis-je suivre l’évolution des paris ?',
    a: 'Oui, vous conservez l’accès à votre compte et suivez l’historique des paris en direct.',
  },
  {
    q: 'Que sont les pronos VIP inclus dans le compte russe ?',
    a: 'Ce sont des coupons et des pronos VIP envoyés chaque jour sur votre espace, en complément de l’accès aux cotes russes et à votre devise choisie.',
  },
]

/** Normalise le domaine (sans slash final, avec protocole). */
export function resolveSiteUrl(value) {
  const raw = String(value || DEFAULT_SITE_URL).trim().replace(/\/+$/, '')
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
}

/** Normalise un chemin : pas de slash final (sauf la racine), pas de query/hash. */
export function normalizePath(value) {
  const clean = String(value || '/').split('?')[0].split('#')[0]
  if (clean === '/' || clean === '') return '/'
  return clean.replace(/\/+$/, '') || '/'
}

/* ------------------------------------------------------------------ */
/* Données structurées                                                 */
/* ------------------------------------------------------------------ */

function organization(siteUrl) {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: `${siteUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}${ICON_512}`,
      width: 512,
      height: 512,
    },
    sameAs: [TELEGRAM_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: PHONE,
      contactType: 'service client',
      availableLanguage: ['fr'],
    },
  }
}

function website(siteUrl) {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: SITE_NAME,
    inLanguage: 'fr',
    publisher: { '@id': `${siteUrl}/#organization` },
  }
}

function webPage(siteUrl, routePath, title, description) {
  const url = `${siteUrl}${routePath === '/' ? '/' : routePath}`
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'fr',
  }
}

function breadcrumbs(siteUrl, items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path ? `${siteUrl}${item.path}` : undefined,
    })),
  }
}

function service(siteUrl) {
  return [
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#compte-russe`,
      name: 'Compte de pari 1xBet Russe',
      serviceType: 'Création de compte de pari configuré pour la Russie',
      description:
        'Création d’un compte 1xBet Russe authentique avec encodage, VPN intégré, drapeau russe sur le profil, accès aux cotes russes exclusives et pronos VIP quotidiens.',
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: 'Afrique de l’Ouest',
      inLanguage: 'fr',
    },
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#gestion-de-compte`,
      name: 'Gestion de compte 1xBet',
      serviceType: 'Gestion de bankroll et sélection de paris sportifs',
      description:
        'Gestion de compte 1xBet par des traders : objectif défini avec le client, suivi transparent et commission de 25 % uniquement sur les bénéfices nets.',
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: 'Afrique de l’Ouest',
      inLanguage: 'fr',
    },
  ]
}

function faqPage() {
  return {
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/* ------------------------------------------------------------------ */
/* Métadonnées par route                                               */
/* ------------------------------------------------------------------ */

export const ROUTES = {
  '/': {
    label: 'Compte russe',
    title: 'Compte 1xBet Russe & pronos VIP | Accompagnement 1xBet',
    description:
      'Compte 1xBet Russe authentique : encodage, VPN inclus, cotes russes exclusives et pronos VIP quotidiens. Retraits Mobile Money, devise XOF ou EUR, dès 10 000 FCFA.',
    priority: '1.0',
    changefreq: 'weekly',
    graph: (siteUrl) => [...service(siteUrl)],
  },
  '/accueil': {
    label: 'Présentation',
    title: 'Compte 1xBet Russe, gestion VIP & pronos VIP | Présentation',
    description:
      'Découvrez nos deux services : compte 1xBet Russe encodé avec pronos VIP quotidiens et gestion de compte par nos traders. Dès 10 000 FCFA, 25 % de commission uniquement sur les gains.',
    priority: '0.9',
    changefreq: 'weekly',
    graph: (siteUrl) => [
      ...service(siteUrl),
      breadcrumbs(siteUrl, [
        { name: 'Accueil', path: '/' },
        { name: 'Présentation' },
      ]),
    ],
  },
  '/gestion-de-compte': {
    label: 'Gestion de compte',
    title: 'Gestion de compte 1xBet & pronos VIP | 25 % sur les gains',
    description:
      'Gestion de compte 1xBet par des traders : objectif défini, pronos VIP quotidiens, retrait Mobile Money en 5 à 10 min et 25 % de commission uniquement sur les gains nets.',
    priority: '0.9',
    changefreq: 'weekly',
    graph: (siteUrl) => [
      faqPage(),
      breadcrumbs(siteUrl, [
        { name: 'Accueil', path: '/' },
        { name: 'Gestion de compte' },
      ]),
    ],
  },
}

export const NOT_FOUND = {
  label: 'Page introuvable',
  title: 'Page introuvable | COMPTE 1XBET RUSSE',
  description: 'La page demandée n’existe pas ou a été déplacée.',
  robots: 'noindex, follow',
}

/** Construit toutes les métadonnées d'une URL. */
export function buildHead(path, siteUrl) {
  const url = resolveSiteUrl(siteUrl)
  const routePath = normalizePath(path)
  const route = ROUTES[routePath] || NOT_FOUND
  const canonical = `${url}${routePath === '/' ? '/' : routePath}`
  const image = `${url}${OG_IMAGE}`

  const graph = [
    organization(url),
    website(url),
    ...(ROUTES[routePath]
      ? [webPage(url, routePath, route.title, route.description), ...route.graph(url)]
      : []),
  ]

  return {
    title: route.title,
    description: route.description,
    canonical,
    robots: route.robots || 'index, follow, max-image-preview:large, max-snippet:-1',
    image,
    imageAlt:
      'COMPTE 1XBET RUSSE — compte 1xBet Russe, gestion de compte VIP et pronos VIP',
    siteName: SITE_NAME,
    locale: LOCALE,
    type: routePath === '/' ? 'website' : 'article',
    graph,
    found: Boolean(ROUTES[routePath]),
  }
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const jsonLd = (graph) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
    /</g,
    '\\u003c'
  )

/** Bloc <head> complet pour une route (utilisé au build par scripts/prerender.mjs). */
export function headHtml(path, siteUrl, verificationCode = '') {
  const head = buildHead(path, siteUrl)
  return [
    `<title>${escapeHtml(head.title)}</title>`,
    `<meta name="description" content="${escapeHtml(head.description)}" />`,
    `<meta name="robots" content="${escapeHtml(head.robots)}" />`,
    ...(verificationCode
      ? [`<meta name="google-site-verification" content="${escapeHtml(verificationCode)}" />`]
      : []),
    `<link rel="canonical" href="${escapeHtml(head.canonical)}" />`,
    `<link rel="alternate" hreflang="fr" href="${escapeHtml(head.canonical)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(head.canonical)}" />`,
    `<meta property="og:type" content="${escapeHtml(head.type)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(head.siteName)}" />`,
    `<meta property="og:locale" content="${escapeHtml(head.locale)}" />`,
    `<meta property="og:title" content="${escapeHtml(head.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(head.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(head.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(head.image)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(head.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(head.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(head.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(head.image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(head.imageAlt)}" />`,
    `<script type="application/ld+json" id="seo-jsonld">${jsonLd(head.graph)}</script>`,
  ].join('\n    ')
}
