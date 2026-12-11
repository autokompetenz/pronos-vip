import { useState } from 'react'

const RISK_LEVELS = [0.5, 1, 2, 5]

const nf = (n) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
    .format(Math.round(n))
    .replace(/[\u202f\u00a0]/g, ' ')

/**
 * Calculateur de bankroll : outil pédagogique pour dimensionner une mise.
 * Il ne prédit aucun gain et n’encourage pas à parier.
 */
export default function BankrollCalculator() {
  const [bankroll, setBankroll] = useState(50000)
  const [risk, setRisk] = useState(2)
  const [odds, setOdds] = useState(1.8)

  const safeBankroll = Number.isFinite(bankroll) && bankroll > 0 ? bankroll : 0
  const safeOdds = Number.isFinite(odds) && odds > 1 ? odds : 1.01
  const stake = safeBankroll * (risk / 100)
  const potentialGain = stake * safeOdds - stake
  const potentialReturn = stake * safeOdds

  return (
    <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-card">
      <div className="border-b border-slate-100 bg-gradient-to-br from-blue-50/80 via-white to-white p-5 sm:p-8">
        <span className="badge-tag bg-brand-light text-brand-deep">Outil pédagogique</span>
        <h2 className="mt-2 text-lg font-black leading-tight text-slate-900 sm:text-xl">
          Calculez la taille de votre mise
        </h2>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-600">
          Un pari se dimensionne par rapport à votre capital, jamais par rapport à un gain espéré.
        </p>
      </div>

      <div className="p-5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bankroll-capital"
              className="text-[11px] font-bold uppercase tracking-wider text-slate-600"
            >
              Capital que vous acceptez de risquer
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-dark">
              <input
                id="bankroll-capital"
                type="number"
                inputMode="numeric"
                min="0"
                step="1000"
                value={bankroll}
                onChange={(event) => setBankroll(Number(event.target.value))}
                className="tnum w-full bg-transparent text-base font-bold text-slate-900 outline-none"
              />
              <span className="text-xs font-bold text-slate-500">FCFA</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="bankroll-odds"
              className="text-[11px] font-bold uppercase tracking-wider text-slate-600"
            >
              Cote du pari
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-dark">
              <input
                id="bankroll-odds"
                type="number"
                inputMode="decimal"
                min="1.01"
                max="20"
                step="0.1"
                value={odds}
                onChange={(event) => setOdds(Number(event.target.value))}
                className="tnum w-full bg-transparent text-base font-bold text-slate-900 outline-none"
              />
              <span className="text-xs font-bold text-slate-500">x</span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
          Part du capital risquée sur ce pari
        </p>
        <div
          role="group"
          aria-label="Part du capital risquée"
          className="mt-2 grid grid-cols-4 gap-2"
        >
          {RISK_LEVELS.map((level) => {
            const active = risk === level
            return (
              <button
                key={level}
                type="button"
                onClick={() => setRisk(level)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-xl border px-2 text-sm font-black transition-colors ${
                  active
                    ? 'border-brand-dark bg-brand-light text-brand-deep'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {String(level).replace('.', ',')} %
              </button>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
          <div className="rounded-xl border border-blue-200 bg-white p-3">
            <span className="text-[11px] font-bold text-brand-deep">Mise à placer</span>
            <p className="tnum mt-0.5 text-xl font-black leading-tight text-slate-900">
              {nf(stake)} FCFA
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <span className="text-[11px] text-slate-600">Gain net si le pari passe</span>
            <p className="tnum mt-1 text-sm font-black text-emerald-600 sm:text-lg">
              + {nf(potentialGain)} FCFA
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <span className="text-[11px] text-slate-600">Perte si le pari échoue</span>
            <p className="tnum mt-1 text-sm font-black text-danger-text sm:text-lg">
              − {nf(stake)} FCFA
            </p>
          </div>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          Retour brut possible : {nf(potentialReturn)} FCFA. Calcul indicatif : aucun résultat n’est
          garanti. Ne misez jamais de l’argent dont vous avez besoin.
        </p>
      </div>
    </div>
  )
}
