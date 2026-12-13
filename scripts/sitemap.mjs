#!/usr/bin/env node
// Erzeugt public/sitemap.xml. lastmod ist immer das echte Änderungsdatum:
//   Artikel  → `updated`, sonst `date` aus posts/index.ts
//   Seiten   → scripts/lastmod.json (npm run lastmod, siehe dort)
//   Blog-Übersichten → neuester Artikel
// changefreq und priority fehlen bewusst, Google ignoriert beide.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://immopruef.de'
const MONATE = {
  januar: '01', februar: '02', märz: '03', april: '04', mai: '05', juni: '06',
  juli: '07', august: '08', september: '09', oktober: '10', november: '11', dezember: '12',
}

function germanToIso(d) {
  const m = d.match(/(\d{1,2})\.\s*([A-Za-zäöüÄÖÜß]+)\s*(\d{4})/)
  const mon = m && MONATE[m[2].toLowerCase()]
  if (!mon) throw new Error(`Datum nicht lesbar: ${d}`)
  return `${m[3]}-${mon}-${m[1].padStart(2, '0')}`
}

// Slug + date + optionales updated. `updated` muss unmittelbar auf `date` folgen.
const src = readFileSync(resolve(ROOT, 'src/components/blog/posts/index.ts'), 'utf8')
const artikel = [...src.matchAll(/slug:\s*'([^']+)',[\s\S]*?date:\s*'([^']+)',(?:\s*updated:\s*'([^']+)',)?/g)]
  .map((m) => ({ loc: `${BASE}/blog/${m[1]}`, lastmod: germanToIso(m[3] || m[2]) }))
const neuester = artikel.map((a) => a.lastmod).sort().at(-1)

const feste = Object.entries(JSON.parse(readFileSync(resolve(ROOT, 'scripts/lastmod.json'), 'utf8')))
  .map(([pfad, lastmod]) => ({ loc: `${BASE}${pfad}`, lastmod }))

const themen = [...readFileSync(resolve(ROOT, 'src/components/blog/kategorien.ts'), 'utf8').matchAll(/slug:\s*'([a-z-]+)'/g)]
  .map((m) => ({ loc: `${BASE}/blog/thema/${m[1]}`, lastmod: neuester }))

const urls = [...feste, { loc: `${BASE}/blog`, lastmod: neuester }, ...themen, ...artikel]
const doppelt = urls.map((u) => u.loc).filter((u, i, a) => a.indexOf(u) !== i)
if (doppelt.length) throw new Error('Doppelte Sitemap-Einträge: ' + doppelt.join(', '))

writeFileSync(
  resolve(ROOT, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`)
    .join('\n')}\n</urlset>\n`,
)
console.log(`Sitemap: ${urls.length} URLs (${feste.length} Seiten, ${themen.length} Themen, ${artikel.length} Artikel), neuester Stand ${neuester}`)
