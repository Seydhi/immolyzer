// Gemeinsamer Zugriff der Build-Skripte auf die Artikelliste in posts/index.ts.
// Die Liste ist ein reines Objekt-Literal und wird deshalb direkt ausgewertet.
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const BASE = 'https://immopruef.de'

const src = readFileSync(resolve(ROOT, 'src/components/blog/posts/index.ts'), 'utf8')
const start = src.indexOf('= [', src.indexOf('export const BLOG_POSTS')) + 2
export const ARTIKEL = Function(`return ${src.slice(start, src.indexOf('\n]', start) + 2)}`)()
if (!Array.isArray(ARTIKEL) || ARTIKEL.length < 50 || ARTIKEL.some((a) => !a.slug || !a.title || !a.description || !a.date)) {
  throw new Error('Artikelliste unvollständig gelesen')
}

const MONATE = {
  januar: '01', februar: '02', märz: '03', april: '04', mai: '05', juni: '06',
  juli: '07', august: '08', september: '09', oktober: '10', november: '11', dezember: '12',
}

/** "11. April 2026" → "2026-04-11" */
export function germanToIso(d) {
  const m = d.match(/(\d{1,2})\.\s*([A-Za-zäöüÄÖÜß]+)\s*(\d{4})/)
  const mon = m && MONATE[m[2].toLowerCase()]
  if (!mon) throw new Error(`Datum nicht lesbar: ${d}`)
  return `${m[3]}-${mon}-${m[1].padStart(2, '0')}`
}
