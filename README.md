# COMPTE 1XBET RUSSE

Site vitrine (React + Vite + Tailwind) présentant le compte de pari 1xBet Russe
et le service de gestion de compte VIP.

## Développement

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
```

Le build ne se contente pas de compiler le SPA : il **pré-rend les trois pages**
en HTML statique (`/`, `/accueil`, `/gestion-de-compte`), puis génère :

- `dist/404.html` (page introuvable, `noindex`)
- `dist/sitemap.xml`
- `dist/robots.txt`

Chaque page pré-rendue contient son titre, sa description, sa canonical, ses
balises Open Graph / Twitter et ses données structurées JSON-LD. Le navigateur
hydrate ensuite ce HTML (`hydrateRoot`), ce qui conserve les interactions
(simulateur, menu mobile, carrousels, FAQ).

`npm run build:spa` reste disponible pour un build SPA classique sans
pré-rendu.

## Domaine et SEO

Domaine de production : `https://www.1xbetcompterusse.com`. La redirection du
domaine nu vers `www` est gérée par Vercel. Le domaine par défaut est défini dans
`seo.config.js` (`DEFAULT_SITE_URL`) et dans `vercel.json` (`SITE_URL`).
Pour le changer sans toucher au code :

```bash
SITE_URL=https://www.mon-domaine.com npm run build
```

Le domaine est utilisé pour les URL canoniques, Open Graph, le sitemap, le
robots.txt et les données structurées. Il doit correspondre au domaine réel de
production avant la mise en ligne.

Contenu SEO centralisé dans `seo.config.js`, appliqué :

- au build par `scripts/prerender.mjs` ;
- côté client à chaque navigation par `src/components/Seo.jsx`.

L'image de partage `public/images/og-image.jpg` fait 1200 × 630.

## Déploiement

`vercel.json` configure la commande de build, le dossier `dist`, la redirection
301 `/compte-russe` → `/`, le cache des assets et les en-têtes de sécurité.
`netlify.toml`, `public/_redirects` et `public/_headers` conservent une
configuration équivalente si le projet est déployé sur Netlify.

La procédure Google Search Console est décrite dans `SEO_GSC.md`. Pour activer
la vérification par balise meta, définir `GSC_VERIFICATION_CODE` dans
l'environnement de build Vercel.

## Structure

```
scripts/prerender.mjs   build client + SSR + injection SEO + sitemap/robots
seo.config.js           métadonnées, JSON-LD, routes indexables
src/App.jsx             AppShell (partagé client/SSR) + BrowserRouter
src/entry-server.jsx    rendu StaticRouter pour le build
src/components/Seo.jsx  synchronisation des métadonnées en navigation interne
```
