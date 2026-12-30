# 22 · Einen validierten Auftrag buchen

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S22/` · `App.tsx`, `useBooking.ts`

**Lernziel** · Du kannst einen geprüften Gruppenauftrag versenden und seinen HTTP-Status vom Formularstatus unterscheiden.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 21 · Warum ist eine leere Historie ein Erfolg?

## 05–15 · Fachlicher Zusammenhang

**Wie unterscheiden wir einen gültigen Submit von einer erfolgreich gespeicherten Buchung?**

Die Gruppe kennt mutate bereits. Hier zählt die Übergabegrenze. Der Hook baut aus Valid einen Payload. Die Mutation ruft die HTTP-API auf und prüft den Beleg. mutate startet die asynchrone Arbeit und gibt kein Promise für handleSubmit zurück. Deshalb sperrt mutation.isPending das Formular.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
mutation.mutate(toRequest(courseId, data))
```

Welche Funktion bestimmt die Form der Nutzdaten?

## 15–25 · Beobachtungsauftrag

Lasse einen Teilnehmer die vorhandene Mutationserfahrung in einer Minute zusammenfassen. Zeige im Netzwerk-Tab zuerst eine ungültige Abgabe ohne Request und anschließend eine gültige mit POST. Vergleiche Payload und Antwort.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Ergänze useMutation in useBooking.
2. Übermittle den Auftrag an orders, prüfe receiptSchema und zeige Status und Fehler an.
3. Sperre das Fieldset beim Senden und verhindere Buchungen bei null Plätzen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Untersuche im Debugger, welche Variablen der mutationFn tatsächlich übergeben werden.

## 45–55 · Abnahme

Ein ungültiger Name erzeugt keinen POST. Eine gültige Einzelbuchung ergibt 201 und 240 €. Die Zahl im Katalog bleibt in diesem Zwischenstand veraltet. Ein Reload zeigt den gespeicherten Stand.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist ein erfolgreicher POST noch kein aktualisierter Katalog?

Nächste Stunde · Drei Cache-Einträge nachführen. Welche Ansichten müssen nach genau einer Buchung aktualisiert sein?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
