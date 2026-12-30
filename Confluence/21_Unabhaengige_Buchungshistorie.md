# 21 · Unabhängige Buchungshistorie

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S21/` · `App.tsx`, `queries.ts`

**Lernziel** · Du kannst eine unabhängige Bestellliste laden und ihre Fehler lokal behandeln.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 20 · Warum bleibt ein aktiver Eintrag nach fünfzehn Sekunden bestehen?

## 05–15 · Fachlicher Zusammenhang

**Muss der Verlauf warten, bis die Detaildaten eines Kurses geladen sind?**

Der Verlauf hat eine eigene Identität und benötigt keine ausgewählte ID. Er kann gleichzeitig mit dem Detail laden, sobald der Katalog die untergeordneten Komponenten rendert. Eine eigene Fehleransicht verhindert, dass ein fehlgeschlagener Verlauf das Formular verdrängt.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const summary = orders.map(o => [o.id, o.total])
```

Warum wird die Beleg-ID statt der Kurs-ID verwendet?

## 15–25 · Beobachtungsauftrag

Skizziere den tatsächlichen Start der drei Requests auf einer Zeitachse. Markiere, wann der Katalog das erste Mal die Kinder rendert. Vergleiche den zeitlichen Beginn von Details und Verlauf in der Netzwerkanalyse.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Definiere orders mit einem eigenen Key und orderSchema.array().
2. Implementiere History mit Anzahl, Kurs, Personenzahl und Betrag.
3. Zeige History neben dem Detail im Komponentenbaum.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Rufe GET /api/orders im Browser auf und vergleiche die Felder mit dem Modell.

## 45–55 · Abnahme

Nach dem Zurücksetzen erscheint Buchungen (0). GET /api/orders und das Detail können nach dem Katalog überlappend starten. Nur die History soll bei einem Fehler ihres Endpunkts ausfallen.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist eine leere Historie ein Erfolg?

Nächste Stunde · Einen validierten Auftrag buchen. Wie unterscheiden wir einen gültigen Submit von einer erfolgreich gespeicherten Buchung?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
