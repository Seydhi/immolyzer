#!/usr/bin/env node
// Holt Artikelbilder (Pexels-Lizenz) einmalig auf den eigenen Server und stellt posts/index.ts um.
// Grund: kein Fremd-Cookie, keine IP-Weitergabe an Dritte, schnellere Ladezeit.
// Für neue Artikel: Pexels-URL wie gewohnt eintragen, dann `node scripts/blog-images.mjs` ausführen.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = resolve(ROOT, 'public/blog-img')
const FILE = resolve(ROOT, 'src/components/blog/posts/index.ts')
mkdirSync(DIR, { recursive: true })
let s = readFileSync(FILE, 'utf8')
const urls = [...new Set([...s.matchAll(/image:\s*'(https:\/\/images\.pexels\.com\/photos\/(\d+)\/[^']+)'/g)].map((m) => m[1]))]
let bytes = 0
for (const u of urls) {
  const id = u.match(/photos\/(\d+)\//)[1]
  const basis = u.split('?')[0]
  for (const [suffix, w, h] of [['', 1200, 627], ['-680', 680, 356]]) {
    const ziel = resolve(DIR, `${id}${suffix}.jpg`)
    if (existsSync(ziel)) continue
    const r = await fetch(`${basis}?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}&fm=jpg`)
    const b = Buffer.from(await r.arrayBuffer())
    if (!r.ok || b.length < 3000 || b[0] !== 0xff || b[1] !== 0xd8) throw new Error(`Bild ${id} ${w}px fehlerhaft: HTTP ${r.status}, ${b.length} Bytes`)
    writeFileSync(ziel, b)
    bytes += b.length
  }
  s = s.split(`'${u}'`).join(`'/blog-img/${id}.jpg'`)
}
writeFileSync(FILE, s)
console.log(`${urls.length} Bilder übernommen, ${(bytes / 1048576).toFixed(1)} MB neu geladen`)
