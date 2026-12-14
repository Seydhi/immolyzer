import { useMemo, useState } from 'react'
import type { AnalysisResult as AnalysisResultType, AnalysisOptions, LaufendeKosten, Scores, Objektdaten } from '../lib/types'
import { einheitenVerbinden, kachelWert, nurEntwarnung, wertUndNotiz, wertUndZusatz } from '../lib/text'
import { Aufklappkarte, GrosserWert, KVListe, KVZeile, MitAbzeichen, SchaetzBadge, WertMitNotiz } from './BerichtTeile'
import PremiumReport from './PremiumReport'

// ════════════════════════════════════════════════════════════════════
// AnalysisResult — strukturierter Aufbau (vom Großen zum Kleinen)
//
//   1. DECKBLATT       — Adresse + Hero-Stats + Ampel + Fazit + Link
//   2. SCORES          — 6 Kennzahlen-Karten + alle Objektdaten zum Gegenprüfen
//   3. PREIS           — Marktband + Preisbewertung + Marktdaten + Trend + Stärken/Schwächen
//   4. KOSTEN          — Gesamtkosten + Finanzierung + Mietrendite + Vermögen
//   5. ZUSTAND/ENERGIE — Energie + Modernisierung + Wertermittlung
//   6. STANDORT        — Standortanalyse + Standort-Dossier
//   7. VERKÄUFER       — Maklerprofil
//   8. RISIKEN         — Risikobewertung + Gutachter-Empfehlung
//   9. AKTION          — Verhandlungstipps + Checkliste + Besichtigungsfragen + Steuern
//  10. VORLAGEN        — Makleranschreiben
//  11. QUELLEN         — externe Datenquellen
// ════════════════════════════════════════════════════════════════════

interface AnalysisResultProps {
  result: AnalysisResultType
  options: AnalysisOptions
  url: string
  showBackButton?: boolean
  onBack?: () => void
}

export default function AnalysisResult({ result: ergebnis, options, url, showBackButton = true, onBack }: AnalysisResultProps) {
  const result = useMemo(() => einheitenVerbinden(ergebnis), [ergebnis])
  const [copied, setCopied] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})

  const copyLetter = () => {
    navigator.clipboard.writeText(ergebnis.makleranschreiben).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const isPremium = !!result.premiumReport
  const cleanUrl = url.split('#')[0].split('?')[0]

  return (
    <div className="bericht pb-8 max-sm:hyphens-auto">
      {showBackButton && (
        <button
          onClick={onBack || (() => { window.location.href = '/' })}
          className="mb-6 text-sm text-green hover:text-green-mid transition-colors flex items-center gap-1 no-print"
        >
          ← Neue Analyse starten
        </button>
      )}

      {/* ════════════════════════════════════════════════════════════
          DISCLAIMER — oben sichtbar vor der Analyse
          ════════════════════════════════════════════════════════════ */}
      <DisclaimerBanner />

      {/* ════════════════════════════════════════════════════════════
          1. DECKBLATT
          ════════════════════════════════════════════════════════════ */}
      <CoverPage
        objektdaten={result.objektdaten}
        ampel={result.preisbewertung?.ampel}
        ampelText={result.preisbewertung?.abweichung}
        preisProQm={result.preisbewertung?.preisProQm}
        regionalerDurchschnitt={result.preisbewertung?.regionalerDurchschnitt}
        zusammenfassung={result.zusammenfassung}
        cleanUrl={cleanUrl}
        isPremium={isPremium}
      />

      {/* Premium-Header (Report-Nr + PDF-Button) */}
      {isPremium && result.premiumReport && (
        <PremiumReport report={result.premiumReport} slot="header" />
      )}

      {/* ════════════════════════════════════════════════════════════
          2. SCORES
          ════════════════════════════════════════════════════════════ */}
      {result.scores && <ScoreCards scores={result.scores} />}

      {result.objektdaten?.length > 0 && (
        <div className="mb-8">
          <Aufklappkarte
            title={`Objektdaten (${result.objektdaten.length} Angaben)`}
            hinweis="Damit hat die Analyse gerechnet. Bitte kurz gegenprüfen."
            expanded={expandedSections['objekt'] ?? false}
            onToggle={() => toggleSection('objekt')}
          >
            <KVListe>
              {result.objektdaten.map((o, i) => <KVZeile key={i} label={o.merkmal} value={o.wert} i={i} />)}
            </KVListe>
          </Aufklappkarte>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          3. PREIS — Wo liegt der Preis?
          ════════════════════════════════════════════════════════════ */}
      <SectionDivider icon="💰" title="Wo liegt der Preis?" />

      {/* Premium: Marktband ZUERST (visuell stärkstes Element) */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="marktband" />
        </div>
      )}

      {/* Standard: Preisbewertung Tabelle */}
      {result.preisbewertung && (
        <div className="druck-umbruch bg-white border border-ink/10 rounded-xl overflow-hidden mb-5">
          <div className={`druck-kopf px-4 py-3 text-sm font-medium ${
            result.preisbewertung.ampel === 'guenstig' ? 'bg-emerald-50 text-emerald-800' :
            result.preisbewertung.ampel === 'teuer' ? 'bg-amber-50 text-amber-900' :
            'bg-stone-50 text-stone-700'
          }`}>
            <div>
              {result.preisbewertung.ampel === 'guenstig' && 'Der Angebotspreis liegt unter unserem regionalen Vergleichsband.'}
              {result.preisbewertung.ampel === 'fair' && 'Der Angebotspreis liegt innerhalb unseres regionalen Vergleichsbands.'}
              {result.preisbewertung.ampel === 'teuer' && 'Der Angebotspreis liegt über unserem regionalen Vergleichsband.'}
            </div>
            <div className="text-[12.5px] font-normal mt-1 opacity-90 leading-snug">
              Das kann ein positives Preisniveau anzeigen, kann aber auch auf Zustand, Mikro-Lage, Ausstattungsniveau oder Sanierungsbedarf hindeuten.
            </div>
          </div>
          <KVListe>
            <KVZeile label="Preis pro m²" value={result.preisbewertung.preisProQm} i={0} />
            <KVZeile label="Regionaler Durchschnitt" value={result.preisbewertung.regionalerDurchschnitt} i={1} />
            <KVZeile label="Abweichung" value={result.preisbewertung.abweichung} i={2} betont />
            <KVZeile label="Kaufpreis-Miete-Verhältnis" value={result.preisbewertung.kaufpreismieteVerhaeltnis} i={3} />
            <KVZeile label="Einschätzung" value={result.preisbewertung.kaufpreismieteEinschaetzung} i={4} />
            <KVZeile label="Bodenrichtwert" value={result.preisbewertung.bodenrichtwert} i={5} />
            <KVZeile label="Preisentwicklung, 5 Jahre" value={result.preisbewertung.preisentwicklung5Jahre} i={6} />
            <KVZeile label="Prognose, 5 Jahre" value={result.preisbewertung.preisprognose5Jahre} i={7} />
          </KVListe>
        </div>
      )}

      {/* Marktdaten der Region mit Quelle und Stand */}
      {result.marktdaten?.length > 0 && (
        <div className="mb-5">
          <Aufklappkarte
            title={`Marktdaten zur Region (${result.marktdaten.length} Kennzahlen)`}
            hinweis="Preise, Mieten, Zinsen und Steuersätze, auf denen die Einordnung beruht."
            expanded={expandedSections['markt'] ?? false}
            onToggle={() => toggleSection('markt')}
          >
            <KVListe>
              {result.marktdaten.map((m, i) => <KVZeile key={i} label={m.kennzahl} value={m.wert} i={i} />)}
            </KVListe>
          </Aufklappkarte>
        </div>
      )}

      {/* Premium: Preistrend-Chart */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="preistrend" />
        </div>
      )}

      {/* Premium: Stärken & Schwächen Berater-Style */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="staerken" />
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          4. KOSTEN — Was kostet es insgesamt?
          ════════════════════════════════════════════════════════════ */}
      <SectionDivider icon="🧮" title="Was kostet es insgesamt?" />

      {/* Standard: Gesamtkosten */}
      {result.gesamtkosten && (
        <div className="space-y-3 mb-5">
          <div className="bg-white border border-ink/10 rounded-xl overflow-hidden">
            <div className="bg-green/5 px-4 py-2.5 text-xs font-medium text-green tracking-wider uppercase border-b border-ink/8">Kaufnebenkosten</div>
            <KVListe>
              <KVZeile {...nebenkosten('Grunderwerbsteuer', result.gesamtkosten.kaufnebenkosten?.grunderwerbsteuer)} i={0} />
              <KVZeile {...nebenkosten('Notar', result.gesamtkosten.kaufnebenkosten?.notar)} i={1} />
              <KVZeile {...nebenkosten('Grundbuch', result.gesamtkosten.kaufnebenkosten?.grundbuch)} i={2} />
              <KVZeile {...nebenkosten('Makler', result.gesamtkosten.kaufnebenkosten?.makler)} i={3} />
              <KVZeile label="Nebenkosten gesamt" value={result.gesamtkosten.kaufnebenkosten?.gesamt} summe />
            </KVListe>
          </div>

          <div className="bg-white border border-ink/10 rounded-xl overflow-hidden">
            <div className="bg-green/5 px-4 py-2.5 text-xs font-medium text-green tracking-wider uppercase border-b border-ink/8">Investitionsübersicht</div>
            <KVListe>
              {result.gesamtkosten.kaufpreis && <KVZeile label="Kaufpreis" value={result.gesamtkosten.kaufpreis} i={0} />}
              <KVZeile label="Kaufnebenkosten" value={result.gesamtkosten.kaufnebenkosten?.gesamt} i={1} />
              {result.gesamtkosten.geschaetzteSanierung && <KVZeile label="Geschätzte Sanierung" value={result.gesamtkosten.geschaetzteSanierung} i={2} />}
            </KVListe>
          </div>

          <div className="bg-green text-cream rounded-xl px-4 py-3.5 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-sm:mb-1.5 sm:shrink-0">
              <div className="text-cream/80 text-[10px] tracking-wider uppercase mb-0.5">Gesamtinvestition</div>
              <div className="text-xs text-cream/80">Kaufpreis + Nebenkosten + Sanierung</div>
            </div>
            <div className="min-w-0 sm:text-right">
              <GrosserWert text={result.gesamtkosten.gesamtinvestition} gross="text-2xl" klein="text-cream/80" />
            </div>
          </div>

          <div className="bg-white border border-ink/10 rounded-xl overflow-hidden">
            <div className="bg-green/5 px-4 py-2.5 text-xs font-medium text-green tracking-wider uppercase border-b border-ink/8">Laufende monatliche Kosten</div>
            <LaufendeKostenTabelle posten={result.gesamtkosten.laufendeKosten || []} gesamt={result.gesamtkosten.laufendeKostenGesamt} />
          </div>
        </div>
      )}

      {/* Standard: Finanzierungs-Szenarien (3 Stück) */}
      {result.finanzierung && (
        <div className="space-y-3 mb-5">
          <SubSectionHeader icon={<BankIcon />} title="Finanzierungs-Szenarien" />
          {result.finanzierung?.empfohleneEigenkapitalquote && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-blue-900">
              <div className="text-xs font-medium text-blue-800 mb-1">Orientierung zum Eigenkapital</div>
              <GrosserWert text={result.finanzierung.empfohleneEigenkapitalquote} klein="text-blue-900/80" />
            </div>
          )}
          <div className="grid gap-2">
            {(result.finanzierung?.szenarien || []).map((sz, i) => {
              // Mit dem Standard-Szenario rechnen auch Stresstest und Kaufen-Mieten-Vergleich.
              const grundlage = /standard/i.test(sz.name || '')
              const zins = wertUndNotiz(sz.zinssatz)
              return (
                <div key={i} className={`bg-white border rounded-xl p-4 ${grundlage ? 'border-green/30 ring-1 ring-green/10' : 'border-ink/10'}`}>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-2">
                    <div className="text-sm font-medium text-green">{sz.name}</div>
                    {grundlage && <span className="text-[10px] bg-green text-cream px-2 py-0.5 rounded-full">Grundlage der Modellrechnung</span>}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2 text-xs">
                    {([['Eigenkapital', sz.eigenkapital], ['Darlehen', sz.darlehenssumme], ['Rate/Monat', sz.monatlicheRate], ['Laufzeit', sz.gesamtlaufzeit]] as const).map(([name, text]) => (
                      <div key={name} className="min-w-0 [overflow-wrap:anywhere]">
                        <div className="text-ink-light">{name}</div>
                        <div className={`font-medium ${name === 'Rate/Monat' ? 'text-green' : ''}`}><WertMitNotiz text={text} klein="text-[11px] font-normal text-ink-light" /></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-[11.5px] text-ink-mid">Zins {zins.wert} · Tilgung {sz.tilgung} · Restschuld nach 10 J.: {sz.restschuld10Jahre}</div>
                  {zins.notiz && <div className="mt-0.5 text-[11px] text-ink-light leading-snug">Zum Zins: {zins.notiz}</div>}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Premium: Finanzierungs-Cashflow Detail */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="finanzierung" />
        </div>
      )}

      {/* Premium: Mietrendite (Anleger-Sicht) */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="mietrendite" />
        </div>
      )}

      {/* Standard: Kaufen vs Mieten */}
      {result.finanzierung && (
        <div className="bg-white border border-ink/10 rounded-xl overflow-hidden mb-5">
          <div className="bg-green/5 px-4 py-2.5 text-xs font-medium text-green tracking-wider uppercase border-b border-ink/8">Kaufen vs. Mieten (20-Jahres-Vergleich)</div>
          <div className="p-4">
            <div className="grid grid-cols-2 gap-3 mb-3">
              {([['mieten', 'Mieten', result.finanzierung?.kaufenVsMieten?.kostenMiete20Jahre], ['kaufen', 'Kaufen', result.finanzierung?.kaufenVsMieten?.kostenKauf20Jahre]] as const).map(([art, name, betrag]) => {
                const vorn = result.finanzierung?.kaufenVsMieten?.vorteil === art
                return (
                  <div key={art} className={`min-w-0 text-center p-3 rounded-lg ${vorn ? 'bg-emerald-50' : 'bg-cream'}`}>
                    <div className="text-[10px] text-ink-light tracking-wider uppercase mb-1">{name}</div>
                    <GrosserWert text={betrag} />
                    {vorn && <div className="mt-1 text-[11px] text-emerald-700 font-medium">Im Modell nach 20 Jahren vorn</div>}
                  </div>
                )
              })}
            </div>
            {result.finanzierung?.kaufenVsMieten?.mpiMieteMonat && (
              <div className="text-xs text-ink-mid leading-relaxed mb-2 [overflow-wrap:anywhere]">
                <span className="font-medium text-ink">Angesetzte Miete im Monat:</span> <MitAbzeichen text={result.finanzierung.kaufenVsMieten.mpiMieteMonat} />
              </div>
            )}
            <div className="text-xs text-ink-mid leading-relaxed">{result.finanzierung?.kaufenVsMieten?.differenz}</div>
          </div>
        </div>
      )}

      {/* Premium: 30-Jahres Vermögensvergleich */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="vermoegen" />
        </div>
      )}

      {/* Standard: Stresstest collapsible */}
      {result.finanzierung?.stresstest && result.finanzierung.stresstest.length > 0 && (
        <div className="mb-5">
          <Aufklappkarte title="Finanzierungs-Stresstest" expanded={expandedSections['stress'] ?? false} onToggle={() => toggleSection('stress')}>
            <table className="w-full text-[13.5px]"><tbody>
            {(result.finanzierung?.stresstest || []).map((st, i) => (
              <tr key={i} className={`max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:gap-x-3 max-sm:gap-y-1 max-sm:px-3.5 max-sm:py-3 border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
                <td className="max-sm:p-0 max-sm:text-ink max-sm:font-medium px-3.5 py-2 text-xs text-ink-mid sm:w-[40%]"><WertMitNotiz text={st.szenario} klein="text-[11.5px] font-normal text-ink-light" /></td>
                <td className="max-sm:p-0 max-sm:order-last max-sm:col-span-2 px-3.5 py-2 text-xs">
                  {st.monatlicheRate}
                  {st.belastungsquote && <div className="text-[11px] text-ink-light mt-0.5">{st.belastungsquote}</div>}
                  {st.erlaeuterung && <div className="text-[11px] text-ink-light mt-0.5 leading-snug">{st.erlaeuterung}</div>}
                </td>
                <td className="max-sm:p-0 px-3.5 py-2 text-right">
                  <span className={`whitespace-nowrap text-xs font-medium px-2 py-0.5 rounded-full ${
                    st.bewertung === 'tragbar' ? 'bg-emerald-50 text-emerald-700' :
                    st.bewertung === 'kritisch' ? 'bg-red-50 text-red-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>
                    {st.bewertung === 'tragbar' ? '✓ Tragbar' : st.bewertung === 'kritisch' ? '✗ Kritisch' : '~ Grenzwertig'}
                  </span>
                </td>
              </tr>
            ))}
            </tbody></table>
          </Aufklappkarte>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          5. ZUSTAND & ENERGIE
          ════════════════════════════════════════════════════════════ */}
      <SectionDivider icon="🏗️" title="Zustand & Energie" />

      {/* Standard: Energieanalyse */}
      {result.energieanalyse && (
        <div className="space-y-3 mb-5">
          <div className="bg-white border border-ink/10 rounded-xl overflow-hidden">
            <div className="flex items-start gap-3 px-3.5 py-3 border-b border-ink/8">
              <EnergyBadge klasse={result.energieanalyse.effizienzklasse} />
              <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <div className="text-xs text-ink-light mb-0.5">Energieeffizienzklasse</div>
                <div className="text-sm font-medium leading-snug"><WertMitNotiz text={result.energieanalyse.effizienzklasse} klein="text-[11.5px] font-normal text-ink-light" /></div>
              </div>
            </div>
            <KVListe>
              <KVZeile label="Energiebedarf" value={result.energieanalyse.endenergiebedarf} i={0} />
              <KVZeile label="Heizung" value={result.energieanalyse.heizungstyp} i={1} />
              <KVZeile label="Alter der Heizung" value={result.energieanalyse.heizungsalter} i={2} />
              <KVZeile label="Heizkosten im Jahr" value={result.energieanalyse.heizkostenJahr} i={3} />
            </KVListe>
            {result.energieanalyse.gegPflicht?.details && (
              <div className={`border-t px-3.5 py-3 text-xs leading-relaxed ${result.energieanalyse.gegPflicht.besteht ? 'bg-amber-50 border-amber-200 text-amber-900' : 'border-ink/8 text-ink-mid'}`}>
                <span className="font-medium">{result.energieanalyse.gegPflicht.besteht ? 'Gesetzliche Pflicht:' : 'Gesetzliche Pflichten:'}</span> {result.energieanalyse.gegPflicht.details}
              </div>
            )}
          </div>

          <div className="druck-umbruch bg-white border border-ink/10 rounded-xl overflow-hidden">
            <div className="druck-kopf bg-green/5 px-4 py-2.5 text-xs font-medium text-green tracking-wider uppercase border-b border-ink/8">Sanierungsoptionen & Förderung</div>
            <div className="overflow-x-auto">
            <table role="table" className="karten-handy w-full text-[13px] min-w-[500px]">
              <thead role="rowgroup">
                <tr role="row" className="border-b border-ink/10 text-ink-light">
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[25%]">Maßnahme</th>
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[20%]">Kosten</th>
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[25%]">Ersparnis</th>
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[30%]">Förderung</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {(result.energieanalyse?.sanierungsoptionen || []).map((opt, i) => (
                  <tr role="row" key={i} className={`border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
                    <td role="cell" className="px-3 py-2 font-medium text-ink">{opt.massnahme}</td>
                    <td role="cell" data-label="Kosten" className="px-3 py-2 text-ink-mid"><Zellwert text={opt.kosten} /></td>
                    <td role="cell" data-label="Ersparnis" className="px-3 py-2 text-emerald-700"><Zellwert text={opt.ersparnis} /></td>
                    <td role="cell" data-label="Förderung" className="px-3 py-2 text-ink-mid text-xs"><div className="min-w-0 flex-1"><MitAbzeichen text={opt.foerderung} /></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
            <div className="bg-emerald-50 px-4 py-2.5 text-xs text-emerald-700 font-medium">💰 <MitAbzeichen text={result.energieanalyse.foerdermittelGesamt} /></div>
          </div>
        </div>
      )}

      {/* Standard: Modernisierungs-Check */}
      {result.modernisierung && (
        <div className="space-y-3 mb-5">
          <SubSectionHeader icon={<WrenchIcon />} title="Modernisierungs-Check" />
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-900">
            <div className="text-xs font-medium text-amber-800 mb-1">Geschätzter Sanierungsstau</div>
            <GrosserWert text={result.modernisierung.sanierungsstauGesamt} gross="text-xl" klein="text-amber-900/80" />
          </div>

          <div className="druck-umbruch bg-white border border-ink/10 rounded-xl overflow-x-auto">
            <table role="table" className="karten-handy w-full text-[13px] min-w-[520px]">
              <thead role="rowgroup">
                <tr role="row" className="border-b border-ink/10 text-ink-light">
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[26%]">Bauteil</th>
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[22%]">Alter</th>
                  <th role="columnheader" className="px-3 py-2 text-center text-[10px] font-medium tracking-wider uppercase sm:w-[13%]">Zustand</th>
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[22%]">Kosten</th>
                  <th role="columnheader" className="px-3 py-2 text-left text-[10px] font-medium tracking-wider uppercase sm:w-[17%]">Fällig in</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {(result.modernisierung?.items || []).map((item, i) => (
                  <tr role="row" key={i} className={`border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
                    <td role="cell" className="px-3 py-2 font-medium">{item.bauteil}</td>
                    <td role="cell" data-label="Alter" className="px-3 py-2 text-ink-mid">
                      <div className="min-w-0 flex-1">
                        <WertMitNotiz text={item.geschaetztesAlter} />
                        {item.lebensdauer && <span className="block mt-0.5 text-[11.5px] text-ink-light leading-snug">übliche Lebensdauer: {item.lebensdauer}</span>}
                      </div>
                    </td>
                    <td role="cell" data-label="Zustand" className="px-3 py-2 text-center"><ZustandBadge zustand={item.zustand} /></td>
                    <td role="cell" data-label="Kosten" className="px-3 py-2 text-ink-mid"><Zellwert text={item.geschaetzteKosten} /></td>
                    <td role="cell" data-label="Fällig in" className="px-3 py-2 text-ink-mid"><Zellwert text={item.faelligIn} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-ink/10 rounded-xl overflow-hidden">
            <div className="bg-green/5 px-4 py-2.5 text-xs font-medium text-green tracking-wider uppercase border-b border-ink/8">Sanierungs-Timeline</div>
            {(result.modernisierung?.timeline || []).map((t, i) => (
              <div key={i} className={`px-4 py-3 flex items-start gap-3 border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-green mt-1.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <div className="text-xs font-medium text-green">{t.zeitraum}</div>
                    <div className="text-sm font-medium text-ink">{t.kosten}</div>
                  </div>
                  <div className="text-[13px] text-ink-mid mt-0.5">{t.massnahmen}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Premium: Wertermittlung (3 Verfahren — am Ende des Zustand-Blocks weil juristisch) */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="wertermittlung" />
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          6. STANDORT — Wo liegt die Immobilie?
          ════════════════════════════════════════════════════════════ */}
      <SectionDivider icon="📍" title="Wo liegt die Immobilie?" />

      {/* Standard: Standortanalyse */}
      {result.standortanalyse && (
        <div className="space-y-3 mb-5">
          <div className="druck-kopf text-xs text-ink-light mb-2">Gesamt-Score: <span className="font-medium text-ink">{result.standortanalyse.gesamtScore}/10</span></div>

          <div className="druck-umbruch bg-white border border-ink/10 rounded-xl overflow-hidden">
            {(result.standortanalyse?.kategorien || []).map((kat, i) => (
              <div key={i} className={`druck-zeile px-4 py-3 border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <div className="mr-auto text-[13px] font-medium text-ink">{kat.kategorie}</div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    kat.score >= 7 ? 'bg-emerald-50 text-emerald-700' :
                    kat.score >= 5 ? 'bg-amber-50 text-amber-700' :
                    'bg-red-50 text-red-700'
                  }`}>{kat.bewertung}</span>
                  <span className={`text-sm font-display font-medium whitespace-nowrap ${scoreFarbe(kat.score)}`}>{kat.score}<span className="text-[11px] text-ink-light">/10</span></span>
                </div>
                <div className="text-xs text-ink-mid mt-1 leading-relaxed">{kat.details}</div>
              </div>
            ))}
          </div>

          <Aufklappkarte title="Demografie & Bevölkerung" expanded={expandedSections['demo'] ?? false} onToggle={() => toggleSection('demo')}>
            <KVListe>
              <KVZeile label="Bevölkerungsentwicklung" value={result.standortanalyse.demografie.bevoelkerungsentwicklung} i={0} />
              <KVZeile label="Trend" value={result.standortanalyse.demografie.trend === 'wachsend' ? '🟢 Wachsend' : result.standortanalyse.demografie.trend === 'stabil' ? '🟡 Stabil' : '🔴 Schrumpfend'} i={1} />
              <KVZeile label="Altersstruktur" value={result.standortanalyse.demografie.altersstruktur} i={2} />
              <KVZeile label="Kaufkraftindex" value={result.standortanalyse.demografie.kaufkraftindex} i={3} />
            </KVListe>
          </Aufklappkarte>

          <Aufklappkarte title="Wirtschaft & Arbeitsmarkt" expanded={expandedSections['wirtschaft'] ?? false} onToggle={() => toggleSection('wirtschaft')}>
            <KVListe>
              <KVZeile label="Arbeitslosenquote" value={result.standortanalyse.wirtschaft.arbeitslosenquote} i={0} />
              <div className={`druck-zeile flex gap-x-3 px-3.5 py-2 border-b border-ink/8 bg-cream/50 max-sm:flex-col max-sm:gap-y-0.5 max-sm:py-2.5`}>
                <dt className="w-[43%] sm:w-[36%] max-sm:w-full shrink-0 pt-px text-xs font-medium tracking-wide text-ink-light">Große Arbeitgeber</dt>
                <dd className="min-w-0 flex-1 leading-snug space-y-1 [overflow-wrap:anywhere]">
                  {(result.standortanalyse.wirtschaft.topArbeitgeber || []).map((a, i) => <div key={i}><WertMitNotiz text={a} /></div>)}
                </dd>
              </div>
              <KVZeile label="Branchenstruktur" value={result.standortanalyse.wirtschaft.branchenstruktur} i={2} />
            </KVListe>
          </Aufklappkarte>

          <Aufklappkarte title="Internet & Mobilfunk" expanded={expandedSections['infra'] ?? false} onToggle={() => toggleSection('infra')}>
            <KVListe>
              <KVZeile label="Breitband" value={result.standortanalyse.infrastruktur.breitband} i={0} />
              <KVZeile label="Anschlussart" value={result.standortanalyse.infrastruktur.breitbandTyp} i={1} />
              <KVZeile label="Mobilfunk" value={result.standortanalyse.infrastruktur.mobilfunk} i={2} />
            </KVListe>
          </Aufklappkarte>
        </div>
      )}

      {/* Premium: Standort-Dossier */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="standortDossier" />
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          7. VERKÄUFER (nur Premium)
          ════════════════════════════════════════════════════════════ */}
      {isPremium && result.premiumReport && result.premiumReport.maklerProfil && (
        <>
          <SectionDivider icon="👔" title="Wer verkauft?" />
          <div className="mb-5">
            <PremiumReport report={result.premiumReport} slot="maklerProfil" />
          </div>
        </>
      )}

      {/* ════════════════════════════════════════════════════════════
          8. RISIKEN & FALLSTRICKE
          ════════════════════════════════════════════════════════════ */}
      <SectionDivider icon="⚠️" title="Risiken & Fallstricke" />

      {result.risikobewertung && (
        <div className="space-y-3 mb-5">
          <div className={`druck-kopf rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2 ${
            result.risikobewertung.gesamtrisiko === 'niedrig' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
            result.risikobewertung.gesamtrisiko === 'hoch' ? 'bg-red-50 text-red-700 border border-red-200' :
            'bg-amber-50 text-amber-700 border border-amber-200'
          }`}>
            {result.risikobewertung.gesamtrisiko === 'niedrig' && '✅ Gesamtrisiko: Niedrig'}
            {result.risikobewertung.gesamtrisiko === 'mittel' && '⚠️ Gesamtrisiko: Mittel'}
            {result.risikobewertung.gesamtrisiko === 'hoch' && '🚨 Gesamtrisiko: Hoch'}
          </div>

          <div className="druck-umbruch bg-white border border-ink/10 rounded-xl overflow-hidden">
            {(result.risikobewertung?.items || []).map((item, i) => (
              <div key={i} className={`druck-zeile px-4 py-3 border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
                <div className="flex items-center gap-2 mb-1">
                  <RiskBadge risiko={item.risiko} />
                  <span className="text-[13px] font-medium">{item.kategorie}</span>
                </div>
                <div className="text-xs text-ink-mid mb-1">{item.details}</div>
                <div className="text-xs text-green">→ {item.handlungsempfehlung}</div>
              </div>
            ))}
          </div>

          {nurEntwarnung(result.risikobewertung.redFlags || []) && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-xs text-emerald-800">{result.risikobewertung.redFlags.join(' ')}</div>
          )}
          {(result.risikobewertung.redFlags || []).length > 0 && !nurEntwarnung(result.risikobewertung.redFlags) && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              <div className="text-xs font-medium text-red-700 mb-2 tracking-wider uppercase">🚩 Red Flags</div>
              {(result.risikobewertung?.redFlags || []).map((flag, i) => (
                <div key={i} className="flex gap-2 items-start py-1.5 text-xs text-red-700">
                  <span className="shrink-0 mt-0.5">•</span><span>{flag}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Premium: Gutachter-Empfehlung */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="gutachter" />
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          9. AKTION — Was jetzt tun?
          ════════════════════════════════════════════════════════════ */}
      <SectionDivider icon="🎯" title="Was jetzt tun?" />

      {/* Standard: Verhandlungstipps */}
      {options.verhandlungstipps && result.verhandlungstipps?.length > 0 && (
        <div className="mb-5">
          <SubSectionHeader icon={<BulbIcon />} title="Verhandlungstipps" />
          <div className="bg-white border border-ink/10 rounded-xl px-4 py-3">
            {(result.verhandlungstipps || []).map((tip, i) => (
              <div key={i} className="flex gap-2.5 items-start py-2 border-b border-ink/8 last:border-b-0 text-[13px]">
                <span className="bg-green text-cream rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-medium shrink-0 mt-0.5">{i + 1}</span>
                <span className="text-ink-mid">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Premium: Vor-Kauf-Checkliste */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="checkliste" />
        </div>
      )}

      {/* Premium: Kontextuelle Besichtigungsfragen */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="besichtigung" />
        </div>
      )}

      {/* Premium: Steuerliche Aspekte */}
      {isPremium && result.premiumReport && (
        <div className="mb-5">
          <PremiumReport report={result.premiumReport} slot="steuern" />
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          10. VORLAGEN — Makleranschreiben
          ════════════════════════════════════════════════════════════ */}
      {options.makleranschreiben && result.makleranschreiben && (
        <>
          <SectionDivider icon="✉️" title="Vorlage: Makleranschreiben" />
          <div className="druck-umbruch relative bg-white border border-ink/10 rounded-xl px-5 py-4 mb-5 whitespace-pre-wrap text-[13.5px] leading-7 print:text-xs print:leading-snug text-ink">
            <button
              onClick={copyLetter}
              className="absolute top-2.5 right-2.5 bg-cream-dark border border-ink/20 text-ink-mid text-[11px] font-medium px-2.5 py-1 rounded cursor-pointer tracking-wide hover:bg-cream transition-colors no-print"
            >
              {copied ? '✓ Kopiert' : 'Kopieren'}
            </button>
            {result.makleranschreiben}
          </div>
        </>
      )}

      {/* ════════════════════════════════════════════════════════════
          11. QUELLEN — externe Datenquellen
          ════════════════════════════════════════════════════════════ */}
      {result.quellen && result.quellen.length > 0 && (
        <>
          <SectionDivider icon="🔗" title="Quellen & Datenbasis" />
          <div className="druck-umbruch bg-white border border-ink/10 rounded-xl px-4 py-3 mb-5">
            <p className="druck-kopf text-xs text-ink-light mb-3 leading-relaxed">
              Diese Ersteinschätzung kombiniert Angebotsdaten, regionale Vergleichswerte und öffentlich zugängliche Standort- und Markthinweise. Nicht alle Angaben stammen direkt aus dem Angebot; geschätzte Werte sind jeweils als solche gekennzeichnet.
            </p>
            <div className="grid sm:grid-cols-2 print:grid-cols-1 gap-x-4 gap-y-2">
              {result.quellen.map((q, i) => (
                <a
                  key={i}
                  href={q.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quelle druck-zeile group flex items-start gap-2 py-1.5 border-b border-ink/5 last:border-b-0 hover:bg-cream/50 -mx-1 px-1 rounded transition-colors"
                >
                  <span className="bg-green/10 text-green text-[9px] font-medium px-1.5 py-0.5 rounded shrink-0 mt-0.5 tracking-wider uppercase whitespace-nowrap">{q.kategorie}</span>
                  <span className="text-[12px] text-ink-mid group-hover:text-green flex-1 leading-snug">
                    {q.titel}<span className="text-ink-light text-[10px] ml-1">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ════════════════════════════════════════════════════════════
          LEGAL FOOTER — formaler Haftungsausschluss am Ende der Analyse
          ════════════════════════════════════════════════════════════ */}
      <LegalDisclaimerFooter />
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════
// DISCLAIMER-KOMPONENTEN
// ════════════════════════════════════════════════════════════════════

function DisclaimerBanner() {
  return (
    <div
      role="note"
      aria-label="Rechtlicher Hinweis zur Analyse"
      className="mb-6 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-3"
    >
      <span aria-hidden="true" className="text-lg leading-none mt-0.5 shrink-0">⚠️</span>
      <div className="text-[12.5px] leading-relaxed text-amber-900">
        <span className="font-medium">KI-generierte Analyse — wichtiger Hinweis: </span>
        Dieser Bericht wurde <strong>von einem KI-System automatisiert erstellt</strong> und nicht
        einzeln von einer Person freigegeben. Er wertet öffentlich verfügbare Daten aus und dient
        als <strong>Informationsgrundlage</strong> — er stellt keine Rechts-, Steuer- oder
        Finanzberatung dar und ersetzt keinen Sachverständigen oder Gutachter. Alle Beträge werden
        deterministisch im Programmcode gerechnet; Werte ohne Beleg sind als Schätzwert
        gekennzeichnet. Vor einer Kaufentscheidung bitte stets offizielle Dokumente
        (Grundbuch, Bebauungsplan, Energieausweis) und bei Bedarf einen Fachmann hinzuziehen.{' '}
        <a href="/ki-transparenz" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-950">
          Wie wir KI einsetzen
        </a>
        {' · '}
        <a href="/agb" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-950">
          Vollständiger Haftungsausschluss
        </a>
        .
      </div>
    </div>
  )
}

function LegalDisclaimerFooter() {
  return (
    <section
      aria-labelledby="legal-disclaimer-title"
      className="mt-8 bg-ink/[0.03] border border-ink/10 rounded-xl p-5"
    >
      <h2 id="legal-disclaimer-title" className="text-xs font-medium text-ink-light tracking-wider uppercase mb-3">
        Rechtlicher Hinweis & Haftungsausschluss
      </h2>
      <div className="space-y-3 text-[12px] text-ink-mid leading-relaxed">
        <p>
          <strong className="text-ink">Keine individuelle Beratung.</strong> Diese Analyse ist
          eine automatisierte, KI-gestützte Auswertung öffentlich verfügbarer Daten. Sie stellt
          <strong> keine</strong> Rechts-, Steuer-, Immobilien-, Finanz- oder Anlageberatung dar
          und ersetzt nicht die Beauftragung eines Sachverständigen, Gutachters, Rechtsanwalts,
          Steuerberaters oder Finanzberaters. Für rechtsverbindliche Aussagen zu Bebauung,
          Belastungen, Grundbuch oder Erschließung ziehen Sie bitte die offiziellen Dokumente
          (Grundbuchauszug, Bebauungsplan, Flurkartenauszug, Energieausweis) sowie einen
          entsprechenden Fachmann hinzu.
        </p>
        <p>
          <strong className="text-ink">Keine Gewähr.</strong> Wir übernehmen keine Gewähr für
          die Vollständigkeit, Richtigkeit oder Aktualität der in dieser Analyse enthaltenen
          Informationen. Marktdaten, Preisentwicklungen, Energiekosten, Rendite-Berechnungen,
          Zinssätze und Sanierungs-Schätzungen basieren auf generalisierten Annahmen und können
          erheblich von der tatsächlichen Situation des Einzelobjekts abweichen.
        </p>
        <p>
          <strong className="text-ink">Keine Kaufempfehlung.</strong> Diese Analyse ist weder
          eine Aufforderung zum Kauf noch zum Verkauf einer Immobilie. Die finale
          Kaufentscheidung trifft allein der Kunde in eigener Verantwortung und auf Basis
          eigener Prüfungen — insbesondere einer persönlichen Besichtigung vor Ort, der
          Einsichtnahme in alle verkaufsrelevanten Unterlagen und — sofern erforderlich —
          einer gutachterlichen Bewertung.
        </p>
        <p>
          <strong className="text-ink">Keine automatisierte Entscheidung nach Art. 22 DSGVO.</strong>{' '}
          Die Analyse stellt keine automatisierte Entscheidung im Sinne des Art. 22 DSGVO dar —
          sie ist eine von Ihnen aktiv bestellte Informationsleistung und trifft keine
          Entscheidung über oder gegen Sie.
        </p>
        <p className="pt-2 border-t border-ink/10 text-ink-light">
          Weitere Informationen finden Sie in unseren{' '}
          <a href="/agb" target="_blank" rel="noopener noreferrer" className="text-green hover:text-green-mid underline">AGB</a>
          {', '}in unserer{' '}
          <a href="/datenschutz" target="_blank" rel="noopener noreferrer" className="text-green hover:text-green-mid underline">Datenschutzerklärung</a>
          {' '}sowie im{' '}
          <a href="/impressum" target="_blank" rel="noopener noreferrer" className="text-green hover:text-green-mid underline">Impressum</a>.
        </p>
      </div>
    </section>
  )
}

// ════════════════════════════════════════════════════════════════════
// 1. DECKBLATT
// ════════════════════════════════════════════════════════════════════

function CoverPage({ objektdaten, ampel, ampelText, preisProQm, regionalerDurchschnitt, zusammenfassung, cleanUrl, isPremium }: {
  objektdaten?: Objektdaten[]
  ampel?: 'guenstig' | 'fair' | 'teuer'
  ampelText?: string
  preisProQm?: string
  regionalerDurchschnitt?: string
  zusammenfassung?: string
  cleanUrl: string
  isPremium: boolean
}) {
  const find = (keys: string[]) => objektdaten?.find(o => keys.some(k => o.merkmal?.toLowerCase().includes(k)))?.wert || '—'
  const adresse = find(['adresse', 'lage', 'standort', 'ort'])
  const objektTyp = find(['typ', 'art', 'objekttyp', 'immobilienart'])
  const baujahr = find(['baujahr'])
  const kaufpreis = find(['kaufpreis', 'preis'])
  const wohnflaeche = find(['wohnfläche', 'wohnflaeche', 'fläche', 'flaeche'])
  const zimmer = find(['zimmer'])
  const energie = find(['energieeffizienz', 'energieklasse', 'effizienzklasse'])

  const ampelBg = ampel === 'guenstig' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' :
                  ampel === 'teuer' ? 'bg-amber-50 border-amber-300 text-amber-900' :
                  'bg-stone-50 border-stone-300 text-stone-700'
  const ampelLabel = ampel === 'guenstig' ? 'Unter Vergleichsband' : ampel === 'teuer' ? 'Über Vergleichsband' : 'Im Vergleichsband'

  return (
    <div className="bg-gradient-to-br from-cream-dark to-cream border border-ink/15 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
      {/* Top: Label + Adresse */}
      <div className="mb-5">
        <div className="text-[10px] text-ink-light tracking-[0.2em] uppercase mb-2 flex items-center gap-2">
          {isPremium ? <span className="bg-gold text-ink text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider">Premium-Analyse</span> : 'Immobilienanalyse'}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl text-ink leading-tight font-medium mb-1">{adresse}</h1>
        <div className="text-sm text-ink-mid">
          {objektTyp !== '—' && <span>{objektTyp}</span>}
          {objektTyp !== '—' && baujahr !== '—' && <span className="mx-1.5 text-ink/30">·</span>}
          {baujahr !== '—' && <span>Baujahr {baujahr}</span>}
        </div>
      </div>

      {/* Hero-Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-5">
        <HeroStat label="Kaufpreis" value={kaufpreis} highlight />
        <HeroStat label="Wohnfläche" value={wohnflaeche} />
        <HeroStat label="Zimmer" value={zimmer} />
        <HeroStat label="Energieklasse" value={energie} />
      </div>

      {/* Preiseinordnung-Banner */}
      {ampel && (
        <div className={`${ampelBg} border-2 rounded-xl px-4 py-3 mb-4 flex items-center justify-between flex-wrap gap-2`}>
          <div>
            <div className="text-xs font-medium tracking-wider uppercase opacity-80">Preiseinordnung (regionales Vergleichsband)</div>
            <div className="text-sm font-medium">{ampelLabel}{ampelText ? `, Abweichung ${wertUndZusatz(ampelText).wert}` : ''}</div>
          </div>
          {/* Nur die Zahlen: Herleitung und Quellen stehen im Abschnitt „Wo liegt der Preis?“. */}
          {preisProQm && regionalerDurchschnitt && (
            <div className="sm:text-right text-xs leading-relaxed">
              <div><span className="opacity-80">Diese Immobilie:</span> <span className="font-medium whitespace-nowrap">{wertUndNotiz(preisProQm).wert}</span></div>
              <div><span className="opacity-80">Region:</span> <span className="font-medium whitespace-nowrap">{wertUndNotiz(regionalerDurchschnitt).wert}</span></div>
            </div>
          )}
        </div>
      )}

      {/* Kurzbewertung */}
      {zusammenfassung && (
        <div className="bg-green-light border border-green/18 rounded-xl px-5 py-4 mb-4 text-sm text-green leading-relaxed">
          <span className="font-display font-medium">Kurzbewertung:</span> {zusammenfassung}
        </div>
      )}

      {/* Original-Link — bei Datei-Upload gibt es kein Inserat zum Verlinken */}
      {cleanUrl.startsWith('http') ? (
        <a
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-green hover:text-green-mid transition-colors"
        >
          <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Original-Exposé öffnen
        </a>
      ) : cleanUrl === 'muster' ? (
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-light">
          Musterobjekt mit fiktiven Beispieldaten, kein echtes Inserat
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-light">
          <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
          Grundlage: hochgeladenes Exposé (PDF/Fotos)
        </span>
      )}
    </div>
  )
}

function HeroStat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  const { wert, zusatz, geschaetzt } = kachelWert(value)
  const groesse = wert.length > 24 ? 'text-[13px] leading-snug' : highlight ? 'text-base sm:text-lg leading-tight' : 'text-sm sm:text-base leading-tight'
  return (
    <div className={`bg-white border rounded-xl p-3 sm:p-3.5 min-w-0 ${highlight ? 'border-green/40 ring-1 ring-green/15' : 'border-ink/10'}`}>
      <div className="text-[10px] text-ink-light tracking-wider uppercase font-medium mb-1">{label}</div>
      <div className={`font-display font-medium [overflow-wrap:anywhere] ${highlight ? 'text-green' : 'text-ink'} ${groesse}`}>{wert || '—'}</div>
      {zusatz && <div className="mt-1 text-[11px] text-ink-light leading-snug [overflow-wrap:anywhere]">{zusatz}</div>}
      {geschaetzt && <SchaetzBadge className="mt-1.5" />}
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════
// 2. SCORE-KARTEN
// ════════════════════════════════════════════════════════════════════

const SCORE_CONFIG: { key: keyof Scores; label: string; weight: string; desc: string }[] = [
  { key: 'gesamtbewertung', label: 'Gesamt', weight: 'Gewichteter Durchschnitt', desc: 'Lage 25% + Preis 25% + Zustand 20% + Energie 15% + Finanzierung 15%' },
  { key: 'lage', label: 'Lage', weight: '25%', desc: 'ÖPNV, Schulen, Einkauf, Ärzte, Lärm, Sicherheit, Entwicklung' },
  { key: 'preis_leistung', label: 'Preis', weight: '25%', desc: 'Preis/m² vs. Region, Bodenrichtwert, Kaufpreis-Miete-Verhältnis' },
  { key: 'zustand', label: 'Zustand', weight: '20%', desc: 'Baujahr, Sanierungsstau, Modernisierungsbedarf, Bausubstanz' },
  { key: 'energie', label: 'Energie', weight: '15%', desc: 'Effizienzklasse, Heizkosten, Nachrüstpflichten, Sanierungsoptionen' },
  { key: 'finanzierung', label: 'Finanz.', weight: '15%', desc: 'Tragbarkeit, Eigenkapitalquote, Stresstest-Ergebnis' },
]

function ScoreCards({ scores }: { scores: Scores }) {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null)
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-8">
      {SCORE_CONFIG.map(({ key, label, weight, desc }) => {
        const rawVal = scores[key]
        const val = typeof rawVal === 'number' && rawVal >= 1 && rawVal <= 10 ? rawVal : null
        const color = val === null ? 'text-ink-light' : scoreFarbe(val)
        const isOpen = activeTooltip === key
        return (
          <div
            key={key}
            className="relative bg-white border border-ink/10 rounded-xl p-3 text-center cursor-pointer hover:border-green/30 transition-colors"
            onMouseEnter={() => setActiveTooltip(key)}
            onMouseLeave={() => setActiveTooltip(null)}
            onClick={() => setActiveTooltip(isOpen ? null : key)}
          >
            <div className="text-[10px] text-ink-light font-medium tracking-wider uppercase mb-0.5">{label}</div>
            <div className={`font-display text-xl font-medium ${color}`}>
              {val !== null ? val : '–'}
              <span className="text-xs text-ink-light">/10</span>
            </div>
            {isOpen && (
              <div className="absolute z-20 left-1/2 -translate-x-1/2 top-full mt-2 w-56 bg-ink text-cream rounded-lg px-3.5 py-3 text-left shadow-lg">
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-ink rotate-45 rounded-sm" />
                <div className="text-[11px] font-semibold mb-1">{label} — Gewichtung: {weight}</div>
                <div className="text-[10px] text-cream/70 leading-relaxed">{desc}</div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════
// SECTION-DIVIDER (große thematische Trenner)
// ════════════════════════════════════════════════════════════════════

function SectionDivider({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="druck-kopf flex items-center gap-3 mb-5 mt-10 first:mt-0">
      <span className="text-2xl">{icon}</span>
      <h2 className="font-display text-2xl sm:text-3xl font-medium text-green">{title}</h2>
      <div className="flex-1 border-t border-ink/15 ml-2" />
    </div>
  )
}

function SubSectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="druck-kopf flex items-center gap-2.5 mb-3 mt-2">
      <div className="w-7 h-7 bg-green rounded-md flex items-center justify-center shrink-0">{icon}</div>
      <div className="font-display text-base font-medium text-green">{title}</div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════════

/** Gleiche Schwellen für Score-Karten und Standortliste, damit eine 7 überall dieselbe Farbe hat. */
function scoreFarbe(score: number) {
  return score >= 7 ? 'text-emerald-700' : score >= 5 ? 'text-amber-700' : 'text-red-700'
}

/** Der Satz gehört zur Bezeichnung („Makler (3,57%)“), Land und Herkunft des Satzes zum Betrag. */
function nebenkosten(name: string, posten?: { satz?: string; betrag?: string }) {
  const satz = wertUndNotiz(posten?.satz)
  const notizen = [satz.notiz && `(${satz.notiz})`, satz.geschaetzt && '(regionaler Schätzwert)'].filter(Boolean)
  return {
    label: satz.wert ? `${name} (${satz.wert})` : name,
    value: posten?.betrag ? [posten.betrag, ...notizen].join(' ') : undefined,
  }
}

/** Tabellenzelle, die am Handy neben ihrer Beschriftung steht: Wert und Anmerkung bleiben zusammen. */
function Zellwert({ text }: { text?: string }) {
  return <div className="min-w-0 flex-1 [overflow-wrap:anywhere]"><WertMitNotiz text={text} /></div>
}

/** Am Handy steht die Bezeichnung über den Beträgen, ab Tabletbreite sind es drei Spalten. */
function LaufendeKostenTabelle({ posten, gesamt }: { posten: LaufendeKosten[]; gesamt?: { monat: string; jahr: string; hinweis?: string } }) {
  const zeile = 'druck-zeile max-sm:flex max-sm:flex-wrap max-sm:items-baseline max-sm:gap-x-4 max-sm:gap-y-1 max-sm:px-3.5 max-sm:py-2.5'
  const betrag = 'max-sm:p-0 px-3.5 py-2 whitespace-nowrap sm:text-right align-top'
  return (
    <table role="table" className="w-full text-[13.5px] max-sm:block">
      <thead role="rowgroup" className="max-sm:sr-only">
        <tr role="row" className="border-b border-ink/10 text-ink-light">
          <th role="columnheader" className="px-3.5 py-2 text-left text-[10px] font-medium tracking-wider uppercase">Posten</th>
          <th role="columnheader" className="px-3.5 py-2 text-right text-[10px] font-medium tracking-wider uppercase">im Monat</th>
          <th role="columnheader" className="px-3.5 py-2 text-right text-[10px] font-medium tracking-wider uppercase">im Jahr</th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-sm:block">
        {posten.map((lk, i) => {
          const name = wertUndNotiz(lk.position)
          const monat = wertUndNotiz(lk.betragMonat)
          const jahr = wertUndNotiz(lk.betragJahr)
          const notizen = [...new Set([name.notiz, monat.notiz, jahr.notiz].filter(Boolean))]
          const geschaetzt = name.geschaetzt || monat.geschaetzt || jahr.geschaetzt
          return (
            <tr role="row" key={i} className={`${zeile} border-b border-ink/8 ${i % 2 === 1 ? 'bg-cream/50' : ''}`}>
              <td role="cell" className="max-sm:w-full max-sm:p-0 px-3.5 py-2 leading-snug [overflow-wrap:anywhere]">
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className="min-w-0 font-medium text-ink">{name.wert}</span>
                  {geschaetzt && <SchaetzBadge />}
                </span>
                {notizen.length > 0 && <span className="block mt-0.5 text-[11.5px] text-ink-light">{notizen.join('; ')}</span>}
              </td>
              <td role="cell" className={betrag}>{monat.wert || '—'}<span className="sm:hidden text-xs text-ink-light"> im Monat</span></td>
              <td role="cell" className={`${betrag} text-ink-mid`}>{jahr.wert || '—'}<span className="sm:hidden text-xs text-ink-light"> im Jahr</span></td>
            </tr>
          )
        })}
        <tr role="row" className={`${zeile} bg-green/5 font-medium text-green`}>
          <td role="cell" className="max-sm:w-full max-sm:p-0 px-3.5 py-2.5 text-xs tracking-wide">Gesamt</td>
          <td role="cell" className={`${betrag} font-display text-base`}>{gesamt?.monat || '—'}<span className="sm:hidden font-body text-xs"> im Monat</span></td>
          <td role="cell" className={betrag}>{gesamt?.jahr || '—'}<span className="sm:hidden text-xs"> im Jahr</span></td>
        </tr>
        {gesamt?.hinweis && (
          <tr role="row" className="bg-green/5 max-sm:block">
            <td role="cell" colSpan={3} className="max-sm:block px-3.5 pb-2.5 text-[11.5px] text-ink-light leading-snug">{gesamt.hinweis}</td>
          </tr>
        )}
      </tbody>
    </table>
  )
}

function EnergyBadge({ klasse }: { klasse: string }) {
  const colors: Record<string, string> = {
    'A+': 'bg-emerald-600', A: 'bg-emerald-500', B: 'bg-lime-500', C: 'bg-yellow-400',
    D: 'bg-amber-400', E: 'bg-orange-400', F: 'bg-orange-500', G: 'bg-red-400', H: 'bg-red-600',
  }
  // Der effizienzklasse-Wert kann ein langer Satz sein (z.B. "ca. Klasse D (150 kWh/m²a)
  // (regionaler Schätzwert …)"). Für das feste 48px-Badge nur den Klassen-Buchstaben ziehen.
  const m = (klasse || '').match(/(A\+|\b[A-H]\b)/)
  const letter = m ? m[1] : (klasse || '—').trim().charAt(0).toUpperCase() || '—'
  // Auf den hellen Farben dazwischen ist weiße Schrift kaum zu lesen.
  const schrift = letter === 'A+' || letter === 'H' ? 'text-white' : 'text-ink'
  return (
    <div className={`${colors[letter] || 'bg-gray-400'} ${schrift} font-display text-2xl font-bold w-12 h-12 rounded-lg flex items-center justify-center shrink-0`}>
      {letter}
    </div>
  )
}

function ZustandBadge({ zustand }: { zustand: 'gut' | 'mittel' | 'kritisch' }) {
  const cls = zustand === 'gut' ? 'bg-emerald-50 text-emerald-700' : zustand === 'kritisch' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
  const label = zustand === 'gut' ? '✓ Gut' : zustand === 'kritisch' ? '✗ Kritisch' : '~ Mittel'
  return <span className={`whitespace-nowrap text-[11px] font-medium px-2 py-0.5 rounded-full ${cls}`}>{label}</span>
}

function RiskBadge({ risiko }: { risiko: 'niedrig' | 'mittel' | 'hoch' }) {
  const cls = risiko === 'niedrig' ? 'bg-emerald-500' : risiko === 'hoch' ? 'bg-red-500' : 'bg-amber-400'
  return <span className={`w-2 h-2 rounded-full ${cls} shrink-0`} />
}

// ════════════════════════════════════════════════════════════════════
// ICONS
// ════════════════════════════════════════════════════════════════════
const iconClass = "w-3.5 h-3.5 fill-none stroke-cream [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]"

function WrenchIcon() {
  return <svg aria-hidden="true" className={iconClass} viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
}
function BankIcon() {
  return <svg aria-hidden="true" className={iconClass} viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
}
function BulbIcon() {
  return <svg aria-hidden="true" className={iconClass} viewBox="0 0 24 24"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>
}
