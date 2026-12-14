import type { AnalysisResult } from './types'

// Muster mit erfundenen Objektdaten. Raten, Restschulden, laufende Kosten, Stresstest und
// Vermögensvergleich sind das Ergebnis von recomputeFinances (supabase/functions/analyze):
// Wer Eingaben ändert, muss sie dort neu durchrechnen lassen, sonst widerspricht sich das Muster.
export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  objektdaten: [
    { merkmal: 'Adresse', wert: 'Mehringdamm, 10961 Berlin (Beispielobjekt)' },
    { merkmal: 'Immobilientyp', wert: 'Eigentumswohnung' },
    { merkmal: 'Kaufpreis', wert: '389.000 €' },
    { merkmal: 'Wohnfläche', wert: '78 m²' },
    { merkmal: 'Grundstücksfläche', wert: 'Gemeinschaftseigentum' },
    { merkmal: 'Zimmer', wert: '3' },
    { merkmal: 'Baujahr', wert: '1965' },
    { merkmal: 'Zustand', wert: 'Gepflegt, teilmodernisiert' },
    { merkmal: 'Heizung', wert: 'Zentralheizung (Gas)' },
    { merkmal: 'Energieeffizienzklasse', wert: 'D (128 kWh/m²a)' },
    { merkmal: 'Stellplatz', wert: 'Kein Stellplatz' },
    { merkmal: 'Keller', wert: 'Ja, ca. 5 m²' },
    { merkmal: 'Hausgeld', wert: '320 €/Monat' },
    { merkmal: 'Maklerprovision', wert: '3,57% inkl. MwSt.' },
  ],
  zusammenfassung: 'Solide 3-Zimmer-Wohnung in sehr guter Kreuzberger Lage. Der Quadratmeterpreis von 4.987 € liegt 8% unter dem Stadtteil-Durchschnitt. Mit Nebenkosten und den zuerst fälligen Arbeiten an Elektrik und Bad liegt die Gesamtinvestition bei rund 462.000 €. Mittelfristig kommen neue Fenster und Ihr Anteil an einer neuen Heizung hinzu, zusammen rund 16.000–26.000 € vor Förderung. Der Angebotspreis ist angemessen, ein Kaufpreis um 375.000 € ist ein realistisches Verhandlungsziel.',
  scores: { gesamtbewertung: 6.9, lage: 8.5, preis_leistung: 6.8, zustand: 6.5, energie: 4.5, finanzierung: 7 },
  preisbewertung: { preisProQm: '4.987 €/m²', regionalerDurchschnitt: '5.420 €/m²', abweichung: '-8,0%', ampel: 'guenstig', kaufpreismieteVerhaeltnis: '28,1', kaufpreismieteEinschaetzung: 'Üblich für Berliner Innenstadtlagen – günstig wären Werte unter 25', bodenrichtwert: '4.200 €/m² Grundstück (Beispielwert, amtlich in BORIS Berlin)', preisentwicklung5Jahre: '+4,6% (2021–2026)', preisprognose5Jahre: '+5–10% (Schätzung: 1–2% pro Jahr)' },
  gesamtkosten: {
    kaufpreis: '389.000 €',
    kaufnebenkosten: {
      grunderwerbsteuer: { satz: '6,0% (Berlin)', betrag: '23.340 €' },
      notar: { satz: '1,5%', betrag: '5.835 €' },
      grundbuch: { satz: '0,5%', betrag: '1.945 €' },
      makler: { satz: '3,57%', betrag: '13.887 €' },
      gesamt: '45.007 €',
    },
    geschaetzteSanierung: '28.000 €',
    gesamtinvestition: '462.007 €',
    laufendeKosten: [
      { position: 'Hausgeld', betragMonat: '320 €', betragJahr: '3.840 €' },
      { position: 'davon Heizung und Warmwasser (im Hausgeld enthalten)', betragMonat: '83 €', betragJahr: '998 €' },
      { position: 'davon Instandhaltungsrücklage (im Hausgeld enthalten)', betragMonat: '78 €', betragJahr: '936 €' },
      { position: 'davon Verwaltung (im Hausgeld enthalten)', betragMonat: '30 €', betragJahr: '360 €' },
      { position: 'Grundsteuer', betragMonat: '25 €', betragJahr: '300 €' },
      { position: 'Haushaltsstrom', betragMonat: '55 €', betragJahr: '660 €' },
      { position: 'Hausratversicherung', betragMonat: '10 €', betragJahr: '120 €' },
    ],
    laufendeKostenGesamt: { monat: '410 €', jahr: '4.920 €', hinweis: 'Summe ohne 3 Aufschlüsselungs-Positionen, die bereits im Hausgeld enthalten sind (keine Doppelzählung).' },
  },
  energieanalyse: {
    effizienzklasse: 'D',
    endenergiebedarf: '128 kWh/m²a',
    heizkostenJahr: 'ca. 1.000 € (im Hausgeld enthalten)',
    heizungstyp: 'Zentralheizung (Gas)',
    heizungsalter: 'ca. 15 Jahre (geschätzt)',
    gegPflicht: { besteht: false, details: 'Für die Heizung besteht keine Austauschpflicht. Seit dem 29. Juli 2026 (Gebäudemodernisierungsgesetz) darf die Gasheizung weiterlaufen.' },
    sanierungsoptionen: [
      { massnahme: 'Neue Heizung der Gemeinschaft (Wärmepumpe)', kosten: 'Anteil ca. 8.000–14.000 €', ersparnis: 'ca. 30–40% Heizkosten', foerderung: 'KfW-Zuschuss 458: 30% Grundförderung, Selbstnutzer können Boni beantragen (höchstens 70%)' },
      { massnahme: 'Fenster mit Dreifachverglasung', kosten: '8.000–12.000 €', ersparnis: 'ca. 10–15% Heizkosten', foerderung: '15% BAFA-Zuschuss + 5% iSFP-Bonus' },
      { massnahme: 'Fassadendämmung (Gemeinschaft)', kosten: 'Anteil ca. 5.000–9.000 €', ersparnis: 'ca. 20–25% Heizkosten', foerderung: '15% BAFA-Zuschuss + 5% iSFP-Bonus' },
      { massnahme: 'Kellerdeckendämmung (Gemeinschaft)', kosten: 'Anteil ca. 500–1.000 €', ersparnis: 'ca. 5% Heizkosten', foerderung: '15% BAFA-Zuschuss' },
    ],
    foerdermittelGesamt: 'Heizung, Fassade und Kellerdecke gehören der Gemeinschaft: Den Zuschuss beantragt die WEG, Ihr Anteil richtet sich nach dem Miteigentumsanteil.',
  },
  modernisierung: {
    sanierungsstauGesamt: '38.000–63.000 €',
    items: [
      { bauteil: 'Heizungsanlage (Gemeinschaft)', geschaetztesAlter: '~15 Jahre', lebensdauer: '15–25 Jahre', zustand: 'mittel', geschaetzteKosten: 'Anteil ca. 8.000–14.000 €', faelligIn: '0–10 Jahre' },
      { bauteil: 'Fenster', geschaetztesAlter: '~25 Jahre', lebensdauer: '25–40 Jahre', zustand: 'mittel', geschaetzteKosten: '8.000–12.000 €', faelligIn: '0–15 Jahre' },
      { bauteil: 'Elektroinstallation', geschaetztesAlter: '~30 Jahre', lebensdauer: '30–40 Jahre', zustand: 'mittel', geschaetzteKosten: '5.000–8.000 €', faelligIn: '0–10 Jahre' },
      { bauteil: 'Badezimmer', geschaetztesAlter: '~20 Jahre', lebensdauer: '20–30 Jahre', zustand: 'mittel', geschaetzteKosten: '12.000–20.000 €', faelligIn: '0–10 Jahre' },
      { bauteil: 'Dach (Gemeinschaft)', geschaetztesAlter: '~30 Jahre', lebensdauer: '40–60 Jahre', zustand: 'gut', geschaetzteKosten: 'Anteil ca. 3.000–5.000 €', faelligIn: '10–30 Jahre' },
      { bauteil: 'Fassade (Gemeinschaft)', geschaetztesAlter: '~20 Jahre', lebensdauer: '30–50 Jahre', zustand: 'gut', geschaetzteKosten: 'Anteil ca. 2.000–4.000 €', faelligIn: '10–30 Jahre' },
    ],
    timeline: [
      { zeitraum: 'Sofort (0–2 Jahre)', massnahmen: 'Elektrik prüfen und erneuern, Bad sanieren', kosten: '17.000–28.000 €' },
      { zeitraum: 'Mittelfristig (3–7 Jahre)', massnahmen: 'Fenster tauschen, Anteil an neuer Heizung', kosten: '16.000–26.000 €' },
      { zeitraum: 'Langfristig (8–15 Jahre)', massnahmen: 'Dach & Fassade (Gemeinschaftsanteil)', kosten: '5.000–9.000 €' },
    ],
  },
  standortanalyse: {
    gesamtScore: 8.5,
    kategorien: [
      { kategorie: 'ÖPNV-Anbindung', bewertung: 'Sehr gut', score: 9.5, details: 'U6/U7 Mehringdamm in ca. 2 Min., zahlreiche Buslinien, S-Bahn Yorckstraße ca. 14 Min. zu Fuß' },
      { kategorie: 'Schulen & Kitas', bewertung: 'Gut', score: 7.5, details: 'Mehrere Grundschulen und Kitas im Umkreis von 1 km' },
      { kategorie: 'Einkauf & Nahversorgung', bewertung: 'Sehr gut', score: 9, details: 'Supermarkt im Erdgeschoss, Marheineke Markthalle ca. 9 Min. zu Fuß, Bio-Supermärkte in der Nähe' },
      { kategorie: 'Ärzte & Gesundheit', bewertung: 'Sehr gut', score: 9, details: 'Mehrere Praxen und Apotheken in der Nähe, Klinikum Am Urban ca. 1,4 km entfernt' },
      { kategorie: 'Freizeit & Kultur', bewertung: 'Sehr gut', score: 9.5, details: 'Viktoriapark, Bergmannstraße, Tempelhof, Kinos, Theater' },
      { kategorie: 'Lärmbelastung', bewertung: 'Mäßig', score: 5.5, details: 'Mehringdamm ist Hauptverkehrsstraße (65–70 dB tagsüber), Hinterhof deutlich ruhiger (~45 dB)' },
      { kategorie: 'Sicherheit', bewertung: 'Gut', score: 7, details: 'Kreuzberg 61 ist ruhiger als Kreuzberg 36, durchschnittliche Kriminalitätsbelastung' },
      { kategorie: 'Entwicklungsperspektive', bewertung: 'Sehr gut', score: 9, details: 'Anhaltende Aufwertung, steigende Nachfrage, Quartiersentwicklung Gleisdreieck' },
    ],
    demografie: { bevoelkerungsentwicklung: '+5,2% in den letzten 5 Jahren (Beispielwert)', trend: 'wachsend', altersstruktur: 'Jung & urban – Medianalter 35 Jahre, hoher Anteil 25–45', kaufkraftindex: '98,2 (Beispielwert, leicht unter Bundesdurchschnitt)' },
    wirtschaft: {
      arbeitslosenquote: '8,1% (Beispielwert)',
      topArbeitgeber: ['Charité', 'Deutsche Bahn', 'Zalando', 'Delivery Hero', 'Siemens'],
      branchenstruktur: 'Starker Dienstleistungs- und Tech-Sektor, wachsende Startup-Szene',
    },
    infrastruktur: { breitband: '1.000 Mbit/s verfügbar', breitbandTyp: 'Glasfaser (FTTH)', mobilfunk: '5G verfügbar (alle Netzbetreiber)' },
  },
  risikobewertung: {
    gesamtrisiko: 'mittel',
    items: [
      { kategorie: 'Hochwasser', risiko: 'niedrig', details: 'Keine Hochwassergefahrenzone laut Berliner Umweltatlas. Starkregengefährdung gering.', handlungsempfehlung: 'Kein Handlungsbedarf.' },
      { kategorie: 'Lärmbelastung', risiko: 'mittel', details: 'Mehringdamm: 65–70 dB tagsüber (Hauptverkehrsstraße). Zum Vergleich: Für neue Straßen gilt im Mischgebiet ein Grenzwert von 64 dB.', handlungsempfehlung: 'Hinterhof-Ausrichtung der Wohnräume prüfen. Schallschutzfenster erwägen.' },
      { kategorie: 'Schadstoffe (Baujahr 1965)', risiko: 'mittel', details: 'Asbest in Bodenbelägen, Fliesenkleber oder Rohrisolierungen möglich. PAK in alten Parkettklebern.', handlungsempfehlung: 'Schadstoffprüfung vor dem Kauf empfohlen (ca. 300–500 €).' },
      { kategorie: 'Radon', risiko: 'niedrig', details: 'Berlin liegt in einer Radon-Niedrigrisikozone (<40 kBq/m³).', handlungsempfehlung: 'Kein Handlungsbedarf.' },
      { kategorie: 'Heizung / Erneuerung', risiko: 'mittel', details: 'Gasheizung ca. 15 Jahre alt: keine gesetzliche Tauschpflicht, Erneuerung aber mittelfristig wahrscheinlich. Ihr Anteil: ca. 8.000–14.000 €.', handlungsempfehlung: 'Fördermittel (BEG) einplanen. WEG-Beschlüsse zur Heizung prüfen.' },
      { kategorie: 'Instandhaltungsrücklage WEG', risiko: 'mittel', details: 'Höhe der Rücklage unbekannt. Bei niedrigem Stand drohen Sonderumlagen.', handlungsempfehlung: 'WEG-Protokolle der letzten 3 Jahre und Rücklagen-Stand anfordern.' },
      { kategorie: 'Milieuschutz', risiko: 'niedrig', details: 'Das Haus liegt in einem Erhaltungsgebiet: Größere Modernisierungen muss der Bezirk genehmigen (§ 172 BauGB). Ein Vorkaufsrecht der Gemeinde gibt es beim Kauf einer Eigentumswohnung nicht (§ 24 Abs. 2 BauGB).', handlungsempfehlung: 'Geplante Umbauten vorab beim Bezirksamt anfragen.' },
    ],
    redFlags: [
      'Baujahr 1965: Asbest ist möglich, vor jeder Renovierung prüfen lassen',
      'Kein Stellplatz: In Kreuzberg sind Parkplätze knapp, das kann den Wiederverkauf erschweren',
      'Hausgeld von 320 €/Monat – prüfen, ob die Instandhaltungsrücklage ausreicht',
      'Energieklasse D: keine gesetzliche Sofortpflicht, aber höhere Heizkosten als in sanierten Häusern',
    ],
  },
  finanzierung: {
    szenarien: [
      { name: 'Konservativ (30% EK)', eigenkapital: '116.700 €', darlehenssumme: '317.307 €', zinssatz: '4,0%', tilgung: '2,0%', monatlicheRate: '1.587 €', restschuld10Jahre: '239.435 €', gesamtlaufzeit: '~28 Jahre' },
      { name: 'Standard (20% EK)', eigenkapital: '77.800 €', darlehenssumme: '356.207 €', zinssatz: '4,3%', tilgung: '2,0%', monatlicheRate: '1.870 €', restschuld10Jahre: '267.391 €', gesamtlaufzeit: '~27 Jahre' },
      { name: 'Minimal (10% EK)', eigenkapital: '38.900 €', darlehenssumme: '395.107 €', zinssatz: '4,9%', tilgung: '2,0%', monatlicheRate: '2.272 €', restschuld10Jahre: '293.397 €', gesamtlaufzeit: '~25 Jahre' },
    ],
    empfohleneEigenkapitalquote: 'Mindestens 20% des Kaufpreises (77.800 €) – mit 30% sinkt die Rate um rund 280 € im Monat',
    kaufenVsMieten: { mpiMieteMonat: '1.154 €', kostenMiete20Jahre: '336.470 € (Kaltmiete über 20 Jahre, 2 % p.a. steigend)', kostenKauf20Jahre: '481.476 € (Rate + Eigentümerkosten über 20 Jahre)', vorteil: 'mieten', differenz: 'Vermögen nach 20 Jahren im Modell: Kauf 447.070 € vs. Miete + ETF 558.980 € — rechnerisch 111.910 € zugunsten der Miete. Annahmen: Wertsteigerung 2 % p.a., Mietsteigerung 2 % p.a., ETF 6 % p.a. nach Kosten, Zins 4,30 % über die gesamte Laufzeit (Standard-Szenario, 20 % EK); nicht umlagefähige Eigentümerkosten 112 €/Monat. Modellrechnung, keine Prognose.' },
    stresstest: [
      { szenario: 'Zinserhöhung auf 5,5% bei Anschlussfinanzierung nach 10 Jahren', monatlicheRate: '2.039 € (heute 1.870 €)', bewertung: 'grenzwertig', erlaeuterung: 'Anschlussfinanzierung nach 10 Jahren: Restschuld 267.391 €, Anschlusszins 5,5 %, Restlaufzeit unverändert rund 17 Jahre → 169 € mehr pro Monat (+9 %).', belastungsquote: '37 % des Haushaltsnettos (5.500 €)' },
      { szenario: 'Sonderumlage der WEG in Höhe von 15.000 € (z. B. neue Heizung)', monatlicheRate: '1.870 € laufend + einmalig 15.000 €', bewertung: 'tragbar', erlaeuterung: 'Einmalbelastung in Höhe von rund 8 Monatsraten; die laufende Rate ändert sich nicht. Entscheidend ist, ob Rücklagen dafür vorhanden sind.', belastungsquote: '34 % des Haushaltsnettos (5.500 €)' },
      { szenario: 'Einkommensverlust von 30% im Haushalt', monatlicheRate: '1.870 € (unverändert)', bewertung: 'kritisch', erlaeuterung: 'Die Rate bleibt gleich; bei 30 % weniger Einkommen steigt ihr Anteil am Haushaltseinkommen um rund 43 %.', belastungsquote: '49 % des Haushaltsnettos (3.850 €)' },
    ],
  },
  verhandlungstipps: [
    'Zielpreis 375.000 €, Einstiegsgebot 365.000 €: Der Quadratmeterpreis liegt schon 8% unter dem Stadtteil-Durchschnitt, der Zielpreis noch einmal 3,6% unter dem Angebot. Das ist realistisch, denn die bezahlten Preise lagen in Berlin Ende 2025 im Schnitt 5,5% unter den Angebotspreisen.',
    'Argumentieren Sie mit dem Sanierungsbedarf: Elektrik, Fenster und der Anteil an einer neuen Heizung kosten in den nächsten 10 Jahren rund 21.000–34.000 €. Das stützt den Zielpreis von 375.000 €.',
    'Fragen Sie nach der Höhe der Instandhaltungsrücklage. Bei einem Haus von 1965 sollten rund 50–100 € je m² angespart sein, für 78 m² also 3.900–7.800 €. Liegt der Stand deutlich darunter, ist das ein starkes Verhandlungsargument.',
    'Die Energieeffizienzklasse D und der absehbare Heizungstausch sind weitere Kostenargumente.',
    'Erkundigen Sie sich nach den WEG-Protokollen der letzten 3 Jahre – geplante Sonderumlagen oder Streitigkeiten offenbaren Risiken.',
    'Bieten Sie eine schnelle, unkomplizierte Abwicklung an – das ist für viele Verkäufer wertvoller als ein höherer Preis.',
    'Das Haus liegt im Milieuschutzgebiet: Größere Modernisierungen muss der Bezirk genehmigen. Fragen Sie, welche Umbauten zuletzt genehmigt oder abgelehnt wurden. Ein Vorkaufsrecht der Gemeinde gibt es beim Kauf einer Eigentumswohnung nicht.',
  ],
  makleranschreiben: `Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihr Angebot der 3-Zimmer-Eigentumswohnung am Mehringdamm in 10961 Berlin gesehen. Die zentrale Lage in Kreuzberg sowie der Grundriss entsprechen genau meinen Vorstellungen, und ich möchte mich hiermit als ernsthafter Kaufinteressent bei Ihnen melden.

Zu meiner Person: Ich bin beruflich in Berlin tätig und suche eine Eigentumswohnung zur Selbstnutzung. Die Finanzierung ist mit meiner Bank vorbesprochen, sodass ich zügig entscheiden kann.

Um die Immobilie besser einschätzen zu können, würde ich mich über Antworten auf folgende Fragen freuen:

• Warum wird die Wohnung verkauft, und ist sie frei oder vermietet?
• Wann wurden zuletzt größere Renovierungs- oder Modernisierungsmaßnahmen durchgeführt?
• Wie hoch ist die aktuelle Instandhaltungsrücklage der WEG?
• Sind Sonderumlagen geplant oder in den letzten 3 Jahren beschlossen worden?
• Liegt ein aktueller Energieausweis (Bedarfsausweis) vor?
• Wie hoch sind die monatlichen Nebenkosten bzw. das Hausgeld?
• Besteht grundsätzlich Verhandlungsbereitschaft beim Kaufpreis?
• Ab wann wäre ein Einzug möglich?

Ich würde die Wohnung sehr gerne im Rahmen eines Besichtigungstermins persönlich in Augenschein nehmen. Bitte teilen Sie mir mögliche Termine mit – ich bin zeitlich flexibel.

Vielen Dank im Voraus für Ihre Rückmeldung.

Mit freundlichen Grüßen`,
  marktdaten: [
    { kennzahl: 'Angebotspreis pro m²', wert: '4.987 €/m²', einschaetzung: 'gut' },
    { kennzahl: 'Regionaler Marktdurchschnitt', wert: '5.420 €/m²', einschaetzung: 'mittel' },
    { kennzahl: 'Preisabweichung vom Markt', wert: '-8,0%', einschaetzung: 'gut' },
    { kennzahl: 'Angebotsmiete (kalt)', wert: '14,80 €/m² (Beispielwert)', einschaetzung: 'mittel' },
    { kennzahl: 'Mietrendite brutto (geschätzt)', wert: '3,6%', einschaetzung: 'mittel' },
    { kennzahl: 'Wertsteigerung 5 Jahre', wert: '+4,6%', einschaetzung: 'mittel' },
    { kennzahl: 'Bodenrichtwert', wert: '4.200 €/m² (Beispielwert)', einschaetzung: 'gut' },
    { kennzahl: 'Bauzinsen, 10 Jahre fest (Dezember 2026)', wert: 'ca. 4,0–4,3%', einschaetzung: 'mittel' },
    { kennzahl: 'Grunderwerbsteuer', wert: '6,0% (Berlin)', einschaetzung: 'mittel' },
  ],
  risiken: [
    'Baujahr 1965: Asbest ist möglich, vor jeder Renovierung prüfen lassen.',
    'Energieeffizienzklasse D: Fenster und Heizungsanteil kosten mittelfristig rund 16.000–26.000 €.',
    'Kein Stellplatz: In Kreuzberg sind Parkplätze knapp, das kann den Wiederverkauf erschweren.',
    'Heizung: Erneuerung der Gasheizung mittelfristig einplanen (keine gesetzliche Tauschpflicht).',
    'Hausgeld 320 €/Monat – Höhe der Instandhaltungsrücklage prüfen.',
    'Milieuschutzgebiet: Größere Modernisierungen muss der Bezirk genehmigen.',
  ],
  quellen: [
    { titel: 'Immobilienpreise Berlin-Kreuzberg — immowelt 2026', url: 'https://www.immowelt.de/immobilienpreise/berlin-kreuzberg', kategorie: 'Preisdaten' },
    { titel: 'Bodenrichtwert Berlin — BORIS Berlin', url: 'https://fbinter.stadt-berlin.de/boris/', kategorie: 'Preisdaten' },
    { titel: 'Mietspiegel Berlin', url: 'https://www.berlin.de/sen/wohnen/service/mietspiegel/', kategorie: 'Preisdaten' },
    { titel: 'Energieausweis und energetische Pflichten 2026 — dena', url: 'https://www.dena.de', kategorie: 'Energie' },
    { titel: 'Berliner Umweltatlas — Lärmkarte / Hochwasser', url: 'https://www.berlin.de/umweltatlas/', kategorie: 'Lage' },
    { titel: 'BBSR — Demografieprofile Berlin-Kreuzberg', url: 'https://www.bbsr.bund.de', kategorie: 'Lage' },
  ],
}
