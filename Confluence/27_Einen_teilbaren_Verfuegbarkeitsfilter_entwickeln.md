# 27 · Einen teilbaren Verfügbarkeitsfilter entwickeln

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S27/` · `App.tsx`

**Lernziel** · Du kannst externe Filterwerte prüfen und eine passende Ansicht ohne zusätzlichen API-Abruf ableiten.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/27`. Die entsprechende Zielroute beginnt bei `/ziel/27`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 26 · Warum bleibt Detail als eigene Komponente sinnvoll?

## 05–15 · Fachlicher Zusammenhang

**Wie wird aus einer frei editierbaren URL eine zuverlässige Filterentscheidung?**

Ein Search-Parameter beschreibt die aktuelle Ansicht. validateSearch prüft die externe Eingabe. Das Zod-Enum begrenzt sie auf all und free. catch liefert einen Ersatzwert bei fehlenden oder ungültigen Werten. Die gesamte Liste befindet sich bereits im Cache, daher wird lokal gefiltert.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const show = z.enum(["all", "free"]).catch("all")
```

Schreibt der Ersatzwert die Browseradresse um?

## 15–25 · Beobachtungsauftrag

Ergänze in der Adresse ?show=unbekannt. Vergleiche den Adresstext mit dem geprüften Modus. Beobachte die Zahl der Kurse und der GETs beim Wechsel ohne Seitenreload.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Erstelle das Filterschema und binde es an Home.
2. Ergänze Links für Alle und Freie Kurse.
3. Leite visible und die Trefferzahl aus der geladenen Liste und dem geprüften Modus ab.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Entwerfe einen dritten Modus für ausschließlich ausgebuchte Kurse.

## 45–55 · Abnahme

Mit frischen Labordaten zeigt Alle drei und Freie Kurse zwei Einträge. Ein ungültiger Modus liefert drei Treffer. Der Filterwechsel benötigt keine weitere Kursliste vom Server.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Wann müsste show Teil des Query Keys sein?

Nächste Stunde · Den Filter über den Detailweg erhalten. Warum zeigt der Link zur Liste plötzlich wieder alle Kurse?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)
