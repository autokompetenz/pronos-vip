import { Link } from 'react-router-dom'
import { HAS_LEGAL_PLACEHOLDERS, LEGAL, OFFER } from '../config.js'

const UPDATED = '10 décembre 2026'

function LegalPage({ title, intro, children }) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Informations légales</p>
          <h1 className="mt-3 text-[1.7rem] font-black leading-[1.15] tracking-tight text-slate-900 text-balance sm:text-4xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{intro}</p>
          )}
          <p className="mt-2 text-[11px] text-slate-500">Dernière mise à jour : {UPDATED}</p>

          {HAS_LEGAL_PLACEHOLDERS && (
            <div
              role="note"
              className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-900"
            >
              <strong>Modèle à compléter.</strong> Les champs marqués « À COMPLÉTER » doivent être
              renseignés dans <code>src/config.js</code> avant la mise en production. Faites valider
              ces pages par un juriste compétent dans votre pays.
            </div>
          )}

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            {children}
          </div>

          <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-200 pt-5 text-xs font-semibold text-brand-dark">
            <Link to="/mentions-legales" className="hover:underline">
              Mentions légales
            </Link>
            <Link to="/confidentialite" className="hover:underline">
              Confidentialité
            </Link>
            <Link to="/cgv" className="hover:underline">
              CGV
            </Link>
            <Link to="/jeu-responsable" className="hover:underline">
              Jeu responsable
            </Link>
          </nav>
        </div>
      </div>
    </section>
  )
}

function H2({ children }) {
  return <h2 className="text-lg font-black text-slate-900">{children}</h2>
}

export function MentionsLegales() {
  return (
    <LegalPage
      title="Mentions légales"
      intro="Identification de l’éditeur du site et informations de publication."
    >
      <div>
        <H2>Éditeur du site</H2>
        <ul className="mt-2 space-y-1">
          <li>Nom : {LEGAL.publisher}</li>
          <li>Statut juridique : {LEGAL.status}</li>
          <li>Immatriculation : {LEGAL.registration}</li>
          <li>Adresse : {LEGAL.address}, {LEGAL.country}</li>
          <li>Email : {LEGAL.email}</li>
          <li>Téléphone : {LEGAL.phone}</li>
        </ul>
      </div>

      <div>
        <H2>Responsable de la publication</H2>
        <p className="mt-2">{LEGAL.publicationManager}</p>
      </div>

      <div>
        <H2>Hébergement</H2>
        <p className="mt-2">{LEGAL.host}</p>
      </div>

      <div>
        <H2>Activité</H2>
        <p className="mt-2">
          Le site propose un service d’information et d’analyse sportive par abonnement
          ({OFFER.name}, {OFFER.price} {OFFER.period}). Il ne prend pas en charge les comptes de
          pari, ne collecte pas de dépôts et ne garantit aucun résultat. Les paris sportifs sont
          réservés aux personnes majeures (18+) et peuvent être interdits dans certains pays.
        </p>
      </div>

      <div>
        <H2>Propriété intellectuelle</H2>
        <p className="mt-2">
          Les textes, analyses et éléments graphiques du site sont protégés. Toute reproduction non
          autorisée est interdite. Les marques citées appartiennent à leurs propriétaires
          respectifs ; le site n’est pas affilié à un opérateur de paris.
        </p>
      </div>

      <div>
        <H2>Liens externes</H2>
        <p className="mt-2">
          Le site peut renvoyer vers des services tiers (Telegram, WhatsApp). L’éditeur n’est pas
          responsable de leur contenu ni de leurs pratiques.
        </p>
      </div>
    </LegalPage>
  )
}

export function Confidentialite() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      intro="Quelles données sont traitées, pourquoi, et comment exercer vos droits."
    >
      <div>
        <H2>Responsable du traitement</H2>
        <p className="mt-2">
          {LEGAL.publisher}, {LEGAL.address}, {LEGAL.country}. Contact : {LEGAL.email}.
        </p>
      </div>

      <div>
        <H2>Données collectées</H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Les messages envoyés volontairement par email ou sur Telegram/WhatsApp.</li>
          <li>Les informations nécessaires au suivi d’un abonnement (nom, moyen de paiement).</li>
          <li>Des données techniques anonymisées de consultation, si un outil de mesure est activé.</li>
        </ul>
        <p className="mt-2">
          Le site ne demande jamais vos identifiants de compte de pari, vos coordonnées bancaires
          complètes, ni une copie de pièce d’identité.
        </p>
      </div>

      <div>
        <H2>Finalités et base légale</H2>
        <p className="mt-2">
          Les données servent à répondre à vos demandes, gérer l’abonnement et respecter nos
          obligations légales. Les traitements reposent sur votre consentement, l’exécution du
          contrat ou nos obligations légales.
        </p>
      </div>

      <div>
        <H2>Durée de conservation</H2>
        <p className="mt-2">
          Les échanges sont conservés le temps nécessaire au suivi commercial, puis archivés ou
          supprimés conformément aux durées légales applicables.
        </p>
      </div>

      <div>
        <H2>Vos droits</H2>
        <p className="mt-2">
          Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ainsi que
          la limitation du traitement, en écrivant à {LEGAL.email}. Vous pouvez également saisir
          l’autorité de protection des données compétente dans votre pays.
        </p>
      </div>

      <div>
        <H2>Cookies</H2>
        <p className="mt-2">
          Le site ne dépose pas de cookie publicitaire. Si un outil de mesure d’audience est ajouté,
          il devra être conforme et un bandeau de consentement sera affiché.
        </p>
      </div>
    </LegalPage>
  )
}

export function CGV() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      intro={`Conditions applicables à l’abonnement ${OFFER.name}.`}
    >
      <div>
        <H2>Objet</H2>
        <p className="mt-2">
          L’abonnement donne accès à des analyses sportives et à des pronostics publiés à titre
          informatif. Il ne constitue ni une gestion de compte, ni un service d’investissement, ni
          une garantie de gain.
        </p>
      </div>

      <div>
        <H2>Prix et paiement</H2>
        <p className="mt-2">
          Prix : {OFFER.price} {OFFER.period}. Paiement par Mobile Money via le canal indiqué sur le
          site. Aucun autre prélèvement, aucune commission sur les gains. Les prix sont indiqués en
          francs CFA (XOF).
        </p>
      </div>

      <div>
        <H2>Durée et résiliation</H2>
        <p className="mt-2">
          L’abonnement est mensuel et sans engagement. Vous pouvez le résilier à tout moment avant
          la date de renouvellement. Le mois en cours n’est pas remboursé au prorata.
        </p>
      </div>

      <div>
        <H2>Absence de garantie de résultat</H2>
        <p className="mt-2">
          Les paris sportifs comportent un risque de perte. Aucun résultat, aucun rendement et aucun
          « objectif » ne sont garantis. Les performances passées ne préjugent pas des performances
          futures. L’abonné reste seul décideur de ses mises.
        </p>
      </div>

      <div>
        <H2>Obligations de l’abonné</H2>
        <p className="mt-2">
          L’abonné déclare être majeur (18+) et vérifier la légalité des paris sportifs dans son
          pays. Il s’engage à ne pas partager l’accès au canal privé et à utiliser le service dans
          le respect des règles de l’opérateur de paris qu’il utilise.
        </p>
      </div>

      <div>
        <H2>Responsabilité</H2>
        <p className="mt-2">
          L’éditeur ne peut être tenu responsable des décisions de pari de l’abonné, des
          modifications de cotes, des suspensions de marchés, ni des décisions d’un opérateur de
          paris (vérification, blocage, fermeture de compte).
        </p>
      </div>

      <div>
        <H2>Droit applicable et litiges</H2>
        <p className="mt-2">
          Les présentes conditions sont soumises au droit de {LEGAL.country || '[À COMPLÉTER — pays]'}.
          En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.
        </p>
      </div>
    </LegalPage>
  )
}

export function JeuResponsable() {
  return (
    <LegalPage
      title="Jeu responsable"
      intro="Les paris sportifs sont un loisir, pas un revenu. Voici les repères à garder en tête."
    >
      <div>
        <H2>Risques liés aux paris</H2>
        <p className="mt-2">
          Les paris sportifs peuvent entraîner des pertes financières, de l’endettement et une
          dépendance. L’espérance de gain est structurellement défavorable au parieur, quel que soit
          le niveau d’analyse.
        </p>
      </div>

      <div>
        <H2>Règles simples</H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Fixez un budget mensuel que vous pouvez perdre entièrement.</li>
          <li>Ne jouez jamais pour rembourser une perte ou une dette.</li>
          <li>Ne mélangez pas jeu et revenus nécessaires au quotidien.</li>
          <li>Faites des pauses et gardez du temps pour d’autres activités.</li>
          <li>Ne jouez pas sous l’influence de l’alcool ou d’une émotion forte.</li>
        </ul>
      </div>

      <div>
        <H2>Signaux d’alerte</H2>
        <p className="mt-2">
          Miser plus que prévu, cacher ses pertes, emprunter pour jouer, ou ressentir une
          impossibilité d’arrêter sont des signaux qui doivent conduire à demander de l’aide.
        </p>
      </div>

      <div>
        <H2>Obtenir de l’aide</H2>
        <p className="mt-2">
          Si le jeu devient un problème, parlez-en à un professionnel de santé ou à une association
          spécialisée de votre pays. Vous pouvez aussi demander à votre opérateur une auto-exclusion
          ou une limitation de compte. Contact de l’éditeur : {LEGAL.email}.
        </p>
      </div>

      <div>
        <H2>Notre position</H2>
        <p className="mt-2">
          Nous ne proposons ni compte de pari, ni dépôt, ni gestion de compte, ni garantie de gain.
          Nos analyses sont un outil d’information. Si vous cherchez une promesse de revenu, ce
          service n’est pas fait pour vous.
        </p>
      </div>
    </LegalPage>
  )
}
