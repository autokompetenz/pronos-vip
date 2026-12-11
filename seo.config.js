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

/* FAQ visible sur la page abonnement et reprise en JSON-LD. */
export const FAQ = [
  {
    q: 'Garantissez-vous des gains ?',
    a: 'Non. Aucun service sérieux ne peut garantir un résultat sportif. Nous fournissons des analyses et une méthode de mise ; la décision de parier, et le risque de perte, restent ceux de l’abonné.',
  },
  {
    q: 'Dois-je vous confier mon compte ou déposer de l’argent chez vous ?',
    a: 'Non, jamais. Vous pariez sur votre propre compte, avec votre argent. Nous ne demandons ni identifiants, ni dépôt, ni accès à votre compte de pari.',
  },
  {
    q: 'Que comprend l’abonnement à 10 000 FCFA par mois ?',
    a: 'Les sélections quotidiennes argumentées, la cote et la part du capital à engager, l’accès au canal Telegram privé et l’historique public des pronostics.',
  },
  {
    q: 'Puis-je résilier quand je veux ?',
    a: 'Oui. L’abonnement est mensuel et sans engagement. La résiliation se fait sur simple demande avant la date de renouvellement ; le mois en cours n’est pas remboursé au prorata.',
  },
  {
    q: 'Comment payer l’abonnement ?',
    a: 'Par Mobile Money, via le canal Telegram indiqué sur le site. Un reçu est fourni. Nous ne demandons aucun paiement en dehors de l’abonnement.',
  },
  {
    q: 'Faut-il un compte 1xBet russe pour suivre vos pronostics ?',
    a: 'Non. Nos analyses ne dépendent pas d’un opérateur ni d’un pays. Vous pouvez les suivre sur le compte de pari de votre choix, dans le respect des règles qui s’y appliquent.',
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

function subscription(siteUrl) {
  return {
    '@type': 'Service',
    '@id': `${siteUrl}/#abonnement-pronostics`,
    name: 'Abonnement Pronostics VIP',
    serviceType: 'Analyses et pronostics sportifs par abonnement',
    description:
      'Abonnement mensuel à des analyses sportives et pronostics argumentés. Aucune gestion de compte, aucun dépôt collecté, aucune garantie de gain.',
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: 'Afrique de l’Ouest',
    inLanguage: 'fr',
    offers: {
      '@type': 'Offer',
      price: '10000',
      priceCurrency: 'XOF',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/abonnement-pronostics`,
    },
  }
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
    label: 'Accueil',
    title: 'Pronostics sportifs transparents, sans promesse de gains',
    description:
      'Analyses sportives et pronostics argumentés par abonnement, 10 000 FCFA/mois. Vous gardez votre compte et votre argent : aucun dépôt confié, aucune garantie de gain.',
    priority: '1.0',
    changefreq: 'weekly',
    graph: (siteUrl) => [subscription(siteUrl)],
  },
  '/abonnement-pronostics': {
    label: 'Abonnement pronostics',
    title: 'Abonnement pronostics VIP — 10 000 FCFA/mois',
    description:
      'Sélections quotidiennes argumentées, cote et mise conseillée, méthode de bankroll et historique public. Abonnement à 10 000 FCFA/mois, sans gestion de compte ni dépôt.',
    priority: '0.9',
    changefreq: 'weekly',
    graph: (siteUrl) => [
      subscription(siteUrl),
      faqPage(),
      breadcrumbs(siteUrl, [
        { name: 'Accueil', path: '/' },
        { name: 'Abonnement pronostics' },
      ]),
    ],
  },
  '/compte-russe': {
    label: 'Guide compte russe',
    title: 'Compte 1xBet russe : le guide pour le créer soi-même',
    description:
      'Comment créer et configurer un compte 1xBet russe, choisir sa devise et vérifier son identité. Guide informatif gratuit, sans vente de compte ni promesse de gain.',
    priority: '0.8',
    changefreq: 'monthly',
    graph: (siteUrl) => [
      breadcrumbs(siteUrl, [
        { name: 'Accueil', path: '/' },
        { name: 'Guide compte russe' },
      ]),
    ],
  },
  '/a-propos': {
    label: 'À propos',
    title: 'À propos : notre méthode et notre transparence',
    description:
      'Qui édite ce site, comment nous sélectionnons les analyses et pourquoi nous refusons la gestion de compte, les dépôts et les promesses de gains.',
    priority: '0.6',
    changefreq: 'monthly',
    graph: (siteUrl) => [
      breadcrumbs(siteUrl, [
        { name: 'Accueil', path: '/' },
        { name: 'À propos' },
      ]),
    ],
  },
  '/mentions-legales': {
    label: 'Mentions légales',
    title: 'Mentions légales',
    description: 'Identification de l’éditeur du site et informations de publication.',
    priority: '0.2',
    changefreq: 'yearly',
    graph: () => [],
  },
  '/confidentialite': {
    label: 'Confidentialité',
    title: 'Politique de confidentialité',
    description: 'Données traitées, finalités, durées de conservation et exercice de vos droits.',
    priority: '0.2',
    changefreq: 'yearly',
    graph: () => [],
  },
  '/cgv': {
    label: 'CGV',
    title: 'Conditions générales de vente',
    description: 'Conditions de l’abonnement : prix, durée, résiliation et absence de garantie de résultat.',
    priority: '0.2',
    changefreq: 'yearly',
    graph: () => [],
  },
  '/jeu-responsable': {
    label: 'Jeu responsable',
    title: 'Jeu responsable : risques et prévention',
    description:
      'Les paris sportifs comportent des risques de perte et d’addiction. Règles simples, signaux d’alerte et ressources d’aide.',
    priority: '0.3',
    changefreq: 'yearly',
    graph: () => [],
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
    imageAlt: 'COMPTE 1XBET RUSSE — analyses sportives et pronostics par abonnement',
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
