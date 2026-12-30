# 30 · Der Verlauf bekommt eine eigene Route

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S30/` · `App.tsx`

**Lernziel** · Du kannst erklären, wie das Verschieben einer Ansicht die aktiven Query-Beobachter verändert.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/30`. Die entsprechende Zielroute beginnt bei `/ziel/30`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 29 · Warum darf useQuery in der Seite bleiben?

## 05–15 · Fachlicher Zusammenhang

**Warum sieht die Gruppe nach dem Buchen keinen sofortigen Abruf der Bestellliste mehr?**

Nach dem Umzug ist die Liste beim Buchen inaktiv. Invalidieren markiert vorhandene Daten als veraltet. Beim Öffnen der Route beobachtet History den Eintrag wieder und fordert aktuelle Daten an. Falls zuvor kein Eintrag existierte, beginnt dort der erste Abruf.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const link = { id: order.courseId }
```

Welche ID würde stattdessen eine bestimmte Buchung adressieren?

## 15–25 · Beobachtungsauftrag

Besuche zuerst den Verlauf und wechsle zurück zum Katalog. Buche eine Person bei React und beobachte den Netzwerk-Tab vor und nach dem Öffnen von Buchungen. Wiederhole nach Reload ohne Vorbesuch.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Entferne History aus Home.
2. Ergänze die Route buchungen und den Menüpunkt Buchungen.
3. Verlinke aus jedem Beleg anhand von courseId zurück zum passenden Kurs.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Buche zwei Teams für denselben Kurs und kontrolliere die eindeutigen Keys der Belege.

## 45–55 · Abnahme

Ein leerer Verlauf bleibt erreichbar. Nach einer Buchung zeigt die eigene Route den Beleg mit 240 €. Der Link im Beleg öffnet React. Die frühere Historie unter der Liste ist entfernt.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Worin unterscheiden sich Beleg-ID und Kurs-ID?

Nächste Stunde · Bestätigung aus der Serverantwort. Womit lässt sich der Preis nach dem Zurücksetzen des Formulars noch zuverlässig anzeigen?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)
