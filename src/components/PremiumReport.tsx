import type { PremiumReport as PremiumReportType } from '../lib/types'
import { nurEntwarnung, wertUndNotiz, wertUndZusatz } from '../lib/text'
import { GrosserWert, KVListe, KVZeile, MitAbzeichen, WertMitNotiz } from './BerichtTeile'

// ═══════════════════════════════════════════════════════════════
// PREMIUM-REPORT — Slot-basierte Architektur
//
// Statt einer monolithischen Komponente werden Premium-Module
// thematisch in AnalysisResult.tsx eingestreut. Jedes Modul wird
// per slot="..."-Prop einzeln gerendert.
//
// Verfügbare Slots:
//   - 'header'           Report-Header mit PDF-Button
//   - 'staerken'         Stärken & Schwächen narrativ
//   - 'marktband'        Marktband-Visualisierung
//   - 'preistrend'       Preistrend historisch (Bar-Chart)
//   - 'mietrendite'      Mietrendite-Analyse
//   - 'finanzierung'     Finanzierungs-Cashflow Detail
//   - 'vermoegen'        30-Jahres Vermögensvergleich
//   - 'wertermittlung'   Vergleichs- + Sach- + Ertragswert
//   - 'standortDossier'  Standort-Dossier (Entfernungen, Lärm, etc.)
//   - 'maklerProfil'     Maklerprofil
//   - 'gutachter'        Gutachter-Empfehlung
//   - 'besichtigung'     Kontextuelle Besichtigungsfragen
//   - 'checkliste'       Vor-Kauf-Checkliste
//   - 'steuern'          Steuerliche Aspekte
// ═══════════════════════════════════════════════════════════════

type Slot =
  | 'header'
  | 'staerken'
  | 'marktband'
  | 'preistrend'
  | 'mietrendite'
  | 'finanzierung'
  | 'vermoegen'
  | 'wertermittlung'
  | 'standortDossier'
  | 'maklerProfil'
  | 'gutachter'
  | 'besichtigung'
  | 'checkliste'
  | 'steuern'

interface PremiumReportProps {
  report: PremiumReportType
  slot: Slot
}

export default function PremiumReport({ report, slot }: PremiumReportProps) {
  if (!report) return null

  switch (slot) {
    case 'header':
      return <HeaderSlot report={report} />
    case 'staerken':
      return report.staerkenSchwaechenNarrativ ? <StaerkenSlot data={report.staerkenSchwaechenNarrativ} /> : null
    case 'marktband':
      return report.marktband ? <MarktbandSlot data={report.marktband} /> : null
    case 'preistrend':
      return report.preistrendHistorisch ? <PreistrendSlot data={report.preistrendHistorisch} /> : null
    case 'mietrendite':
      return report.mietrendite ? <MietrenditeSlot data={report.mietrendite} /> : null
    case 'finanzierung':
      return report.finanzierungsDetail ? <FinanzierungSlot data={report.finanzierungsDetail} /> : null
    case 'vermoegen':
      return report.vermoegensvergleich ? <VermoegenSlot data={report.vermoegensvergleich} /> : null
    case 'wertermittlung':
      return report.wertermittlung ? <WertermittlungSlot data={report.wertermittlung} /> : null
    case 'standortDossier':
      return report.standortDossier ? <StandortDossierSlot data={report.standortDossier} /> : null
    case 'maklerProfil':
      return report.maklerProfil ? <MaklerProfilSlot data={report.maklerProfil} /> : null
    case 'gutachter':
      return report.gutachterEmpfehlung ? <GutachterSlot data={report.gutachterEmpfehlung} /> : null
    case 'besichtigung':
      return report.besichtigungsFragenSpezifisch ? <BesichtigungSlot data={report.besichtigungsFragenSpezifisch} /> : null
    case 'checkliste':
      return report.vorKaufCheckliste?.length > 0 ? <ChecklisteSlot data={report.vorKaufCheckliste} /> : null
    case 'steuern':
      return report.steuerlicheAspekte?.length > 0 ? <SteuernSlot data={report.steuerlicheAspekte} /> : null
    default:
      return null
  }
}

// ═══════════════════════════════════════════════════════════════
// SLOTS — einzelne Premium-Module
// ═══════════════════════════════════════════════════════════════

function HeaderSlot({ report }: { report: PremiumReportType }) {
  const handlePdfDownload = () => window.print()
  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-gold/30 rounded-xl p-4 sm:p-5 mb-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-lg">📋</span>
            <span className="font-display text-base sm:text-lg font-medium text-amber-900">Premium-Kaufentscheidungs-Report</span>
            <span className="shrink-0 whitespace-nowrap bg-gold text-ink text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">Premium</span>
          </div>
          <div className="text-[11px] sm:text-xs text-amber-700">Report-Nr. {report.reportNummer || '—'} · Erstellt am {report.reportDatum || '—'}</div>
        </div>
        <button
          onClick={handlePdfDownload}
          className="bg-green text-cream text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-mid transition-colors flex items-center gap-1.5 no-print shrink-0"
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
          <span className="hidden sm:inline">PDF herunterladen</span>
          <span className="sm:hidden">PDF</span>
        </button>
      </div>
    </div>
  )
}

function StaerkenSlot({ data }: { data: NonNullable<PremiumReportType['staerkenSchwaechenNarrativ']> }) {
  return (
    <PremiumSection icon="⚖️" title="Stärken & Schwächen — meine Einschätzung">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div className="druck-umbruch bg-emerald-50/60 border border-emerald-200 rounded-lg p-3.5">
          <div className="druck-kopf text-emerald-800 text-xs font-bold tracking-wider uppercase mb-2">✓ Stärken</div>
          <div className="space-y-3">
            {data.staerken.map((s, i) => (
              <div key={i} className="druck-zeile border-b border-emerald-200/50 last:border-b-0 pb-2.5 last:pb-0">
                <div className="text-[13px] font-medium text-ink mb-1 flex max-sm:flex-wrap items-start gap-x-2 gap-y-1">
                  <span className="text-emerald-700 shrink-0">▸</span>
                  <span className="min-w-0 flex-1">{s.punkt}</span>
                  <span className="shrink-0 leading-none max-sm:w-full max-sm:pl-4"><EinflussBadge einfluss={s.einfluss} /></span>
                </div>
                <div className="text-xs text-ink-mid leading-relaxed pl-4">{s.begruendung}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="druck-umbruch bg-red-50/60 border border-red-200 rounded-lg p-3.5">
          <div className="druck-kopf text-red-800 text-xs font-bold tracking-wider uppercase mb-2">⚠ Schwächen / Risiken</div>
          <div className="space-y-3">
            {data.schwaechen.map((s, i) => (
              <div key={i} className="druck-zeile border-b border-red-200/50 last:border-b-0 pb-2.5 last:pb-0">
                <div className="text-[13px] font-medium text-ink mb-1 flex max-sm:flex-wrap items-start gap-x-2 gap-y-1">
                  <span className="text-red-700 shrink-0">▸</span>
                  <span className="min-w-0 flex-1">{s.punkt}</span>
                  <span className="shrink-0 leading-none max-sm:w-full max-sm:pl-4"><EinflussBadge einfluss={s.einfluss} /></span>
                </div>
                <div className="text-xs text-ink-mid leading-relaxed pl-4">{s.begruendung}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-green text-cream rounded-xl p-4">
        <div className="text-cream/70 text-[10px] tracking-wider uppercase mb-1">🎯 Meine Empfehlung</div>
        <div className="text-sm leading-relaxed">{data.empfehlung}</div>
      </div>
    </PremiumSection>
  )
}

function MarktbandSlot({ data }: { data: NonNullable<PremiumReportType['marktband']> }) {
  return (
    <PremiumSection icon="📊" title="Wo liegt der Preis im Markt?">
      <div className="bg-white border border-ink/10 rounded-lg p-4 mb-3">
        <div className="text-xs text-ink-light mb-3">Preisband Stadtteil ({data.einheit})</div>
        <div className="relative h-10 mb-1.5">
          <div className="absolute inset-0 rounded-md overflow-hidden flex">
            <div className="bg-emerald-300/70 flex-1" />
            <div className="bg-yellow-300/70 flex-1" />
            <div className="bg-orange-300/70 flex-1" />
            <div className="bg-red-300/70 flex-1" />
          </div>
          <div className="absolute top-0 bottom-0 w-0.5 bg-ink" style={{ left: `${Math.min(98, Math.max(2, data.diesesObjekt.positionProzent))}%` }}>
            <div className="absolute -top-1 -left-2 w-4 h-4 bg-ink rounded-full ring-2 ring-cream" />
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 max-w-[45vw] truncate whitespace-nowrap bg-ink text-cream text-[10px] font-bold px-2 py-0.5 rounded">
              {data.diesesObjekt.wert.split(' (')[0]}
            </div>
          </div>
        </div>
        {/* Ab Tabletbreite steht jede Stufe unter ihrem Farbfeld, am Handy ordnet der Farbpunkt zu. */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 sm:gap-x-1 gap-y-3 text-[11px] text-ink-light sm:text-center mt-9">
          {([['bg-emerald-300', data.guenstig], ['bg-yellow-300', data.durchschnittLow], ['bg-orange-300', data.durchschnittHigh], ['bg-red-300', data.top]] as const).map(([farbe, stufe]) => (
            <div key={farbe} className="min-w-0 hyphens-auto [overflow-wrap:anywhere]">
              <div className="font-medium text-ink"><span aria-hidden="true" className={`sm:hidden inline-block w-2 h-2 rounded-full mr-1.5 ${farbe}`} />{stufe.wert}</div>
              <div className="leading-tight mt-0.5">{stufe.label?.replaceAll('/', '/\u200b')}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3.5">
        <div className="text-xs text-amber-900 font-medium mb-1"><MitAbzeichen text={data.diesesObjekt.einordnung} /></div>
        <div className="text-[12px] text-ink-mid leading-relaxed">{data.einschaetzung}</div>
      </div>
    </PremiumSection>
  )
}

function PreistrendSlot({ data }: { data: NonNullable<PremiumReportType['preistrendHistorisch']> }) {
  // Die Balken beginnen bei null. Mit abgeschnittener Achse sähen 2 % Unterschied wie eine Verdopplung aus.
  const max = Math.max(...data.zeitreihe.map(p => p.wertNum), 1)
  const MAX_BAR_PX = 110
  return (
    <PremiumSection icon="📈" title="Preisentwicklung Stadtteil — historisch">
      <div className="bg-white border border-ink/10 rounded-lg p-4 mb-3">
        <div className="text-[11px] text-ink-light mb-1">Durchschnittspreise in €/m²</div>
        <div className="flex items-end gap-2 mb-2" style={{ minHeight: '160px' }}>
          {data.zeitreihe.map((p, i) => {
            const heightPx = Math.max(4, (p.wertNum / max) * MAX_BAR_PX)
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-[10px] font-medium text-ink-mid">{p.wert.match(/\d[\d.]*/)?.[0] ?? p.wert}</div>
                <div className="w-full bg-green/80 rounded-t-sm hover:bg-green transition-colors" style={{ height: `${heightPx}px` }} />
                <div className="text-[10px] text-ink-light">{p.jahr}</div>
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mt-3 pt-2 border-t border-ink/8 text-xs">
          <div className="shrink-0"><span className="text-ink-light">Trend:</span> <TrendBadge trend={data.trend} /></div>
          <div className="font-medium text-green min-w-0 [overflow-wrap:anywhere]">{data.veraenderungProzent}</div>
        </div>
      </div>
      <div className="text-[12px] text-ink-mid leading-relaxed bg-amber-50/30 border border-amber-100 rounded-lg p-3">
        {data.prognoseHinweis}
      </div>
    </PremiumSection>
  )
}

function MietrenditeSlot({ data }: { data: NonNullable<PremiumReportType['mietrendite']> }) {
  return (
    <PremiumSection icon="💰" title="Mietrendite-Analyse (Anleger-Sicht)">
      {!data.verfuegbar ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
          <div className="font-medium text-blue-900 mb-2">🤷 Renditeberechnung nicht möglich</div>
          <div className="text-xs text-blue-800 leading-relaxed">{data.fallbackHinweis}</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="bg-white border border-ink/10 rounded-lg p-4 text-center">
              <div className="text-[10px] text-ink-light tracking-wider uppercase mb-1">Bruttorendite</div>
              <RenditeWert text={data.bruttorendite} fuss="vor Bewirtschaftungskosten" />
            </div>
            <div className="bg-white border border-ink/10 rounded-lg p-4 text-center">
              <div className="text-[10px] text-ink-light tracking-wider uppercase mb-1">Nettorendite</div>
              <RenditeWert text={data.nettorendite} fuss="nach Bewirtschaftungskosten" />
            </div>
          </div>
          <div className="bg-white border border-ink/10 rounded-lg overflow-hidden mb-3">
            <KVListe>
              <KVZeile label="Ortsübliche Kaltmiete" value={data.ortsuebliche_kaltmiete} i={0} />
              <KVZeile label="Jahresrohertrag" value={data.jahresrohertrag} i={1} />
              <KVZeile label="Bewirtschaftungskosten" value={data.bewirtschaftungskosten} i={2} />
              <KVZeile label="Nettomietertrag" value={data.nettomietertrag} i={3} />
            </KVListe>
          </div>
          <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3.5 mb-2">
            <div className="text-xs font-medium text-amber-900 mb-1">Marktvergleich:</div>
            <div className="text-[12px] text-ink-mid leading-relaxed">{data.benchmark}</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-[12px] text-blue-800 leading-relaxed">
            <span className="font-medium">💡 Hinweis:</span> {data.hinweis}
          </div>
        </>
      )}
    </PremiumSection>
  )
}

function FinanzierungSlot({ data }: { data: NonNullable<PremiumReportType['finanzierungsDetail']> }) {
  return (
    <PremiumSection icon="🏦" title="Finanzierungs-Cashflow im Detail">
      <div className="bg-white border border-ink/10 rounded-lg overflow-x-auto mb-3">
        <table role="table" className="karten-handy w-full text-[12px] min-w-[600px]">
          <thead role="rowgroup">
            <tr role="row" className="bg-cream text-ink-light">
              <th role="columnheader" className="px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">EK-Quote</th>
              <th role="columnheader" className="px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">EK</th>
              <th role="columnheader" className="px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Darlehen</th>
              <th role="columnheader" className="px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Zins/Tilg.</th>
              <th role="columnheader" className="px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Rate/M.</th>
              <th role="columnheader" className="px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Restschuld 10J</th>
              <th role="columnheader" className="px-3 py-2 text-center font-medium tracking-wider uppercase text-[10px]">Bewertung</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {data.cashflow.map((c, i) => (
              <tr role="row" key={i} className={`border-t border-ink/8 ${i % 2 === 1 ? 'bg-cream/30' : ''}`}>
                <td role="cell" data-label="Eigenkapital-Quote" className="px-3 py-2 font-medium">{c.eigenkapitalQuote}</td>
                <td role="cell" data-label="Eigenkapital" className="px-3 py-2 text-right text-ink-mid"><div className="min-w-0 flex-1"><WertMitNotiz text={c.eigenkapitalBetrag} /></div></td>
                <td role="cell" data-label="Darlehen" className="px-3 py-2 text-right text-ink-mid">{c.darlehen}</td>
                <td role="cell" data-label="Zins/Tilgung" className="px-3 py-2 text-right text-ink-mid text-[11px]">{wertUndNotiz(c.zinssatz).wert}/{c.tilgung}</td>
                <td role="cell" data-label="Rate/Monat" className="px-3 py-2 text-right font-medium text-green">{c.monatlicheRate}</td>
                <td role="cell" data-label="Restschuld 10 J." className="px-3 py-2 text-right text-ink-mid">{c.restschuld10Jahre}</td>
                <td role="cell" data-label="Bewertung" className="px-3 py-2 text-center">
                  <span className={`whitespace-nowrap text-[11px] font-medium px-2 py-0.5 rounded-full ${
                    c.bewertung === 'tragbar' ? 'bg-emerald-50 text-emerald-700' :
                    c.bewertung === 'kritisch' ? 'bg-red-50 text-red-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>{c.bewertung === 'tragbar' ? '✓ tragbar' : c.bewertung === 'kritisch' ? '✗ kritisch' : '~ grenzwertig'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3.5 mb-3">
        <div className="text-xs font-medium text-amber-900 mb-1">Meine Empfehlung:</div>
        <div className="text-[12px] text-ink-mid leading-relaxed">{data.empfehlung}</div>
      </div>
      <SubHeading>Tilgungsplan (Standardszenario)</SubHeading>
      <div className="bg-white border border-ink/10 rounded-lg overflow-x-auto text-[12px]">
        <table className="w-full sm:min-w-[480px]">
          <thead>
            <tr className="bg-cream text-ink-light">
              <th className="px-2 sm:px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Jahr</th>
              <th className="px-2 sm:px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Restschuld</th>
              <th className="px-2 sm:px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Bisher Zinsen</th>
              <th className="px-2 sm:px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Bisher Tilgung</th>
            </tr>
          </thead>
          <tbody>
            {data.beispielTilgungsplan.map((t, i) => (
              <tr key={i} className={`border-t border-ink/8 ${i % 2 === 1 ? 'bg-cream/30' : ''}`}>
                <td className="px-2 sm:px-3 py-2 font-medium whitespace-nowrap">Jahr {t.jahr}</td>
                <td className="px-2 sm:px-3 py-2 text-right">{t.restschuld}</td>
                <td className="px-2 sm:px-3 py-2 text-right text-ink-mid">{t.bisherZinsen}</td>
                <td className="px-2 sm:px-3 py-2 text-right text-emerald-700">{t.bisherTilgung}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PremiumSection>
  )
}

function VermoegenSlot({ data }: { data: NonNullable<PremiumReportType['vermoegensvergleich']> }) {
  const hasValues = Array.isArray(data.vermoegenKauf) && Array.isArray(data.vermoegenMieteEtf)
    && data.vermoegenKauf.some(v => v && v.trim() && !/nicht verf|keine angab|—$/i.test(v))
  const hasBreakEven = typeof data.breakEvenJahr === 'number' && data.breakEvenJahr > 0

  return (
    <PremiumSection icon="📈" title="Kaufen vs. Mieten über 30 Jahre — Modellrechnung">
      <p className="text-xs text-ink-mid mb-3 leading-relaxed">
        Modellhafter Vergleich: Der Käufer zahlt Kreditrate und nicht umlagefähige Eigentümerkosten, der Mieter zahlt Kaltmiete und legt die Differenz (plus das Eigenkapital) in einen ETF-Sparplan an. Beide Seiten werden deterministisch im Programmcode gerechnet, nicht vom KI-Modell.
        {data.annahmen ? ` ${data.annahmen}` : ' Die tatsächliche Entwicklung kann erheblich abweichen — persönliche Steuersituation und Zinsniveau sind nicht berücksichtigt.'}
      </p>
      {hasValues ? (
        <>
          <div className="bg-white border border-ink/10 rounded-lg overflow-x-auto mb-3">
            <table className="w-full text-[12px] sm:min-w-[450px]">
              <thead>
                <tr className="bg-cream text-ink-light">
                  <th className="px-2 sm:px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Jahr</th>
                  <th className="px-2 sm:px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Vermögen (Kauf)</th>
                  <th className="px-2 sm:px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Vermögen (Miete + ETF)</th>
                </tr>
              </thead>
              <tbody>
                {data.jahre.map((jahr, i) => (
                  <tr key={i} className={`border-t border-ink/8 ${i % 2 === 1 ? 'bg-cream/30' : ''}`}>
                    <td className="px-2 sm:px-3 py-2 font-medium whitespace-nowrap">Jahr {jahr}</td>
                    <td className="px-2 sm:px-3 py-2 text-right text-green font-medium">{data.vermoegenKauf[i]}</td>
                    <td className="px-2 sm:px-3 py-2 text-right text-amber-700 font-medium">{data.vermoegenMieteEtf[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {hasBreakEven ? (
            <div className="bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-sm text-stone-800">
              <span className="font-medium">Rechnerischer Break-Even:</span> Nach etwa {data.breakEvenJahr} Jahren Haltedauer läge das Immobilienvermögen in diesem Modell rechnerisch über dem ETF-Portfolio. Dies ist eine Modellgröße, kein prognostizierter Vorteil.
            </div>
          ) : (
            <div className="bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-sm text-stone-800">
              <span className="font-medium">Kein rechnerischer Break-Even innerhalb von 30 Jahren:</span> Unter den genannten Annahmen bleibt das Miete-plus-ETF-Vermögen im Modell durchgehend vorn. Das ist eine Modellgröße — sie hängt stark von Wertsteigerung, ETF-Rendite und Zinsniveau ab und ist kein Urteil über den Kauf.
            </div>
          )}
        </>
      ) : (
        <div className="bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-sm text-stone-700">
          Ein belastbarer Vermögensvergleich konnte für dieses Objekt nicht berechnet werden, da wesentliche Eingabedaten fehlen. Für eine valide Kauf-vs.-Mieten-Rechnung benötigen wir insbesondere realistische Mietannahmen, Nebenkosten und Instandhaltungsdaten.
        </div>
      )}
    </PremiumSection>
  )
}

function WertermittlungSlot({ data }: { data: NonNullable<PremiumReportType['wertermittlung']> }) {
  const hasEmpfehlung = data.fazit?.empfohlenerKaufpreis
    && !/nicht verf|keine angab|—$/i.test(data.fazit.empfohlenerKaufpreis)
    && data.fazit.empfohlenerKaufpreis.trim() !== ''
  return (
    <PremiumSection icon="💎" title="Indikative Wert-Einschätzung (Verfahren angelehnt an ImmoWertV)">
      <p className="text-xs text-ink-mid mb-4 leading-relaxed">
        Diese Werte sind eine strukturierte Einordnung auf Basis öffentlich zugänglicher Daten und ersetzen kein Verkehrswertgutachten eines öffentlich bestellten Sachverständigen.
      </p>
      <div className="mb-4">
        <SubHeading>Vergleichswertverfahren (§&nbsp;24 ImmoWertV)</SubHeading>
        <p className="text-xs text-ink-mid mb-3">{data.vergleichswert.methode}</p>
        <div className="bg-white border border-ink/10 rounded-lg overflow-x-auto">
          <table role="table" className="karten-handy w-full text-[12px] min-w-[500px]">
            <thead role="rowgroup">
              <tr role="row" className="bg-cream text-ink-light">
                <th role="columnheader" className="px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Vergleichsobjekt</th>
                <th role="columnheader" className="px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Vergleichspreis</th>
                <th role="columnheader" className="px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Fläche (€/m²)</th>
                <th role="columnheader" className="px-3 py-2 text-right font-medium tracking-wider uppercase text-[10px]">Abweichung</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {data.vergleichswert.vergleichsobjekte.map((obj, i) => (
                <tr role="row" key={i} className={`border-t border-ink/8 ${i % 2 === 1 ? 'bg-cream/30' : ''}`}>
                  <td role="cell" className="px-3 py-2 text-ink-mid"><MitAbzeichen text={obj.adresse} /></td>
                  <td role="cell" data-label="Vergleichspreis" className="px-3 py-2 font-medium"><div className="min-w-0 flex-1"><WertMitNotiz text={obj.preis} klein="text-[11.5px] font-normal text-ink-light" /></div></td>
                  <td role="cell" data-label="Fläche (€/m²)" className="px-3 py-2 text-ink-mid"><div className="min-w-0 flex-1"><WertMitNotiz text={obj.qm} /></div></td>
                  <td role="cell" data-label="Abweichung" className="px-3 py-2 text-right">
                    <span className={`text-xs font-medium ${obj.abweichung.startsWith('-') ? 'text-emerald-700' : 'text-amber-700'}`}>{obj.abweichung}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Verfahrensergebnis name="Vergleichswert" text={data.vergleichswert.wert} className="mt-2 rounded-lg" />
        {data.vergleichswert.rechenweg && (
          <p className="mt-1.5 text-[11px] text-ink-light leading-snug">{data.vergleichswert.rechenweg}</p>
        )}
        <p className="mt-2 text-[11px] text-ink-light leading-snug">Hinweis: Vergleichswerte sind Schätzungen auf Basis öffentlich zugänglicher Angebotsdaten. Tatsächliche Kaufpreise vergleichbarer Objekte sind in Deutschland ausschließlich über den Gutachterausschuss (Kaufpreissammlung) erhältlich und nicht Teil dieser Ersteinschätzung.</p>
      </div>
      <div className="mb-4">
        <SubHeading>Sachwertverfahren (§&nbsp;35 ImmoWertV) — indikativ</SubHeading>
        <p className="druck-kopf text-[11px] text-ink-light mb-2 leading-snug">
          Überschlägige Herleitung aus Bodenrichtwert und Normalherstellungskosten mit Alterswertminderung. Ohne Vor-Ort-Aufnahme und ohne die Kaufpreissammlung des Gutachterausschusses ist das eine Größenordnung, keine Wertermittlung.
        </p>
        <div className="bg-white border border-ink/10 rounded-lg overflow-hidden">
          <KVListe>
            <KVZeile label="Bodenwert" value={data.sachwert.bodenwert} i={0} />
            <KVZeile label="Gebäudewert (NHK)" value={data.sachwert.gebaeudewert} i={1} />
            <KVZeile label="Alterswertminderung" value={data.sachwert.alterswertminderung} i={2} />
          </KVListe>
          <Verfahrensergebnis name="Sachwert" text={data.sachwert.sachwert} />
        </div>
      </div>
      <div className="mb-4">
        <SubHeading>Ertragswertverfahren (§&nbsp;27 ImmoWertV)</SubHeading>
        <div className="bg-white border border-ink/10 rounded-lg overflow-hidden">
          <KVListe>
            <KVZeile label="Jahresrohertrag" value={data.ertragswert.jahresrohertrag} i={0} />
            <KVZeile label="Bewirtschaftungskosten" value={data.ertragswert.bewirtschaftungskosten} i={1} />
            <KVZeile label="Reinertrag" value={data.ertragswert.reinertrag} i={2} />
            <KVZeile label="Liegenschaftszins" value={data.ertragswert.liegenschaftszins} i={3} />
          </KVListe>
          <Verfahrensergebnis name="Ertragswert" text={data.ertragswert.ertragswert} />
        </div>
      </div>
      {hasEmpfehlung ? (
        <div className="bg-green text-cream rounded-xl p-4">
          <div className="text-cream/80 text-[10px] tracking-wider uppercase mb-1">Indikativer Preisrahmen</div>
          <div className="mb-2"><GrosserWert text={data.fazit.empfohlenerKaufpreis} gross="text-2xl" klein="text-cream/80" /></div>
          <div className="text-xs text-cream/80 mb-2">Marktwertspanne (modellhaft): {data.fazit.marktwertSpanne}</div>
          <div className="text-sm text-cream/90 leading-relaxed">{data.fazit.einschaetzung}</div>
        </div>
      ) : (
        <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm text-stone-700 leading-relaxed">
          <div className="font-medium text-stone-900 mb-1">Keine belastbare Wert-Einschätzung möglich</div>
          Für eine belastbare Wert-Einschätzung fehlen derzeit ausreichend Vergleichs- oder Objektdaten. Deshalb geben wir hier keinen belastbaren Zielkaufpreis aus.
        </div>
      )}
    </PremiumSection>
  )
}

function StandortDossierSlot({ data }: { data: NonNullable<PremiumReportType['standortDossier']> }) {
  return (
    <PremiumSection icon="📍" title="Standort-Dossier (Premium-Tiefe)">
      <SubHeading>Entfernungen & Infrastruktur</SubHeading>
      <div className="bg-white border border-ink/10 rounded-lg overflow-hidden mb-4">
        <div className="overflow-x-auto">
        <table role="table" className="w-full text-[12px] max-sm:block">
          <thead role="rowgroup" className="max-sm:sr-only">
            <tr role="row" className="bg-cream text-ink-light">
              <th role="columnheader" className="w-[42%] px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Ziel</th>
              <th role="columnheader" className="w-[29%] px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Entfernung</th>
              <th role="columnheader" className="w-[29%] px-3 py-2 text-left font-medium tracking-wider uppercase text-[10px]">Fahrzeit</th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-sm:block">
            {data.entfernungen.map((ent, i) => (
              <tr key={i} role="row" className={`border-t border-ink/8 max-sm:flex max-sm:flex-wrap max-sm:justify-between max-sm:gap-x-3 max-sm:px-3 max-sm:py-2 ${i % 2 === 1 ? 'bg-cream/30' : ''}`}>
                <td role="cell" className="px-3 py-1.5 align-top [overflow-wrap:anywhere] max-sm:w-full max-sm:p-0 max-sm:text-[13px] max-sm:font-medium">{ent.ziel}</td>
                <td role="cell" className="px-3 py-1.5 align-top text-ink-mid max-sm:p-0"><WertMitNotiz text={ent.entfernung} klein="text-[11px] text-ink-light" /></td>
                <td role="cell" className="px-3 py-1.5 align-top text-ink-mid max-sm:p-0"><WertMitNotiz text={ent.fahrzeit} klein="text-[11px] text-ink-light" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <p className="px-3 py-2 border-t border-ink/8 text-[11px] text-ink-light leading-snug">
          Entfernungen und Fahrzeiten sind Näherungswerte aus Karten- und Web-Recherche — für die konkrete Adresse per Kartendienst verifizieren.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <RiskCard title="🌊 Hochwasserrisiko" risiko={data.hochwasserrisiko.risiko} zone={data.hochwasserrisiko.zone} details={data.hochwasserrisiko.details} />
        <RiskCard title="☢️ Radon" risiko={data.radon.risiko} zone={data.radon.wert} details="" />
      </div>
      <SubHeading>Lärmbelastung</SubHeading>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 mb-4 text-xs text-ink leading-relaxed">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-2">
          {([['Tagsüber', data.laermbelastung.tags], ['Nachts', data.laermbelastung.nachts]] as const).map(([zeit, text]) => (
            <div key={zeit}>
              <div className="text-amber-800 font-medium">{zeit}</div>
              <div className="leading-snug"><WertMitNotiz text={text} klein="text-[11.5px] text-ink-mid" /></div>
            </div>
          ))}
        </div>
        <div>{data.laermbelastung.bewertung}</div>
        {data.laermbelastung.quelle && <div className="mt-2 text-[11.5px] text-ink-mid leading-snug">Grundlage: {data.laermbelastung.quelle}</div>}
      </div>
      <SubHeading>Bebauungsplan & Rechtliches</SubHeading>
      <div className="bg-white border border-ink/10 rounded-lg overflow-hidden mb-4">
        <KVListe>
          <KVZeile label="Nutzungsart" value={data.bebauungsplan.nutzung} i={0} />
          <KVZeile label="GFZ / GRZ" value={data.bebauungsplan.gfz === data.bebauungsplan.grz ? data.bebauungsplan.gfz : `${data.bebauungsplan.gfz} / ${data.bebauungsplan.grz}`} i={1} />
          <KVZeile label="Besonderheiten" value={data.bebauungsplan.besonderheiten} i={2} />
        </KVListe>
      </div>
      {data.sozialstruktur.milieuschutz && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-xs text-red-700">
          <span className="font-medium">⚠️ Milieuschutzgebiet:</span> Größere Modernisierungen und Umbauten brauchen eine Genehmigung (§ 172 BauGB).
          Beim Kauf eines Hauses oder Grundstücks kann die Gemeinde außerdem ein Vorkaufsrecht haben und hat dann drei Monate Zeit,
          es auszuüben (§§ 24, 28 BauGB). Beim Kauf einer Eigentumswohnung gibt es dieses Vorkaufsrecht nicht.
        </div>
      )}
    </PremiumSection>
  )
}

function MaklerProfilSlot({ data }: { data: NonNullable<PremiumReportType['maklerProfil']> }) {
  const angaben = [
    ['Name', data.name], ['Gegründet', data.gegruendet], ['Mitarbeiter', data.mitarbeiter], ['Qualifikation', data.qualifikation],
    ['Sitz', data.sitz], ['Ansprechpartner', data.ansprechpartner], ['Ranking', data.ranking],
  ].filter(([, wert]) => wert && wert !== '—')
  // „Nicht öffentlich“ fünfmal untereinander hilft niemandem: Kurze Fehlanzeigen stehen in einer Zeile.
  const istLeer = (wert: string) => wert.length <= 45 && /^(nicht|keine)\b/i.test(wert)
  const gefunden = angaben.filter(([, wert]) => !istLeer(wert))
  const offen = angaben.filter(([, wert]) => istLeer(wert)).map(([name]) => name)
  const bewertungen = (data.bewertungen || []).filter(b => /\d/.test(b.score || ''))
  const hinweise = data.redFlags || []
  const unauffaellig = nurEntwarnung(hinweise)
  return (
    <PremiumSection icon="👔" title="Anbieterprofil — öffentlich auffindbare Informationen">
      <p className="text-xs text-ink-mid mb-3 leading-relaxed">
        Zusammengetragen aus Impressum, Handelsregister und öffentlichen Bewertungsplattformen. Keine Seriositätsprüfung, sondern eine Einordnung, welche Informationen online auffindbar sind.
      </p>
      {data.art === 'privatverkauf' ? (
        <div className="bg-stone-50 border border-stone-200 rounded-lg p-4 text-sm">
          <div className="font-medium text-stone-900 mb-2">Privatverkauf</div>
          <div className="text-xs text-stone-700 leading-relaxed">{data.fazit}</div>
        </div>
      ) : (
        <>
          <div className="bg-white border border-ink/10 rounded-lg overflow-hidden mb-3">
            <KVListe>
              {gefunden.map(([name, wert], i) => <KVZeile key={name} label={name} value={wert} i={i} />)}
              {offen.length > 0 && <KVZeile label="Nicht auffindbar" value={offen.join(', ')} i={gefunden.length} />}
            </KVListe>
          </div>
          {bewertungen.length > 0 && (
            <>
              <SubHeading>Bewertungen auf Plattformen</SubHeading>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                {bewertungen.map((b, i) => (
                  <div key={i} className="bg-white border border-ink/10 rounded-lg p-3 text-center">
                    <div className="text-xs text-ink-light mb-1">{b.plattform}</div>
                    <div className="font-display text-lg font-medium text-amber-700">{b.score}</div>
                    <div className="text-[10px] text-ink-light">{b.anzahl}</div>
                  </div>
                ))}
              </div>
            </>
          )}
          {hinweise.length > 0 && (
            <div className={`rounded-lg p-3 mb-3 text-xs ${
              unauffaellig
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                : 'bg-stone-50 border border-stone-200 text-stone-800'
            }`}>
              <div className="font-medium mb-1">{unauffaellig ? 'Keine Auffälligkeiten in öffentlichen Quellen' : 'Das sollten Sie beim Anbieter klären'}</div>
              {hinweise.map((f, i) => <div key={i} className="leading-relaxed">{f}</div>)}
              {!unauffaellig && (
                <div className="mt-2 text-[11px] opacity-80 leading-relaxed">
                  Das ist kein Negativmerkmal, aber ein Grund, Referenzen, vollständige Kontaktdaten und Unterlagen direkt anzufragen.
                </div>
              )}
            </div>
          )}
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-3.5">
            <div className="text-xs font-medium text-stone-900 mb-1">Einordnung:</div>
            <div className="text-[12px] text-ink-mid leading-relaxed">{data.fazit}</div>
          </div>
        </>
      )}
    </PremiumSection>
  )
}

function GutachterSlot({ data }: { data: NonNullable<PremiumReportType['gutachterEmpfehlung']> }) {
  return (
    <PremiumSection icon="👷" title="Gutachter-Empfehlung">
      <div className={`rounded-xl p-4 ${data.empfohlen ? 'bg-amber-50 border-2 border-amber-200' : 'bg-emerald-50 border-2 border-emerald-200'}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{data.empfohlen ? '⚠️' : '✅'}</span>
          <span className="font-medium text-sm">{data.empfohlen ? 'Vor-Ort-Gutachten empfohlen' : 'Vor-Ort-Gutachten optional'}</span>
        </div>
        <p className="text-xs text-ink-mid mb-2 leading-relaxed">{data.grund}</p>
        <div className="text-xs font-medium text-ink">Geschätzte Kosten: {data.geschaetzteKosten}</div>
      </div>
    </PremiumSection>
  )
}

function BesichtigungSlot({ data }: { data: NonNullable<PremiumReportType['besichtigungsFragenSpezifisch']> }) {
  return (
    <PremiumSection icon="🔍" title="Besichtigungsfragen — auf dieses Objekt zugeschnitten">
      <p className="text-xs text-ink-mid mb-3 leading-relaxed">
        Generische Checklisten gibt es überall. Diese Fragen sind explizit auf die Daten Ihrer Immobilie abgestimmt — Baujahr, Lage, Heizungstyp und WEG-Spezifika fließen ein.
      </p>
      <div className="space-y-4">
        {data.fragenProThema.map((th, ti) => (
          <div key={ti}>
            <SubHeading>{th.thema}</SubHeading>
            <div className="space-y-2">
              {th.fragen.map((f, fi) => (
                <div key={fi} className="bg-white border border-ink/10 rounded-lg p-3">
                  <div className="flex items-start justify-between gap-2 mb-2 max-sm:flex-col-reverse max-sm:gap-1.5">
                    <div className="text-[13px] font-medium text-ink flex-1 min-w-0 [overflow-wrap:anywhere]">{f.frage}</div>
                    <PrioritaetBadge prio={f.prioritaet} />
                  </div>
                  <div className="text-xs text-ink-mid leading-relaxed mb-1">
                    <span className="text-ink-light font-medium">Warum?</span> {f.begruendung}
                  </div>
                  <div className="text-[11px] text-amber-700 italic">🎯 Bezug: {f.bezugZumObjekt}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PremiumSection>
  )
}

function ChecklisteSlot({ data }: { data: NonNullable<PremiumReportType['vorKaufCheckliste']> }) {
  return (
    <PremiumSection icon="✅" title="Vor-Kauf-Checkliste">
      <div className="space-y-4">
        {data.map((kat, ki) => (
          <div key={ki}>
            <SubHeading>{kat.kategorie}</SubHeading>
            <div className="druck-umbruch bg-white border border-ink/10 rounded-lg overflow-hidden">
              {kat.items.map((item, i) => (
                <div key={i} className={`druck-zeile px-3.5 py-2 flex items-start gap-2.5 border-b border-ink/8 last:border-b-0 ${i % 2 === 1 ? 'bg-cream/30' : ''}`}>
                  <span className="text-ink-light mt-0.5 shrink-0">☐</span>
                  <span className="text-[13px] text-ink flex-1 min-w-0 [overflow-wrap:anywhere]">{item.text}</span>
                  <WichtigkeitBadge wichtigkeit={item.wichtigkeit} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PremiumSection>
  )
}

function SteuernSlot({ data }: { data: NonNullable<PremiumReportType['steuerlicheAspekte']> }) {
  return (
    <PremiumSection icon="🧾" title="Steuerliche Aspekte">
      <div className="space-y-2">
        {data.map((asp, i) => (
          <div key={i} className="bg-white border border-ink/10 rounded-lg p-3.5">
            <div className="text-sm font-medium text-ink mb-1">{asp.aspekt}</div>
            <div className="text-xs text-ink-mid mb-2">{asp.details}</div>
            <div className="text-xs text-emerald-700 font-medium">→ {asp.vorteil}</div>
          </div>
        ))}
      </div>
    </PremiumSection>
  )
}

// ═══════════════════════════════════════════════════════════════
// SHARED HELPERS
// ═══════════════════════════════════════════════════════════════

function PremiumSection({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="druck-kopf flex items-center gap-2.5 mb-3 mt-2">
        <span className="text-lg">{icon}</span>
        <div className="font-display text-base font-medium text-amber-900">{title}</div>
        <span className="shrink-0 whitespace-nowrap bg-gold/15 text-amber-800 text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">Premium</span>
      </div>
      <div className="druck-umbruch bg-amber-50/30 border border-amber-100 rounded-xl p-4">
        {children}
      </div>
    </div>
  )
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <div className="druck-kopf text-xs font-medium text-amber-800 tracking-wider uppercase mb-2 mt-3 first:mt-0">{children}</div>
}

/** Rendite: Prozentwert groß, „p.a. (vor Steuer)" klein darunter. */
function RenditeWert({ text, fuss }: { text: string; fuss: string }) {
  const { wert, zusatz } = wertUndZusatz(text)
  return (
    <>
      <div className="font-display text-2xl font-medium text-green">{wert}</div>
      <div className="text-[10px] text-ink-light mt-1">{zusatz ? `${zusatz}, ${fuss}` : fuss}</div>
    </>
  )
}

/** Ergebnis eines Wertverfahrens: Betrag groß, Rechenweg klein darunter. */
function Verfahrensergebnis({ name, text, className = '' }: { name: string; text: string; className?: string }) {
  return (
    <div className={`druck-zeile px-3.5 py-2.5 bg-green/5 text-green ${className}`}>
      <div className="text-xs font-medium tracking-wide mb-0.5">{name}</div>
      <GrosserWert text={text} klein="text-ink-mid" />
    </div>
  )
}

function RiskCard({ title, risiko, zone, details }: { title: string; risiko: 'niedrig' | 'mittel' | 'hoch'; zone: string; details: string }) {
  const cls = risiko === 'niedrig' ? 'bg-emerald-50 border-emerald-200' : risiko === 'hoch' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'
  const dot = risiko === 'niedrig' ? '🟢' : risiko === 'hoch' ? '🔴' : '🟡'
  return (
    <div className={`${cls} border rounded-lg p-3.5`}>
      <div className="flex items-center gap-1.5 text-sm font-medium mb-1">{title} {dot}</div>
      <div className="text-xs font-medium mb-1 [overflow-wrap:anywhere]"><WertMitNotiz text={zone} klein="text-[11.5px] font-normal text-ink-mid" /></div>
      {details && <div className="text-[11px] text-ink-mid leading-relaxed">{details}</div>}
    </div>
  )
}

function WichtigkeitBadge({ wichtigkeit }: { wichtigkeit: 'muss' | 'soll' | 'kann' }) {
  const cls = wichtigkeit === 'muss' ? 'bg-red-50 text-red-700' : wichtigkeit === 'soll' ? 'bg-amber-50 text-amber-700' : 'bg-gray-50 text-gray-500'
  return <span className={`${cls} text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase shrink-0`}>{wichtigkeit}</span>
}

function EinflussBadge({ einfluss }: { einfluss: 'hoch' | 'mittel' | 'niedrig' }) {
  const cls = einfluss === 'hoch' ? 'bg-ink/80 text-cream' : einfluss === 'mittel' ? 'bg-stone-500 text-white' : 'bg-ink/15 text-ink-mid'
  return <span className={`${cls} text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase shrink-0`}>Einfluss: {einfluss}</span>
}

function TrendBadge({ trend }: { trend: 'steigend' | 'stabil' | 'fallend' }) {
  const map = {
    steigend: { cls: 'bg-emerald-50 text-emerald-700', label: '↗ Steigend' },
    stabil: { cls: 'bg-amber-50 text-amber-700', label: '→ Stabil' },
    fallend: { cls: 'bg-red-50 text-red-700', label: '↘ Fallend' },
  }
  return <span className={`${map[trend].cls} text-[10px] font-medium px-2 py-0.5 rounded`}>{map[trend].label}</span>
}

function PrioritaetBadge({ prio }: { prio: 'kritisch' | 'wichtig' | 'optional' }) {
  const map = {
    kritisch: { cls: 'bg-red-50 text-red-700 border-red-200', label: '🔴 Kritisch' },
    wichtig: { cls: 'bg-amber-50 text-amber-700 border-amber-200', label: '🟡 Wichtig' },
    optional: { cls: 'bg-gray-50 text-gray-600 border-gray-200', label: '⚪ Optional' },
  }
  return <span className={`${map[prio].cls} text-[10px] font-medium px-2 py-0.5 rounded border shrink-0`}>{map[prio].label}</span>
}
