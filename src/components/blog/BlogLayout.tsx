import type { ReactNode } from 'react'
import { BLOG_POSTS } from './posts'
import verwandte from './verwandte.json'
import { kategorieForTags } from './kategorien'
import AiImage from './AiImage'
import { useSEO, articleSchema, breadcrumbSchema, faqSchema, FOUNDER_ID } from '../../lib/useSEO'
import { track } from '../../lib/track'

// Benannter Autor (E-E-A-T): Seydhan Cakmak ist laut /ueber-uns redaktionell
// verantwortlich für die Inhalte; Energie-Artikel prüft zusätzlich Ahmad El Chouli.
const AUTHOR_PERSON = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Seydhan Cakmak',
  jobTitle: 'Gründer & Inhaber',
  url: 'https://immopruef.de/ueber-uns',
  worksFor: { '@type': 'Organization', name: 'ImmoPrüf', url: 'https://immopruef.de' },
  sameAs: ['https://www.linkedin.com/in/seydhan-cakmak'],
}

export interface BlogMeta {
  slug: string
  title: string
  description: string
  date: string
  /**
   * Datum der letzten INHALTLICHEN Überarbeitung (gleiches Format wie `date`).
   * Nur setzen bei substanziellen Änderungen — korrigierte Zahlen, geänderte
   * Rechtslage, neue Abschnitte. NICHT für Tippfehler oder Meta-Tag-Anpassungen:
   * ein hochgesetztes dateModified ohne echte Änderung ist ein Spam-Signal.
   */
  updated?: string
  /**
   * Optionale Kurzantwort (40–60 Wörter), sichtbar direkt über dem Artikeltext.
   * Darf nur zusammenfassen, was der Artikel selbst sagt.
   */
  kurzantwort?: string
  /**
   * Primärquellen (Gesetze, Behörden, Statistik), auf die sich der Artikel stützt.
   * Nur geprüfte, erreichbare URLs — erscheinen sichtbar unter dem Text und als
   * `citation` im BlogPosting-Schema.
   */
  quellen?: { label: string; url: string }[]
  readTime: string
  tags: string[]
  image?: string
  /**
   * NUR true setzen, wenn das Bild tatsächlich von einem generativen KI-Modell
   * erzeugt wurde. Dann wird es sichtbar im Bild, im Alt-Text und maschinenlesbar
   * gekennzeichnet (Art. 50 KI-VO). Bei lizenzierten Stockfotos bleibt es false —
   * ein KI-Label auf einem echten Foto wäre eine Falschangabe.
   */
  aiImage?: boolean
  faq?: { question: string; answer: string }[]
}

interface BlogLayoutProps {
  meta: BlogMeta
  children: ReactNode
}

// Konvertiert "11. April 2026" zu ISO 8601 für Schema.org
export function germanDateToIso(date: string): string {
  const months: Record<string, string> = {
    Januar: '01', Februar: '02', März: '03', April: '04', Mai: '05', Juni: '06',
    Juli: '07', August: '08', September: '09', Oktober: '10', November: '11', Dezember: '12',
  }
  const m = date.match(/(\d+)\.\s*([A-Za-zäöüÄÖÜ]+)\s*(\d{4})/)
  if (!m || !months[m[2]]) {
    // Wichtig: Fallback auf "today" macht Schema.org-Daten inkonsistent.
    // Bessere Lösung: Loggen damit Fehler sichtbar werden, festes Fallback-Datum nutzen.
    console.warn(`[BlogLayout] Unparseable date "${date}" — using fallback 2026-01-01`)
    return '2026-01-01T08:00:00+02:00'
  }
  const day = m[1].padStart(2, '0')
  const month = months[m[2]]
  const year = m[3]
  return `${year}-${month}-${day}T08:00:00+02:00`
}

// Rechner-Empfehlungen: zentrale Zuordnung statt 102 Einzel-Edits.
// Interne Links Blog→Rechner sind die wichtigste Autoritäts-Leitung der Seite
// (Audit-Befund: Rechner waren aus Artikeln praktisch unverlinkt).
const RECHNER_SUGGEST: { href: string; label: string; desc: string; match: string[] }[] = [
  { href: '/grunderwerbsteuer-rechner', label: 'Kaufnebenkosten- & Grunderwerbsteuer-Rechner', desc: 'Grunderwerbsteuer, Notar, Grundbuch und Maklerprovision für Ihren Kaufpreis berechnen.', match: ['kaufnebenkosten', 'grunderwerbsteuer', 'maklerprovision', 'nebenkosten', 'provision'] },
  { href: '/notarkosten-rechner', label: 'Notarkosten-Rechner (GNotKG)', desc: 'Notar- und Grundbuchkosten exakt nach GNotKG-Gebührentabelle — inkl. Grundschuld und Umsatzsteuer.', match: ['notarkosten', 'notartermin', 'notar', 'grundbuch', 'grundschuld', 'beurkundung', 'auflassung', 'kaufvertrag'] },
  { href: '/budgetrechner', label: 'Budgetrechner', desc: 'Wie viel Immobilie Einkommen und Eigenkapital tragen — mit Nebenkosten und Puffer.', match: ['eigenkapital', 'budget', 'leisten', 'bonitaet', 'schufa', 'einkommen'] },
  { href: '/tilgungsrechner', label: 'Tilgungsrechner', desc: 'Monatsrate, Restschuld nach Zinsbindung und Gesamtzinsen Ihres Darlehens.', match: ['tilgung', 'annuitaet', 'zinsbindung', 'darlehen', 'baufinanzierung', 'sondertilgung', 'zinsen', 'kredit', 'finanzierung'] },
  { href: '/mieten-oder-kaufen-rechner', label: 'Mieten-oder-Kaufen-Rechner', desc: 'Vermögensvergleich zwischen Kauf und Mieten mit Break-even-Jahr.', match: ['mieten', 'kaufen-oder', 'miete'] },
  { href: '/mietrendite-rechner', label: 'Mietrendite-Rechner', desc: 'Brutto-/Nettomietrendite und Kaufpreisfaktor eines Angebots einordnen.', match: ['mietrendite', 'kapitalanlage', 'vermietung', 'kaufpreisfaktor', 'rendite', 'vermieten'] },
  { href: '/instandhaltungsruecklage-rechner', label: 'Instandhaltungsrücklagen-Rechner', desc: 'Angemessene Rücklage nach Baujahr, Fläche und Zustand kalkulieren.', match: ['ruecklage', 'instandhaltung', 'hausgeld', 'sanierungsstau', 'sanierung', 'modernisierung', 'sonderumlage'] },
  { href: '/wohnflaechen-rechner', label: 'Wohnflächen-Rechner', desc: 'Wohnfläche nach WoFlV korrekt anrechnen — Balkon, Dachschräge, Keller.', match: ['wohnflaeche', 'quadratmeterpreis', 'grundriss', 'flaeche'] },
  { href: '/bodenrichtwerte', label: 'Bodenrichtwerte abrufen und einordnen', desc: 'Direkt zum amtlichen Portal Ihres Bundeslands, mit Rechner für den Bodenwert.', match: ['bodenrichtwert'] },
  { href: '/kaufnebenkosten-index', label: 'Kaufnebenkosten aller Bundesländer', desc: 'Was der Kauf in jedem der 16 Länder zusätzlich kostet, für Ihren Kaufpreis gerechnet.', match: ['bundesland', 'bundeslaender'] },
]

// Artikel, deren Titel den passenden Rechner nicht verrät. Nur eintragen, wenn er beim Thema wirklich hilft.
const RECHNER_FEST: Record<string, string[]> = {
  'keine-rueckmeldung-makler': ['/budgetrechner'],
  'immobilienanfragen-bearbeiten': ['/budgetrechner'],
  'bieterverfahren-immobilie': ['/budgetrechner', '/grunderwerbsteuer-rechner'],
  'hauskauf-ablauf-leitfaden': ['/budgetrechner', '/grunderwerbsteuer-rechner'],
  'hauskauf-checkliste-2026': ['/budgetrechner', '/grunderwerbsteuer-rechner'],
  'fehler-immobilienkauf': ['/grunderwerbsteuer-rechner', '/budgetrechner'],
  'immobilienkauf-mit-familie': ['/budgetrechner', '/mieten-oder-kaufen-rechner'],
  'unterlagen-vor-immobilienkauf': ['/budgetrechner', '/notarkosten-rechner'],
  'fristen-immobilienkauf': ['/notarkosten-rechner', '/grunderwerbsteuer-rechner'],
  'neubau-bautraeger-vertrag-mabv': ['/grunderwerbsteuer-rechner', '/notarkosten-rechner'],
  'immobilien-check-vor-kauf': ['/grunderwerbsteuer-rechner', '/bodenrichtwerte'],
  'expose-analyse-vor-besichtigung': ['/grunderwerbsteuer-rechner', '/tilgungsrechner'],
  'chatgpt-expose-pruefen': ['/grunderwerbsteuer-rechner', '/tilgungsrechner'],
  'immobilien-vergleichen': ['/tilgungsrechner', '/mietrendite-rechner'],
  'haus-ueberteuert-erkennen': ['/mietrendite-rechner', '/bodenrichtwerte'],
  'angebotspreis-fair': ['/mietrendite-rechner', '/bodenrichtwerte'],
  'preissenkung-portal-deuten': ['/mietrendite-rechner', '/bodenrichtwerte'],
  'immobilie-bewerten-leitfaden': ['/mietrendite-rechner', '/bodenrichtwerte'],
  'immobilienbewertung-vergleich': ['/mietrendite-rechner', '/bodenrichtwerte'],
  'kostenlose-immobilienbewertung-serioes': ['/bodenrichtwerte', '/mietrendite-rechner'],
  'lagebewertung-hauskauf': ['/bodenrichtwerte'],
  'grundstueck-kaufen-worauf-achten': ['/bodenrichtwerte', '/grunderwerbsteuer-rechner'],
  'einfamilienhaus-kaufen-expose': ['/bodenrichtwerte', '/grunderwerbsteuer-rechner'],
  'eigentumswohnung-kaufen-expose': ['/instandhaltungsruecklage-rechner', '/wohnflaechen-rechner'],
  'teilungserklaerung-pruefen': ['/instandhaltungsruecklage-rechner', '/wohnflaechen-rechner'],
  'besichtigung-vorbereitung': ['/instandhaltungsruecklage-rechner', '/wohnflaechen-rechner'],
  'warnsignale-expose': ['/wohnflaechen-rechner', '/instandhaltungsruecklage-rechner'],
  'was-im-expose-fehlt': ['/wohnflaechen-rechner', '/instandhaltungsruecklage-rechner'],
  'exposes-richtig-lesen': ['/wohnflaechen-rechner', '/grunderwerbsteuer-rechner'],
  'maklersprache-glossar': ['/wohnflaechen-rechner'],
  'kaufpreis-verhandeln-immobilie': ['/wohnflaechen-rechner', '/mietrendite-rechner'],
}

// Wie der Vite-Schritt für die Artikeltexte: „200 €“ bleibt auch in Kurzantwort und FAQ zusammen.
function zahlMitEinheit(text: string): string {
  return text.replace(/(\d) (?=(?:€|%|m²)(?!\w))/g, '$1\u00a0')
}

function normalize(s: string): string {
  return s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
}

function findMatchingRechner(meta: BlogMeta, limit = 2) {
  const fest = RECHNER_FEST[meta.slug]
  if (fest) return fest.flatMap((href) => RECHNER_SUGGEST.find((r) => r.href === href) ?? [])
  const haystack = normalize(`${meta.slug} ${meta.title} ${meta.tags.join(' ')}`)
  return RECHNER_SUGGEST
    .map((r) => ({ r, score: r.match.filter((kw) => haystack.includes(kw)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.r)
}

// Weiterlesen-Links kommen aus verwandte.json (scripts/verwandte.mjs): nach inhaltlicher
// Nähe gewählt und so verteilt, dass jeder Artikel eingehende Links bekommt.
const NACH_SLUG = new Map(BLOG_POSTS.map((p) => [p.slug, p]))
function findRelatedPosts(slug: string): BlogMeta[] {
  return ((verwandte as Record<string, string[]>)[slug] ?? []).flatMap((s) => NACH_SLUG.get(s) ?? [])
}

// Hinweis auf den kostenlosen Sofort-Check, passend zur Lage, in der der Artikel gelesen wird.
function checkHinweis(meta: BlogMeta): { titel: string; text: string } {
  const s = meta.slug
  if (s === 'keine-rueckmeldung-makler' || s === 'immobilienanfragen-bearbeiten') {
    return { titel: 'Exposé da, aber der Makler antwortet nicht?', text: 'Der kostenlose Check zeigt in einer Minute, welche Angaben fehlen, und formuliert die passenden Fragen für Ihre nächste Nachricht.' }
  }
  if (s.includes('besichtigung')) {
    return { titel: 'Besichtigung geplant?', text: 'Der kostenlose Check zeigt vorab Quadratmeterpreis, Gesamtkosten und fehlende Angaben, mit fertigen Fragen für den Termin.' }
  }
  if (/absagen|reservierung|notartermin|kaufvertrag|fristen/.test(s)) {
    return { titel: 'Noch unsicher, ob Sie kaufen sollen?', text: 'Der kostenlose Check zeigt in einer Minute Quadratmeterpreis, Gesamtkosten und Monatsrate, bevor Sie sich festlegen.' }
  }
  if (meta.tags.includes('Finanzierung')) {
    return { titel: 'Was kostet Ihr Wunschobjekt wirklich?', text: 'Der kostenlose Check rechnet Kaufnebenkosten, Gesamtkosten und Monatsrate in einer Minute aus. Ohne Anmeldung.' }
  }
  return { titel: 'Schon ein konkretes Angebot im Blick?', text: 'Der kostenlose Check zeigt in einer Minute Quadratmeterpreis, Gesamtkosten, Monatsrate und welche Angaben im Exposé fehlen. Ohne Anmeldung.' }
}

export default function BlogLayout({ meta, children }: BlogLayoutProps) {
  const related = findRelatedPosts(meta.slug)
  const hinweis = checkHinweis(meta)
  const url = `https://immopruef.de/blog/${meta.slug}`
  const isoDate = germanDateToIso(meta.date)
  const isoUpdated = meta.updated ? germanDateToIso(meta.updated) : undefined
  const kategorie = kategorieForTags(meta.tags)

  // Energie-Artikel werden fachlich von Ahmad El Chouli geprüft (real, eingewilligt)
  const energyReviewer = meta.tags.includes('Energie')
    ? {
        '@type': 'Person',
        name: 'Ahmad El Chouli',
        jobTitle: 'Projektingenieur für Energiemanagement',
        url: 'https://immopruef.de/ueber-uns',
      }
    : undefined

  useSEO({
    title: meta.title,
    description: meta.description,
    canonical: url,
    image: meta.image,
    type: 'article',
    publishedTime: isoDate,
    modifiedTime: isoUpdated || isoDate,
    tags: meta.tags,
    jsonLd: [
      articleSchema({
        title: meta.title,
        description: meta.description,
        url,
        image: meta.image,
        datePublished: isoDate,
        dateModified: isoUpdated || isoDate,
        tags: meta.tags,
        reviewedBy: energyReviewer,
        author: AUTHOR_PERSON,
        quellen: meta.quellen,
      }),
      breadcrumbSchema([
        { name: 'Startseite', url: 'https://immopruef.de/' },
        { name: 'Ratgeber', url: 'https://immopruef.de/blog' },
        ...(kategorie ? [{ name: kategorie.name, url: `https://immopruef.de/blog/thema/${kategorie.slug}` }] : []),
        { name: meta.title, url },
      ]),
      ...(meta.faq && meta.faq.length > 0 ? [faqSchema(meta.faq)] : []),
    ],
  })

  return (
    <article className="max-w-[680px] mx-auto">
      {/* Sichtbare Breadcrumbs (Schema: BreadcrumbList oben) */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-light">
        <a href="/" className="hover:text-green">Startseite</a>
        <span className="mx-1.5 text-ink/25">/</span>
        <a href="/blog" className="hover:text-green">Ratgeber</a>
        {kategorie && (
          <>
            <span className="mx-1.5 text-ink/25">/</span>
            <a href={`/blog/thema/${kategorie.slug}`} className="hover:text-green">{kategorie.name}</a>
          </>
        )}
        <span className="mx-1.5 text-ink/25">/</span>
        <span className="text-ink-mid" aria-current="page">{meta.title}</span>
      </nav>

      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight mb-3">
          {meta.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-light">
          <time dateTime={isoDate.slice(0, 10)}>{meta.date}</time>
          {meta.updated && isoUpdated && (
            <>
              <span className="text-ink/20">·</span>
              <span className="text-green font-medium">
                Aktualisiert am <time dateTime={isoUpdated.slice(0, 10)}>{meta.updated}</time>
              </span>
            </>
          )}
          <span className="text-ink/20">·</span>
          <span>{meta.readTime} Lesezeit</span>
        </div>
        <div className="mt-2 text-xs text-ink-light">
          Von{' '}
          <a href="/ueber-uns" className="text-green hover:text-green-mid">Seydhan Cakmak</a>
          {' '}(ImmoPrüf-Redaktion) ·{' '}
          <a href="/ki-transparenz" className="text-green hover:text-green-mid">KI-gestützt erstellt</a>
          , redaktionell geprüft
          {meta.tags.includes('Energie') && (
            <>
              {' '}· fachlich geprüft von{' '}
              <a href="/ueber-uns" className="text-green hover:text-green-mid">Ahmad El Chouli</a>
              {' '}(Projektingenieur Energiemanagement)
            </>
          )}
        </div>
        <div className="flex gap-2 mt-3">
          {meta.tags.map((tag) => (
            <span key={tag} className="bg-green/8 text-green text-[10px] font-medium px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </header>

      {meta.image && (
        <AiImage
          src={meta.image}
          srcSet={`${meta.image.replace('.jpg', '-680.jpg')} 680w, ${meta.image} 1200w`}
          sizes="(max-width: 720px) 100vw, 680px"
          alt={meta.title}
          ai={meta.aiImage}
          width={800}
          height={450}
          className="w-full h-48 sm:h-64 object-cover"
          loading="eager"
          fetchPriority="high"
          wrapperClassName="mb-8 rounded-xl overflow-hidden"
          wrapperStyle={{ aspectRatio: '16 / 9' }}
        />
      )}

      {meta.kurzantwort && (
        <section aria-label="Kurzantwort" className="mb-8 bg-green/4 border-l-4 border-green rounded-r-lg px-5 py-4">
          <h2 className="text-[11px] font-semibold tracking-wider uppercase text-green mb-1.5">Kurzantwort</h2>
          <p className="text-ink text-[15px] leading-relaxed">{zahlMitEinheit(meta.kurzantwort)}</p>
        </section>
      )}

      <aside aria-label="Kostenloser Exposé-Check" className="mb-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 bg-white border border-ink/12 rounded-lg px-5 py-4">
        <div className="flex-1">
          <p className="font-medium text-ink text-[15px] mb-0.5">{hinweis.titel}</p>
          <p className="text-ink-mid text-sm leading-relaxed">{hinweis.text}</p>
        </div>
        <a
          href="/kostenloser-expose-check"
          onClick={() => track('artikel_zum_check')}
          className="shrink-0 inline-block text-center bg-green text-cream font-medium text-sm px-5 py-2.5 rounded-lg hover:bg-green-mid transition-colors"
        >
          Kostenlos prüfen
        </a>
      </aside>

      <div className="prose-immo">
        {children}
      </div>

      {meta.quellen && meta.quellen.length > 0 && (
        <section aria-label="Quellen und Rechtsgrundlagen" className="mt-10 border-t border-ink/10 pt-5">
          <h2 className="font-display text-base font-medium text-green mb-2">Quellen und Rechtsgrundlagen</h2>
          <ul className="space-y-1.5 text-sm text-ink-mid list-disc pl-5">
            {meta.quellen.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-green/30 hover:decoration-green transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Passende kostenlose Rechner — interne Verlinkung Blog→Tools */}
      {findMatchingRechner(meta).length > 0 && (
        <aside className="mt-10 bg-green/4 border border-green/15 rounded-xl p-5">
          <h2 className="font-display text-base font-medium text-green mb-3">
            Passende kostenlose Rechner
          </h2>
          <div className="space-y-3">
            {findMatchingRechner(meta).map((r) => (
              <div key={r.href}>
                <a href={r.href} className="text-sm font-medium text-green underline decoration-green/30 hover:decoration-green transition-colors">
                  {r.label}
                </a>
                <p className="text-xs text-ink-mid mt-0.5">{r.desc}</p>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Häufige Fragen — FAQPage-Schema + GEO/AEO-optimiert */}
      {meta.faq && meta.faq.length > 0 && (
        <section className="mt-12 pt-8 border-t border-ink/10">
          <h2 className="font-display text-xl font-medium text-green mb-4">Häufige Fragen</h2>
          <div className="space-y-4">
            {meta.faq.map((item, i) => (
              <div key={i}>
                <h3 className="font-medium text-ink text-[15px] mb-1">{zahlMitEinheit(item.question)}</h3>
                <p className="text-ink-mid text-sm leading-relaxed">{zahlMitEinheit(item.answer)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Verwandte Artikel aus verwandte.json */}
      {related.length > 0 && (
        <section className="mt-14 pt-8 border-t border-ink/10">
          <h2 className="font-display text-xl font-medium text-green mb-1">Weiterlesen</h2>
          <p className="text-xs text-ink-light mb-5">Passende Artikel zu diesem Thema</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {related.map((p) => (
              <a
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group bg-white border border-ink/10 rounded-xl overflow-hidden hover:border-green/30 hover:shadow-sm transition-all flex flex-col"
              >
                {p.image && (
                  <div className="h-24 overflow-hidden bg-cream">
                    <img
                      src={p.image.replace('.jpg', '-680.jpg')}
                      alt={p.title}
                      width={400}
                      height={96}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
                <div className="p-3 flex flex-col flex-1">
                  <div className="flex gap-1 mb-1.5">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="bg-green/8 text-green text-[9px] font-medium px-1.5 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                  <h3 className="font-display text-[13px] font-semibold text-ink group-hover:text-green leading-snug mb-1.5">
                    {p.title}
                  </h3>
                  <div className="text-[10px] text-ink-light mt-auto">{p.readTime} Lesezeit</div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* CTA: erst der kostenlose Einstieg, daneben die ausführliche Analyse */}
      <div className="mt-12 bg-green text-cream rounded-xl p-6 text-center">
        <h2 className="font-display text-xl font-medium mb-2">Immobilie gefunden?</h2>
        <p className="text-cream/80 text-sm mb-5 max-w-[460px] mx-auto">
          Prüfen Sie Ihr Wunschobjekt kostenlos im Sofort-Check. Oder lassen Sie das Exposé ausführlich prüfen:
          Preis, Nebenkosten, Standort und Risiken, Ergebnis per E-Mail.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="/kostenloser-expose-check"
            onClick={() => track('artikel_zum_check')}
            className="inline-block bg-cream text-green font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-cream/90 transition-colors"
          >
            Kostenlos prüfen
          </a>
          <a
            href="/expose-pruefen-lassen"
            className="inline-block border border-cream/50 text-cream font-medium text-sm px-6 py-2.5 rounded-lg hover:bg-cream/10 transition-colors"
          >
            Exposé prüfen lassen ab 19 €
          </a>
        </div>
        <a href="/beispiel-analyse" className="inline-block mt-4 text-cream/80 text-[13px] underline hover:text-cream transition-colors">
          Erst einen Beispielbericht ansehen
        </a>
      </div>
    </article>
  )
}
