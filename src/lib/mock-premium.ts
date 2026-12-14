import type { PremiumReport } from './types'

// Muster mit erfundenen Objektdaten. Raten, Restschulden, laufende Kosten, Stresstest und
// Vermögensvergleich sind das Ergebnis von recomputeFinances (supabase/functions/analyze):
// Wer Eingaben ändert, muss sie dort neu durchrechnen lassen, sonst widerspricht sich das Muster.
export const MOCK_PREMIUM_REPORT: PremiumReport = {
  reportDatum: '10.12.2026',
  reportNummer: 'IP-2026-12-00847',
  wertermittlung: {
    vergleichswert: {
      wert: '376.000–407.000 €',
      methode: 'Orientierung an 6 vergleichbaren Angeboten im Umkreis von 1 km (Angebotspreise, keine amtlichen Verkaufswerte). Alle Vergleichsangebote in diesem Muster sind erfunden.',
      vergleichsobjekte: [
        { adresse: 'Bergmannstraße, 82 m²', preis: '395.000 €', qm: '4.817 €/m²', abweichung: '-3,4%' },
        { adresse: 'Gneisenaustraße, 71 m²', preis: '368.000 €', qm: '5.183 €/m²', abweichung: '+3,9%' },
        { adresse: 'Yorckstraße, 85 m²', preis: '412.000 €', qm: '4.847 €/m²', abweichung: '-2,8%' },
        { adresse: 'Mehringdamm, 68 m²', preis: '355.000 €', qm: '5.221 €/m²', abweichung: '+4,7%' },
        { adresse: 'Friesenstraße, 76 m²', preis: '378.000 €', qm: '4.974 €/m²', abweichung: '-0,3%' },
        { adresse: 'Zossener Straße, 80 m²', preis: '402.000 €', qm: '5.025 €/m²', abweichung: '+0,8%' },
      ],
      rechenweg: 'Rechenweg: niedrigstes bis höchstes Vergleichsangebot (4.817–5.221 €/m²) × 78 m² Wohnfläche = 376.000–407.000 € (auf 1.000 € gerundet, ohne Zu- oder Abschläge für Ausstattung, Zustand und Mikrolage).',
    },
    sachwert: { bodenwert: '22 m² Grundstücksanteil × 4.200 €/m² = 92.400 €', gebaeudewert: '1.200 €/m² (NHK 2010) × 1,95 (Baupreisindex) × 78 m² = 182.520 €', alterswertminderung: '-67% (Alter 61 von 80 Jahren, nach Ross) = -122.645 €', sachwert: '152.275 € (indikativ — kein Gutachten)' },
    ertragswert: { jahresrohertrag: '14,80 €/m² × 78 m² × 12 = 13.853 €/Jahr', bewirtschaftungskosten: '20% = 2.771 €/Jahr', reinertrag: '11.082 €/Jahr', liegenschaftszins: '3,0% (Beispielwert)', ertragswert: '11.082 € ÷ 3,0% = 369.400 €' },
    fazit: { marktwertSpanne: '365.000–395.000 €', empfohlenerKaufpreis: '375.000 €', einschaetzung: 'Die sechs Vergleichsangebote ergeben rechnerisch 376.000–407.000 €. Wegen Straßenlärm und der anstehenden Arbeiten an Elektrik, Bad und Fenstern ziehen wir rund 3% ab. Der Angebotspreis von 389.000 € liegt damit im oberen Bereich der Marktwertspanne. Ein Kaufpreis um 375.000 € wäre gut vertretbar. Der Sachwert liegt deutlich darunter, das ist bei älteren Wohnungen in Innenstadtlagen normal: Bezahlt wird hier vor allem die Lage.' },
  },
  standortDossier: {
    entfernungen: [
      { ziel: 'U-Bahnhof Mehringdamm (U6/U7)', entfernung: 'ca. 150 m', fahrzeit: 'ca. 2 Min. zu Fuß' },
      { ziel: 'Supermarkt', entfernung: 'ca. 50 m', fahrzeit: 'im Erdgeschoss' },
      { ziel: 'Nächste Hausarztpraxis', entfernung: 'ca. 100 m', fahrzeit: 'ca. 1 Min. zu Fuß' },
      { ziel: 'Nächste Kita', entfernung: 'ca. 200 m', fahrzeit: 'ca. 3 Min. zu Fuß' },
      { ziel: 'Nächste Grundschule', entfernung: 'ca. 500 m', fahrzeit: 'ca. 6 Min. zu Fuß' },
      { ziel: 'Viktoriapark', entfernung: 'ca. 600 m', fahrzeit: 'ca. 8 Min. zu Fuß' },
      { ziel: 'Marheineke Markthalle', entfernung: 'ca. 700 m', fahrzeit: 'ca. 9 Min. zu Fuß' },
      { ziel: 'S-Bahnhof Yorckstraße', entfernung: 'ca. 1,1 km', fahrzeit: 'ca. 14 Min. zu Fuß' },
      { ziel: 'Tempelhofer Feld', entfernung: 'ca. 1,3 km', fahrzeit: 'ca. 16 Min. zu Fuß' },
      { ziel: 'Klinikum Am Urban', entfernung: 'ca. 1,4 km', fahrzeit: 'ca. 18 Min. zu Fuß' },
      { ziel: 'Berlin Hauptbahnhof', entfernung: 'ca. 5 km', fahrzeit: 'ca. 20 Min. (U- und S-Bahn)' },
      { ziel: 'Flughafen BER', entfernung: 'ca. 22 km', fahrzeit: 'ca. 45 Min. (Bahn)' },
    ],
    hochwasserrisiko: { zone: 'Keine Hochwassergefahrenzone (HQ100)', details: 'Das Grundstück liegt nicht in einem durch Flusshochwasser gefährdeten Gebiet. Starkregengefährdung: gering bis mittel. Nächstes Gewässer: Landwehrkanal (ca. 500 m entfernt). Laut Berliner Umweltatlas besteht kein erhöhtes Überflutungsrisiko.', risiko: 'niedrig' },
    laermbelastung: { tags: '65–70 dB(A) an der Straßenseite', nachts: '55–60 dB(A) an der Straßenseite', quelle: 'Schätzung nach Straßentyp (Hauptverkehrsstraße). Amtliche Werte stehen in der Lärmkarte im Geoportal Berlin.', bewertung: 'Zum Vergleich: Für neue oder wesentlich geänderte Straßen gilt im Mischgebiet ein Grenzwert von 64 dB(A) tags und 54 dB(A) nachts. Die Straßenseite liegt darüber, Schlafräume zum Hof (ca. 45 dB tags) sind deutlich besser. Schallschutzfenster der Klasse 4 kosten ca. 3.000–5.000 € und senken den Innenpegel auf unter 35 dB.' },
    radon: { wert: 'Geschätzt <40 kBq/m³ (Niedrigrisikozone)', risiko: 'niedrig' },
    bebauungsplan: { nutzung: 'MI – Mischgebiet (Wohnen und nicht wesentlich störendes Gewerbe)', gfz: '2,0 (Geschossflächenzahl)', grz: '0,6 (Grundflächenzahl)', besonderheiten: 'Milieuschutzgebiet (Erhaltungsverordnung): Größere Modernisierungen und die Umwandlung von Miet- in Eigentumswohnungen brauchen eine Genehmigung (§ 172 BauGB). Ein Vorkaufsrecht der Gemeinde gibt es beim Kauf einer Eigentumswohnung nicht (§ 24 Abs. 2 BauGB).' },
    sozialstruktur: { beschreibung: 'Kreuzberg 61 – gehobenes urbanes Mischgebiet. Stabile Bewohnerstruktur mit Trend zur Aufwertung. Hoher Anteil junger Berufstätiger und Familien. Gute soziale Durchmischung. Aktive Nachbarschaftsinitiative.', milieuschutz: true, vorkaufsrecht: false },
  },
  vermoegensvergleich: {
    jahre: [0, 5, 10, 15, 20, 25, 30],
    vermoegenKauf: ['32.793 €', '112.941 €', '206.798 €', '317.074 €', '447.070 €', '600.814 €', '782.225 €'],
    vermoegenMieteEtf: ['77.800 €', '159.928 €', '262.850 €', '393.002 €', '558.980 €', '772.285 €', '1.045.623 €'],
    breakEvenJahr: null,
    annahmen: 'Annahmen: Wertsteigerung 2 % p.a., Mietsteigerung 2 % p.a., ETF 6 % p.a. nach Kosten, Zins 4,30 % über die gesamte Laufzeit (Standard-Szenario, 20 % EK); nicht umlagefähige Eigentümerkosten 112 €/Monat. Modellrechnung, keine Prognose.',
  },
  vorKaufCheckliste: [
    {
      kategorie: 'Dokumente vom Verkäufer anfordern',
      items: [
        { text: 'Grundbuchauszug (nicht älter als 3 Monate)', wichtigkeit: 'muss', erledigt: false },
        { text: 'Energieausweis (Bedarfsausweis bevorzugt)', wichtigkeit: 'muss', erledigt: false },
        { text: 'Teilungserklärung der WEG', wichtigkeit: 'muss', erledigt: false },
        { text: 'WEG-Protokolle der letzten 3 Jahre', wichtigkeit: 'muss', erledigt: false },
        { text: 'Wirtschaftsplan und Hausgeld-Abrechnung', wichtigkeit: 'muss', erledigt: false },
        { text: 'Höhe der Instandhaltungsrücklage', wichtigkeit: 'muss', erledigt: false },
        { text: 'Grundrisse und Wohnflächenberechnung', wichtigkeit: 'muss', erledigt: false },
        { text: 'Aufstellung durchgeführter Sanierungen', wichtigkeit: 'soll', erledigt: false },
        { text: 'Wartungsprotokolle Heizung/Schornsteinfeger', wichtigkeit: 'soll', erledigt: false },
        { text: 'Baugenehmigungen für Umbauten', wichtigkeit: 'soll', erledigt: false },
      ],
    },
    {
      kategorie: 'Selbst recherchieren',
      items: [
        { text: 'Baulastenverzeichnis beim Bauordnungsamt einsehen', wichtigkeit: 'muss', erledigt: false },
        { text: 'Altlastenkataster-Auskunft beim Umweltamt', wichtigkeit: 'soll', erledigt: false },
        { text: 'Bebauungsplan online prüfen', wichtigkeit: 'muss', erledigt: false },
        { text: 'Milieuschutz: Genehmigungspflicht für geplante Umbauten beim Bezirksamt klären', wichtigkeit: 'muss', erledigt: false },
        { text: 'Geplante Sonderumlagen in der WEG', wichtigkeit: 'muss', erledigt: false },
      ],
    },
    {
      kategorie: 'Bei Besichtigung prüfen',
      items: [
        { text: 'Feuchtigkeit im Keller und an Wänden prüfen', wichtigkeit: 'muss', erledigt: false },
        { text: 'Fenster auf Dichtigkeit und Alter prüfen', wichtigkeit: 'muss', erledigt: false },
        { text: 'Heizungsanlage besichtigen (Alter, Zustand)', wichtigkeit: 'muss', erledigt: false },
        { text: 'Elektroverteilung prüfen (FI-Schutzschalter?)', wichtigkeit: 'soll', erledigt: false },
        { text: 'Wasserdruck testen (Hähne aufdrehen)', wichtigkeit: 'kann', erledigt: false },
        { text: 'Wohnungstür zur Lärm-Einschätzung schließen', wichtigkeit: 'soll', erledigt: false },
        { text: 'Nachbarn freundlich nach WEG-Stimmung fragen', wichtigkeit: 'kann', erledigt: false },
        { text: 'Handy-Empfang in der Wohnung testen', wichtigkeit: 'kann', erledigt: false },
      ],
    },
    {
      kategorie: 'Vor Vertragsunterzeichnung',
      items: [
        { text: 'Finanzierungszusage der Bank einholen', wichtigkeit: 'muss', erledigt: false },
        { text: 'Kaufvertragsentwurf von Anwalt prüfen lassen', wichtigkeit: 'soll', erledigt: false },
        { text: 'Schadstoffprüfung beauftragen (Asbest, Baujahr 1965)', wichtigkeit: 'muss', erledigt: false },
        { text: 'Ggf. Baugutachter für Zustandsbewertung (400–1.500 €)', wichtigkeit: 'soll', erledigt: false },
        { text: 'Notartermin erst nach vollständiger Prüfung aller Unterlagen', wichtigkeit: 'muss', erledigt: false },
      ],
    },
  ],
  steuerlicheAspekte: [
    { aspekt: 'Eigennutzung', details: 'Bei Selbstnutzung keine Abschreibung (AfA) möglich. Kein steuerlicher Vorteil bei der Einkommensteuer.', vorteil: 'Der Verkaufsgewinn ist steuerfrei, wenn Sie durchgehend selbst darin gewohnt haben, oder zumindest im Verkaufsjahr und in den beiden Jahren davor' },
    { aspekt: 'Vermietung – AfA', details: 'Lineare AfA: 2% p.a. auf Gebäudeanteil (Baujahr vor 1925: 2,5%). Gebäudeanteil geschätzt: 60% von 389.000 € = 233.400 €.', vorteil: '4.668 €/Jahr steuerlich absetzbar → bei 42% Steuersatz: ~1.960 €/Jahr Ersparnis' },
    { aspekt: 'Vermietung – Werbungskosten', details: 'Zinsen, Hausverwaltung, Instandhaltung, Fahrtkosten sind als Werbungskosten absetzbar.', vorteil: 'Im ersten Jahr allein rund 15.200 € Zinsen (Standard-Szenario)' },
    { aspekt: 'Spekulationssteuer', details: 'Bei Verkauf innerhalb von 10 Jahren (nicht eigengenutzt): Gewinn ist einkommensteuerpflichtig.', vorteil: 'Vermeidung: mehr als 10 Jahre halten oder im Verkaufsjahr und in den beiden Jahren davor selbst nutzen' },
    { aspekt: 'Grunderwerbsteuer', details: '6,0% in Berlin = 23.340 € – nicht absetzbar bei Eigennutzung. Bei Vermietung: über AfA indirekt berücksichtigt.', vorteil: 'Bei Vermietung gehört der Anteil am Gebäude zur Abschreibungsgrundlage' },
  ],
  gutachterEmpfehlung: { empfohlen: true, grund: 'Aufgrund des Baujahrs 1965 empfehlen wir eine Schadstoffprüfung (Asbest, PAK) sowie eine Kurzbegehung durch einen Bausachverständigen. Das Gebäude fällt in die kritische Baujahresklasse für Asbest. Eine Vor-Ort-Prüfung der Bausubstanz kann versteckte Mängel aufdecken, die aus dem Inserat nicht ersichtlich sind.', geschaetzteKosten: 'Schadstoffprüfung: 300–500 € · Kaufberatung durch Sachverständige: 400–1.500 € · Gesamt: 700–2.000 €' },
  maklerProfil: {
    name: 'Mustermann Immobilien GmbH (fiktives Beispiel)',
    art: 'gewerblich',
    gegruendet: '2008',
    mitarbeiter: '14',
    qualifikation: 'Geprüfte Immobilienkaufleute (IHK), Sachverständige für Immobilienbewertung',
    sitz: 'Musterstraße 12, 10827 Berlin-Schöneberg',
    ansprechpartner: 'Frau Dr. Mustermann',
    bewertungen: [
      { plattform: 'ImmoScout24', score: '4,7/5', anzahl: '142 Bewertungen' },
      { plattform: 'Google', score: '4,6/5', anzahl: '89 Bewertungen' },
      { plattform: 'ProvenExpert', score: '4,8/5', anzahl: '67 Bewertungen' },
    ],
    ranking: 'Etablierter Berliner Makler (Beispieldaten)',
    fazit: 'Etablierter Makler mit 18 Jahren Markterfahrung und konsistent guten Bewertungen über mehrere Plattformen. Keine Hinweise auf intransparente Geschäftspraktiken — die Reaktionszeiten in den Bewertungen werden durchgängig positiv erwähnt. Kontakt direkt über die Ansprechpartnerin empfehlenswert.',
    redFlags: ['Keine Auffälligkeiten — solider gewerblicher Anbieter'],
  },
  mietrendite: { verfuegbar: true, ortsuebliche_kaltmiete: '14,80 €/m² (Beispielwert für Angebotsmieten in Berlin-Kreuzberg)', jahresrohertrag: '14,80 € × 78 m² × 12 = 13.853 €/Jahr', bruttorendite: '3,56 % p.a.', bewirtschaftungskosten: '20 % (2.771 €/Jahr) — nicht umlagefähiges Hausgeld, Mietausfallwagnis und Verwaltung', nettomietertrag: '11.082 €/Jahr', nettorendite: '2,85 % p.a. (vor Steuer)', benchmark: 'Für die Berliner Innenstadt ist eine Bruttorendite um 3,5 % üblich. Wer hier kauft, setzt auf die Lage und den langfristigen Wert, nicht auf hohe laufende Überschüsse.', hinweis: 'Bei Selbstnutzung greift diese Rechnung nicht. Bei einer Vermietung kommen Steuern hinzu: Abschreibung und Kreditzinsen senken die Steuerlast, die Mieteinnahmen erhöhen sie.' },
  finanzierungsDetail: {
    cashflow: [
      { eigenkapitalQuote: '10 %', eigenkapitalBetrag: '38.900 €', darlehen: '395.107 €', zinssatz: '4,9 %', tilgung: '2,0 %', monatlicheRate: '2.272 €', restschuld10Jahre: '293.397 €', gesamtbelastung10Jahre: '272.624 €', bewertung: 'grenzwertig' },
      { eigenkapitalQuote: '20 %', eigenkapitalBetrag: '77.800 €', darlehen: '356.207 €', zinssatz: '4,3 %', tilgung: '2,0 %', monatlicheRate: '1.870 €', restschuld10Jahre: '267.391 €', gesamtbelastung10Jahre: '224.410 €', bewertung: 'tragbar' },
      { eigenkapitalQuote: '30 %', eigenkapitalBetrag: '116.700 €', darlehen: '317.307 €', zinssatz: '4,0 %', tilgung: '2,0 %', monatlicheRate: '1.587 €', restschuld10Jahre: '239.435 €', gesamtbelastung10Jahre: '190.384 €', bewertung: 'tragbar' },
    ],
    empfehlung: 'Mit 20 % Eigenkapital liegt die Rate bei 1.870 € im Monat. Das sind rund 34 % eines Haushaltsnettos von 5.500 € und damit noch tragbar. Mit nur 10 % finanzieren Sie mehr als den Kaufpreis, deshalb verlangt die Bank einen deutlich höheren Zins. Wer 30 % aufbringt, zahlt in 10 Jahren rund 58.000 € weniger Zinsen als mit 10 %. Das ist der größte Hebel in dieser Finanzierung.',
    beispielTilgungsplan: [
      { jahr: 1, restschuld: '348.941 €', bisherZinsen: '15.175 €', bisherTilgung: '7.266 €' },
      { jahr: 5, restschuld: '316.546 €', bisherZinsen: '72.544 €', bisherTilgung: '39.661 €' },
      { jahr: 10, restschuld: '267.391 €', bisherZinsen: '135.595 €', bisherTilgung: '88.816 €' },
      { jahr: 15, restschuld: '206.469 €', bisherZinsen: '186.878 €', bisherTilgung: '149.738 €' },
      { jahr: 20, restschuld: '130.963 €', bisherZinsen: '223.577 €', bisherTilgung: '225.244 €' },
    ],
  },
  marktband: {
    einheit: '€/m²',
    guenstig: { wert: '4.200 €/m²', label: 'Untere 25 % (B-Lagen, sanierungsbedürftig)' },
    durchschnittLow: { wert: '4.800 €/m²', label: 'Mittleres Marktband (untere Hälfte)' },
    durchschnittHigh: { wert: '5.420 €/m²', label: 'Mittleres Marktband (obere Hälfte)' },
    top: { wert: '6.900 €/m²', label: 'Obere 10 % (Top-Lagen, Neubau, saniert)' },
    diesesObjekt: { wert: '4.987 €/m²', positionProzent: 29, einordnung: 'Im unteren Mittelband — leicht unter dem Median für Kreuzberg-61' },
    einschaetzung: 'Das Objekt liegt mit rund 5.000 €/m² etwa 8 % unter dem Stadtteil-Median und damit in der günstigeren Hälfte des Marktbands. Für Kreuzberg ist das ein realistischer Einstiegspreis: kein Schnäppchen, aber auch keine Überzahlung. Einen Aufpreis rechtfertigt das Baujahr 1965 nicht.',
  },
  preistrendHistorisch: {
    einheit: '€/m²',
    zeitreihe: [
      { jahr: '2021', wert: '5.180 €/m²', wertNum: 5180 },
      { jahr: '2022', wert: '5.420 €/m²', wertNum: 5420 },
      { jahr: '2023', wert: '5.310 €/m²', wertNum: 5310 },
      { jahr: '2024', wert: '5.350 €/m²', wertNum: 5350 },
      { jahr: '2025', wert: '5.420 €/m²', wertNum: 5420 },
      { jahr: '2026', wert: '5.420 €/m²', wertNum: 5420 },
    ],
    trend: 'stabil',
    veraenderungProzent: '+4,6 % über 5 Jahre (≈ 0,9 % p.a.)',
    prognoseHinweis: 'Nach dem Rückgang 2023 hat der Stadtteil in diesem Beispiel das Niveau von 2022 wieder erreicht und ist seitdem stabil. Für die nächsten 5 Jahre rechnen wir mit 1–2 % pro Jahr. Das ist eine Schätzung: Wohnraum ist knapp, höhere Zinsen bremsen die Nachfrage.',
  },
  besichtigungsFragenSpezifisch: {
    fragenProThema: [
      {
        thema: '🔥 Heizung & Energie (Baujahr 1965!)',
        fragen: [
          { frage: 'Wie alt ist die aktuelle Gasheizung und wann war die letzte Wartung?', begruendung: 'Gasheizungen halten 15–25 Jahre. Bei Baujahr 1965 wurde die Anlage sehr wahrscheinlich schon einmal erneuert, aber wann? Eine gesetzliche Tauschpflicht gibt es seit Juli 2026 nicht mehr, das Alter bestimmt aber die Restlebensdauer. Ihr Anteil an einer neuen Anlage läge bei 8.000–14.000 €.', prioritaet: 'kritisch', bezugZumObjekt: 'Baujahr 1965 + Gasheizung im Exposé' },
          { frage: 'Liegt ein Bedarfsausweis (nicht nur Verbrauchsausweis) vor?', begruendung: 'Bedarfsausweis ist objektiver — der Verbrauchsausweis hängt stark vom Vorbewohner ab. Bei Effizienzklasse D im Verbrauchsausweis kann der Bedarf bis F sein.', prioritaet: 'wichtig', bezugZumObjekt: 'Klasse D im Exposé' },
          { frage: 'Wann wurde die Fassade zuletzt gedämmt?', begruendung: 'Bei Baujahr 1965 und Klasse D wurde häufig nur das Dach gedämmt, die Fassade nicht. Ihr Anteil an einer Dämmung läge bei rund 5.000–9.000 €.', prioritaet: 'wichtig', bezugZumObjekt: 'Baujahr 1965' },
        ],
      },
      {
        thema: '🏗️ Bausubstanz & Schadstoffe (Asbest-Risikobaujahr!)',
        fragen: [
          { frage: 'Wurde jemals ein Schadstoffgutachten gemacht (Asbest, PAK)?', begruendung: 'Asbest wurde in Deutschland bis 1993 verbaut, etwa in Bodenbelägen, Fliesenkleber oder Fensterkitt. Wird er gefunden, darf nur eine Fachfirma sanieren, und die Renovierung wird deutlich teurer.', prioritaet: 'kritisch', bezugZumObjekt: 'Baujahr 1965 = klassische Asbest-Periode' },
          { frage: 'Gibt es Feuchtigkeitsspuren im Keller oder an Außenwänden?', begruendung: 'Vertikalsperren waren in den 60ern noch primitiv. Aufsteigende Feuchtigkeit ist die häufigste versteckte Mangel-Ursache.', prioritaet: 'kritisch', bezugZumObjekt: 'Baujahr 1965' },
          { frage: 'Wann wurden die Fenster zuletzt erneuert? Kunststoff oder noch Holz?', begruendung: 'Originalfenster von 1965 lassen viel Wärme durch. Kunststofffenster aus den 1990er Jahren halten meist noch 5–10 Jahre. Ein Austausch kostet hier 8.000–12.000 €. Fenster gehören rechtlich meist der Gemeinschaft: Wer zahlt, steht in der Teilungserklärung.', prioritaet: 'wichtig', bezugZumObjekt: 'Baujahr 1965 + Klasse D' },
        ],
      },
      {
        thema: '📋 WEG & laufende Kosten',
        fragen: [
          { frage: 'Höhe der aktuellen Instandhaltungsrücklage und Plan für die nächsten 5 Jahre?', begruendung: 'Bei einem Gebäude von 1965 stehen mittelfristig große Sanierungen an. Eine niedrige Rücklage = Sonderumlagen.', prioritaet: 'kritisch', bezugZumObjekt: 'Älteres Gebäude, ETW' },
          { frage: 'Sind in den letzten 3 WEG-Versammlungen Sonderumlagen beschlossen worden?', begruendung: 'Wird eine beschlossene Umlage erst nach dem Eigentumswechsel fällig, zahlen Sie sie, auch wenn die Versammlung vor Ihrem Kauf war.', prioritaet: 'kritisch', bezugZumObjekt: 'ETW-Spezifika' },
          { frage: 'Gilt für das Gebäude die Milieuschutzverordnung?', begruendung: 'In weiten Teilen Kreuzbergs gilt eine Erhaltungsverordnung. Dann brauchen größere Modernisierungen eine Genehmigung des Bezirks. Ein Vorkaufsrecht der Gemeinde gibt es beim Kauf einer Eigentumswohnung nicht.', prioritaet: 'wichtig', bezugZumObjekt: 'Lage Kreuzberg-61' },
        ],
      },
    ],
  },
  staerkenSchwaechenNarrativ: {
    staerken: [
      { punkt: 'Preis liegt 8 % unter dem Stadtteil-Median', begruendung: 'Bei stabiler Marktentwicklung in Kreuzberg ist das ein realistischer Einstiegspreis und keine Überzahlung. Ein Kaufpreis um 375.000 € ist erreichbar.', einfluss: 'hoch' },
      { punkt: 'Lage Kreuzberg-61: hohe Wertstabilität', begruendung: 'Innenstadtlage mit U6 und U7, Viktoriapark in ca. 8 Minuten, gemischtes Quartier. Solche Lagen bleiben auch in schwächeren Marktphasen gefragt.', einfluss: 'hoch' },
      { punkt: 'Energieklasse D — keine gesetzliche Sofortpflicht', begruendung: 'Die funktionierende Heizung darf weiterlaufen; eine gesetzliche Austauschpflicht gibt es seit Juli 2026 nicht mehr. Sie haben 5–10 Jahre Zeit zur energetischen Sanierung — das ist planbar.', einfluss: 'mittel' },
      { punkt: 'Etablierter Makler mit 18 Jahren Erfahrung', begruendung: 'Der erfundene Beispiel-Makler hat knapp 300 Bewertungen mit einem Schnitt von 4,7. Das ersetzt keine eigene Prüfung, ist aber ein gutes Zeichen.', einfluss: 'mittel' },
    ],
    schwaechen: [
      { punkt: 'Baujahr 1965 — kritische Asbest-Periode', begruendung: 'Bodenbeläge, Fliesenkleber und Fensterkitt aus diesen Jahren können Asbest enthalten. Dann darf nur eine Fachfirma sanieren, das kann eine Renovierung um 30–50 % verteuern.', einfluss: 'hoch' },
      { punkt: 'Mietrendite mit 2,85 % netto unterdurchschnittlich', begruendung: 'Berliner Innenstadtlagen werden primär aus Wertsteigerungserwartung gekauft, nicht aus Cashflow. Wer das Objekt zur reinen Vermietung sucht, findet bessere Renditen in B-Städten.', einfluss: 'mittel' },
      { punkt: 'Milieuschutz: Umbauten brauchen eine Genehmigung', begruendung: 'Grundriss ändern, Balkon anbauen oder hochwertig modernisieren: Das muss der Bezirk genehmigen (§ 172 BauGB). Ein Vorkaufsrecht der Gemeinde gibt es beim Kauf einer Eigentumswohnung dagegen nicht.', einfluss: 'mittel' },
      { punkt: 'Kein Stellplatz im Exposé', begruendung: 'In Kreuzberg sind Parkplätze knapp. Das kann den Wiederverkauf erschweren, vor allem bei Familien.', einfluss: 'niedrig' },
    ],
    empfehlung: 'Solides Objekt mit klarem Profil: Sie kaufen Lage und Wertstabilität, keinen laufenden Überschuss. Mein Rat: 1) Schadstoffprüfung vor dem Notartermin beauftragen, 2) auf 375.000 € verhandeln (–3,6 %), 3) WEG-Protokolle und Rücklage prüfen, bevor Sie unterschreiben. Bei diesem Preis und ohne Schadstoffbefund ist die Wohnung für 10 und mehr Jahre Eigennutzung gut vertretbar.',
  },
}
