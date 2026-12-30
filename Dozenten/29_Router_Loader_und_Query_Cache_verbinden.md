# 29 · Router-Loader und Query-Cache verbinden

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S29/` · `App.tsx`

**Lernziel** · Du kannst den einmaligen Datenabruf beim kalten Einstieg anhand des Netzwerkprotokolls belegen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/29`. Die entsprechende Zielroute beginnt bei `/ziel/29`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 28 · Warum genügt history.back hier nicht?

**Erwarteter Anschluss** · Ein geteilter Direktlink hat im neuen Tab eventuell keine passende vorherige Katalogseite.

## 05–15 · Fachlicher Zusammenhang

**Wie vermeiden wir einen separaten Request im Loader und anschließend denselben im Detail?**

Die gemeinsame Optionsfunktion bestimmt Key, Abruf und Frische. ensureQueryData stellt Daten bereit, wenn der Eintrag fehlt. Vorhandene Daten können sofort zurückgegeben werden. useQuery beobachtet den Eintrag und kann veraltete Daten im Hintergrund aktualisieren. Der Router koordiniert den Einstieg in die Seite.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
await client.ensureQueryData(details(id))
```

Wann kann die Funktion ohne neuen Netzwerkzugriff antworten?

**Antwort zum Ausschnitt** · Wenn bereits Daten für diesen Key vorliegen. Ihre Frische ist eine eigene Frage.

## 15–25 · Live-Demo

Öffne einen Direktlink nach Reload. Zähle die Detail-GETs. Gehe innerhalb der Frischefrist zurück und öffne denselben Kurs. Wiederhole später. Vergleiche einen langsamen erfolgreichen Aufruf mit einer unbekannten ID.

**Falls die Gruppe festhängt** · Bei doppelten GETs zuerst beide Query Keys, die verwendete Clientinstanz und staleTime vergleichen. Eine direkte fetch-Funktion im Loader würde einen separaten Weg eröffnen.

## 25–45 · Umsetzung im Tandem

1. Nutze client.ensureQueryData mit details(params.id) im Loader.
2. Ergänze pendingMs, eine Ladeansicht und eine Fehlermeldung mit Rückweg.
3. Behalte das bestehende useQuery in Detail.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Erhöhe pendingMs über die Laborlatenz und beschreibe den Unterschied für den Nutzer.

## 45–55 · Abnahme

Ein kalter Einstieg erzeugt genau einen Detailabruf. Bei frischem Eintrag ist kein zweiter Abruf nötig. /kurs/xyz zeigt eine Fehlerseite mit erreichbarem Rückweg.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum darf useQuery in der Seite bleiben?

**Musterantwort** · Der Loader koordiniert die Navigation. Der Beobachter hält die Anzeige bei späteren Änderungen aktuell.

Nächste Stunde · Der Verlauf bekommt eine eigene Route. Warum sieht die Gruppe nach dem Buchen keinen sofortigen Abruf der Bestellliste mehr?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z29/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -147,7 +147,16 @@
   ),
 });
+import { client } from "../client";
 const coursePage = createRoute({
   getParentRoute: () => root,
   path: "kurs/$id",
+  loader: ({ params }) => client.ensureQueryData(details(params.id)),
+  pendingMs: 100,
+  pendingComponent: () => <p>Kurs wird geladen …</p>,
+  errorComponent: () => (
+    <p role="alert">
+      Kurs nicht verfügbar. <Link to="/">Zur Übersicht</Link>
+    </p>
+  ),
   validateSearch: (v) => filters.parse(v),
   component: CoursePage,
```

