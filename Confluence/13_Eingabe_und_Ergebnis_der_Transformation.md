# 13 · Eingabe und Ergebnis der Transformation

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S13/` · `Fields.tsx`, `model.ts`, `useBooking.ts`

**Lernziel** · Du kannst am Breakpoint erklären, warum days im Feld Text und im erfolgreichen Submit eine Zahl ist.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 12 · Warum zeigen wir den Fehler an der späteren Zeile?

## 05–15 · Fachlicher Zusammenhang

**Weshalb zeigt der Editor für das Erinnerungsfeld einen String, obwohl der Auftrag eine Zahl benötigt?**

Das native Eingabefeld liefert Text. Die Regex beschränkt die erlaubte Schreibweise auf eine Ziffer von 1 bis 7. Erst danach wird Number angewendet. z.input beschreibt den Entwurf, z.output den gültigen Wert. Das dritte Generic von useForm benennt das transformierte Ergebnis.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
type Draft = z.input<typeof schema>
type Valid = z.output<typeof schema>
```

Warum können zwei Typen aus demselben Schema verschieden sein?

## 15–25 · Beobachtungsauftrag

Vergleiche Number für leeren Text und für 2.5. Setze im Submit einen Breakpoint. Lies getValues für days und danach den Typ von data.days. Lass erklären, weshalb beide Werte gleichzeitig richtig sind.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Ergänze days mit dem Starttext 1.
2. Prüfe die Schreibweise und transformiere zu number.
3. Verwende Draft, unknown und Valid bei useForm und in den typisierten Kontextzugriffen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Erweitere den zulässigen Bereich bis 14 und trenne Schreibweise und numerische Grenzen.

## 45–55 · Abnahme

Leer, 0, 08 und 2.5 scheitern. Die Eingabe 3 ergibt im Submit eine Zahl. Verwerfen stellt den Text 1 her.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Was repräsentiert unknown in der Mitte?

Nächste Stunde · Den Buchungsauftrag explizit aufbauen. Warum könnte ein Onlineauftrag einen alten Raum enthalten?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)
