import { OFFER, PHONE, PHONE_HREF, TELEGRAM, TELEGRAM_TEXT, WHATSAPP } from '../config.js'

export { PHONE, PHONE_HREF, TELEGRAM, TELEGRAM_TEXT, WHATSAPP }

export default function CtaButtons({ secondary = false }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        className="btn btn--primary w-full px-6 sm:w-auto"
        href={TELEGRAM}
        target="_blank"
        rel="noopener noreferrer"
      >
        S’abonner — {OFFER.short}
        <span aria-hidden="true">→</span>
      </a>
      {secondary && (
        <a
          className="btn btn--ghost w-full px-6 sm:w-auto"
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
        >
          Poser une question
        </a>
      )}
    </div>
  )
}
