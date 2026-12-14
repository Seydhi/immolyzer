// Anonyme Zählung ohne Cookies, ohne Kennung und ohne Speicherung auf dem Gerät.
// Übertragen werden nur: Ereignisname, aufgerufener Pfad (ohne Parameter) und die
// Domain, von der jemand kommt. Keine IP-Speicherung, kein Nutzerprofil.
// Beschrieben in der Datenschutzerklärung, Abschnitt "Anonyme Reichweitenzählung".
import { supabase } from './supabase'

export type TrackEvent =
  | 'seite'
  | 'artikel_zum_check'
  | 'check_ergebnis'
  | 'check_zur_analyse'
  | 'formular_gestartet'
  | 'bestellung_unvollstaendig'
  | 'bestellung_geklickt'
  | 'zahlung_zurueck'

const SEEN = new Set<string>()

function refDomain(): string {
  try {
    const h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''
    return h === window.location.hostname.replace(/^www\./, '') ? 'intern' : h.slice(0, 80)
  } catch {
    return ''
  }
}

export function track(name: TrackEvent, path = window.location.pathname): void {
  // Nicht zählen: Prerendering, automatisierte Browser, lokale Entwicklung
  if (!supabase || navigator.webdriver || window.location.hostname !== 'immopruef.de') return
  const key = name + path
  if (SEEN.has(key)) return // jedes Ereignis je Seite nur einmal pro Seitenaufruf
  SEEN.add(key)
  void supabase.rpc('track_event', { p_name: name, p_path: path.slice(0, 120), p_ref: refDomain() }).then(
    () => undefined,
    () => undefined,
  )
}
