# 09 · Ein Schema für den gesamten Entwurf

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S09/` · `model.ts` neu, `useBooking.ts`

**Lernziel** · Du kannst eine verschachtelte Anmeldung zur Laufzeit prüfen und einen Fehlerpfad bis zur betroffenen Person verfolgen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 08 · Warum sagt isDirty nichts über einen erfolgreichen Serveraufruf aus?

## 05–15 · Fachlicher Zusammenhang

**Wie überprüfen wir alle Personen unabhängig davon, welche Felder gerade sichtbar sind?**

Ein Objektschema prüft einzelne Eigenschaften. Ein Array-Schema wendet das Personenschema auf jede Zeile an. safeParse liefert ein Ergebnis mit success. Nur der Erfolgszweig enthält die bereinigten Daten. z.input leitet die erwartete Eingabe aus der Definition ab.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const result = schema.safeParse(candidate)
```

Welcher Zugriff ist nur bei result.success erlaubt?

## 15–25 · Beobachtungsauftrag

Verwende einen gültigen Kontakt und lasse den zweiten Namen leer. Klappe in der Konsole error.issues auf und lies den Pfad von außen nach innen. Ergänze den Namen und untersuche data.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Erstelle model.ts mit wiederverwendbarer E-Mail-Regel, Personenschema und Buchungsschema.
2. Erlaube eine bis vier Personen.
3. Leite Draft ab und protokolliere safeParse im bisherigen Submit.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Prüfe direkt im Editor über ein Testobjekt den Unterschied zwischen einer leeren Liste und einer Liste mit einer leeren Zeile.

## 45–55 · Abnahme

Bei gültigem Kontakt und leerem zweiten Namen enthält der Pfad people, 1, name. Ein gültiger Name mit Randabständen wird bereinigt. Noch erscheint keine Zod-Meldung an der Zeile.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Weshalb ist die sichtbare Formularoberfläche noch unverändert?

Nächste Stunde · zodResolver und verschachtelte Fehler. Wer ordnet die Meldung aus people.1.name dem richtigen Feld zu?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)
