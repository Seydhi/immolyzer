#!/usr/bin/env node
// IndexNow: meldet Bing & Co. NUR neue, geänderte und entfernte URLs.
// (Früher wurde nach jedem Deploy die komplette Sitemap gemeldet, auch ohne Änderung.)
//
// Nutzung NACH Deploy + Alias:
//   npm run indexnow                      → Vergleich der Live-Sitemap mit dem letzten Stand
//   npm run indexnow -- /blog/foo /bar    → nur diese Pfade melden
//   npm run indexnow -- --dry             → nur anzeigen, nichts melden
//
// Der letzte gemeldete Stand liegt in scripts/indexnow-state.json (eingecheckt).
// Der Schlüssel liegt als public/<key>.txt im Web-Root (IndexNow-Verifikation).
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HIER = dirname(fileURLToPath(import.meta.url))
const HOST = 'immopruef.de'
const KEY = '2ca64d4678daff1ba61ff2a4c46c949d'
const STATE = resolve(HIER, 'indexnow-state.json')

const args = process.argv.slice(2)
const dry = args.includes('--dry')
const pfade = args.filter((a) => !a.startsWith('--'))

const xml = await (await fetch(`https://${HOST}/sitemap.xml`, { cache: 'no-store' })).text()
const live = Object.fromEntries([...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]))
if (Object.keys(live).length < 50) throw new Error('Live-Sitemap unvollständig, Abbruch')
const alt = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {}

const urlList = pfade.length
  ? pfade.map((p) => (p.startsWith('http') ? p : `https://${HOST}${p.startsWith('/') ? p : `/${p}`}`))
  : [
      ...Object.keys(live).filter((u) => alt[u] !== live[u]), // neu oder geändert
      ...Object.keys(alt).filter((u) => !(u in live)), // entfernt oder weitergeleitet
    ]

// Kein process.exit(): unter Windows bricht Node sonst mit offenen Verbindungen ab.
if (urlList.length === 0) {
  console.log('IndexNow: keine Änderungen seit der letzten Meldung.')
} else if (dry) {
  console.log(`IndexNow (Probelauf): ${urlList.length} URLs\n${urlList.join('\n')}`)
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  })
  // 200 = verarbeitet, 202 = angenommen (Schlüsselprüfung folgt)
  console.log(`IndexNow: ${urlList.length} geänderte URLs gemeldet → HTTP ${res.status} ${res.statusText}`)
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text())
    process.exitCode = 1
  } else if (!pfade.length) {
    writeFileSync(STATE, JSON.stringify(live, null, 1) + '\n')
  }
}
