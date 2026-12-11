import { Link } from 'react-router-dom'
import CtaButtons from '../components/CtaButtons.jsx'
import { Reveal, SectionHead } from '../components/ui.jsx'

const STEPS = [
  {
    icon: '🪪',
    title: '1. Créer le compte vous-même',
    text: 'Inscription sur le site officiel ou l’application de l’opérateur, avec vos vraies informations. Utilisez un email et un numéro de téléphone auxquels vous avez accès.',
  },
  {
    icon: '💱',
    title: '2. Choisir la devise',
    text: 'La devise du compte (XOF, EUR, USD…) conditionne les frais de change et les méthodes de retrait. Elle ne peut pas toujours être modifiée après coup : vérifiez avant de valider.',
  },
  {
    icon: '✅',
    title: '3. Vérifier votre identité',
    text: 'La plupart des opérateurs demandent une pièce d’identité et parfois un justificatif de domicile avant le premier retrait. Préparez des documents authentiques et à votre nom.',
  },
  {
    icon: '🔐',
    title: '4. Sécuriser l’accès',
    text: 'Mot de passe unique, double authentification si disponible, et jamais de partage de vos identifiants. Personne n’a besoin de votre mot de passe pour vous vendre des pronostics.',
  },
]

const WARNINGS = [
  {
    title: 'Les conditions de l’opérateur',
    text: 'Contourner les restrictions géographiques ou créer un compte avec de fausses informations peut entraîner le blocage du compte et la perte du solde. Lisez les CGU avant toute manipulation.',
  },
  {
    title: 'La loi de votre pays',
    text: 'Les paris sportifs ne sont pas autorisés partout, et les règles varient. Il vous appartient de vérifier la législation applicable là où vous résidez.',
  },
  {
    title: 'Les « comptes encodés » vendus en ligne',
    text: 'Un compte vendu par un tiers reste lié à l’identité de ce tiers. Vous n’en êtes pas propriétaire et vous pouvez perdre l’accès du jour au lendemain. C’est un risque, pas un avantage.',
  },
  {
    title: 'Les matchs truqués',
    text: 'Aucun match professionnel n’est « truqué » pour un particulier. Les offres de matchs truqués ou de coupons garantis sont des arnaques, et parfois des infractions pénales.',
  },
]

const FAQ_GUIDE = [
  {
    q: 'Vendez-vous des comptes 1xBet russes ?',
    a: 'Non. Ce guide explique comment créer et configurer votre propre compte. Nous ne vendons, ne louons et ne gérons aucun compte.',
  },
  {
    q: 'Faut-il un VPN pour avoir un compte russe ?',
    a: 'Certains utilisateurs utilisent un VPN pour accéder à une version régionale du site. Cela ne rend pas le compte « authentique » et peut déclencher les contrôles de l’opérateur. Vérifiez les CGU et la loi locale avant toute utilisation.',
  },
  {
    q: 'Pourquoi les cotes russes semblent-elles différentes ?',
    a: 'Chaque version régionale d’un opérateur peut proposer des marchés, des marges et des limites différents. Une cote plus élevée ne signifie pas un gain plus probable : la marge de l’opérateur reste présente.',
  },
  {
    q: 'Peut-on retirer ses gains en Mobile Money ?',
    a: 'Cela dépend de l’opérateur, du pays et de la devise du compte. Les délais annoncés sont indicatifs et peuvent varier. Prévoyez la vérification d’identité avant votre premier retrait.',
  },
  {
    q: 'Un compte russe permet-il de gagner plus ?',
    a: 'Non. Aucun type de compte ne garantit un gain. Les paris sportifs restent un jeu à espérance négative pour le parieur, quel que soit le pays du compte.',
  },
]

export default function CompteRusse() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white pb-12 pt-8 sm:pb-20 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
          <div className="absolute -left-24 top-48 h-52 w-52 rounded-full bg-emerald-200/30 blur-3xl" />
        </div>

        <div className="container-x">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark shadow-sm backdrop-blur sm:text-xs">
              🇷🇺 Guide gratuit · aucun compte vendu
            </p>

            <h1 className="mt-4 text-[1.7rem] font-black leading-[1.15] tracking-tight text-slate-900 text-balance sm:text-5xl lg:text-6xl">
              Compte 1xBet russe : le guide pour le créer{' '}
              <span className="text-brand">vous-même</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 text-pretty sm:mt-5 sm:text-lg">
              Ce qu’est réellement un « compte russe », comment le configurer, et les risques
              concrets à connaître. Un contenu informatif, sans vente de compte ni promesse de gain.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <Link to="/abonnement-pronostics" className="btn btn--primary w-full px-6 sm:w-auto">
                Voir nos analyses pronostics
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/jeu-responsable" className="btn btn--ghost w-full px-6 sm:w-auto">
                Jeu responsable
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-slate-100 bg-slate-50/70">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow="Les bases"
              title="Qu’appelle-t-on un « compte 1xBet russe » ?"
              sub="Il s’agit d’un compte ouvert sur la version régionale du site destinée à la Russie. Les marchés affichés, la devise et les plafonds peuvent différer d’une version à l’autre."
            />
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Le drapeau affiché sur un profil indique la région déclarée du compte, pas une
                compétence particulière ni un avantage garanti. La plupart des différences visibles
                viennent des marchés proposés (championnat russe, sports locaux) et de la devise du
                compte.
              </p>
              <p>
                Une cote plus élevée ne veut pas dire un meilleur pari : elle peut simplement
                refléter une marge différente ou un marché moins liquide. Le seul élément qui
                compte sur le long terme reste la sélection des paris et la maîtrise de la mise.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow="Pas à pas"
              title="Créer et configurer votre compte"
              sub="Le parcours standard, à adapter selon le pays et la réglementation locale."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <article className="fintech-card flex h-full flex-col p-5 sm:p-6">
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

      <section className="section border-y border-slate-100 bg-slate-50/70" id="vigilance">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow="Points de vigilance"
              title="Ce que les vendeurs de comptes ne disent pas"
              sub="Un compte tiers ou manipulé peut être fermé à tout moment, avec le solde qui reste dessus."
            />
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {WARNINGS.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="fintech-card h-full border-slate-200 p-5 sm:p-6">
                  <h3 className="flex items-start gap-2 text-base font-black text-slate-900">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger-light text-[11px] font-black text-danger-text"
                      aria-hidden="true"
                    >
                      !
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container-x">
          <Reveal>
            <SectionHead center eyebrow="FAQ" title="Questions fréquentes sur le compte russe" />
          </Reveal>

          <div className="mx-auto mt-8 max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQ_GUIDE.map((item, i) => (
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
          <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-blue-50/60 p-5 sm:p-10">
            <div className="text-center">
              <h2 className="text-xl font-black leading-tight text-slate-900 text-balance sm:text-3xl">
                Un compte bien configuré ne remplace pas une méthode
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Nos abonnés reçoivent des analyses argumentées et une méthode de gestion de
                bankroll. Le compte, lui, reste le vôtre.
              </p>
              <div className="mx-auto mt-6 flex max-w-md justify-center">
                <CtaButtons />
              </div>
            </div>
          </div>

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
