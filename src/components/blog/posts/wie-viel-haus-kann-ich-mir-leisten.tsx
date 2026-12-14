export default function WieVielHausKannIchMirLeisten() {
  return (
    <>
      <p>„Wie viel Haus kann ich mir bei meinem Gehalt leisten?" ist die erste Frage jeder Immobiliensuche — und sie lässt sich erstaunlich präzise beantworten. Diese Seite liefert die Tabellen: maximale Monatsrate, mögliche Darlehenssumme und leistbarer Kaufpreis für Nettoeinkommen von 2.000 bis 7.000 €, mit und ohne Eigenkapital. Dazu die Formel dahinter, damit Sie jeden Wert auf Ihre Situation anpassen können.</p>
      <p>Alle Tabellen rechnen mit denselben transparenten Annahmen (Stand Dezember 2026): <strong>Rate = 35 % des Nettohaushaltseinkommens</strong>, <strong>Sollzins 4,0 %</strong>, <strong>anfängliche Tilgung 2 %</strong>, Kaufnebenkosten 10,6 % (5 % Grunderwerbsteuer, 2 % Notar/Grundbuch, 3,57 % Makler). Aktuelle Angebote mit zehn Jahren Zinsbindung liegen je nach Eigenkapital bei rund 4,0 bis 4,4 % effektivem Jahreszins (Quellen: <a href="https://www.interhyp.de/zinsen/" target="_blank" rel="noopener noreferrer">Interhyp-Zinstabelle</a>, Konditionen vom 6. bis 12. Dezember 2026, und <a href="https://www.drklein.de/aktuelle-bauzinsen.html" target="_blank" rel="noopener noreferrer">Dr. Klein</a>, Stand 13. Dezember 2026). Ihre individuellen Werte — anderes Bundesland, mehr Tilgung, provisionsfrei — rechnet der <a href="/budgetrechner">Budgetrechner</a> in Sekunden durch.</p>

      <h2>Schritt 1: Maximale Rate und Darlehen nach Nettoeinkommen</h2>
      <p>Die Bank rechnet vom Einkommen zur Rate und von der Rate zum Darlehen: Bei 4,0 % Zins und 2 % Tilgung trägt jeder Euro Monatsrate genau 200 € Darlehen.</p>
      <table>
      <thead>
      <tr><th>Netto/Monat (Haushalt)</th><th>Max. Rate (35 %)</th><th>Mögliches Darlehen</th></tr>
      </thead>
      <tbody>
      <tr><td>2.000 €</td><td>700 €</td><td>140.000 €</td></tr>
      <tr><td>2.500 €</td><td>875 €</td><td>175.000 €</td></tr>
      <tr><td>3.000 €</td><td>1.050 €</td><td>210.000 €</td></tr>
      <tr><td>3.500 €</td><td>1.225 €</td><td>245.000 €</td></tr>
      <tr><td>4.000 €</td><td>1.400 €</td><td>280.000 €</td></tr>
      <tr><td>4.500 €</td><td>1.575 €</td><td>315.000 €</td></tr>
      <tr><td>5.000 €</td><td>1.750 €</td><td>350.000 €</td></tr>
      <tr><td>6.000 €</td><td>2.100 €</td><td>420.000 €</td></tr>
      <tr><td>7.000 €</td><td>2.450 €</td><td>490.000 €</td></tr>
      </tbody>
      </table>
      <p>Die Formel dahinter: Darlehen = Monatsrate × 12 ÷ (Zins + Tilgung). Bei 1.400 € Rate: 1.400 × 12 ÷ 6,0 % = 280.000 €. Steigt der Zins auf 4,5 %, sinkt das Darlehen bei gleicher Rate auf rund 258.000 € — der Zinssatz ist der größte einzelne Hebel. Wie Rate, Restschuld und Laufzeit zusammenhängen, zeigt der <a href="/tilgungsrechner">Tilgungsrechner</a>.</p>

      <h2>Schritt 2: Leistbarer Kaufpreis — mit Eigenkapital</h2>
      <p>Vom Darlehen zum Kaufpreis fehlen noch zwei Bausteine: Ihr Eigenkapital kommt dazu, die Kaufnebenkosten (hier 10,6 %) gehen ab. Gerundete Werte:</p>
      <table>
      <thead>
      <tr><th>Netto/Monat</th><th>ohne Eigenkapital</th><th>mit 50.000 € EK</th><th>mit 100.000 € EK</th></tr>
      </thead>
      <tbody>
      <tr><td>2.000 €</td><td>127.000 €</td><td>172.000 €</td><td>217.000 €</td></tr>
      <tr><td>2.500 €</td><td>158.000 €</td><td>203.000 €</td><td>249.000 €</td></tr>
      <tr><td>3.000 €</td><td>190.000 €</td><td>235.000 €</td><td>280.000 €</td></tr>
      <tr><td>3.500 €</td><td>222.000 €</td><td>267.000 €</td><td>312.000 €</td></tr>
      <tr><td>4.000 €</td><td>253.000 €</td><td>298.000 €</td><td>344.000 €</td></tr>
      <tr><td>4.500 €</td><td>285.000 €</td><td>330.000 €</td><td>375.000 €</td></tr>
      <tr><td>5.000 €</td><td>316.000 €</td><td>362.000 €</td><td>407.000 €</td></tr>
      <tr><td>6.000 €</td><td>380.000 €</td><td>425.000 €</td><td>470.000 €</td></tr>
      <tr><td>7.000 €</td><td>443.000 €</td><td>488.000 €</td><td>533.000 €</td></tr>
      </tbody>
      </table>
      <p>Lesebeispiel: Ein Haushalt mit 4.000 € netto und 100.000 € Eigenkapital kann sich einen Kaufpreis von rund 344.000 € leisten — Darlehen 280.000 € plus Eigenkapital 100.000 €, davon gehen rund 36.000 € Nebenkosten ab. Rechenweg: Kaufpreis = (Darlehen + Eigenkapital) ÷ 1,106.</p>

      <h2>Die Spalte „ohne Eigenkapital" ist Theorie</h2>
      <p>Rechnerisch geht es, praktisch selten: Ohne Eigenkapital muss die Bank Kaufpreis <strong>und</strong> Nebenkosten finanzieren (110-%-Finanzierung). Das akzeptieren nur wenige Institute, bei sehr guter Bonität — und mit deutlichem Zinsaufschlag, der die Tabellenwerte wieder drückt. Realistisch gilt: mindestens die Kaufnebenkosten (5,5 bis rund 12 %) aus eigenen Mitteln, besser zusätzlich 10 bis 20 % des Kaufpreises. Was mit wenig Eigenkapital wirklich möglich ist, ordnet <a href="/blog/hauskauf-ohne-eigenkapital">Hauskauf ohne Eigenkapital</a> ein; wie Sie Ihre EK-Quote strategisch planen, <a href="/blog/eigenkapital-immobilienkauf">Eigenkapital beim Immobilienkauf</a>.</p>

      <h2>Warum 35 % — und wann weniger richtig ist</h2>
      <p>Die 35-%-Regel ist der übliche Banken-Rahmen (manche akzeptieren bis 40 %). Sie ist aber eine Obergrenze, kein Ziel. Ehrlich rechnen heißt:</p>
      <ul>
      <li><strong>Bewirtschaftungskosten kommen zur Rate dazu:</strong> Grundsteuer, Versicherung, Heizung, Strom, Rücklage — je nach Objekt 400 bis 700 € monatlich zusätzlich. Die Rate ist nicht die Miete-Ersatzzahl.</li>
      <li><strong>Puffer für Zinsanstieg:</strong> Nach der Zinsbindung wird zum dann gültigen Zins verlängert. Wer heute am Limit finanziert, hat 2036 keinen Spielraum.</li>
      <li><strong>Sicherheit vor Maximum:</strong> Unter 30 % Rate-Anteil schläft es sich ruhiger — besonders bei einem Verdiener-Haushalt mit Kindern.</li>
      </ul>
      <p>Alle laufenden Posten nach dem Kauf beziffert <a href="/blog/nebenkosten-laufende-kosten">Nebenkosten und laufende Kosten</a>; den kompletten Finanzierungsaufbau erklärt der <a href="/blog/baufinanzierung-leitfaden">Baufinanzierungs-Leitfaden</a>.</p>

      <h2>So verschieben Sie Ihre eigene Grenze</h2>
      <ol>
      <li><strong>Mehr Eigenkapital</strong> wirkt doppelt: mehr Budget und besserer Zins (Beleihungsauslauf).</li>
      <li><strong>Zinsen vergleichen:</strong> 0,3 Prozentpunkte Unterschied sind bei 280.000 € Darlehen über 15 Jahre Zinsbindung knapp 10.000 €.</li>
      <li><strong>Bonität aufräumen</strong> vor der Anfrage: Schufa prüfen, Konsumkredite ablösen, Haushaltsrechnung sauber dokumentieren — Details in <a href="/blog/bonitaet-schufa-baufinanzierung">Bonität und Schufa bei der Baufinanzierung</a>.</li>
      <li><strong>Kaufnebenkosten drücken:</strong> provisionsfreie Objekte, günstigeres Bundesland, <a href="/blog/grunderwerbsteuer-sparen-inventar">Inventar separat ausweisen</a>.</li>
      <li><strong>Förderung nutzen:</strong> KfW-Programme erweitern das Budget zinsgünstig — Details in <a href="/blog/kfw-wohneigentum-familien-2026">KfW Wohneigentum für Familien</a>.</li>
      </ol>

      <h2>Fazit</h2>
      <p>Als schnelle Merkregel bei 4,0 % Zins und 2 % Tilgung: <strong>Leistbarer Kaufpreis ≈ 63- bis 93-faches Monatsnetto</strong> — das untere Ende ohne, das obere mit solidem Eigenkapital. Bei 3.000 € netto sind das grob 190.000 bis 280.000 €, bei 5.000 € netto 316.000 bis 407.000 €. Entscheidend bleibt die ehrliche Gesamtrechnung: Rate plus Bewirtschaftung plus Puffer, nicht nur die Bankengrenze.</p>
      <p>Ob ein konkretes Objekt in Ihr Budget passt, zeigt <strong>ImmoPrüf</strong>: Aus dem Exposé-Link oder PDF entsteht eine strukturierte Ersteinschätzung mit Preisbewertung, vollständigen Kaufnebenkosten für Ihr Bundesland und drei Finanzierungs-Szenarien inklusive Stresstest. <a href="/expose-pruefen-lassen">Jetzt Exposé prüfen lassen</a>.</p>
    </>
  )
}
