import { useState } from 'react'
import { STAND_ISO, QUELLEN } from '../lib/quellen'
import { useSEO, faqSchema, breadcrumbSchema } from '../lib/useSEO'
import { eur, pct } from '../lib/kaufnebenkosten'
import { BODEN, BORIS_D } from '../lib/bodenrichtwert'
import { Field, Row, FaqSection, type FaqItem } from './calcUi'

// Eine Seite für alle 16 Bundesländer (ersetzt die früheren Einzelseiten /bodenrichtwert-<land>).
export default function Bodenrichtwerte() {
  const [flaeche, setFlaeche] = useState(500)
  const [brw, setBrw] = useState(300)
  const [preis, setPreis] = useState(450000)

  const bodenwert = Math.max(0, flaeche) * Math.max(0, brw)
  const anteil = preis > 0 ? (bodenwert / preis) * 100 : 0
  const rest = preis - bodenwert

  // Eine Quelle für sichtbaren FAQ-Abschnitt und FAQPage-JSON-LD (Text = Schema).
  const faqs: FaqItem[] = [
    {
      question: 'Wo kann ich den Bodenrichtwert kostenlos abfragen?',
      answer: 'Im BORIS-Portal des Bundeslandes, in dem das Grundstück liegt, oder über das bundesweite Portal BORIS-D. Sie geben Adresse oder Flurstück ein und lesen den Bodenrichtwert je Quadratmeter für die Bodenrichtwertzone von der Karte ab. Die reine Online-Einsicht ist kostenlos.',
    },
    {
      question: 'Wer legt den Bodenrichtwert fest und wie oft wird er aktualisiert?',
      answer: 'Die unabhängigen Gutachterausschüsse für Grundstückswerte ermitteln ihn aus der amtlichen Kaufpreissammlung, also aus tatsächlich beurkundeten Kaufpreisen. Nach § 196 BauGB geschieht das mindestens alle zwei Jahre; einige Länder aktualisieren jährlich. Maßgeblich ist der Stichtag, der im Portal angegeben ist.',
    },
    {
      question: 'Ist der Bodenrichtwert dasselbe wie der Grundstückswert?',
      answer: 'Nein. Der Bodenrichtwert ist ein Durchschnittswert für eine Zone. Zuschnitt, Größe, Erschließung, Ausnutzbarkeit und die genaue Lage führen beim einzelnen Grundstück zu Zu- oder Abschlägen. Er eignet sich als Plausibilitätsprüfung des Bodenanteils, ersetzt aber kein Verkehrswertgutachten.',
    },
    {
      question: 'Wie berechne ich aus dem Bodenrichtwert den Bodenwert?',
      answer: 'Grundstücksfläche in Quadratmetern mal Bodenrichtwert je Quadratmeter. Ein Grundstück mit 500 m² in einer Zone mit 300 €/m² hat damit einen überschlägigen Bodenwert von 150.000 €. Ziehen Sie ihn vom Kaufpreis ab, sehen Sie, wie viel Sie rechnerisch für das Gebäude zahlen.',
    },
  ]

  useSEO({
    title: 'Bodenrichtwert 2026 abfragen: BORIS aller 16 Länder',
    description: 'Bodenrichtwerte kostenlos abfragen: die offiziellen BORIS-Portale aller 16 Bundesländer in einer Tabelle, Anleitung in 5 Schritten und Bodenwert-Rechner.',
    canonical: 'https://immopruef.de/bodenrichtwerte',
    type: 'website',
    modifiedTime: STAND_ISO,
    author: true,
    jsonLd: [
      faqSchema(faqs),
      breadcrumbSchema([
        { name: 'Startseite', url: 'https://immopruef.de/' },
        { name: 'Rechner', url: 'https://immopruef.de/rechner' },
        { name: 'Bodenrichtwerte', url: 'https://immopruef.de/bodenrichtwerte' },
      ]),
    ],
  })

  return (
    <div className="max-w-[680px] mx-auto">
      <header className="mb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight mb-3">
          Bodenrichtwert 2026 abfragen: BORIS-Portale aller 16 Bundesländer
        </h1>
        <p className="text-ink-mid text-sm leading-relaxed">
          Bodenrichtwerte fragen Sie kostenlos im BORIS-Portal des jeweiligen Bundeslandes ab: Adresse eingeben, Zone
          anklicken, Wert je Quadratmeter ablesen. Die Tabelle führt direkt zum zuständigen Portal, der Rechner darunter
          zeigt, wie viel vom Kaufpreis auf den Boden entfällt.
        </p>
      </header>

      <div className="bg-white border border-ink/15 rounded-xl p-5 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[11px] text-ink-light text-left border-b border-ink/10">
              <th scope="col" className="font-medium py-1.5 pr-2">Bundesland</th>
              <th scope="col" className="font-medium py-1.5 px-2">Offizielles Portal</th>
            </tr>
          </thead>
          <tbody>
            {BODEN.map((b) => (
              <tr key={b.slug} id={b.slug} className="border-b border-ink/5 align-top scroll-mt-24">
                <th scope="row" className="py-2 pr-2 text-left font-medium text-ink">{b.land}</th>
                <td className="py-2 px-2 text-ink-mid">
                  <a href={b.portalUrl ?? BORIS_D} target="_blank" rel="noopener noreferrer" className="text-green hover:text-green-mid underline">
                    {b.portalUrl ? b.portalName : 'über BORIS-D'}
                  </a>
                  {b.note && <div className="text-[12px] text-ink-light leading-snug mt-0.5">{b.note}</div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-[12px] text-ink-light mt-3">
          Alternativ für fast alle Regionen: das bundesweite Portal{' '}
          <a href={BORIS_D} target="_blank" rel="noopener noreferrer" className="text-green hover:text-green-mid underline">BORIS-D</a>.
        </p>
      </div>

      <h2 className="font-display text-xl font-medium text-green mt-8 mb-3">Bodenrichtwert abfragen in 5 Schritten</h2>
      <ol className="space-y-2.5 text-sm text-ink-mid leading-relaxed list-decimal pl-5">
        <li>Portal des Bundeslandes aus der Tabelle öffnen.</li>
        <li>Adresse, Ort oder Flurstücksnummer des Grundstücks eingeben.</li>
        <li>In der Karte die passende Bodenrichtwertzone anklicken.</li>
        <li>Wert je m², Stichtag und Nutzungsart der Zone notieren, zum Beispiel Wohnbaufläche.</li>
        <li>Fläche mal Bodenrichtwert rechnen. Das ergibt den ungefähren Bodenwert.</li>
      </ol>

      <section className="mt-8 bg-white border border-gold/40 rounded-xl p-5 shadow-sm">
        <h2 className="font-display text-xl font-medium text-ink mb-1">Wie viel zahlen Sie für den Boden, wie viel für das Haus?</h2>
        <p className="text-[13px] text-ink-mid mb-4">Werte aus Exposé und BORIS-Portal eintragen.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="Grundstücksfläche" value={flaeche} onChange={setFlaeche} suffix="m²" step={10} />
          <Field label="Bodenrichtwert" value={brw} onChange={setBrw} suffix="€/m²" step={10} />
          <Field label="Kaufpreis" value={preis} onChange={setPreis} suffix="€" step={5000} />
        </div>
        <div className="mt-4">
          <Row label="Bodenwert (überschlägig)" sub={`${flaeche.toLocaleString('de-DE')} m² × ${eur(brw)}`} value={eur(bodenwert)} />
          <Row label="Anteil des Bodens am Kaufpreis" value={pct(Math.round(anteil * 10) / 10)} />
          <Row label="Rechnerischer Anteil für das Gebäude" value={rest >= 0 ? eur(rest) : 'Kaufpreis liegt unter dem Bodenwert'} strong />
        </div>
        <p className="text-[12px] text-ink-light mt-3 leading-relaxed">
          Überschlag ohne Zu- und Abschläge für Zuschnitt, Größe, Erschließung oder Bebaubarkeit. Kein Verkehrswert.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-medium text-green mb-3">Was der Bodenrichtwert beim Kauf verrät</h2>
        <div className="space-y-3 text-sm text-ink-mid leading-relaxed">
          <p>
            Er hilft vor allem bei älteren Häusern auf großen Grundstücken. Liegt der Bodenwert nahe am Kaufpreis, zahlen
            Sie fast nur für das Grundstück; der Zustand des Hauses fällt dann weniger ins Gewicht. Bleibt ein hoher
            Gebäudeanteil übrig, sollte das Haus diesen Betrag durch Baujahr, Zustand und Ausstattung rechtfertigen.
          </p>
          <p>
            Für Eigentumswohnungen ist der Wert nur begrenzt brauchbar, weil der Boden anteilig nach Miteigentum verteilt
            wird. Dort ist der Vergleich über den{' '}
            <a href="/blog/quadratmeterpreis-bewerten" className="text-green hover:text-green-mid underline">Quadratmeterpreis</a>{' '}
            aussagekräftiger. Wie Zonen, Stichtage und Geschossflächenzahl zusammenhängen, erklärt der Ratgeber{' '}
            <a href="/blog/bodenrichtwert-verstehen-abfragen" className="text-green hover:text-green-mid underline">Bodenrichtwert verstehen</a>.
            Die Kaufnebenkosten je Land stehen im{' '}
            <a href="/kaufnebenkosten-index" className="text-green hover:text-green-mid underline">Bundesländer-Vergleich</a>.
          </p>
        </div>
      </section>

      <FaqSection quellen={QUELLEN.bodenrichtwert} title="Häufige Fragen zum Bodenrichtwert" items={faqs} />

      <div className="mt-8 bg-green text-cream rounded-xl p-6 text-center">
        <h2 className="font-display text-xl font-medium mb-2">Ist der Angebotspreis plausibel?</h2>
        <p className="text-cream/70 text-sm mb-4">
          Der kostenlose Sofort-Check rechnet Preis pro m², Nebenkosten und Monatsrate für Ihr Objekt aus.
        </p>
        <a href="/kostenloser-expose-check" className="inline-block bg-cream text-green font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-cream/90 transition-colors">
          Kostenlos prüfen
        </a>
      </div>
    </div>
  )
}
