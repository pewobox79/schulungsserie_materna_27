# 18 · Erstes Laden und Hintergrundfehler trennen

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S18/` · `App.tsx`

**Lernziel** · Du kannst einen erstmaligen Ladefehler von einer gescheiterten Aktualisierung unterscheiden und einen Entwurf erhalten.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 17 · Warum wird der QueryClient außerhalb des Renderns angelegt?

## 05–15 · Fachlicher Zusammenhang

**Soll ein bereits ausgefülltes Formular verschwinden, wenn die Aktualisierung fehlschlägt?**

Bei einem erfolglosen ersten Abruf fehlen verwertbare Daten. Nach einer erfolgreichen Antwort kann ein späterer Abruf scheitern, während die bisherigen Daten noch vorhanden sind. Ein früher Rücksprung bei jedem isError würde das Formular unmounten. Die UI priorisiert deshalb vorhandene Daten und kennzeichnet ihre mögliche Veraltung.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
if (query.isRefetchError && query.data) console.log("Letzter Stand")
```

Was wäre die Folge eines pauschalen frühen Fehler-Returns?

## 15–25 · Beobachtungsauftrag

Lade die Seite online, tippe einen Kontakt ein und schalte im Netzwerk-Tab auf Offline. Klicke Aktualisieren ohne Reload. Stelle die Verbindung wieder her und aktualisiere erneut. Für einen initialen 503 ändere die Abfrage separat auf courses?fail=1.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Ergänze Wiederholen ohne Daten, eine eigene Ansicht bei leerer Liste und Aktualisieren mit isFetching.
2. Zeige einen Hinweis bei isRefetchError oberhalb der vorhandenen Liste.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Simuliere ein gültiges leeres Array in der Query-Funktion und erkläre die eigene Leermeldung.

## 45–55 · Abnahme

Beim Hintergrundfehler bleibt der Kontakt erhalten. Nach erfolgreicher Wiederholung verschwindet der Hinweis. Der erste 503 zeigt Wiederholen. Setze den API-Pfad anschließend zurück.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Woran unterscheiden wir einen Fehler mit verwendbaren Daten?

Nächste Stunde · Detailabfragen nach Kurs-ID. Wie vermeiden wir, dass im TypeScript-Formular die Restplätze des React-Kurses auftauchen?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
