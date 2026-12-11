import { Link } from 'react-router-dom'
import { OFFER } from '../config.js'
import { Reveal, SectionHead } from '../components/ui.jsx'

const TRUST = [
  { big: OFFER.price, small: 'par mois, sans engagement' },
  { big: '0 F', small: 'de dépôt confié' },
  { big: '18+', small: 'jeu responsable' },
]

const STEPS = [
  {
    icon: '📊',
    title: 'Recevez les analyses',
    text: 'Chaque jour, nos sélections argumentées sont publiées avant le coup d’envoi, avec la cote et la mise conseillée.',
  },
  {
    icon: '🧮',
    title: 'Dimensionnez vos mises',
    text: 'Vous appliquez notre méthode de gestion de bankroll : une part fixe et raisonnable de votre capital, jamais plus.',
  },
  {
    icon: '✅',
    title: 'Décidez vous-même',
    text: 'Vous placez vos paris sur votre propre compte, avec votre argent. Nous n’avons jamais accès à votre compte.',
  },
]

const DO = [
  'Des analyses argumentées, publiées avant les matchs',
  'Une méthode de gestion de bankroll claire',
  'Un historique public des pronostics passés',
  'Un abonnement à prix fixe, sans frais cachés',
]

const DONT = [
  'Aucun dépôt confié à notre équipe',
  'Aucun accès à votre compte de pari',
  'Aucune promesse de gain ni “objectif” chiffré',
  'Aucun match truqué ni coupon “garanti”',
]

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pb-12 pt-8 sm:pb-24 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
          <div className="absolute -left-24 top-48 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl" />
        </div>

        <div className="container-x">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark shadow-sm backdrop-blur sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Pronostics sportifs &amp; analyses
            </p>

            <h1 className="mt-4 text-[1.7rem] font-black leading-[1.15] tracking-tight text-slate-900 text-balance sm:text-5xl lg:text-6xl">
              Des pronostics transparents,{' '}
              <span className="text-brand">sans promesse de gains</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 text-pretty sm:mt-5 sm:text-lg">
              Chaque jour, nos analyses sportives et nos sélections argumentées. Vous gardez votre
              compte, votre argent et la décision finale. L’abonnement coûte {OFFER.price} par mois —
              et rien d’autre.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <Link to="/abonnement-pronostics" className="btn btn--primary w-full px-6 sm:w-auto">
                Voir l’abonnement
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/compte-russe" className="btn btn--ghost w-full px-6 sm:w-auto">
                Guide compte 1xBet russe
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-4">
              {TRUST.map((item) => (
                <div key={item.small} className="fintech-card p-3 text-center sm:p-4">
                  <span className="tnum block text-base font-black leading-tight text-slate-900 sm:text-2xl">
                    {item.big}
                  </span>
                  <span className="mt-1 block text-[10px] font-medium leading-snug text-slate-600 sm:text-xs">
                    {item.small}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-slate-50/70">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="Comment ça marche"
              title="Vous restez maître de votre argent"
              sub="Un abonnement à des analyses, pas une gestion de compte. La différence est volontaire."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 90}>
                <article className="fintech-card flex h-full flex-col p-5 sm:p-6">
                  <span className="icon-tile h-12 w-12 rounded-2xl bg-blue-50 text-2xl" aria-hidden="true">
                    {step.icon}
                  </span>
                  <h3 className="mt-4 text-lg font-black text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="Transparence"
              title="Ce que nous faisons — et ce que nous ne faisons pas"
              sub="Les mêmes règles pour tous nos abonnés, écrites noir sur blanc."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
            <Reveal>
              <article className="fintech-card h-full p-5 sm:p-8">
                <span className="badge-tag bg-success-light text-success-text">Ce que nous faisons</span>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {DO.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="fintech-card h-full p-5 sm:p-8">
                <span className="badge-tag bg-danger-light text-danger-text">
                  Ce que nous ne faisons pas
                </span>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {DONT.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger-light text-[11px] font-black text-danger-text"
                        aria-hidden="true"
                      >
                        ✕
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-slate-50/70">
        <div className="container-x">
          <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
            <Reveal>
              <div>
                <p className="eyebrow">L’abonnement</p>
                <h2 className="mt-3 text-2xl font-black leading-tight text-slate-900 text-balance sm:text-4xl">
                  {OFFER.name} — {OFFER.price}
                  <span className="text-base font-bold text-slate-500"> {OFFER.period}</span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  Un seul tarif, sans commission sur vos gains et sans frais cachés. Vous résiliez
                  quand vous voulez.
                </p>
                <div className="mt-6">
                  <Link to="/abonnement-pronostics" className="btn btn--primary w-full px-6 sm:w-auto">
                    Détails et inscription
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="fintech-card p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Inclus dans l’abonnement
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li className="flex justify-between gap-3">
                    <span>Pronostics quotidiens</span>
                    <strong className="text-slate-900">Oui</strong>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span>Méthode de bankroll</span>
                    <strong className="text-slate-900">Oui</strong>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span>Historique public</span>
                    <strong className="text-slate-900">Oui</strong>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span>Gestion de votre compte</span>
                    <strong className="text-danger-text">Non</strong>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span>Garantie de gains</span>
                    <strong className="text-danger-text">Non</strong>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-blue-50/60 p-5 sm:p-10">
              <div className="md:flex md:items-center md:justify-between md:gap-8">
                <div className="max-w-2xl">
                  <span className="badge-tag bg-white text-brand-dark shadow-sm">
                    Guide gratuit
                  </span>
                  <h2 className="mt-3 text-xl font-black leading-tight text-slate-900 text-balance sm:text-3xl">
                    Compte 1xBet russe : le guide pour le créer vous-même
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Étapes, choix de la devise, vérification d’identité et points de vigilance.
                    Aucun compte vendu, aucune information personnelle demandée.
                  </p>
                </div>
                <div className="mt-5 shrink-0 md:mt-0">
                  <Link to="/compte-russe" className="btn btn--ghost w-full px-6 md:w-auto">
                    Lire le guide
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-slate-500 sm:text-xs">
            18+ · Les paris sportifs comportent des risques de perte et d’addiction. Aucun résultat
            n’est garanti. Consultez notre page{' '}
            <Link to="/jeu-responsable" className="font-semibold text-brand-dark hover:underline">
              jeu responsable
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
