# Référencement & Google Search Console

Domaine de production : **https://www.1xbetcompterusse.com**
(domaine nu `1xbetcompterusse.com` → redirection 308 vers `www`, gérée par Vercel).

## Ce qui est déjà en place dans le code

- Pré-rendu SSR des pages `/`, `/accueil`, `/gestion-de-compte` + `404.html`
- Titres, descriptions, canonical, hreflang, Open Graph et Twitter uniques par page
- Données structurées JSON-LD : Organization, WebSite, WebPage, Service, FAQPage, BreadcrumbList
- `sitemap.xml` et `robots.txt` générés à chaque build (le sitemap est déclaré dans le robots.txt)
- Redirections 301 `/compte-russe` → `/`, en-têtes de cache et de sécurité
- Image de partage 1200 × 630, icônes et manifest PWA
- Mot-clé « pronos VIP » intégré naturellement dans les métadonnées et le contenu visible
- Support de la balise de vérification Search Console via la variable `GSC_VERIFICATION_CODE`

## Déploiement (Vercel)

Le fichier `vercel.json` utilise `npm run build`, publie `dist/` et force `SITE_URL`
sur `https://www.1xbetcompterusse.com`. Un push sur la branche connectée déclenche
le déploiement. Vérifier après déploiement :

```bash
curl -sS https://www.1xbetcompterusse.com/robots.txt
curl -sS https://www.1xbetcompterusse.com/sitemap.xml
```

## Google Search Console — pas à pas

1. Connecte-toi avec ton compte Google sur <https://search.google.com/search-console>.
2. Clique sur **Ajouter une propriété**.
   - Choisis de préférence **Domaine** et indique `1xbetcompterusse.com` :
     cela couvre automatiquement `www`, le domaine nu, http et https.
   - À défaut, choisis **Préfixe de domaine** et indique exactement
     `https://www.1xbetcompterusse.com`.
3. Vérifie la propriété avec l'une des méthodes ci-dessous.

### Méthode A — DNS TXT (recommandée)

Google affiche une valeur de type `google-site-verification=...`.
Ajoute un enregistrement **TXT** chez ton hébergeur/registrar (LWS) :

| Champ | Valeur |
| --- | --- |
| Nom / Hôte | `@` (ou `1xbetcompterusse.com`) |
| Type | `TXT` |
| Valeur | la chaîne complète donnée par Google |
| TTL | automatique ou 3600 |

Ne supprime pas l'enregistrement après vérification. Clique sur **Vérifier**.

### Méthode B — Fichier HTML (déjà préparé)

Le fichier `public/google72ec8a444e3b10d3.html` est ajouté au projet. Après
déploiement, il sera accessible à :

`https://www.1xbetcompterusse.com/google72ec8a444e3b10d3.html`

Clique ensuite sur **Vérifier** dans Search Console.

### Méthode C — Balise meta

Google fournit un code de vérification (une chaîne de 43 caractères).
Transmets-le moi : je l'ajoute comme variable d'environnement de build
`GSC_VERIFICATION_CODE` dans `vercel.json`. La balise sera alors présente
dans le `<head>` de toutes les pages, y compris après navigation interne.

## Après vérification

1. Dans **Sitemaps** (menu de gauche), saisis `sitemap.xml` et clique sur **Envoyer**.
   L'URL complète est `https://www.1xbetcompterusse.com/sitemap.xml`.
2. Utilise **Inspection d'URL** sur la page d'accueil, puis **Demander une indexation**.
   Fais de même pour `/accueil` et `/gestion-de-compte`.
3. Laisse 24 à 72 h, puis consulte **Pages** (ex-Couverture) pour vérifier que les
   pages passent en « Indexé » et surveille les éventuelles erreurs.
4. Contrôle les données structurées avec le
   [test des résultats enrichis](https://search.google.com/test/rich-results).
5. Optionnel : importe la propriété dans **Bing Webmaster Tools** pour accélérer
   l'indexation sur Bing.

## Mots-clés ciblés

| Mot-clé | Page cible | Où il est intégré |
| --- | --- | --- |
| Compte russe | `/` | titre, description, JSON-LD Service, paragraphe d'accroche |
| Compte 1xbet russe | `/` | titre, description, H1, JSON-LD Service |
| 1xbet russe | `/` | titre, description, H1, contenu visible |
| Compte fifa | `/accueil` | description, FAQ, badge « Compte FIFA / pronos », accroche |
| Gestion de compte 1xbet | `/gestion-de-compte` | titre, description, H1, JSON-LD Service |
| Gestion 1xbet | `/gestion-de-compte` | titre, description, sous-titre, JSON-LD Service |
| Match truqué de fifa | `/gestion-de-compte` | FAQ de désinformation uniquement (aucune promesse de match truqué) |

La balise `<meta name="keywords">` n'est plus utilisée par Google : les mots-clés
sont intégrés dans les titres, descriptions, contenus visibles et données
structurées. La FAQ de `/gestion-de-compte` et le JSON-LD `FAQPage` contiennent
exactement les mêmes questions.

## Ce qu'il me faut de ta part

- Le code/la valeur de vérification Google (selon la méthode choisie)
- La confirmation que la propriété Search Console est vérifiée, pour finaliser
  l'envoi du sitemap et le suivi des indexations
