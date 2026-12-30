# 15 · Kapazität als fachlicher Formularfehler

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S15/` · `App.tsx`, `useBooking.ts`

**Lernziel** · Du kannst eine formweite Kapazitätsgrenze prüfen und den Versand eines zu großen Teams verhindern.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 14 · Warum ist room mit leerem Inhalt etwas anderes als ein fehlender Schlüssel?

## 05–15 · Fachlicher Zusammenhang

**Darf ein Team mit vier Personen buchen, wenn das Schema vier erlaubt, der Kurs aber nur drei Plätze hat?**

Das Schema begrenzt die allgemeine Gruppengröße. Die tatsächliche Kapazität hängt vom aktuellen Kurs ab. Nach erfolgreicher Strukturprüfung vergleicht der Hook die Anzahl mit free. Ein Fehler auf root.capacity betrifft die gesamte Anmeldung. Der Wert kann bis zur Buchung veralten.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
if (data.people.length > free) return
```

Was fehlt, damit der Abbruch für die Person verständlich ist?

## 15–25 · Beobachtungsauftrag

Erstelle vier vollständig gültige Personen für React. Zeige, dass die Einzelregeln bestehen. Halte unmittelbar vor dem Auftrag an und vergleiche Gruppengröße und Restplätze.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Übergib free an useBooking.
2. Setze bei zu wenigen freien Plätzen den Fehler root.capacity, brich den Submit ab und zeige den Hinweis vor den Aktionen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Vergleiche den Grenzfall genau drei mit vier Personen. Erkläre, wieso der Operator größer und nicht größer gleich lautet.

## 45–55 · Abnahme

Vier gültige Personen für React erzeugen eine Gruppenmeldung und keinen Auftrag. Nach Entfernen einer Person und erneutem Absenden wird der Auftrag ausgegeben.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum muss der Server die Kapazität ebenfalls prüfen?

Nächste Stunde · Die Antwort der API absichern. Wer überprüft, ob der Server freie Plätze versehentlich als Text sendet?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)
