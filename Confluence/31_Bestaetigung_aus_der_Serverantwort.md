# 31 · Bestätigung aus der Serverantwort

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S31/` · `App.tsx`

**Lernziel** · Du kannst eine Bestätigung aus der Serverantwort erzeugen und einen zweiten Auftrag beginnen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/31`. Die entsprechende Zielroute beginnt bei `/ziel/31`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 30 · Worin unterscheiden sich Beleg-ID und Kurs-ID?

## 05–15 · Fachlicher Zusammenhang

**Womit lässt sich der Preis nach dem Zurücksetzen des Formulars noch zuverlässig anzeigen?**

Der Entwurf ist nach Erfolg leer. mutation.data enthält den bestätigten Beleg. Diese Daten bleiben bis zum Zurücksetzen oder Ersetzen des Mutationsergebnisses verfügbar, solange der Beobachter besteht. Für einen späteren Besuch dient der Verlauf als erneut ladbare Quelle.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const receipt = mutation.data?.order
```

Wann darf die Oberfläche diesen Wert als aktuelle Bestätigung anzeigen?

## 15–25 · Beobachtungsauftrag

Buche zwei Personen. Zeige den leeren Zustand nach form.reset im Debugger und vergleiche ihn mit der Antwort. Unterscheide die Aktionen Weitere Buchung, Zum Verlauf und Reload.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Rendere nach erfolgreicher Mutation eine Bestätigung mit Titel, Personenzahl und Betrag aus mutation.data.order.
2. Biete einen Link zum Verlauf und einen Button für mutation.reset an.
3. Rufe den Hook vor dem bedingten Return auf.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Skizziere einen direkt teilbaren Beleglink und benenne den dafür noch fehlenden API-Endpunkt.

## 45–55 · Abnahme

Eine Buchung für zwei Personen bei React zeigt 480 €. Weitere Buchung öffnet eine frische Zeile mit einem Restplatz. Im Verlauf bleibt der erste Auftrag bestehen.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum berechnen wir den bestätigten Betrag nicht aus der Vorschau?

Nächste Stunde · Abnahme unter realistischen Konflikten. Wie weisen wir nach, dass Filter, Kapazität, Beleg und Gesamtwert dieselbe Buchung beschreiben?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)
