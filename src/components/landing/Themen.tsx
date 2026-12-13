// Einstieg zu allen Rechnern und den meistgesuchten Ratgebern, nach Kaufphase sortiert.
// Die Startseite ist die Seite mit dem größten Gewicht: Was hier direkt verlinkt ist,
// finden Leser und Suchmaschinen mit einem Klick statt über die Blog-Übersicht.

const RECHNER: [string, string][] = [
  ['/kostenloser-expose-check', 'Kostenloser Exposé-Check'],
  ['/grunderwerbsteuer-rechner', 'Kaufnebenkosten-Rechner'],
  ['/notarkosten-rechner', 'Notarkosten-Rechner'],
  ['/budgetrechner', 'Budgetrechner'],
  ['/tilgungsrechner', 'Tilgungsrechner'],
  ['/mieten-oder-kaufen-rechner', 'Mieten-oder-Kaufen-Rechner'],
  ['/mietrendite-rechner', 'Mietrendite-Rechner'],
  ['/instandhaltungsruecklage-rechner', 'Instandhaltungsrücklage-Rechner'],
  ['/wohnflaechen-rechner', 'Wohnflächenrechner'],
  ['/kaufnebenkosten-index', 'Kaufnebenkosten je Bundesland'],
  ['/bodenrichtwerte', 'Bodenrichtwerte aller Bundesländer'],
]

const THEMEN: { titel: string; links: [string, string][] }[] = [
  {
    titel: 'Unterlagen und Recht',
    links: [
      ['unterlagen-vor-immobilienkauf', 'Unterlagen beim Hauskauf'],
      ['grundbuch-lesen', 'Grundbuch richtig lesen'],
      ['teilungserklaerung-pruefen', 'Teilungserklärung prüfen'],
      ['baulasten-grunddienstbarkeiten', 'Baulasten und Grunddienstbarkeiten'],
      ['hauskauf-absagen-vor-notartermin', 'Notartermin verschieben oder absagen'],
      ['fristen-immobilienkauf', 'Fristen beim Immobilienkauf'],
    ],
  },
  {
    titel: 'Kosten und Steuern',
    links: [
      ['grunderwerbsteuer-2026-bundeslaender', 'Grunderwerbsteuer nach Bundesland'],
      ['grunderwerbsteuer-sparen-inventar', 'Grunderwerbsteuer sparen mit Inventar'],
      ['notarkosten-grundbuchkosten-immobilienkauf', 'Notar- und Grundbuchkosten'],
      ['maklerprovision-immobilienkauf', 'Maklerprovision beim Kauf'],
      ['nebenkosten-laufende-kosten', 'Laufende Kosten im Eigenheim'],
      ['hausgeld-pro-qm', 'Hausgeld pro m²: was ist normal?'],
    ],
  },
  {
    titel: 'Besichtigung',
    links: [
      ['besichtigung-vorbereitung', 'Checkliste für die Hausbesichtigung'],
      ['zweite-besichtigung-checkliste', 'Zweite Besichtigung'],
      ['keine-rueckmeldung-makler', 'Keine Rückmeldung vom Makler'],
      ['immobilien-check-vor-kauf', 'Immobilien-Check vor dem Kauf'],
      ['bausachverstaendiger-hauskauf-kosten', 'Bausachverständiger: Kosten'],
    ],
  },
  {
    titel: 'Zustand und Sanierung',
    links: [
      ['sanierungskosten-tabelle-2026', 'Sanierungskosten: Tabelle 2026'],
      ['baujahr-und-modernisierung', 'Baujahr und Modernisierung'],
      ['elektroinstallation-altbau-pruefen', 'Elektroinstallation im Altbau'],
      ['immobilie-zustand-pruefen-leitfaden', 'Zustand einer Immobilie prüfen'],
      ['energieausweis-2027-was-sich-aendert', 'Energieausweis 2027'],
    ],
  },
  {
    titel: 'Finanzierung',
    links: [
      ['baufinanzierung-leitfaden', 'Baufinanzierung: der Leitfaden'],
      ['wie-viel-haus-kann-ich-mir-leisten', 'Wie viel Haus kann ich mir leisten?'],
      ['annuitaetendarlehen-erklaert', 'Annuitätendarlehen erklärt'],
      ['sondertilgung-sinnvoll', 'Wann lohnt sich Sondertilgung?'],
      ['kfw-wohneigentum-familien-2026', 'KfW-Förderung für Familien'],
    ],
  },
  {
    titel: 'Preis und Exposé',
    links: [
      ['immobilie-bewerten-leitfaden', 'Immobilie richtig bewerten'],
      ['haus-ueberteuert-erkennen', 'Ist das Haus überteuert?'],
      ['kaufpreis-verhandeln-immobilie', 'Kaufpreis verhandeln'],
      ['warnsignale-expose', 'Warnsignale im Exposé'],
      ['kaufpreisfaktor-mietrendite', 'Kaufpreisfaktor und Mietrendite'],
    ],
  },
]

export default function Themen() {
  return (
    <section className="max-w-[820px] mx-auto px-6 py-10" aria-labelledby="themen-titel">
      <div className="text-[10px] text-ink-light tracking-[0.2em] uppercase mb-1.5">Kostenlos</div>
      <h2 id="themen-titel" className="font-display text-2xl sm:text-3xl font-medium text-ink leading-tight mb-6">
        Rechner und Ratgeber für jede Phase des Kaufs
      </h2>

      <div className="bg-green/4 border border-green/15 rounded-xl p-5 mb-4">
        <h3 className="font-display text-base font-medium text-green mb-3">Kostenlose Rechner</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
          {RECHNER.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="text-ink hover:text-green underline decoration-green/30 hover:decoration-green underline-offset-4 transition-colors">{label}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {THEMEN.map((t) => (
          <div key={t.titel} className="bg-white border border-ink/10 rounded-xl p-5">
            <h3 className="font-display text-base font-medium text-green mb-3">{t.titel}</h3>
            <ul className="space-y-2 text-sm">
              {t.links.map(([slug, label]) => (
                <li key={slug}>
                  <a href={`/blog/${slug}`} className="text-ink-mid hover:text-green transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
