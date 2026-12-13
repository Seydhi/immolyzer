interface HeroSectionProps {
  onCta: () => void
}

export default function HeroSection({ onCta }: HeroSectionProps) {
  return (
    <section className="text-center py-12 sm:py-16 px-4">
      <h1 lang="de" className="font-display text-[1.625rem] sm:text-4xl md:text-5xl font-semibold text-green leading-tight mb-4 max-w-3xl mx-auto hyphens-auto sm:hyphens-none text-balance break-words [word-break:break-word]">
        Immobilie vor dem Kauf prüfen lassen{' '}
        <span className="block text-xl sm:text-3xl md:text-4xl mt-1 font-medium">
          Preis, Nebenkosten und Risiken kennen, bevor Sie unterschreiben
        </span>
      </h1>
      <p className="text-ink-mid text-base sm:text-lg font-light max-w-2xl mx-auto mb-4 leading-relaxed">
        Link zum Inserat einfügen oder Exposé als PDF hochladen. Sie erhalten per E-Mail: Preisvergleich mit der Region, alle Kaufnebenkosten, Risiken, offene Fragen und ein fertiges Schreiben für die Preisverhandlung.
      </p>
      <p className="text-ink-light text-sm sm:text-base font-light max-w-xl mx-auto mb-8 leading-relaxed">
        Unabhängig vom Makler, mit Quellenangaben und klar markierten Schätzwerten.
      </p>
      <button
        onClick={onCta}
        className="bg-green text-cream px-8 py-3.5 rounded-lg font-medium text-base hover:bg-green-mid active:scale-[0.98] transition-all shadow-sm"
      >
        Exposé jetzt prüfen, ab 19 €
      </button>
      <p className="mt-3 text-sm">
        <a href="/kostenloser-expose-check" className="text-green underline underline-offset-4 hover:text-green-mid">
          Oder zuerst kostenlos prüfen: Sofort-Check ohne Anmeldung
        </a>
      </p>
      <div className="mt-6 flex items-center justify-center gap-6 text-xs text-ink-light">
        <span className="flex items-center gap-1.5">
          <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          Ab 19 € pro Analyse
        </span>
        <span className="flex items-center gap-1.5">
          <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          Ergebnis per E-Mail
        </span>
        <span className="flex items-center gap-1.5">
          <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          Kein Account nötig
        </span>
      </div>
      {/* Definitionssatz: eine in sich geschlossene Aussage darüber, was ImmoPrüf ist
          (für Leser und für KI-Suchsysteme zitierbar). Bewusst klein und unter dem CTA. */}
      <p className="text-ink-light text-[13px] max-w-2xl mx-auto mt-6 leading-relaxed">
        ImmoPrüf (immopruef.de) ist ein Online-Tool für Immobilienkäufer und Kapitalanleger in Deutschland, das aus einem
        Exposé-Link oder PDF eine strukturierte, KI-gestützte Ersteinschätzung zu Preis, Kaufnebenkosten, Standort,
        Risiken und Finanzierung erstellt (ab 19 €, Premium-Report 79 €), käuferseitig und ohne Weitergabe von Daten
        an Makler.
      </p>
    </section>
  )
}
