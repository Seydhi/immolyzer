#!/usr/bin/env node
// Erzeugt src/components/blog/verwandte.json: je Artikel sechs passende Weiterlesen-Links.
// Früher zählte nur das gemeinsame Schlagwort, dadurch bekamen immer dieselben neuesten
// Artikel alle Links und fast die Hälfte gar keinen. Jetzt entscheidet die inhaltliche Nähe
// (Wörter aus Titel, Beschreibung, Schlagworten und Artikeltext). Nur unter den nächsten
// Verwandten wird ausgeglichen: wer schon viele Links hat, tritt zurück.
// Läuft beim Build vor Vite, das Ergebnis ist eingecheckt.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { ARTIKEL, ROOT } from './artikel.mjs'

const JE_ARTIKEL = 6
const AUSWAHL = 16 // nur so viele nächste Verwandte kommen überhaupt infrage

// Artikel mit nachgewiesener Nachfrage (Search Console und Bing, Dezember 2026).
// Sie dürfen etwas mehr eingehende Links bekommen.
const GEFRAGT = new Set([
  'grundbuch-lesen', 'grunderwerbsteuer-2026-bundeslaender', 'unterlagen-vor-immobilienkauf', 'zweite-besichtigung-checkliste',
  'grunderwerbsteuer-sparen-inventar', 'elektroinstallation-altbau-pruefen', 'hausgeld-pro-qm', 'nebenkosten-laufende-kosten',
  'baulasten-grunddienstbarkeiten', 'annuitaetendarlehen-erklaert', 'kfw-wohneigentum-familien-2026', 'sondertilgung-sinnvoll',
  'fristen-immobilienkauf', 'hausgeld-ruecklagen-sonderumlage', 'besichtigung-vorbereitung', 'immobilien-check-vor-kauf',
])

const artikel = ARTIKEL.map(({ slug, title, description, tags }) => {
  const tsx = readFileSync(resolve(ROOT, `src/components/blog/posts/${slug}.tsx`), 'utf8')
  const inhalt = tsx.slice(tsx.indexOf('return')).replace(/<[^>]*>/g, ' ').replace(/\{[^}]*\}/g, ' ')
  return { slug, kopf: `${slug} ${title} ${description}`, inhalt, tags }
})

const norm = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
const woerter = (s) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !/^\d+$/.test(w)).map((w) => w.slice(0, 7))
for (const a of artikel) {
  a.v = new Map()
  for (const w of woerter(a.inhalt)) a.v.set(w, (a.v.get(w) || 0) + 1)
  for (const w of woerter(a.kopf)) a.v.set(w, (a.v.get(w) || 0) + 6) // Titel und Beschreibung zählen stärker
  for (const t of a.tags) a.v.set('#' + t, 6)
}
const df = new Map()
for (const a of artikel) for (const w of a.v.keys()) df.set(w, (df.get(w) || 0) + 1)
for (const a of artikel) {
  let q = 0
  for (const [w, n] of a.v) { const g = (1 + Math.log(n)) * Math.log(artikel.length / df.get(w)); a.v.set(w, g); q += g * g }
  a.norm = Math.sqrt(q) || 1
}
const naehe = (a, b) => { let s = 0; for (const [w, g] of a.v) s += g * (b.v.get(w) || 0); return s / (a.norm * b.norm) }

const eingehend = new Map(artikel.map((a) => [a.slug, 0]))
const ergebnis = Object.fromEntries(artikel.map((a) => [a.slug, []]))
const kandidaten = new Map(artikel.map((a) => [a.slug, artikel.filter((b) => b !== a).map((b) => ({ slug: b.slug, n: naehe(a, b) })).sort((x, y) => y.n - x.n)]))
// Runde für Runde je ein Link: so greift der Ausgleich für alle Artikel gleich früh.
for (let runde = 0; runde < JE_ARTIKEL; runde++) {
  for (const a of artikel) {
    const beste = kandidaten.get(a.slug)
      .slice(0, AUSWAHL)
      .filter((k) => !ergebnis[a.slug].includes(k.slug))
      .map((k) => ({ ...k, p: k.n * (GEFRAGT.has(k.slug) ? 1.15 : 1) * 0.93 ** Math.max(0, eingehend.get(k.slug) - 4) }))
      .sort((x, y) => y.p - x.p || x.slug.localeCompare(y.slug))[0]
    ergebnis[a.slug].push(beste.slug)
    eingehend.set(beste.slug, eingehend.get(beste.slug) + 1)
  }
}
// Niemand bleibt ohne Link: der nächstgelegene Artikel gibt seinen schwächsten Platz ab.
for (const a of artikel.filter((x) => eingehend.get(x.slug) < 2)) {
  const geber = kandidaten.get(a.slug).filter((k) => !ergebnis[k.slug].includes(a.slug)).sort((x, y) => y.n - x.n).slice(0, 2 - eingehend.get(a.slug))
  for (const g of geber) {
    const liste = ergebnis[g.slug]
    const i = liste.map((s, j) => [j, eingehend.get(s)]).slice(3).sort((x, y) => y[1] - x[1])[0][0]
    eingehend.set(liste[i], eingehend.get(liste[i]) - 1)
    liste[i] = a.slug
    eingehend.set(a.slug, eingehend.get(a.slug) + 1)
  }
}

writeFileSync(resolve(ROOT, 'src/components/blog/verwandte.json'), JSON.stringify(ergebnis, null, 1) + '\n')
const z = [...eingehend.values()].sort((a, b) => a - b)
console.log(`Verwandte: ${artikel.length} Artikel × ${JE_ARTIKEL} Links, eingehend min ${z[0]}, Mitte ${z[z.length >> 1]}, max ${z.at(-1)}`)
