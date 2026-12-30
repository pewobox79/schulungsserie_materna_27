# 10 · zodResolver und verschachtelte Fehler

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S10/` · `Fields.tsx`, `useBooking.ts`

**Lernziel** · Du kannst eine Zod-Meldung an der richtigen Tabellenzeile darstellen und den ungültigen Submit nachweisen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 09 · Weshalb ist die sichtbare Formularoberfläche noch unverändert?

## 05–15 · Fachlicher Zusammenhang

**Wer ordnet die Meldung aus people.1.name dem richtigen Feld zu?**

Der Resolver erhält die aktuellen Werte und übersetzt die Zod-Issues in die Fehlerstruktur von React Hook Form. handleSubmit ruft bei Erfolg den Callback mit den geparsten Werten auf. Beim Fehlschlag geht die Meldung an das passende Feld. Die erste Person hat Index null.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
errors.people?.[index]?.email?.message
```

Welche Elemente dieses Pfads dürfen fehlen?

## 15–25 · Beobachtungsauftrag

Lasse die zweite Person ungültig. Vergleiche den Zod-Pfad aus dem vorherigen Versuch mit errors.people?.[1]?.name. Setze einen Breakpoint in den gültigen Callback und sende erneut ab.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Aktiviere zodResolver mit schema.
2. Entferne die alte Kontaktregel und safeParse im Submit.
3. Zeige Fehler für Name und E-Mail direkt an der jeweiligen Zeile.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Ergänze einen zweiten handleSubmit-Callback und protokolliere die Fehlerstruktur beim ungültigen Submit.

## 45–55 · Abnahme

Eine ungültige zweite Adresse markiert nur das zugehörige Feld. Der gültige Callback bleibt aus. Nach Korrektur erscheint das bereinigte Objekt in der Konsole.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Wo wird der Meldungstext gepflegt?

Nächste Stunde · Eine bedingte Pflichtangabe mit refine. Warum kann room kein allgemeines Pflichtfeld sein?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)
