import { SUPPORTED_PLATFORMS } from '../lib/validation'

interface UrlInputGroupProps {
  urls: string[]
  onChange: (urls: string[]) => void
  errors: string[]
  count: number
  /** Wechselt zum Datei-Upload, wenn das Portal nicht lesbar ist (nur Einzelanalyse). */
  onUpload?: () => void
}

export default function UrlInputGroup({ urls, onChange, errors, count, onUpload }: UrlInputGroupProps) {
  const handleChange = (index: number, value: string) => {
    const updated = [...urls]
    updated[index] = value
    onChange(updated)
  }

  return (
    <div className="space-y-3">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <label htmlFor={`bestell-link-${i}`} className="block text-[11px] font-medium tracking-widest uppercase text-ink-light mb-1.5">
            {count > 1 ? `Immobilie ${i + 1}` : 'Link zum Immobilienangebot einfügen'}
          </label>
          <input
            id={`bestell-link-${i}`}
            type="url"
            aria-invalid={errors[i] ? true : undefined}
            aria-describedby={errors[i] ? `bestell-link-${i}-fehler` : undefined}
            data-offen={Boolean(errors[i])}
            value={urls[i] || ''}
            onChange={(e) => handleChange(i, e.target.value)}
            placeholder="https://www.immowelt.de/expose/..."
            maxLength={2048}
            className={`w-full px-4 py-3 border rounded-lg bg-cream text-ink text-sm font-body outline-none transition-colors focus:border-green focus:bg-white placeholder:text-ink-light placeholder:font-light ${errors[i] ? 'border-red-400' : 'border-ink/20'}`}
          />
          {errors[i] && (
            <p id={`bestell-link-${i}-fehler`} className="text-red-700 text-xs mt-1">
              {errors[i]}
              {count === 1 && urls[i]?.trim() && onUpload && (
                <>
                  {' '}
                  <button type="button" onClick={onUpload} className="underline font-medium cursor-pointer">Jetzt hochladen</button>
                </>
              )}
            </p>
          )}
        </div>
      ))}
      {count === 1 && (
        <p className="text-xs text-ink-mid leading-relaxed">
          Wir erstellen daraus eine strukturierte Ersteinschätzung mit Markthinweisen, Kostenschätzungen und Prüfempfehlungen.
        </p>
      )}
      <p className="text-[11px] text-ink-light">
        Unterstützt: {SUPPORTED_PLATFORMS}
      </p>
    </div>
  )
}
