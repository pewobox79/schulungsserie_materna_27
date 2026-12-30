# 17 · Den Katalog über HTTP laden

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S17/` · `App.tsx`, `queries.ts` neu

**Lernziel** · Du kannst den Katalog über HTTP laden und die Stelle zeigen, an der die Antwort geprüft wird.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 16 · Warum lassen wir eine nullwertige Kapazität zu?

## 05–15 · Fachlicher Zusammenhang

**Wie wird aus einer unbekannten JSON-Antwort eine Liste, der die Oberfläche vertrauen kann?**

Der QueryClient in client.ts wird einmal erzeugt und in main.tsx bereitgestellt. queryOptions verbindet Schlüssel und Ladefunktion. request prüft den HTTP-Status und liefert unknown. Erst nach parse gelangt die Liste in den Erfolgszustand. Das signal erlaubt dem Transport, auf einen Abbruch zu reagieren.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const raw = await request("courses", undefined, signal)
```

Welcher Schritt trennt Transport und fachliches Ergebnis?

## 15–25 · Beobachtungsauftrag

Öffne den Netzwerk-Tab vor dem Reload. Verfolge courses vom HTTP-Aufruf über request und das Array-Schema bis zur ersten Karte. Zeige die Wartezeit im Server und die zwischenzeitliche Ladeansicht.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Erstelle queries.ts mit catalog und dem Key courses.
2. Reiche das Abbruchsignal an request weiter.
3. Ersetze den Demokurs durch die geladene Liste und vorläufig den ersten Kurs als Formular.
4. Behandle pending und error.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Drossele die Verbindung und notiere, welche Elemente vor der ersten Antwort sichtbar sind.

## 45–55 · Abnahme

Nach einem Reload erscheint die Liste mit React, Barrierefreie Formulare und TypeScript. Das Formular verwendet React. Der Netzwerk-Tab zeigt GET /api/courses.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum wird der QueryClient außerhalb des Renderns angelegt?

Nächste Stunde · Erstes Laden und Hintergrundfehler trennen. Soll ein bereits ausgefülltes Formular verschwinden, wenn die Aktualisierung fehlschlägt?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
