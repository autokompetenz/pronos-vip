import { Link } from 'react-router-dom'
import { LEGAL, OFFER, TELEGRAM, TELEGRAM_TEXT } from '../config.js'
import { Reveal, SectionHead } from '../components/ui.jsx'

const METHOD = [
  {
    title: 'Sélection, pas prédiction',
    text: 'Nous analysons les marchés et écartons les paris dont la cote nous semble trop faible au regard du risque. Aucune sélection n’est présentée comme certaine.',
  },
  {
    title: 'Mise encadrée',
    text: 'Chaque analyse indique une part maximale du capital à engager. L’objectif est de limiter les pertes, pas de promettre des gains.',
  },
  {
    title: 'Historique conservé',
    text: 'Les pronostics sont publiés avant les matchs et conservés tels quels. Nos abonnés voient aussi les séries perdantes.',
  },
]

export default function Presentation() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pb-10 pt-8 sm:pb-20 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
          <div className="absolute -left-20 top-40 h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl" />
        </div>
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow">À propos</p>
            <h1 className="mt-3 text-[1.7rem] font-black leading-[1.15] tracking-tight text-slate-900 text-balance sm:text-5xl">
              Un service d’analyses, pas une promesse de fortune
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 text-pretty sm:mt-5 sm:text-lg">
              {OFFER.name} est un abonnement à des analyses sportives. Nous ne gérons pas les
              comptes de nos abonnés et nous ne touchons aucune commission sur leurs gains.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-y border-slate-100 bg-slate-50/70">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow="Notre méthode"
              title="Trois principes simples"
              sub="Ils expliquent aussi pourquoi nous refusons certains discours très répandus dans le milieu des pronostics."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-6">
            {METHOD.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="fintech-card h-full p-5 sm:p-6">
                  <span className="text-xs font-black text-brand-deep">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-2 text-base font-black text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <Reveal>
              <div>
                <SectionHead
                  eyebrow="Éditeur"
                  title="Qui édite ce site ?"
                  sub="Les informations ci-dessous doivent être complétées avant la mise en production."
                />
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-bold text-slate-900">Structure :</dt>
                    <dd className="text-slate-600">{LEGAL.publisher}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-bold text-slate-900">Statut :</dt>
                    <dd className="text-slate-600">{LEGAL.status}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-bold text-slate-900">Adresse :</dt>
                    <dd className="text-slate-600">
                      {LEGAL.address}, {LEGAL.country}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-bold text-slate-900">Contact :</dt>
                    <dd className="text-slate-600">{LEGAL.email}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm text-slate-600">
                  Les détails complets figurent dans les{' '}
                  <Link to="/mentions-legales" className="font-semibold text-brand-dark hover:underline">
                    mentions légales
                  </Link>
                  .
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="fintech-card p-5 sm:p-7">
                <h2 className="text-lg font-black text-slate-900">Nous contacter</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Une question sur le fonctionnement de l’abonnement, une demande de résiliation ou
                  un signalement : écrivez-nous, nous répondons sous 48 h ouvrées.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li>
                    Telegram :{' '}
                    <a
                      href={TELEGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-dark hover:underline"
                    >
                      {TELEGRAM_TEXT}
                    </a>
                  </li>
                  <li>
                    Email :{' '}
                    <span className="text-slate-600">{LEGAL.email}</span>
                  </li>
                </ul>
                <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-[11px] leading-relaxed text-slate-600">
                  Nous ne demandons jamais vos identifiants de compte de pari, ni un dépôt, ni un
                  paiement en dehors de l’abonnement.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-slate-50/70">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">Jeu responsable</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Les paris sportifs ne sont pas une source de revenus. Fixez-vous un budget, ne
              rattrapez jamais une perte, et arrêtez si le jeu cesse d’être un loisir. Nos pages{' '}
              <Link to="/jeu-responsable" className="font-semibold text-brand-dark hover:underline">
                jeu responsable
              </Link>{' '}
              et{' '}
              <Link to="/cgv" className="font-semibold text-brand-dark hover:underline">
                CGV
              </Link>{' '}
              détaillent ces règles.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
