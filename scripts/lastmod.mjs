#!/usr/bin/env node
// Ermittelt für jede feste Seite das ECHTE Datum der letzten inhaltlichen Änderung aus der
// Git-Historie und schreibt scripts/lastmod.json (wird von sitemap.mjs gelesen und eingecheckt).
//
// Warum nicht beim Build? Vercel klont nur wenige Commits; `git log` liefert dort falsche
// Daten. Früher stand bei 60 Seiten nach jedem Deploy "heute geändert" in der Sitemap.
// Google wertet lastmod nur, wenn es nachweislich stimmt.
//
//   npm run lastmod      → vor dem Commit ausführen, wenn eine feste Seite geändert wurde
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const C = 'src/components/'
const L = 'src/components/legal/'

export const QUELLEN = {
  '/': [C + 'Landing.tsx', C + 'landing'],
  '/expose-pruefen-lassen': [C + 'ExposePruefenLassen.tsx'],
  '/kostenloser-expose-check': [C + 'SofortCheck.tsx'],
  '/beispiel-analyse': [C + 'BeispielAnalyse.tsx', 'src/lib/mock-data.ts'],
  '/beispiel-premium-report': [C + 'BeispielAnalyse.tsx', 'src/lib/mock-premium.ts'],
  '/rechner': [C + 'RechnerHub.tsx'],
  '/grunderwerbsteuer-rechner': [C + 'Rechner.tsx'],
  '/budgetrechner': [C + 'Budgetrechner.tsx'],
  '/tilgungsrechner': [C + 'Tilgungsrechner.tsx'],
  '/notarkosten-rechner': [C + 'NotarkostenRechner.tsx'],
  '/mieten-oder-kaufen-rechner': [C + 'MietenOderKaufen.tsx'],
  '/mietrendite-rechner': [C + 'MietrenditeRechner.tsx'],
  '/instandhaltungsruecklage-rechner': [C + 'InstandhaltungRechner.tsx'],
  '/wohnflaechen-rechner': [C + 'WohnflaechenRechner.tsx'],
  '/kaufnebenkosten-index': [C + 'KaufnebenkostenIndex.tsx', 'src/lib/regional.ts', 'src/lib/kaufnebenkosten.ts'],
  '/bodenrichtwerte': [C + 'Bodenrichtwerte.tsx', 'src/lib/bodenrichtwert.ts'],
  '/ueber-uns': [C + 'UeberUns.tsx'],
  '/ki-transparenz': [C + 'KiTransparenz.tsx'],
  '/impressum': [L + 'Impressum.tsx'],
  '/datenschutz': [L + 'Datenschutz.tsx'],
  '/agb': [L + 'AGB.tsx'],
  '/widerruf': [L + 'Widerruf.tsx'],
  '/barrierefreiheit': [L + 'Barrierefreiheit.tsx'],
}

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
const heute = new Date().toISOString().slice(0, 10)
const out = {}
for (const [pfad, dateien] of Object.entries(QUELLEN)) {
  const offen = git('status', '--porcelain', '--', ...dateien)
  const datum = offen ? heute : git('log', '-1', '--format=%cs', '--', ...dateien)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datum)) throw new Error(`Kein Datum für ${pfad}`)
  out[pfad] = datum
}
writeFileSync(resolve(ROOT, 'scripts/lastmod.json'), JSON.stringify(out, null, 2) + '\n')
console.log('lastmod.json:', Object.entries(out).map(([k, v]) => `${k} ${v}`).join(' | '))
