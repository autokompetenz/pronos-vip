/**
 * Configuration centrale du site.
 * Modifiez ce fichier plutôt que les pages : prix, contacts et mentions légales.
 */

export const SITE_NAME = 'COMPTE 1XBET RUSSE'

/* Contacts */
export const TELEGRAM = 'https://t.me/pronosfifa_bet'
export const TELEGRAM_TEXT = '@pronosfifa_bet'
export const PHONE = '+1 (971) 865-9629'
export const PHONE_HREF = 'tel:+19718659629'
export const WHATSAPP = 'https://wa.me/19718659629'

/* Offre honnête : abonnement à des analyses, sans dépôt ni gestion de compte. */
export const OFFER = {
  name: 'Abonnement Pronostics VIP',
  price: '10 000 FCFA',
  short: '10 000 F/mois',
  period: '/ mois',
  amount: 10000,
  currency: 'XOF',
  commitment: 'Sans engagement — résiliable à tout moment.',
  channel: 'Telegram',
}

/* Identité de l'éditeur — À COMPLÉTER avant la mise en production. */
export const LEGAL = {
  publisher: '[À COMPLÉTER — nom de la structure]',
  status: '[À COMPLÉTER — statut juridique]',
  address: '[À COMPLÉTER — adresse]',
  country: '[À COMPLÉTER — pays]',
  email: '[À COMPLÉTER — email de contact]',
  phone: '[À COMPLÉTER — téléphone]',
  registration: '[À COMPLÉTER — numéro d’immatriculation]',
  publicationManager: '[À COMPLÉTER — responsable de publication]',
  host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
}

export const HAS_LEGAL_PLACEHOLDERS = Object.values(LEGAL).some((value) =>
  String(value).includes('À COMPLÉTER')
)
