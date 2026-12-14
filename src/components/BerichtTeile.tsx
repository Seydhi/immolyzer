import { Fragment, type ReactNode } from 'react'
import { SCHAETZ_MARKE, schaetzwertMarkieren, wertUndNotiz, wertUndZusatz } from '../lib/text'

// Bausteine, die Standard- und Premium-Teil des Berichts gemeinsam nutzen.
// Grundregel: Kein Text der Analyse wird abgeschnitten. Lange Angaben werden in Wert und
// Anmerkung geteilt, aber immer vollständig gezeigt.

const SCHAETZ_TOOLTIP = 'Schätzwert auf Basis regionaler Durchschnittswerte; nicht objektspezifisch.'

/** Bis zu dieser Länge bleibt ein Wert mit seiner Klammer in einer Zeile. */
const KURZ = 42

export function SchaetzBadge({ className = '' }: { className?: string }) {
  return (
    <span
      title={SCHAETZ_TOOLTIP}
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 bg-amber-50 border border-amber-200 rounded font-body text-[10px] leading-tight text-amber-800 font-medium align-middle max-w-full ${className}`}
    >
      <svg aria-hidden="true" width="11" height="11" viewBox="0 0 20 20" fill="currentColor" className="shrink-0">
        <path fillRule="evenodd" d="M18 10A8 8 0 112 10a8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
      </svg>
      Regionaler Schätzwert
    </span>
  )
}

/** Vollständiger Text; das Abzeichen steht genau dort, wo die Analyse „regionaler Schätzwert“ vermerkt hat. */
export function MitAbzeichen({ text }: { text?: string }) {
  if (!text?.trim()) return <span className="text-ink-light">—</span>
  const teile = schaetzwertMarkieren(text).split(SCHAETZ_MARKE)
  return (
    <>
      {teile.map((teil, i) => (
        <Fragment key={i}>
          {i > 0 && <SchaetzBadge className="mx-0.5" />}
          {teil}
        </Fragment>
      ))}
    </>
  )
}

/** Kurzer Wert, darunter klein die Anmerkung oder der Rechenweg. Kurze Angaben bleiben in einer Zeile. */
export function WertMitNotiz({ text, klein = 'text-[11.5px] text-ink-light' }: { text?: string; klein?: string }) {
  if (!text?.trim()) return <span className="text-ink-light">—</span>
  const { wert, notiz, geschaetzt, rechenweg } = wertUndNotiz(text)
  if (!notiz || (!rechenweg && wert.length + notiz.length <= KURZ)) return <MitAbzeichen text={text} />
  return (
    <>
      <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
        <span className="min-w-0">{wert}</span>
        {geschaetzt && <SchaetzBadge />}
      </span>
      <span className={`block leading-snug mt-0.5 ${klein}`}>{notiz}</span>
    </>
  )
}

/** Betrag groß, Erläuterung klein darunter. Ganze Sätze ohne Zahl am Anfang bleiben in Textgröße. */
export function GrosserWert({ text, gross = 'text-lg', klein = 'text-ink-light' }: { text?: string; gross?: string; klein?: string }) {
  const { wert, zusatz } = wertUndZusatz(text)
  const istSatz = !zusatz && wert.length > KURZ
  return (
    <>
      <div className={`[overflow-wrap:anywhere] ${istSatz ? 'text-sm leading-snug' : `font-display font-medium leading-tight ${gross}`}`}>
        <MitAbzeichen text={wert} />
      </div>
      {zusatz && (
        <div className={`text-[11.5px] leading-snug mt-1 [overflow-wrap:anywhere] ${klein}`}>
          <MitAbzeichen text={zusatz} />
        </div>
      )}
    </>
  )
}

/** Liste aus Bezeichnung und Wert, gemeinsam für beide Berichtsteile. */
export function KVListe({ children }: { children: ReactNode }) {
  return <dl className="text-[13.5px]">{children}</dl>
}

/**
 * Eine Zeile der Liste. Kurze Werte stehen neben der Bezeichnung, lange am Handy darunter:
 * In der halben Breite wären sie unlesbar.
 */
export function KVZeile({ label, value, i = 0, betont, summe }: { label: string; value?: string; i?: number; betont?: boolean; summe?: boolean }) {
  const lang = (value?.length ?? 0) > KURZ
  const hintergrund = summe ? 'bg-green/5 font-medium text-green' : i % 2 === 1 ? 'bg-cream/50' : ''
  return (
    <div className={`druck-zeile flex gap-x-3 px-3.5 py-2 border-b border-ink/8 last:border-b-0 ${lang ? 'max-sm:flex-col max-sm:gap-y-0.5 max-sm:py-2.5' : ''} ${hintergrund}`}>
      <dt className={`w-[43%] sm:w-[36%] shrink-0 pt-px text-xs font-medium tracking-wide [overflow-wrap:anywhere] ${lang ? 'max-sm:w-full' : ''} ${summe ? 'text-green' : 'text-ink-light'}`}>{label}</dt>
      <dd className={`min-w-0 flex-1 leading-snug [overflow-wrap:anywhere] ${betont ? 'font-medium text-green' : ''} ${summe ? 'font-display text-base' : ''}`}>
        <WertMitNotiz text={value} />
      </dd>
    </div>
  )
}

/** Aufklappbare Karte. Im Druck und im PDF ist der Inhalt immer zu sehen. */
export function Aufklappkarte({ title, hinweis, expanded, onToggle, children }: {
  title: string
  hinweis?: string
  expanded: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <div className="druck-umbruch bg-white border border-ink/10 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={expanded}
        className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left text-xs font-medium text-green bg-green/5 hover:bg-green/8 transition-colors"
      >
        <span className="min-w-0">
          <span className="block tracking-wider uppercase">{title}</span>
          {hinweis && <span className="block mt-0.5 font-normal text-ink-mid leading-snug">{hinweis}</span>}
        </span>
        <span aria-hidden="true" className={`shrink-0 transform transition-transform ${expanded ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {/* Im Druck/PDF sind Buttons ausgeblendet und eingeklappte Abschnitte sollen nicht fehlen:
          Titel als Text und Inhalt dort immer zeigen. */}
      <div className="druck-kopf hidden print:block px-4 py-2 text-xs font-medium text-green tracking-wider uppercase bg-green/5">{title}</div>
      <div className={expanded ? '' : 'hidden print:block'}>{children}</div>
    </div>
  )
}
