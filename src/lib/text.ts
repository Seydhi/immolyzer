/**
 * Zahl und Einheit bleiben zusammen: „400.000 €“ bricht nicht mehr vor dem Euro-Zeichen um,
 * „§ 172 BauGB“ nicht mehr nach dem Paragrafenzeichen.
 */
export function zahlMitEinheit(text: string): string {
  return text.replace(/(\d) (?=(?:€|%|m²)(?!\w))/g, '$1\u00a0').replace(/(§) (?=\d)/g, '$1\u00a0')
}

/** Dasselbe für jeden Text in einem Analyse-Ergebnis, auch in Listen und Unterpunkten. */
export function einheitenVerbinden<T>(wert: T): T {
  if (typeof wert === 'string') return zahlMitEinheit(wert) as T
  if (Array.isArray(wert)) return wert.map((w) => einheitenVerbinden(w)) as T
  if (wert && typeof wert === 'object') {
    return Object.fromEntries(Object.entries(wert).map(([k, v]) => [k, einheitenVerbinden(v)])) as T
  }
  return wert
}

const VORSATZ = '(?:ca\\.|rund|rd\\.|etwa|mindestens|mind\\.|höchstens|maximal|max\\.|bis zu|ab|~|≈)?'
const EINHEIT = '(?:€\\/(?:m²|Jahr|Monat)|€|%|m²)'
const WERT_AM_ANFANG = new RegExp(
  `^(${VORSATZ}\\s*[+−-]?\\s*[\\d.,]+(?:\\s*${EINHEIT})?(?:\\s*(?:[–-]|bis)\\s*[\\d.,]+)?\\s*${EINHEIT})\\s*(?:[:;,.–—]\\s+|\\s)(.+)$`,
  'is',
)

/** „(Rate über 20 Jahre)“ → „Rate über 20 Jahre“, aber nur, wenn eine einzige Klammer alles umschließt. */
function ohneAussenklammer(text: string): string {
  if (!text.startsWith('(') || !text.endsWith(')')) return text
  let tiefe = 0
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') tiefe += 1
    if (text[i] === ')') tiefe -= 1
    if (tiefe === 0 && i < text.length - 1) return text
  }
  return text.slice(1, -1)
}

// „22 m² × 4.200 €/m² = 92.400 €“: Rechenweg vorn, Ergebnis am Ende, danach höchstens eine Klammer
const RECHENWEG = new RegExp(
  `^(.*\\S)\\s*=\\s*(${VORSATZ}\\s*[+−-]?\\s*[\\d.,]+(?:\\s*[–-]\\s*[\\d.,]+)?\\s*${EINHEIT})\\s*(\\([^()]*\\))?\\.?$`,
  'is',
)

/**
 * Trennt den Wert vom Zusatz, damit nur der Wert groß erscheint:
 * „481.476 € (Rate über 20 Jahre)“ → Wert „481.476 €“, Zusatz „Rate über 20 Jahre“.
 * Bei einem Rechenweg ist das Ergebnis der Wert: „22 m² × 4.200 €/m² = 92.400 €“ → „92.400 €“.
 * Ohne Zahl am Anfang bleibt der ganze Text der Wert.
 */
export function wertUndZusatz(text = ''): { wert: string; zusatz: string; rechenweg: boolean } {
  const klar = text.trim()
  const weg = klar.match(RECHENWEG)
  if (weg && /\d/.test(weg[1]) && /[×÷*+−/%]/.test(weg[1]) && !/[.!?]\s+[A-ZÄÖÜ]/.test(weg[1])) {
    return { wert: weg[2], zusatz: [weg[1], weg[3]].filter(Boolean).join(' '), rechenweg: true }
  }
  const teile = klar.match(WERT_AM_ANFANG)
  return teile
    ? { wert: teile[1], zusatz: ohneAussenklammer(teile[2].trim()), rechenweg: false }
    : { wert: text, zusatz: '', rechenweg: false }
}

/**
 * Nur die ausdrückliche Entwarnung zählt: „Keine Auffälligkeiten — solider Anbieter“.
 * „Keine Maklerkennzeichnung im Dokument, bitte klären“ ist dagegen ein Hinweis.
 */
export function nurEntwarnung(hinweise: string[]): boolean {
  return hinweise.length > 0 && hinweise.every((h) => /^\s*keine?\s+(?:[\wäöüß]+\s+)?(?:auffälligkeiten|red flags|negativen? hinweise|hinweise auf)/i.test(h))
}

/** Platzhalter: An dieser Stelle zeigt der Bericht das Abzeichen „Regionaler Schätzwert“. */
export const SCHAETZ_MARKE = '\uE000'

// Feste Kennzeichnung der Analyse in allen Schreibweisen, „Regionsdurchschnitt“ stammt aus älteren Berichten.
const FORMEL =
  '(?:regionaler Schätzwert|Regionsdurchschnitt)(?:\\s*[—–,-]\\s*nicht (?:direkt )?(?:aus dem Angebot|nachweisbar|im Exposé(?: angegeben)?))?'
const NUR_FORMEL = new RegExp(`^\\(?\\s*${FORMEL}\\s*\\)?\\.?$`, 'i')
const FORMEL_ALLEIN = new RegExp(`\\s*\\(\\s*${FORMEL}\\s*\\)`, 'gi')
const FORMEL_VORN = new RegExp(`\\(\\s*${FORMEL}\\s*[;,:—–-]\\s*`, 'gi')
const FORMEL_HINTEN = new RegExp(`\\s*[;,:—–-]\\s*${FORMEL}(?=\\s*[;,)])`, 'gi')

function klammerOhneFormel(klammer: string): string {
  const rest = klammer.replace(FORMEL_ALLEIN, '').replace(FORMEL_VORN, '(').replace(FORMEL_HINTEN, '')
  if (rest === klammer) return klammer
  return rest === '' ? SCHAETZ_MARKE : `${rest} ${SCHAETZ_MARKE}`
}

/**
 * Ersetzt „(regionaler Schätzwert, nicht aus dem Angebot)“ durch die Marke für das Abzeichen.
 * Alles andere bleibt stehen, auch weitere Angaben in derselben Klammer:
 * „3,57 % (regionaler Schätzwert; kein Makler genannt)“ → „3,57 % (kein Makler genannt) ⚑“.
 */
export function schaetzwertMarkieren(text: string): string {
  if (NUR_FORMEL.test(text.trim())) return SCHAETZ_MARKE
  let aus = ''
  let klammer = ''
  let tiefe = 0
  for (const zeichen of text) {
    if (zeichen === '(') tiefe += 1
    if (tiefe === 0) {
      aus += zeichen
      continue
    }
    klammer += zeichen
    if (zeichen !== ')') continue
    tiefe -= 1
    if (tiefe === 0) {
      aus += klammerOhneFormel(klammer)
      klammer = ''
    }
  }
  return aus + klammer
}

/**
 * Wo beginnt die Anmerkung? Bei einer Klammer, die den Text abschließt oder nach der nur noch
 * weitere Anmerkungen folgen. Klammern mitten im Satz und in Aufzählungen trennen nicht:
 * „Keller (49 m²), Erdgeschoss, Dachgeschoss“ und „Treppenlift; Terrasse; Garten“ bleiben ganz,
 * ebenso „dB(A)“.
 */
function notizBeginn(text: string): number {
  for (let i = 1; i < text.length; i += 1) {
    if (text[i] === ';') return -1
    if (text[i] !== '(' || !/\s/.test(text[i - 1])) continue
    let tiefe = 0
    let ende = i
    for (; ende < text.length; ende += 1) {
      if (text[ende] === '(') tiefe += 1
      if (text[ende] === ')' && --tiefe === 0) break
    }
    // Steht davor schon ein ganzer Satz, ist es ein Absatz: nicht zerteilen.
    if (/[.!?]\s+[A-ZÄÖÜ]/.test(text.slice(0, i))) return -1
    return /^\s*(?:$|[;(])/.test(text.slice(ende + 1)) ? i : -1
  }
  return -1
}

/** Kurzer Wert vorn, dahinter die vollständige Anmerkung und die Kennzeichnung als Schätzwert. */
export function wertUndNotiz(text = ''): { wert: string; notiz: string; geschaetzt: boolean; rechenweg: boolean } {
  const markiert = schaetzwertMarkieren(text)
  const geschaetzt = markiert.includes(SCHAETZ_MARKE)
  const klar = markiert.replaceAll(SCHAETZ_MARKE, '').replace(/ {2,}/g, ' ').replace(/ ([;,.)])/g, '$1').trim()
  const { wert, zusatz, rechenweg } = wertUndZusatz(klar)
  if (zusatz) return { wert, notiz: zusatz, geschaetzt, rechenweg }
  const ab = notizBeginn(klar)
  if (ab < 0) return { wert: klar, notiz: '', geschaetzt, rechenweg }
  return { wert: klar.slice(0, ab).trim(), notiz: ohneAussenklammer(klar.slice(ab).replace(/^\s*;?\s*/, '')), geschaetzt, rechenweg }
}

/** Für die Kacheln im Deckblatt: wie oben, aber nur die erste, knappe Angabe. Alles Weitere steht in der Objekttabelle. */
export function kachelWert(text = ''): { wert: string; zusatz: string; geschaetzt: boolean } {
  const { wert, notiz, geschaetzt } = wertUndNotiz(text)
  const erste = (notiz.startsWith('(') ? notiz.slice(1) : notiz).split(/[;()]/)[0].trim()
  return { wert, zusatz: erste.length > 70 ? `${erste.slice(0, 68).replace(/\s+\S*$/, '')} …` : erste, geschaetzt }
}
