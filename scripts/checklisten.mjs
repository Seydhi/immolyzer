// Druck-Checklisten als PDF: node scripts/checklisten.mjs
// Ergebnis liegt eingecheckt in public/checklisten/ (kein Teil des Builds).
// Inhaltlich gehören sie zu den Artikeln besichtigung-vorbereitung und
// unterlagen-vor-immobilienkauf. Wer dort Fragen ändert, ändert sie auch hier.
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const ZIEL = join(ROOT, 'public', 'checklisten')
const b64 = (p) => readFileSync(join(ROOT, 'public', p)).toString('base64')

const CSS = `
@font-face { font-family: 'DM Sans'; font-weight: 100 1000; src: url(data:font/woff2;base64,${b64('fonts/dm-sans.woff2')}) format('woff2') }
@font-face { font-family: 'Playfair Display'; font-weight: 400 900; src: url(data:font/woff2;base64,${b64('fonts/playfair-display.woff2')}) format('woff2') }
@page { size: A4; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font-family: 'DM Sans', sans-serif; color: #1c1c1a; font-size: 8.6pt; line-height: 1.32; -webkit-print-color-adjust: exact }
.seite { width: 210mm; height: 297mm; padding: 12mm 13mm 11mm; display: flex; flex-direction: column; page-break-after: always; overflow: hidden }
.seite:last-child { page-break-after: auto }
header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1.6pt solid #2d4a3e; padding-bottom: 2.6mm; margin-bottom: 3.6mm }
h1 { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 19pt; line-height: 1.1; color: #2d4a3e }
header p { font-size: 8.4pt; color: #55554f; margin-top: 1mm }
.marke { text-align: right; font-size: 8pt; color: #55554f; white-space: nowrap }
.marke strong { display: block; font-family: 'Playfair Display', serif; font-size: 12pt; color: #2d4a3e }
h2 { font-size: 9.6pt; font-weight: 700; color: #2d4a3e; margin: 0 0 1.4mm }
.kopf { display: grid; grid-template-columns: 2.2fr 1fr 1fr 1fr; gap: 3mm; margin-bottom: 4mm }
.kopf div { border-bottom: .6pt solid #9a9a92; height: 8.4mm; font-size: 7pt; color: #6b6b64 }
.spalten { columns: 2; column-gap: 7mm; flex: 1 1 0; min-height: 0; column-fill: auto }
.block { break-inside: avoid; margin-bottom: 3.1mm }
.frage { display: grid; grid-template-columns: 4.2mm 1fr; margin-bottom: 1.1mm; break-inside: avoid }
.frage i, td i { display: inline-block; width: 2.9mm; height: 2.9mm; border: .8pt solid #2d4a3e; border-radius: .5mm; margin-top: .45mm }
.linie { border-bottom: .5pt solid #b9b9b1; height: 5.7mm }
table { width: 100%; border-collapse: collapse; margin-bottom: 4.5mm }
th { text-align: left; font-size: 7.6pt; font-weight: 600; color: #2d4a3e; border-bottom: 1pt solid #2d4a3e; padding: 1mm 1.4mm }
td { border-bottom: .5pt solid #cfcfc7; padding: 1.25mm 1.4mm; vertical-align: top }
.weit td { padding-top: 1.95mm; padding-bottom: 1.95mm }
.m { text-align: center; width: 17mm }
.grau { color: #6b6b64 }
.hinweis { background: #f5f2eb; border-left: 2pt solid #2d4a3e; padding: 2.4mm 3mm; margin-bottom: 4.5mm }
.zeilen div { border-bottom: .5pt solid #b9b9b1; height: 6.6mm }
footer { margin-top: auto; padding-top: 2.4mm; border-top: .6pt solid #cfcfc7; display: flex; justify-content: space-between; font-size: 7.2pt; color: #6b6b64 }
footer a { color: #2d4a3e; text-decoration: none; font-weight: 600 }
`

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const kopf = (titel, unter) => `<header><div><h1>${esc(titel)}</h1><p>${esc(unter)}</p></div><div class="marke"><strong>ImmoPrüf</strong>immopruef.de</div></header>`
const fuss = (text, url, seite) => `<footer><span>${esc(text)} <a href="https://${url}">${url}</a></span><span>${seite}</span></footer>`
const dokument = (titel, seiten) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>${esc(titel)}</title><style>${CSS}</style></head><body>${seiten.map((s) => `<section class="seite">${s}</section>`).join('')}</body></html>`

// ── Hausbesichtigung ────────────────────────────────────────────────────────
const FRAGEN = [
  ['1. Verkaufsgrund und Vorgeschichte', ['Warum wird die Immobilie verkauft?', 'Wie lange steht sie schon zum Verkauf?', 'Wurde der Preis schon gesenkt?', 'Wie lange haben Sie hier gewohnt?']],
  ['2. Zustand und Modernisierungen', ['Was wurde in den letzten 15 Jahren erneuert?', 'Gibt es dafür Rechnungen?', 'Sind Mängel bekannt, die nicht im Exposé stehen?', 'Gab es Feuchtigkeit, Schimmel oder Wasserschäden?', 'Wie alt ist der Sicherungskasten? FI-Schalter?']],
  ['3. Heizung und Energie', ['Heizung: Baujahr und letzte Wartung?', 'Heizkosten im letzten Jahr?', 'Womit wird geheizt? Wechsel geplant?', 'Fenster: Verglasung und Baujahr?']],
  ['4. Kosten', ['Nebenkosten oder Hausgeld im Monat?', 'Höhe der Grundsteuer (aktueller Bescheid)?', 'Ist der Kaufpreis verhandelbar?', 'Provision für mich, mit Mehrwertsteuer?']],
  ['5. Eigentümergemeinschaft (nur Wohnung)', ['Stand der Erhaltungsrücklage?', 'Sonderumlagen geplant oder beschlossen?', 'Protokolle der letzten drei Versammlungen?', 'Verhältnis unter den Eigentümern?', 'Eigentümer mit Zahlungsrückständen?']],
  ['6. Grundriss und Wohnfläche', ['Wie wurde die Wohnfläche berechnet?', 'Welche Wände sind tragend?', 'Wie warm wird es im Sommer?']],
  ['7. Lage und Nachbarschaft', ['Wie laut ist es zu verschiedenen Tageszeiten?', 'Bauvorhaben in der Umgebung geplant?', 'Wie ist die Parkplatzsituation?', 'Wie sind die Nachbarn?']],
  ['8. Rechtliches (vor allem beim Haus)', ['Gibt es Baulasten?', 'Voll erschlossen und alles bezahlt?', 'Sind alle Umbauten genehmigt?', 'Sind Altlasten bekannt?']],
]
const RUNDGANG = [
  ['Außen', 'Putzrisse, fehlende Dachziegel, durchhängende Regenrinnen'],
  ['Keller', 'Feuchte Flecken, weiße Ausblühungen, muffiger Geruch'],
  ['Heizungsraum', 'Baujahr auf dem Typenschild, Rost, Öl- oder Wasserspuren'],
  ['Wände und Decken', 'Risse, Verfärbungen, einzelne frisch gestrichene Stellen'],
  ['Fenster', 'Kondenswasser zwischen den Scheiben, schwergängige Griffe'],
  ['Elektrik', 'Alter Sicherungskasten, wenige Steckdosen'],
  ['Bad und Küche', 'Wasserdruck, Abfluss, dunkle Silikonfugen'],
  ['Dachboden', 'Wasserflecken am Holz, Dämmung, kleine Bohrlöcher'],
]
const anzahlFragen = FRAGEN.reduce((n, [, f]) => n + f.length, 0)
const BESICHTIGUNG = dokument('Checkliste Hausbesichtigung', [
  kopf('Checkliste Hausbesichtigung', `${anzahlFragen} Fragen an Verkäufer oder Makler`)
    + '<div class="kopf"><div>Adresse</div><div>Datum</div><div>Kaufpreis</div><div>Wohnfläche</div></div>'
    + `<div class="spalten">${FRAGEN.map(([t, fragen]) => `<div class="block"><h2>${esc(t)}</h2>${fragen.map((f) => `<div class="frage"><i></i><div>${esc(f)}<div class="linie"></div></div></div>`).join('')}</div>`).join('')}</div>`
    + fuss('Erklärung zu jeder Frage:', 'immopruef.de/blog/besichtigung-vorbereitung', 'Seite 1 von 2'),
  kopf('Rundgang und Entscheidung', 'Was Sie selbst prüfen, ohne zu fragen')
    + `<table><thead><tr><th>Bereich</th><th>Worauf Sie achten</th><th class="m">in Ordnung</th><th class="m">auffällig</th><th style="width:46mm">Notiz</th></tr></thead><tbody>${RUNDGANG.map(([b, w]) => `<tr style="height:12.6mm"><td><strong>${esc(b)}</strong></td><td>${esc(w)}</td><td class="m"><i></i></td><td class="m"><i></i></td><td></td></tr>`).join('')}</tbody></table>`
    + '<h2>Was mich das Objekt wirklich kostet</h2><table><tbody>'
    + [['Kaufpreis', ''], ['Kaufnebenkosten', 'je nach Bundesland und Makler 5,5 bis rund 12 %'], ['Arbeiten in den nächsten fünf Jahren', 'zum Beispiel Heizung, Dach, Fenster, Elektrik'], ['Summe', '']].map(([a, h]) => `<tr style="height:8.6mm"><td style="width:62mm"><strong>${a}</strong></td><td class="grau">${h}</td><td style="width:42mm;text-align:right">€</td></tr>`).join('')
    + '</tbody></table>'
    + `<h2>Offene Fragen und fehlende Unterlagen</h2><div class="zeilen" style="margin-bottom:6mm">${'<div></div>'.repeat(8)}</div>`
    + '<h2>Meine Entscheidung (nicht am selben Tag)</h2><table><tbody><tr><td><i></i>&nbsp; Zweiter Termin</td><td><i></i>&nbsp; Mit Sachverständigem</td><td><i></i>&nbsp; Angebot abgeben</td><td><i></i>&nbsp; Absagen</td></tr></tbody></table>'
    + fuss('Exposé vorab kostenlos prüfen:', 'immopruef.de/kostenloser-expose-check', 'Seite 2 von 2'),
])

// ── Unterlagen ──────────────────────────────────────────────────────────────
const zeilen = (liste) => liste.map(([u, w]) => `<tr><td><strong>${esc(u)}</strong></td><td class="grau">${esc(w)}</td><td class="m"><i></i></td><td class="m"><i></i></td><td class="m"><i></i></td></tr>`).join('')
const tabelle = (titel, liste) => `<h2>${esc(titel)}</h2><table class="weit"><thead><tr><th style="width:84mm">Unterlage</th><th>Woher</th><th class="m">angefordert</th><th class="m">erhalten</th><th class="m">geprüft</th></tr></thead><tbody>${zeilen(liste)}</tbody></table>`
const UNTERLAGEN = dokument('Checkliste Unterlagen beim Hauskauf', [
  kopf('Unterlagen beim Hauskauf', 'Checkliste für Haus und Eigentumswohnung')
    + '<div class="kopf"><div>Adresse</div><div>Verkäufer oder Makler</div><div>Angefordert am</div><div>Frist bis</div></div>'
    + tabelle('Für jedes Objekt', [
      ['Energieausweis, vollständig', 'Verkäufer (Pflicht)'],
      ['Grundriss mit Maßen', 'Verkäufer, Bauakte'],
      ['Wohnflächenberechnung', 'Verkäufer, Bauakte'],
      ['Grundbuchauszug, aktuell', 'Verkäufer, Grundbuchamt'],
      ['Nachweise über Modernisierungen', 'Verkäufer'],
      ['Abrechnungen Heizung und Wasser (2 bis 3 Jahre)', 'Verkäufer'],
      ['Grundsteuerbescheid', 'Verkäufer'],
      ['Mietvertrag, falls vermietet', 'Verkäufer'],
    ])
    + tabelle('Zusätzlich beim Haus', [
      ['Flurkarte', 'Katasteramt'],
      ['Auskunft Baulastenverzeichnis (nicht in Bayern)', 'Bauaufsicht'],
      ['Baugenehmigung und Bauakte, auch für Anbauten', 'Verkäufer, Bauamt'],
      ['Bebauungsplan', 'Gemeinde'],
      ['Bescheinigung über Erschließungsbeiträge', 'Gemeinde'],
    ])
    + tabelle('Zusätzlich bei der Eigentumswohnung', [
      ['Teilungserklärung mit Aufteilungsplan und Nachträgen', 'Verkäufer, Verwaltung'],
      ['Protokolle der letzten drei Eigentümerversammlungen', 'Verkäufer, Verwaltung'],
      ['Letzte Hausgeldabrechnung und Wirtschaftsplan', 'Verkäufer, Verwaltung'],
      ['Stand der Erhaltungsrücklage', 'Verwaltung'],
    ])
    + fuss('Worauf Sie in jedem Dokument achten:', 'immopruef.de/blog/unterlagen-vor-immobilienkauf', 'Seite 1 von 2'),
  kopf('Für Bank, Notar und danach', 'Ihre eigenen Unterlagen')
    + `<h2>Für die Bank</h2><table><tbody>${[
      ['Personalausweis oder Reisepass', ''],
      ['Gehaltsabrechnungen der letzten drei Monate', 'häufig auch die vom Dezember'],
      ['Letzter Steuerbescheid', ''],
      ['Selbstständige: Abschlüsse oder EÜR der letzten zwei Jahre, aktuelle BWA', ''],
      ['Nachweis über Eigenkapital', 'möglichst nicht älter als drei Monate'],
      ['Selbstauskunft mit laufenden Krediten', 'mit Einwilligung zur Schufa-Abfrage'],
      ['Unterlagen zum Objekt von Seite 1', 'Alter des Grundbuchauszugs vorher erfragen'],
      ['Entwurf des Kaufvertrags', 'vom Notar'],
    ].map(([a, h]) => `<tr><td style="width:7mm"><i></i></td><td><strong>${esc(a)}</strong></td><td class="grau">${esc(h)}</td></tr>`).join('')}</tbody></table>`
    + `<h2>Für den Notar</h2><table><tbody>${[
      ['Gültiger Ausweis im Original', ''],
      ['Steuerliche Identifikationsnummer', 'steht auf dem Steuerbescheid'],
      ['Grundschuldformular der Bank', 'vor dem Termin einreichen'],
      ['Anteile festgelegt, wenn Sie zu zweit kaufen', ''],
      ['Mündliche Zusagen im Entwurf enthalten', 'zum Beispiel Einbauküche, Reparaturen, Wohnfläche'],
    ].map(([a, h]) => `<tr><td style="width:7mm"><i></i></td><td><strong>${esc(a)}</strong></td><td class="grau">${esc(h)}</td></tr>`).join('')}</tbody></table>`
    + `<h2>Nach dem Notartermin</h2><table><tbody>${[
      ['Fälligkeitsmitteilung des Notars abwarten', 'erst dann den Kaufpreis zahlen'],
      ['Grunderwerbsteuer zahlen', 'Bescheid kommt vom Finanzamt'],
      ['Zahlungsbestätigung der Bank an den Notar', 'Barzahlung ist nicht erlaubt'],
      ['Übergabeprotokoll mit Zählerständen und Schlüsseln', ''],
    ].map(([a, h]) => `<tr><td style="width:7mm"><i></i></td><td><strong>${esc(a)}</strong></td><td class="grau">${esc(h)}</td></tr>`).join('')}</tbody></table>`
    + '<div class="hinweis"><strong>Textvorlage:</strong> Guten Tag, vielen Dank für das Exposé. Für meine Prüfung und die Finanzierungsanfrage bitte ich um folgende Unterlagen: vollständiger Energieausweis, Grundriss mit Maßen, Wohnflächenberechnung, aktueller Grundbuchauszug, Flurkarte, Nachweise über Modernisierungen und die Abrechnungen der letzten drei Jahre. Können Sie mir diese bis zum ________ schicken? Mit freundlichen Grüßen</div>'
    + `<h2>Notizen</h2><div class="zeilen">${'<div></div>'.repeat(6)}</div>`
    + fuss('Exposé vorab kostenlos prüfen:', 'immopruef.de/kostenloser-expose-check', 'Seite 2 von 2'),
])

mkdirSync(ZIEL, { recursive: true })
const browser = await puppeteer.launch({ headless: true })
try {
  for (const [datei, html] of [['checkliste-hausbesichtigung', BESICHTIGUNG], ['checkliste-unterlagen-hauskauf', UNTERLAGEN]]) {
    const page = await browser.newPage()
    await page.setContent(html, { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    // Läuft eine Seite über, wäre unten Text abgeschnitten: lieber abbrechen.
    const zuVoll = await page.evaluate(() => [...document.querySelectorAll('.seite')].map((s, i) => [i + 1, s.scrollHeight - s.clientHeight, s.scrollWidth - s.clientWidth]).filter(([, h, w]) => h > 1 || w > 1))
    if (zuVoll.length) throw new Error(`${datei}: Inhalt passt nicht auf Seite ${JSON.stringify(zuVoll)}`)
    const ziel = join(ZIEL, `${datei}.pdf`)
    writeFileSync(ziel, await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true }))
    console.log(`✔ public/checklisten/${datei}.pdf (${Math.round(statSync(ziel).size / 1024)} KB)`)
    await page.close()
  }
} finally {
  await browser.close()
}
