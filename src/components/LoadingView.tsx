import { useEffect, useState } from 'react'

const STATUS_MESSAGES = [
  'Zahlung wird bestätigt…',
  'Immobilie wird analysiert…',
  'Marktdaten werden recherchiert…',
  'Bodenrichtwerte werden abgeglichen…',
  'Standort wird bewertet…',
  'Energieanalyse wird erstellt…',
  'Finanzierung wird durchgerechnet…',
  'Risikobewertung läuft…',
  'Ergebnisse werden aufbereitet…',
  'Fast fertig — noch wenige Sekunden…',
]

interface LoadingViewProps {
  error?: string | null
  onRetry?: () => void
  timedOut?: boolean
  progress?: { completed: number; total: number } | null
}

export default function LoadingView({ error, onRetry, timedOut, progress }: LoadingViewProps) {
  const [msgIndex, setMsgIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (error || timedOut) return
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % STATUS_MESSAGES.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [error, timedOut])

  useEffect(() => {
    if (error || timedOut) return
    const t = setInterval(() => setElapsed(e => e + 1), 1000)
    return () => clearInterval(t)
  }, [error, timedOut])

  if (timedOut) {
    return (
      <div className="text-center py-16">
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-5 py-4 inline-block mb-4">
          <div className="text-amber-800 text-sm font-medium mb-1">Die Analyse dauert etwas länger als erwartet</div>
          <div className="text-amber-700 text-xs">Ihre Zahlung wurde erfasst. Sie erhalten das Ergebnis per E-Mail, sobald es fertig ist. Dieses Fenster können Sie schließen.</div>
        </div>
        {onRetry && (
          <div>
            <button
              onClick={onRetry}
              className="bg-green text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-green-mid transition-colors"
            >
              Ergebnis laden
            </button>
          </div>
        )}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <div className="bg-red-50 border border-red-200 rounded-lg px-5 py-4 text-red-800 text-sm inline-block mb-4">
          {error}
        </div>
        {onRetry && (
          <div>
            <button
              onClick={onRetry}
              className="text-green text-sm font-medium hover:text-green-mid transition-colors"
            >
              Erneut versuchen
            </button>
          </div>
        )}
      </div>
    )
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return m > 0 ? `${m}:${sec.toString().padStart(2, '0')}` : `0:${sec.toString().padStart(2, '0')}`
  }

  // Simulated progress (0-95%) based on elapsed time, completes at ~180s
  const totalEstimate = progress && progress.total > 1 ? progress.total * 150 : 150
  const simulatedPct = Math.min(95, Math.round((elapsed / totalEstimate) * 100))

  // Real progress from API (if multi-URL)
  const realPct = progress && progress.total > 0
    ? Math.round((progress.completed / progress.total) * 100)
    : null

  const displayPct = realPct !== null ? Math.max(realPct, simulatedPct) : simulatedPct

  return (
    <div className="text-center py-16">
      <div className="flex flex-col items-center gap-5 max-w-sm mx-auto">
        {/* Status message */}
        <div className="flex items-center justify-center gap-3 bg-green-light border border-green/20 rounded-lg px-5 py-4 w-full">
          <div className="w-4 h-4 border-2 border-green/25 border-t-green rounded-full animate-spin shrink-0" />
          <div className="text-sm text-green font-medium">{STATUS_MESSAGES[msgIndex]}</div>
        </div>

        {/* Progress bar */}
        <div className="w-full">
          <div className="flex justify-between text-xs text-ink-mid mb-1.5">
            <span>{formatTime(elapsed)}</span>
            <span>{displayPct}%</span>
          </div>
          <div className="w-full h-2 bg-ink/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-green rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${Math.max(displayPct, 3)}%` }}
            />
          </div>
        </div>

        {/* Multi-URL progress */}
        {progress && progress.total > 1 && (
          <div className="text-center">
            <p className="text-ink-mid text-sm font-medium">
              {progress.completed === 0
                ? `Immobilie 1 von ${progress.total} wird analysiert`
                : progress.completed >= progress.total
                  ? `Alle ${progress.total} Immobilien analysiert`
                  : `Immobilie ${progress.completed + 1} von ${progress.total} wird analysiert`
              }
            </p>
            {progress.completed > 0 && (
              <p className="text-green text-xs mt-1 font-medium">✓ {progress.completed} von {progress.total} fertig</p>
            )}
          </div>
        )}

        {/* Info text */}
        <p className="text-ink-light text-xs">
          Die Analyse dauert meist rund 30 Minuten. Sie können dieses Fenster schließen, wir schicken Ihnen das Ergebnis per E-Mail.
        </p>
      </div>
    </div>
  )
}
