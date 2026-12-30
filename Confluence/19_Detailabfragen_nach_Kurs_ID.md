# 19 · Detailabfragen nach Kurs-ID

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S19/` · `App.tsx`, `queries.ts`

**Lernziel** · Du kannst Kursdaten im Cache trennen und die Lebensdauer des Entwurfs unabhängig davon steuern.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 18 · Woran unterscheiden wir einen Fehler mit verwendbaren Daten?

## 05–15 · Fachlicher Zusammenhang

**Wie vermeiden wir, dass im TypeScript-Formular die Restplätze des React-Kurses auftauchen?**

Die fachliche Identität einer Detailantwort besteht aus Ressourcentyp und ID. Die Funktion details erzeugt für jede ID passende Optionen. Der React-Key am Formular löst eine andere Aufgabe. Er trennt lokale Entwürfe. Der Query Key trennt Serverdaten.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const key = ["course", id] as const
```

Welche Kurse dürfen diesen Eintrag gemeinsam verwenden?

## 15–25 · Beobachtungsauftrag

Skizziere die Einträge courses, course mit react und course mit ts. Lass alle drei Kurse nacheinander öffnen. Entferne kurz die ID im Query Key und zeige die Abweichung. Stelle den Key wieder her.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Ergänze details mit ID, URL-Kodierung und Schemaprüfung.
2. Gib jeder Karte einen Öffnen-Button.
3. Lade den gewählten Kurs in Detail und binde seine ID als Key an Booking.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Wechsle die Auswahl bei gedrosseltem Netzwerk und untersuche abgebrochene Requests.

## 45–55 · Abnahme

React kostet 240 €, TypeScript 210 €. Ein Wechsel verwirft den bisherigen Entwurf. Der ausgebuchte Kurs zeigt null freie Plätze.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum darf der Katalog einen anderen Key als das Detail haben?

Nächste Stunde · Frische und Aufbewahrung messen. Wann wird eine bekannte Detailansicht sofort sichtbar und wann braucht sie eine neue Antwort?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
