import { Link } from 'react-router-dom'
import CtaButtons, { TELEGRAM } from '../components/CtaButtons.jsx'
import BankrollCalculator from '../components/BankrollCalculator.jsx'
import { OFFER } from '../config.js'
import { FAQ } from '../../seo.config.js'
import { Reveal, SectionHead } from '../components/ui.jsx'

const STEPS = [
  {
    icon: '💬',
    title: 'Vous vous abonnez',
    text: `Le paiement se fait par Mobile Money. Le tarif est fixe : ${OFFER.price} par mois, sans frais supplémentaires.`,
  },
  {
    icon: '📲',
    title: 'Vous recevez les analyses',
    text: 'Les sélections et leurs arguments arrivent sur le canal Telegram privé, avant le coup d’envoi.',
  },
  {
    icon: '🧮',
    title: 'Vous appliquez la méthode',
    text: 'Chaque sélection indique la cote et la part du capital à engager. Vous adaptez à votre situation.',
  },
  {
    icon: '🔎',
    title: 'Vous gardez le contrôle',
    text: 'Vous pariez vous-même, sur votre compte. Aucun accès à vos identifiants, aucun dépôt chez nous.',
  },
]

const INCLUDED = [
  'Sélections quotidiennes argumentées',
  'Cote et mise conseillée (en % du capital)',
  'Méthode de gestion de bankroll expliquée',
  'Historique public des pronostics passés',
  'Accès au canal Telegram privé',
  'Résiliation libre à tout moment',
]

const NOT_INCLUDED = [
  'Aucune prise en charge de votre compte',
  'Aucun dépôt de votre part chez nous',
  'Aucune commission sur vos gains',
  'Aucune promesse de résultat',
]

export default function Abonnement() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pb-10 pt-8 sm:pb-20 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
          <div className="absolute -left-20 top-40 h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl" />
        </div>
        <div className="container-x">
          <Reveal>
            <SectionHead
              as="h1"
              eyebrow="Service par abonnement"
              title={`${OFFER.name} — ${OFFER.price}${OFFER.period}`}
              sub="Des analyses sportives pour éclairer vos décisions. Vous gardez votre compte, votre argent et la responsabilité de vos mises."
            />
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
              <CtaButtons secondary />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <ul className="mt-5 flex flex-wrap gap-2">
              {[
                `${OFFER.price} par mois`,
                'Sans commission sur les gains',
                'Sans engagement',
                'Aucun dépôt confié',
              ].map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600 backdrop-blur sm:text-xs"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section border-y border-slate-100 bg-slate-50/70" id="fonctionnement">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow="Fonctionnement"
              title="Quatre étapes, aucune ambiguïté"
              sub="Le service s’arrête aux analyses. La décision de parier reste la vôtre."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <article className="fintech-card flex h-full flex-col p-5">
                  <span className="icon-tile h-12 w-12 rounded-2xl bg-blue-50 text-2xl" aria-hidden="true">
                    {step.icon}
                  </span>
                  <h3 className="mt-4 text-base font-black text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <Reveal>
              <article className="fintech-card h-full p-5 sm:p-7">
                <span className="badge-tag bg-success-light text-success-text">Inclus</span>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {INCLUDED.map((item) => (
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
              <article className="fintech-card h-full p-5 sm:p-7">
                <span className="badge-tag bg-slate-200 text-slate-700">Non inclus</span>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {NOT_INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[11px] font-black text-slate-600"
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

      <section className="section border-y border-slate-100 bg-slate-50/70" id="tarif">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="Outils"
              title="Combien miser sur un pari ?"
              sub="Un calculateur de bankroll pour éviter la mise impulsive. Aucun gain n’est prédit."
            />
          </Reveal>
          <Reveal delay={90}>
            <div className="mt-8">
              <BankrollCalculator />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10">
            <Reveal>
              <div>
                <p className="eyebrow">Tarif</p>
                <h2 className="mt-3 text-2xl font-black leading-tight text-slate-900 text-balance sm:text-4xl">
                  {OFFER.price}
                  <span className="text-base font-bold text-slate-500"> {OFFER.period}</span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {OFFER.commitment} Paiement par Mobile Money via le canal Telegram, reçu fourni.
                  Aucune commission prélevée sur vos gains.
                </p>
                <div className="mt-6">
                  <CtaButtons secondary />
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="fintech-card p-5 sm:p-6">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
                  Engagement et résiliation
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                  <li>Abonnement mensuel, sans reconduction forcée.</li>
                  <li>Résiliation sur simple demande, avant la date de renouvellement.</li>
                  <li>Pas de remboursement au prorata du mois en cours.</li>
                  <li>Les analyses ne constituent pas un conseil en investissement.</li>
                </ul>
                <p className="mt-3 text-[11px] text-slate-500">
                  Conditions détaillées dans les{' '}
                  <Link to="/cgv" className="font-semibold text-brand-dark hover:underline">
                    CGV
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-y border-slate-100 bg-slate-50/70" id="transparence">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="Transparence"
              title="Nos pronostics sont publiés avant les matchs"
              sub="Chaque sélection est datée et conservée. Nous ne réécrivons pas l’historique après coup."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: 'Publication anticipée',
                text: 'Les sélections sont diffusées avant le coup d’envoi, avec la cote disponible au moment de la publication.',
              },
              {
                title: 'Historique public',
                text: 'Les résultats passés sont accessibles à tous les abonnés, y compris les mauvaises séries.',
              },
              {
                title: 'Pas de résultat inventé',
                text: 'Aucune capture de solde ni fausse preuve de gain. Les performances passées ne préjugent pas des résultats futurs.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="fintech-card h-full p-5">
                  <h3 className="text-base font-black text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-slate-500 sm:text-xs">
            L’historique complet est communiqué sur demande, ou consultable sur le canal public
            gratuit :{' '}
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-dark hover:underline"
            >
              {TELEGRAM.replace('https://', '')}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container-x">
          <Reveal>
            <SectionHead center eyebrow="FAQ" title="Questions fréquentes" />
          </Reveal>

          <div className="mx-auto mt-8 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQ.map((item, i) => (
              <details key={item.q} className="group p-5 sm:p-6" open={i === 0}>
                <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-bold text-slate-900 sm:text-base">
                  {item.q}
                  <span
                    className="mt-0.5 text-slate-400 transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-2 sm:pt-12">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-blue-50/60 p-5 text-center shadow-soft sm:p-12">
            <span className="badge-tag bg-white text-brand-dark shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Assistance 7j/7
            </span>
            <h2 className="mt-3 text-2xl font-black text-slate-900 text-balance sm:text-4xl">
              Une question avant de vous abonner ?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
              Écrivez-nous : nous répondons sans pression commerciale, et nous vous dirons
              franchement si ce service n’est pas adapté à votre situation.
            </p>

            <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
              <CtaButtons secondary />
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-slate-500">
              18+ · Jouez responsable. Les paris sportifs comportent des risques de perte et
              d’addiction. Aucun résultat n’est garanti.{' '}
              <Link to="/jeu-responsable" className="font-semibold text-brand-dark hover:underline">
                Aide et prévention
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
