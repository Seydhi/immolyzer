#!/usr/bin/env node
// Kurzbericht: Besuche, Herkunft und Kaufweg der letzten Tage (nur Tagessummen, keine Personen).
//   npm run stats            → 7 Tage
//   npm run stats -- 30      → 30 Tage
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const tok = readFileSync(resolve(ROOT, '.supabase-token'), 'utf8').trim()
const tage = Math.max(1, Math.min(365, Number(process.argv[2]) || 7))
const sql = async (query) => {
  const r = await fetch('https://api.supabase.com/v1/projects/nhziphgjgodwttypmqgy/database/query', { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ query }) })
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`)
  return r.json()
}
const seit = `tag > (now() at time zone 'Europe/Berlin')::date - ${tage}`
const tab = (titel, rows, f) => { console.log('\n' + titel); rows.length ? rows.forEach((r) => console.log('  ' + f(r))) : console.log('  keine Daten') }
tab(`Kaufweg, letzte ${tage} Tage`, await sql(`select name, sum(n)::int n from page_events where ${seit} group by 1 order by 2 desc`), (r) => `${String(r.n).padStart(6)}  ${r.name}`)
tab('Bestellungen', await sql(`select status, package, count(*)::int n from orders where created_at > now() - interval '${tage} days' and stripe_session_id not like 'qa-%' and email <> 'info@immopruef.com' group by 1,2 order by 3 desc`), (r) => `${String(r.n).padStart(6)}  ${r.status} ${r.package}`)
tab('Herkunft (Seitenaufrufe)', await sql(`select coalesce(nullif(ref,''),'direkt') ref, sum(n)::int n from page_events where ${seit} and name='seite' and ref <> 'intern' group by 1 order by 2 desc limit 12`), (r) => `${String(r.n).padStart(6)}  ${r.ref}`)
tab('Vom Artikel zum kostenlosen Check', await sql(`select path, sum(n)::int n from page_events where ${seit} and name='artikel_zum_check' group by 1 order by 2 desc limit 10`), (r) => `${String(r.n).padStart(6)}  ${r.path}`)
tab('Meistbesuchte Seiten', await sql(`select path, sum(n)::int n from page_events where ${seit} and name='seite' group by 1 order by 2 desc limit 15`), (r) => `${String(r.n).padStart(6)}  ${r.path}`)
