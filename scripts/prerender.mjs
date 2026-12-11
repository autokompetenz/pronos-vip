/**
 * Build de production avec rendu statique.
 *
 * 1. Build client classique (dist/) : assets hashés, CSS, images publiques.
 * 2. Build SSR (.ssr/) : le même AppShell, rendu avec StaticRouter.
 * 3. Injection du HTML et des métadonnées propres à chaque route.
 * 4. Génération de sitemap.xml, robots.txt et 404.html.
 *
 * Usage :
 *   npm run build
 *   SITE_URL=https://mon-domaine.com npm run build
 */
import { build } from 'vite'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { DEFAULT_SITE_URL, ROUTES, headHtml, resolveSiteUrl } from '../seo.config.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, '.ssr')

const siteUrl = resolveSiteUrl(process.env.SITE_URL || process.env.VITE_SITE_URL || DEFAULT_SITE_URL)
const verificationCode = String(process.env.GSC_VERIFICATION_CODE || '').trim()
// BUILD_MODE=development permet d’obtenir les messages React détaillés.
const buildMode = process.env.BUILD_MODE === 'development' ? 'development' : 'production'

// Le client et le serveur doivent résoudre le même domaine.
process.env.VITE_SITE_URL = siteUrl
process.env.VITE_GSC_VERIFICATION_CODE = verificationCode

const ROUTE_PATHS = Object.keys(ROUTES)
const NOT_FOUND_PATH = '/404'

function injectPage(template, routePath, appHtml) {
  const head = headHtml(routePath, siteUrl, verificationCode)

  let html = template.replace(
    /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
    () => `<!--seo:start-->\n    ${head}\n    <!--seo:end-->`
  )

  html = html.replace(
    '<div id="root"></div>',
    () => `<div id="root">${appHtml}</div>`
  )

  return html
}

async function writeRoute(routePath, appHtml, template) {
  const html = injectPage(template, routePath, appHtml)
  const target =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\//, ''), 'index.html')

  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, html, 'utf8')
  console.log(`  ✓ ${routePath} → ${path.relative(root, target)}`)
}

function sitemap() {
  const lastmod = new Date().toISOString().slice(0, 10)
  const urls = ROUTE_PATHS.map((routePath) => {
    const meta = ROUTES[routePath]
    const loc = `${siteUrl}${routePath === '/' ? '/' : routePath}`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${meta.changefreq}</changefreq>`,
      `    <priority>${meta.priority}</priority>`,
      '  </url>',
    ].join('\n')
  }).join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n')
}

function robots() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /404.html',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')
}

async function main() {
  console.log(`\n▸ Site : ${siteUrl}\n`)

  await rm(ssrDir, { recursive: true, force: true })

  console.log('▸ Build client')
  await build({
    root,
    mode: buildMode,
    logLevel: 'warn',
    ...(buildMode === 'development'
      ? { define: { 'process.env.NODE_ENV': JSON.stringify('development') } }
      : {}),
    build: { outDir: 'dist', emptyOutDir: true },
  })

  console.log('▸ Build SSR')
  await build({
    root,
    mode: buildMode,
    logLevel: 'warn',
    ...(buildMode === 'development'
      ? { define: { 'process.env.NODE_ENV': JSON.stringify('development') } }
      : {}),
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: '.ssr',
      emptyOutDir: true,
    },
  })

  const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

  if (!template.includes('<!--seo:start-->')) {
    throw new Error('Balises <!--seo:start--> introuvables dans dist/index.html')
  }

  console.log('▸ Rendu des pages')
  for (const routePath of ROUTE_PATHS) {
    await writeRoute(routePath, render(routePath), template)
  }

  console.log('▸ Page 404')
  const notFoundHtml = injectPage(template, NOT_FOUND_PATH, render(NOT_FOUND_PATH))
  await writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8')
  console.log('  ✓ /404 → dist/404.html')

  console.log('▸ Sitemap & robots')
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemap(), 'utf8')
  await writeFile(path.join(distDir, 'robots.txt'), robots(), 'utf8')

  console.log('\n✓ Build terminé\n')
}

main().catch((error) => {
  console.error('\n✗ Build échoué :', error)
  process.exit(1)
})
