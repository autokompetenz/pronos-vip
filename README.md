# COMPTE 1XBET RUSSE

Site vitrine (React + Vite + Tailwind) du service **Abonnement Pronostics VIP** :
des analyses sportives par abonnement, sans gestion de compte ni dépôt.

Le site comprend aussi un guide gratuit pour créer et configurer soi-même un
compte 1xBet russe, et les pages légales (mentions, confidentialité, CGV, jeu
responsable).

## Modèle de service

- Abonnement mensuel : **10 000 FCFA / mois**, sans commission sur les gains.
- L'abonné garde son compte et son argent : aucun dépôt confié, aucun identifiant
  demandé.
- Aucune promesse de gain. Les pronostics sont publiés avant les matchs et
  l'historique est conservé.

Le prix et les contacts se règlent dans `src/config.js`. Les champs `[À COMPLÉTER]`
de l'identité d'éditeur doivent être renseignés avant la mise en production.

## Développement

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
```

Le build pré-rend toutes les routes déclarées dans `seo.config.js` (`ROUTES`) en
HTML statique, puis génère :

- `dist/404.html` (page introuvable, `noindex`)
- `dist/sitemap.xml`
- `dist/robots.txt`

Chaque page pré-rendue contient son titre, sa description, sa canonical, ses
balises Open Graph / Twitter et ses données structurées JSON-LD. Le navigateur
hydrate ensuite ce HTML (`hydrateRoot`), ce qui conserve les interactions
(calculateur de bankroll, menu mobile, FAQ).

`npm run build:spa` reste disponible pour un build SPA classique sans pré-rendu.

## Domaine et SEO

Domaine de production : `https://www.1xbetcompterusse.com`. La redirection du
domaine nu vers `www` est gérée par Vercel. Le domaine par défaut est défini dans
`seo.config.js` (`DEFAULT_SITE_URL`) et dans `vercel.json` (`SITE_URL`).

Pour le changer sans toucher au code :

```bash
SITE_URL=https://www.mon-domaine.com npm run build
```

## Redirections

Les anciennes URL sont redirigées en 301 :

- `/gestion-de-compte` → `/abonnement-pronostics`
- `/accueil` → `/`

Configurées dans `vercel.json` (Vercel) et `public/_redirects` (Netlify).

## Structure

```
src/config.js           prix, contacts, identité d'éditeur
seo.config.js           métadonnées, JSON-LD, routes indexables
scripts/prerender.mjs   build client + SSR + injection SEO + sitemap/robots
src/App.jsx             AppShell (partagé client/SSR) + BrowserRouter
src/entry-server.jsx    rendu StaticRouter pour le build
src/components/Seo.jsx  synchronisation des métadonnées en navigation interne
src/pages/              Accueil, Abonnement, Guide, À propos, pages légales
```
