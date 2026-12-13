export default function EnergieausweisExpose() {
  return (
    <>
      <p>
        Im Exposé stehen Energiekennwerte — Effizienzklasse, Endenergiebedarf, Heizungstyp. Doch was sagen diese Zahlen tatsächlich aus? Viele Käufer überfliegen die Angaben, ohne zu wissen, welche Folgekosten sich dahinter verbergen. Dabei kann die Differenz zwischen Klasse A und Klasse F über 20 Jahre gerechnet einen fünfstelligen Betrag ausmachen.
      </p>
      <p>
        In diesem Ratgeber erklären wir, wie Sie die Energiewerte im Exposé richtig einordnen, wo typische Missverständnisse liegen und wann schlechte Kennzahlen ein echtes Warnsignal sind. Wer eine schlechte Energieklasse sieht, sollte parallel <a href="/blog/sanierungsbedarf-erkennen">Sanierungsbedarf erkennen</a> lesen.
      </p>

      <h2>Pflichtangaben: Was im Exposé stehen muss</h2>
      <p>
        Gibt es zum Zeitpunkt der Anzeige schon einen Energieausweis, müssen diese fünf Angaben im Inserat stehen (<a href="https://www.gesetze-im-internet.de/geg/__87.html" target="_blank" rel="noopener noreferrer">§ 87 GModG</a>, früher GEG):
      </p>
      <ul>
        <li><strong>Art des Energieausweises</strong> (Verbrauchsausweis oder Bedarfsausweis)</li>
        <li><strong>Endenergiebedarf oder -verbrauch</strong> in kWh/m²a</li>
        <li><strong>Energieeffizienzklasse</strong> (A+ bis H)</li>
        <li><strong>Wesentlicher Energieträger</strong> (Gas, Öl, Fernwärme, Wärmepumpe etc.)</li>
        <li><strong>Baujahr des Gebäudes</strong></li>
      </ul>
      <p>
        Fehlen die Angaben, gibt es zwei mögliche Gründe. Entweder liegt noch kein Energieausweis vor, dann darf die Anzeige ohne diese Werte erscheinen. Oder es gibt einen Ausweis und der Anbieter nennt die Werte trotzdem nicht, dann ist das eine Ordnungswidrigkeit. Fragen Sie in beiden Fällen nach: Spätestens bei der Besichtigung muss Ihnen der Ausweis vorgelegt werden (<a href="https://www.gesetze-im-internet.de/geg/__80.html" target="_blank" rel="noopener noreferrer">§ 80 Absatz 4 GModG</a>).
      </p>

      <h2>Verbrauchsausweis vs. Bedarfsausweis</h2>
      <p>
        Dieser Unterschied wird häufig missverstanden — dabei ist er entscheidend für die Aussagekraft der Werte.
      </p>
      <table>
        <thead>
          <tr><th></th><th>Verbrauchsausweis</th><th>Bedarfsausweis</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Grundlage</strong></td><td>Tatsächlicher Energieverbrauch der letzten 3 Jahre</td><td>Rechnerischer Bedarf basierend auf Gebäudehülle und Technik</td></tr>
          <tr><td><strong>Abhängig von</strong></td><td>Heizverhalten der Bewohner</td><td>Bauphysikalischen Eigenschaften</td></tr>
          <tr><td><strong>Problem</strong></td><td>Sparsame Vormieter = gute Werte trotz schlechter Dämmung</td><td>Kann theoretisch besser sein als der reale Verbrauch</td></tr>
          <tr><td><strong>Aussagekraft</strong></td><td>Eingeschränkt</td><td>Höher — vergleichbar zwischen Objekten</td></tr>
          <tr><td><strong>Vorschrift</strong></td><td>Frei wählbar bei mind. 5 Wohneinheiten oder Bauantrag ab 01.11.1977 (bzw. entsprechend saniert)</td><td>Pflicht nur bei unter 5 Wohneinheiten und Bauantrag vor dem 01.11.1977 — sonst ebenfalls frei wählbar</td></tr>
          <tr><td><strong>Kosten</strong></td><td>ca. 50–100 €</td><td>ca. 300–500 €</td></tr>
        </tbody>
      </table>
      <p>
        <strong>Praxis-Tipp:</strong> Wenn im Exposé ein Verbrauchsausweis angegeben ist, sollten Sie die Werte mit Vorsicht interpretieren. Ein Endenergieverbrauch von 80 kWh/m²a kann bedeuten, dass die Vorbewohner wenig geheizt haben — nicht, dass das Gebäude gut gedämmt ist. Fragen Sie nach, ob auch ein Bedarfsausweis vorliegt.
      </p>

      <h2>Was die Effizienzklassen bedeuten</h2>
      <p>
        Die Klassen A+ bis H geben einen schnellen Überblick über die energetische Qualität:
      </p>
      <table>
        <thead>
          <tr><th>Klasse</th><th>kWh/m²a</th><th>Einordnung</th><th>Typisches Gebäude</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>A+</strong></td><td>unter 30</td><td>Passivhaus-Niveau</td><td>Neubau KfW 40</td></tr>
          <tr><td><strong>A</strong></td><td>30–50</td><td>Sehr gut</td><td>Neubau ab 2016</td></tr>
          <tr><td><strong>B</strong></td><td>50–75</td><td>Gut</td><td>Gut sanierter Altbau, Neubau bis 2016</td></tr>
          <tr><td><strong>C</strong></td><td>75–100</td><td>Durchschnitt</td><td>Sanierter Bestand</td></tr>
          <tr><td><strong>D</strong></td><td>100–130</td><td>Unterdurchschnitt</td><td>Teilsanierter Altbau</td></tr>
          <tr><td><strong>E</strong></td><td>130–160</td><td>Sanierungsbedarf</td><td>Unsanierter Bau 1980–2000</td></tr>
          <tr><td><strong>F</strong></td><td>160–200</td><td>Erheblicher Bedarf</td><td>Unsanierter Bau 1960–1980</td></tr>
          <tr><td><strong>G</strong></td><td>200–250</td><td>Hoher Bedarf</td><td>Unsanierter Vorkriegsbau</td></tr>
          <tr><td><strong>H</strong></td><td>über 250</td><td>Dringender Bedarf</td><td>Ungedämmt, alte Heizung</td></tr>
        </tbody>
      </table>
      <p>
        <strong>Hinweis:</strong> In Deutschland gilt 2026 weiterhin die Skala A+ bis H. Die EU-Gebäuderichtlinie (EPBD) sieht mittelfristig eine einheitliche Skala von A bis G vor; sobald sie in deutsches Recht umgesetzt ist, können sich die Klassengrenzen ändern.
      </p>

      <h2>So rechnen Sie: Was die Klasse in Euro bedeutet</h2>
      <p>
        Die Effizienzklasse bestimmt direkt Ihre jährlichen Heizkosten. Die Formel ist einfach:
      </p>
      <p>
        <strong>Jährliche Heizkosten = Wohnfläche × Energiekennwert × Energiepreis</strong>
      </p>
      <p>
        Aktuelle Energiepreise (Stand 2026): Gas ca. 0,10 €/kWh, Öl ca. 0,09 €/kWh, Fernwärme ca. 0,12 €/kWh, Wärmepumpe (Strom) ca. 0,30 €/kWh bei einem COP von 3,5 ergibt effektiv ca. 0,086 €/kWh.
      </p>
      <p>
        Beispielrechnung für eine 85 m² Wohnung mit Gasheizung:
      </p>
      <table>
        <thead>
          <tr><th>Klasse</th><th>Verbrauch</th><th>Heizkosten/Jahr</th><th>Differenz zu Klasse A</th></tr>
        </thead>
        <tbody>
          <tr><td>A (40 kWh/m²a)</td><td>3.400 kWh</td><td>ca. 340 €</td><td>—</td></tr>
          <tr><td>C (90 kWh/m²a)</td><td>7.650 kWh</td><td>ca. 765 €</td><td>+425 €/Jahr</td></tr>
          <tr><td>E (145 kWh/m²a)</td><td>12.325 kWh</td><td>ca. 1.233 €</td><td>+893 €/Jahr</td></tr>
          <tr><td>H (280 kWh/m²a)</td><td>23.800 kWh</td><td>ca. 2.380 €</td><td>+2.040 €/Jahr</td></tr>
        </tbody>
      </table>
      <p>
        Über 20 Jahre Haltedauer bedeutet der Unterschied zwischen Klasse A und Klasse H über 40.000 € an Mehrkosten — nur für die Heizung. Dazu kommen steigende Energiepreise und mögliche CO₂-Abgaben.
      </p>

      <h2>Energieklasse und Immobilienwert</h2>
      <p>
        Die Effizienzklasse beeinflusst nicht nur die laufenden Kosten, sondern auch den Marktwert der Immobilie:
      </p>
      <ul>
        <li>Wohnungen der Klasse A+/A sind im Durchschnitt rund <strong>650 €/m² teurer</strong> als solche der Klasse D/E</li>
        <li>Häuser der Klasse H haben etwa <strong>14 % weniger Marktwert</strong> als der Durchschnitt</li>
        <li>Die energetische Sanierung von D/E auf A+/A kostet ca. <strong>700 €/m²</strong></li>
      </ul>
      <p>
        Das bedeutet: Ein niedriger Kaufpreis bei schlechter Energieklasse kann ein gutes Geschäft sein — wenn die Sanierungskosten den Preisunterschied nicht auffressen. Oder es kann eine Kostenfalle sein, wenn die Sanierung teurer wird als der Preisabschlag.
      </p>

      <h2>Typische Missverständnisse beim Energieausweis</h2>

      <h3>Missverständnis 1: "Klasse C ist doch noch gut"</h3>
      <p>
        Klasse C (75–100 kWh/m²a) klingt nach Mittelfeld. Aber bei einem Gebäude Baujahr 2020 wäre Klasse C schlecht — da ist Klasse A Standard. Bei einem Altbau Baujahr 1965 ist Klasse C dagegen das Ergebnis einer guten Sanierung. Die Klasse muss immer im Kontext des Baujahrs bewertet werden.
      </p>

      <h3>Missverständnis 2: "Der Energieausweis zeigt den echten Verbrauch"</h3>
      <p>
        Ein Verbrauchsausweis zeigt den Verbrauch der Vorbewohner — nicht Ihren. Wenn eine alleinstehende Person in einer 100-m²-Wohnung nur das Wohnzimmer beheizt hat, sind die Werte unrealistisch niedrig. Ihr tatsächlicher Verbrauch kann 30–50 % höher liegen.
      </p>

      <h3>Missverständnis 3: "Gute Klasse = keine Sanierung nötig"</h3>
      <p>
        Der Energieausweis bewertet nur den Energieverbrauch. Er sagt nichts über den Zustand von Dach, Fassade, Elektrik oder Leitungen. Eine Immobilie mit Klasse B kann trotzdem eine neue Elektrik für 15.000 € brauchen. Umgekehrt kann ein Haus mit Klasse E nach einer Heizungserneuerung und Fenstertausch auf Klasse C kommen — bei überschaubaren Kosten.
      </p>

      <h3>Missverständnis 4: "Wärmepumpe = automatisch gute Klasse"</h3>
      <p>
        Eine Wärmepumpe in einem schlecht gedämmten Altbau arbeitet ineffizient. Der COP (Leistungszahl) sinkt bei hohen Vorlauftemperaturen, die alte Heizkörper brauchen. Das Ergebnis: hohe Stromkosten trotz moderner Technik. Achten Sie darauf, ob Wärmepumpe und Gebäudehülle zusammenpassen.
      </p>

      <h2>Wann schlechte Energiewerte ein Warnsignal sind</h2>
      <p>
        Schlechte Energiekennzahlen sind nicht automatisch ein Ausschlusskriterium — aber in diesen Situationen sollten Sie besonders aufmerksam sein:
      </p>
      <ul>
        <li><strong>Klasse E oder schlechter bei hohem Kaufpreis:</strong> Der Preis sollte den Sanierungsbedarf widerspiegeln. Wenn nicht, ist die Immobilie überteuert.</li>
        <li><strong>Konstanttemperatur-/Standard-Ölheizung älter als 30 Jahre:</strong> Eine gesetzliche Austauschpflicht besteht hier seit dem 29. Juli 2026 nicht mehr — das frühere Betriebsverbot nach § 72 GEG wurde aufgehoben. Wirtschaftlich ist ein solcher Kessel aber ein klarer Austauschkandidat. Ein Ersatz durch eine Wärmepumpe kostet grob 27.000–45.000 € vor Förderung; die KfW übernimmt davon 30 bis 70 %, bei niedrigem Einkommen bis zu 80 %, gerechnet auf höchstens 28.000 € (Zuschuss 458). Welche weiteren Pflichten beim Erwerb eines Bestandsgebäudes auf Sie zukommen, fasst unser Ratgeber zu <a href="/blog/geg-sanierungspflichten-altbau-kauf">den GEG-Sanierungspflichten beim Altbau-Kauf</a> zusammen.</li>
        <li><strong>Kein Energieausweis bei der Besichtigung:</strong> Spätestens dann muss er Ihnen vorgelegt werden. Fehlt er auch jetzt, haken Sie nach und planen Sie vorsichtig mit einer schlechten Klasse.</li>
        <li><strong>Großer Unterschied zwischen Verbrauchs- und Bedarfswert:</strong> Wenn vorhanden, deutet das auf ungewöhnliches Heizverhalten oder Messfehler hin.</li>
        <li><strong>Hoher Energiebedarf + keine Angabe zu vergangenen Sanierungen:</strong> Wahrscheinlich wurde seit Jahrzehnten nichts investiert — Dach, Fenster, Leitungen könnten alle am Ende sein.</li>
      </ul>

      <h2>Was der Energieausweis nicht zeigt</h2>
      <p>
        Trotz seiner Bedeutung hat der Energieausweis blinde Flecken:
      </p>
      <ul>
        <li><strong>Stromverbrauch für Haushalt:</strong> Nur Heizung und Warmwasser, nicht Licht, Geräte, Kochen — auch eine Photovoltaikanlage taucht hier nicht auf, weshalb Sie <a href="/blog/photovoltaik-immobilie-bewerten">eine vorhandene Photovoltaikanlage richtig bewerten</a> sollten</li>
        <li><strong>Sommerlicher Wärmeschutz:</strong> Überhitzung im Sommer wird nicht bewertet</li>
        <li><strong>Schimmelrisiko:</strong> Wärmebrücken und Lüftungsverhalten werden nicht erfasst</li>
        <li><strong>Zustand der Haustechnik:</strong> Alter und Wartungszustand der Heizung sind nicht Teil der Bewertung</li>
        <li><strong>Qualität der Sanierung:</strong> Ob die Dämmung fachgerecht oder fehlerhaft ausgeführt wurde</li>
      </ul>
      <p>
        Deshalb sollte der Energieausweis immer nur ein Baustein Ihrer Bewertung sein — nicht das alleinige Kriterium.
      </p>

      <h2>Fördermittel bei schlechter Energieklasse</h2>
      <p>
        Die gute Nachricht: Für energetische Sanierung gibt es umfangreiche Förderung:
      </p>
      <ul>
        <li><strong>BAFA-Einzelmaßnahmen:</strong> 15 % Zuschuss für die Gebäudehülle (Dämmung, Fenster, Türen, Lüftung) — der iSFP-Bonus von 5 Prozentpunkten gilt seit Juli 2026 nur noch für Ausgaben oberhalb von 30.000 €</li>
        <li><strong>Heizungstausch über die KfW (Zuschuss 458):</strong> 30 % Grundförderung, mit Klimageschwindigkeits- und Einkommensbonus bis zu 80 % (Obergrenze 70 %, für Selbstnutzer mit niedrigem Einkommen 80 %), förderfähig bis 28.000 € — der Heizungstausch läuft seit 2024 nicht mehr über das BAFA</li>
        <li><strong>KfW-Kredit 261:</strong> Bis 150.000 € zinsgünstiger Kredit mit Tilgungszuschuss für die Sanierung zum Effizienzhaus</li>
        <li><strong>Steuerliche Förderung (§35c EStG):</strong> alternativ 20 % der Kosten über 3 Jahre absetzbar (max. 40.000 € je Objekt) — nur für selbstgenutztes Eigentum und nicht zusätzlich zu BAFA/KfW für dieselbe Maßnahme</li>
      </ul>
      <p>
        Ein individueller Sanierungsfahrplan (iSFP) kostet nach der BAFA-Förderung (seit August 2024 noch 50 %, vorher 80 %) für ein Ein- oder Zweifamilienhaus real rund 650 € Eigenanteil und zeigt Ihnen genau, welche Maßnahmen in welcher Reihenfolge sinnvoll sind. Für die Kaufentscheidung ist das Gold wert.
      </p>

      <h2>Fazit: Energiewerte im Gesamtbild bewerten</h2>
      <p>
        Der Energieausweis liefert wichtige Hinweise — aber nur im Zusammenspiel mit Kaufpreis, Baujahr, Zustand und Ihrem Budget für Sanierung ergibt sich ein vollständiges Bild. Lesen Sie nicht nur die Klasse, sondern verstehen Sie die Zahlen dahinter: Was kosten mich Heizung und Sanierung über die nächsten 20 Jahre?
      </p>
      <p>
        Mit <strong>ImmoPrüf</strong> werden die Energiedaten aus dem Exposé automatisch ausgewertet: Heizkosten berechnet, Sanierungsoptionen mit Kosten aufgelistet, verfügbare Fördermittel geprüft und das Ergebnis in die Gesamtbewertung der Immobilie einbezogen. So erkennen Sie auf einen Blick, ob die Energieeffizienz zum Kaufpreis passt.
      </p>
    </>
  )
}
