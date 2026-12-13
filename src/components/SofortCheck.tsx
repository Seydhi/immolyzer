import { useState } from 'react'
import { STAND_ISO, QUELLEN } from '../lib/quellen'
import { useSEO, faqSchema, breadcrumbSchema } from '../lib/useSEO'
import { GREST, NOTAR_SATZ, GRUNDBUCH_SATZ, MAKLER_DEFAULT, grestSatzFor, eur, pct } from '../lib/kaufnebenkosten'
import { track } from '../lib/track'
import { Field, Row, FaqSection, type FaqItem } from './calcUi'

// Kostenloser Sofort-Check: rechnet ausschließlich im Browser, keine KI, keine Übertragung.

type Art = 'wohnung' | 'haus'

interface Angabe { id: string; label: string; nur?: Art; warum: string; frage: string }

const ANGABEN: Angabe[] = [
  { id: 'baujahr', label: 'Baujahr', warum: 'Ohne Baujahr lässt sich der Sanierungsbedarf kaum einschätzen.', frage: 'In welchem Jahr wurde das Gebäude errichtet, und was wurde seitdem wann modernisiert?' },
  { id: 'energie', label: 'Energiekennwert und Effizienzklasse', warum: 'Liegt ein Energieausweis vor, gehören die Werte in die Anzeige. Spätestens bei der Besichtigung muss er vorgelegt werden.', frage: 'Können Sie mir den vollständigen Energieausweis vorab schicken?' },
  { id: 'heizung', label: 'Alter der Heizung', warum: 'Eine Heizung hält meist 15 bis 25 Jahre. Das Alter entscheidet, ob bald ein Austausch ansteht.', frage: 'Wann wurde die Heizung eingebaut und zuletzt gewartet?' },
  { id: 'hausgeld', label: 'Hausgeld und Erhaltungsrücklage', nur: 'wohnung', warum: 'Eine kleine Rücklage bedeutet ein höheres Risiko für Sonderumlagen.', frage: 'Wie hoch ist die Erhaltungsrücklage, und sind Sonderumlagen beschlossen oder geplant?' },
  { id: 'protokolle', label: 'Hinweis auf Protokolle der Eigentümerversammlung', nur: 'wohnung', warum: 'In den Protokollen stehen geplante Sanierungen und Streitigkeiten.', frage: 'Kann ich die Protokolle der letzten drei Eigentümerversammlungen einsehen?' },
  { id: 'grundstueck', label: 'Grundstücksgröße', nur: 'haus', warum: 'Sie brauchen die Größe, um den Bodenwert vom Gebäudewert zu trennen.', frage: 'Wie groß ist das Grundstück laut Grundbuch?' },
  { id: 'dach', label: 'Zustand von Dach und Fenstern', nur: 'haus', warum: 'Dach und Fenster gehören zu den teuersten Einzelposten einer Sanierung.', frage: 'Wann wurden Dach und Fenster zuletzt erneuert?' },
  { id: 'fotos', label: 'Fotos von Bad, Küche und Keller', warum: 'Fehlende Bilder sind oft ein Hinweis auf den Zustand dieser Räume.', frage: 'Können Sie mir Fotos von Bad, Küche, Keller und Heizungsraum schicken?' },
  { id: 'adresse', label: 'Genaue Adresse oder Lage', warum: 'Erst mit der Adresse lassen sich Bodenrichtwert, Lärm und Hochwasserrisiko prüfen.', frage: 'Wie lautet die genaue Adresse des Objekts?' },
]

const jahrHinweis = (j: number): string | null => {
  if (j < 1800 || j > 2030) return null
  if (j < 1949) return 'Altbau vor 1949: Elektrik, Leitungen, Feuchtigkeit im Keller und Dämmung gezielt ansprechen.'
  if (j < 1978) return 'Baujahr vor der ersten Wärmeschutzverordnung (1977): Dämmstandard meist niedrig. Bis 1993 wurde außerdem Asbest verbaut.'
  if (j <= 1993) return 'Baujahr bis 1993: Asbesthaltige Baustoffe sind möglich. Fragen Sie nach Boden, Dach und Fassade.'
  if (j < 2002) return 'Baujahr 1994 bis 2001: Solide Substanz, aber Heizung, Fenster und Bad sind oft noch im Originalzustand.'
  return 'Baujahr ab 2002: Besserer Energiestandard. Prüfen Sie Wartung, Gewährleistung und Ausstattung.'
}

export default function SofortCheck() {
  const [art, setArt] = useState<Art>('wohnung')
  const [preis, setPreis] = useState(350000)
  const [flaeche, setFlaeche] = useState(85)
  const [land, setLand] = useState('Nordrhein-Westfalen')
  const [makler, setMakler] = useState(true)
  const [ekProzent, setEkProzent] = useState(20)
  const [zins, setZins] = useState(4.2)
  const [baujahr, setBaujahr] = useState('')
  const [da, setDa] = useState<Record<string, boolean>>({})
  const [fertig, setFertig] = useState(false)

  // Das Baujahr wird oben eingetragen und gilt als vorhanden, sobald dort eine plausible Zahl steht
  const jahr = Number(baujahr)
  const jahrDa = jahr >= 1800 && jahr <= 2030
  const liste = ANGABEN.filter((a) => !a.nur || a.nur === art)
  const fehlt = liste.filter((a) => (a.id === 'baujahr' ? !jahrDa : !da[a.id]))

  const grest = (preis * grestSatzFor(land)) / 100
  const notar = (preis * (NOTAR_SATZ + GRUNDBUCH_SATZ)) / 100
  const prov = makler ? (preis * MAKLER_DEFAULT) / 100 : 0
  const nk = grest + notar + prov
  const gesamt = preis + nk
  const ek = (preis * ekProzent) / 100
  const darlehen = Math.max(0, gesamt - ek)
  const rate = (darlehen * (zins + 2)) / 100 / 12
  const qm = flaeche > 0 ? preis / flaeche : 0

  // Eine Quelle für sichtbaren FAQ-Abschnitt und FAQPage-JSON-LD (Text = Schema).
  const faqs: FaqItem[] = [
    {
      question: 'Kann ich ein Exposé kostenlos prüfen?',
      answer: 'Ja. Der Sofort-Check auf dieser Seite berechnet kostenlos und ohne Anmeldung Quadratmeterpreis, Kaufnebenkosten, Gesamtkosten und Monatsrate. Außerdem zeigt er, welche Angaben im Exposé fehlen, und liefert die passenden Fragen an den Makler.',
    },
    {
      question: 'Welche Angaben gehören in ein gutes Exposé?',
      answer: 'Neben Preis, Wohnfläche und Zimmerzahl vor allem Baujahr, Energiekennwert mit Effizienzklasse, Alter der Heizung, genaue Lage und Fotos aller Räume. Bei Wohnungen kommen Hausgeld und Erhaltungsrücklage dazu, bei Häusern Grundstücksgröße sowie der Zustand von Dach und Fenstern.',
    },
    {
      question: 'Was ist der Unterschied zur kostenpflichtigen Analyse?',
      answer: 'Der Sofort-Check rechnet mit Ihren Eingaben. Die Analyse ab 19 € liest das Exposé selbst aus, vergleicht den Preis mit regionalen Daten aus dem Internet, bewertet Standort, Energie und Risiken und erstellt ein Anschreiben für die Preisverhandlung.',
    },
    {
      question: 'Werden meine Eingaben gespeichert?',
      answer: 'Nein. Die Berechnung läuft vollständig in Ihrem Browser. Preis, Fläche, Baujahr und alle anderen Eingaben werden weder übertragen noch gespeichert.',
    },
  ]

  useSEO({
    title: 'Exposé kostenlos prüfen: Sofort-Check für Käufer',
    description: 'Exposé kostenlos prüfen, ohne Anmeldung: Preis pro m², Kaufnebenkosten, Monatsrate und fehlende Angaben in einer Minute, mit fertigen Fragen an den Makler.',
    canonical: 'https://immopruef.de/kostenloser-expose-check',
    type: 'website',
    modifiedTime: STAND_ISO,
    author: true,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Kostenloser Exposé-Check',
        url: 'https://immopruef.de/kostenloser-expose-check',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        inLanguage: 'de-DE',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        publisher: { '@id': 'https://immopruef.de/#organization' },
      },
      faqSchema(faqs),
      breadcrumbSchema([
        { name: 'Startseite', url: 'https://immopruef.de/' },
        { name: 'Kostenloser Exposé-Check', url: 'https://immopruef.de/kostenloser-expose-check' },
      ]),
    ],
  })

  const chip = (aktiv: boolean) =>
    `px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${aktiv ? 'bg-green text-cream border-green' : 'bg-white text-ink-mid border-ink/15 hover:border-green/50'}`

  return (
    <div className="max-w-[680px] mx-auto">
      <header className="mb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight mb-3">
          Exposé kostenlos prüfen: der Sofort-Check
        </h1>
        <p className="text-ink-mid text-sm leading-relaxed">
          Ein paar Eckdaten aus dem Inserat reichen: Sie sehen sofort, was die Immobilie wirklich kostet, welche Angaben im
          Exposé fehlen und was Sie den Makler fragen sollten. Kostenlos, ohne Anmeldung, ohne E-Mail. Die Eingaben
          bleiben in Ihrem Browser.
        </p>
      </header>

      <section className="bg-white border border-ink/15 rounded-xl p-5 shadow-sm">
        <h2 className="font-display text-lg font-medium text-ink mb-3">1. Eckdaten aus dem Inserat</h2>
        <div className="flex gap-2 mb-4" role="group" aria-label="Objektart">
          <button type="button" className={chip(art === 'wohnung')} aria-pressed={art === 'wohnung'} onClick={() => setArt('wohnung')}>Wohnung</button>
          <button type="button" className={chip(art === 'haus')} aria-pressed={art === 'haus'} onClick={() => setArt('haus')}>Haus</button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Kaufpreis" value={preis} onChange={setPreis} suffix="€" step={5000} />
          <Field label="Wohnfläche" value={flaeche} onChange={setFlaeche} suffix="m²" />
          <div>
            <label htmlFor="sc-baujahr" className="block text-[13px] font-medium text-ink-mid mb-1.5">Baujahr (falls angegeben)</label>
            <input id="sc-baujahr" type="text" inputMode="numeric" maxLength={4} value={baujahr} onChange={(e) => setBaujahr(e.target.value.replace(/\D/g, ''))} placeholder="z. B. 1975" className="w-full border border-ink/20 rounded-lg px-3.5 py-2.5 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green transition-colors tabular-nums" />
          </div>
          <div>
            <label htmlFor="sc-land" className="block text-[13px] font-medium text-ink-mid mb-1.5">Bundesland</label>
            <select id="sc-land" value={land} onChange={(e) => setLand(e.target.value)} className="w-full bg-cream border border-ink/15 rounded-lg px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-green">
              {GREST.map((g) => <option key={g.land} value={g.land}>{g.land}</option>)}
            </select>
          </div>
        </div>
        <label className="flex items-center gap-2 mt-4 text-sm text-ink-mid">
          <input type="checkbox" checked={makler} onChange={(e) => setMakler(e.target.checked)} className="w-4 h-4 accent-green" />
          Kauf über Makler (Käuferanteil {pct(MAKLER_DEFAULT)})
        </label>

        <h2 className="font-display text-lg font-medium text-ink mt-6 mb-1">2. Was steht im Exposé?</h2>
        <p className="text-[13px] text-ink-light mb-3">Haken Sie an, was Sie dort finden.</p>
        <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
          {liste.filter((a) => a.id !== 'baujahr').map((a) => (
            <label key={a.id} className="flex items-start gap-2 text-sm text-ink-mid">
              <input type="checkbox" checked={!!da[a.id]} onChange={(e) => setDa({ ...da, [a.id]: e.target.checked })} className="w-4 h-4 mt-0.5 accent-green shrink-0" />
              {a.label}
            </label>
          ))}
        </div>

        <button
          type="button"
          onClick={() => { setFertig(true); track('check_ergebnis'); setTimeout(() => document.getElementById('ergebnis')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50) }}
          className="mt-6 w-full bg-green text-cream px-6 py-3.5 rounded-lg font-medium hover:bg-green-mid transition-colors"
        >
          Kostenloses Ergebnis anzeigen
        </button>
      </section>

      {fertig && (
        <section id="ergebnis" className="mt-6 scroll-mt-20" aria-live="polite">
          <div className="bg-white border border-gold/40 rounded-xl p-5 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-ink mb-2">Was die Immobilie wirklich kostet</h2>
            <Row label="Preis pro Quadratmeter" value={`${Math.round(qm).toLocaleString('de-DE')} €/m²`} />
            <Row label="Grunderwerbsteuer" sub={`${land}, ${pct(grestSatzFor(land))}`} value={eur(grest)} />
            <Row label="Notar und Grundbuch" sub="ca. 2 % des Kaufpreises" value={eur(notar)} />
            {makler && <Row label="Maklerprovision" sub={pct(MAKLER_DEFAULT)} value={eur(prov)} />}
            <Row label="Gesamtkosten des Kaufs" sub={`Kaufpreis plus ${eur(nk)} Nebenkosten`} value={eur(gesamt)} strong />
            <div className="grid sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-ink/10">
              <Field label="Eigenkapital (Anteil am Kaufpreis)" value={ekProzent} onChange={setEkProzent} suffix="%" max={100} />
              <Field label="Sollzins" value={zins} onChange={setZins} suffix="%" step={0.1} max={15} />
            </div>
            <Row label="Monatsrate" sub={`Darlehen ${eur(darlehen)}, anfängliche Tilgung 2 %`} value={eur(rate)} strong />
          </div>

          <div className="mt-4 bg-white border border-ink/15 rounded-xl p-5 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-ink mb-1">
              {fehlt.length === 0 ? 'Das Exposé ist vollständig' : `${fehlt.length} von ${liste.length} wichtigen Angaben ${fehlt.length === 1 ? 'fehlt' : 'fehlen'}`}
            </h2>
            {jahrDa && <p className="text-sm text-ink-mid leading-relaxed mb-3">{jahrHinweis(jahr)}</p>}
            {fehlt.length > 0 ? (
              <ul className="space-y-3 mt-3">
                {fehlt.map((a) => (
                  <li key={a.id} className="border-l-2 border-gold pl-3">
                    <div className="text-sm font-medium text-ink">{a.label}</div>
                    <p className="text-[13px] text-ink-mid leading-relaxed">{a.warum}</p>
                    <p className="text-[13px] text-green leading-relaxed mt-0.5">Frage an den Makler: „{a.frage}“</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-mid leading-relaxed">Gute Grundlage. Entscheidend ist jetzt, ob Preis, Lage und Zustand zusammenpassen.</p>
            )}
          </div>

          <div className="mt-4 bg-green text-cream rounded-xl p-6">
            <h2 className="font-display text-xl font-medium mb-2">Ist der Preis von {Math.round(qm).toLocaleString('de-DE')} €/m² fair?</h2>
            <p className="text-cream/80 text-sm leading-relaxed mb-4">
              Das kann der Sofort-Check nicht beantworten, dafür braucht es Vergleichsdaten zur Lage. Die ImmoPrüf-Analyse
              liest das Exposé aus, vergleicht den Preis regional, bewertet Standort, Energie und Risiken und schreibt
              Ihnen das Anschreiben für die Verhandlung.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/#analyse-form" onClick={() => track('check_zur_analyse')} className="inline-block bg-cream text-green font-medium text-sm px-6 py-3 rounded-lg hover:bg-cream/90 transition-colors">
                Analyse starten, ab 19 €
              </a>
              <a href="/beispiel-analyse" className="inline-block border border-cream/40 text-cream text-sm px-6 py-3 rounded-lg hover:bg-cream/10 transition-colors">
                Beispiel ansehen
              </a>
            </div>
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="font-display text-xl font-medium text-green mb-3">So nutzen Sie das Ergebnis</h2>
        <div className="space-y-3 text-sm text-ink-mid leading-relaxed">
          <p>
            <strong className="text-ink">Vor dem Anruf:</strong> Die fehlenden Angaben sind Ihre Gesprächsliste. Wer nach
            Heizungsalter, Rücklage oder Energieausweis fragt, bekommt oft schon am Telefon die Information, die über eine
            Besichtigung entscheidet. Welche Lücken besonders aufschlussreich sind, zeigt{' '}
            <a href="/blog/was-im-expose-fehlt" className="text-green hover:text-green-mid underline">Was im Exposé fehlt</a>.
          </p>
          <p>
            <strong className="text-ink">Vor der Finanzierung:</strong> Banken finanzieren die Nebenkosten selten mit. Der
            Betrag unter „Nebenkosten“ sollte deshalb als Eigenkapital vorhanden sein. Wie viel Immobilie insgesamt möglich
            ist, berechnet der <a href="/budgetrechner" className="text-green hover:text-green-mid underline">Budgetrechner</a>.
          </p>
          <p>
            <strong className="text-ink">Vor dem Preisgespräch:</strong> Vergleichen Sie den Quadratmeterpreis nur mit
            Objekten ähnlicher Lage, Größe und Baujahr. Wie das geht, erklärt der Ratgeber{' '}
            <a href="/blog/quadratmeterpreis-bewerten" className="text-green hover:text-green-mid underline">Quadratmeterpreis bewerten</a>.
          </p>
        </div>
      </section>

      <FaqSection quellen={QUELLEN.kaufnebenkosten} title="Häufige Fragen zum kostenlosen Exposé-Check" items={faqs} />
    </div>
  )
}
