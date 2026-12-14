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

/**
 * Trennt den Wert am Anfang vom Zusatz dahinter, damit nur der Wert groß erscheint:
 * „481.476 € (Rate über 20 Jahre)“ → Wert „481.476 €“, Zusatz „Rate über 20 Jahre“.
 * Ohne Zahl am Anfang bleibt der ganze Text der Wert.
 */
export function wertUndZusatz(text = ''): { wert: string; zusatz: string } {
  const teile = text.trim().match(/^((?:ca\.|rund|etwa|~)?\s*[\d.,]+(?:\s*[–-]\s*[\d.,]+)?\s*(?:€|%)(?:\s*[–-]\s*[\d.,]+\s*(?:€|%))?)\s+(.+)$/s)
  if (!teile) return { wert: text, zusatz: '' }
  return { wert: teile[1], zusatz: teile[2].replace(/^\(([^()]+)\)$/, '$1') }
}
