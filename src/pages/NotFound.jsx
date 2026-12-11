import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const LINKS = [
  {
    to: '/',
    title: 'Accueil',
    text: 'Analyses sportives transparentes, sans promesse de gains.',
  },
  {
    to: '/abonnement-pronostics',
    title: 'Abonnement',
    text: 'Pronostics VIP à 10 000 FCFA/mois, sans gestion de compte.',
  },
  {
    to: '/compte-russe',
    title: 'Guide compte russe',
    text: 'Créer et configurer votre compte vous-même, en évitant les arnaques.',
  },
]

export default function NotFound() {
  useEffect(() => {
    // Les métadonnées (dont noindex) sont appliquées par <Seo />.
    document.body.dataset.route = '404'
    return () => {
      delete document.body.dataset.route
    }
  }, [])

  return (
    <section className="section">
      <div className="container-x">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-3 text-[1.7rem] font-black leading-[1.15] tracking-tight text-slate-900 text-balance sm:text-4xl">
          Cette page n’existe pas
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Le lien est peut-être obsolète ou mal orthographié. Voici les pages utiles du site.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="fintech-card block p-5 transition hover:border-brand"
            >
              <p className="text-base font-bold text-slate-900">{link.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{link.text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-deep">
                Ouvrir
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
