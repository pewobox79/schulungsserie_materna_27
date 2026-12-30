# 16 · Die Antwort der API absichern

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S16/` · `App.tsx`, `model.ts`

**Lernziel** · Du kannst einen ungültigen Serverdatensatz erkennen, bevor die Oberfläche ihn als Kurs verwendet.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 15 · Warum muss der Server die Kapazität ebenfalls prüfen?

## 05–15 · Fachlicher Zusammenhang

**Wer überprüft, ob der Server freie Plätze versehentlich als Text sendet?**

Ein TypeScript-Typ hat zur Laufzeit keine Prüfwirkung. Das Kursschema sichert ID, Titel, Preis und eine nicht negative ganzzahlige Kapazität. Ein Beleg enthält den aktualisierten Kurs und die zusammengefasste Bestellung. parse wirft bei ungültigen Daten eine Ausnahme. In der nächsten Stunde übernimmt Query diesen Fehlerpfad.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const checked = courseSchema.safeParse({ ...demo, free: "3" })
```

Warum schlägt diese Eingabe fehl, obwohl sie als Zahl lesbar ist?

## 15–25 · Beobachtungsauftrag

Teste zunächst mit safeParse eine Kopie des Demokurses mit free als Text. Vergleiche das Ergebnis mit einer negativen Zahl. Zeige dann den gültigen Datensatz über parse. Verändere die Originaldaten nicht dauerhaft.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Definiere courseSchema, orderSchema und receiptSchema passend zu server.mjs.
2. Prüfe den Demokurs vor dem Rendern.
3. Verwende für absichtlich ungültige Proben safeParse separat.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Leite die Antworttypen über z.output ab und vergleiche sie mit den vorhandenen Typen in api.ts.

## 45–55 · Abnahme

Der Demokurs erscheint. Text, negative Werte und Bruchteile bei free scheitern. Ein Beleg ohne order ist ungültig. Der Wert null als Zahl 0 bleibt ein zulässiger Bestand.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum lassen wir eine nullwertige Kapazität zu?

Nächste Stunde · Den Katalog über HTTP laden. Wie wird aus einer unbekannten JSON-Antwort eine Liste, der die Oberfläche vertrauen kann?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)
