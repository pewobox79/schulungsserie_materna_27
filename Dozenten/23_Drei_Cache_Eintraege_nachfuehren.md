# 23 · Drei Cache-Einträge nachführen

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S23/` · `useBooking.ts`

**Lernziel** · Du kannst begründen, welche Cache-Einträge direkt ersetzt und welche neu geladen werden.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 22 · Warum ist ein erfolgreicher POST noch kein aktualisierter Katalog?

**Erwarteter Anschluss** · Der Schreibvorgang und die beobachteten Leseergebnisse haben getrennte Zustände.

## 05–15 · Fachlicher Zusammenhang

**Welche Ansichten müssen nach genau einer Buchung aktualisiert sein?**

Die Antwort enthält den vollständigen Kurs und einen einzelnen Beleg. Den Detailwert können wir direkt ersetzen. Für die gesamte Liste und den gesamten Verlauf fehlen die übrigen Datensätze. Beide werden invalidiert. Die aktiven Abrufe können parallel laufen. Inaktive Einträge werden als veraltet markiert.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
client.setQueryData(details(course.id).queryKey, course)
```

Welcher Vertrag muss für diese Zuweisung erfüllt sein?

**Antwort zum Ausschnitt** · Die Antwort muss ein vollständiges Detailobjekt für genau diese ID enthalten.

## 15–25 · Live-Demo

Zeichne vor dem Programmieren drei Zeilen für Detail, Katalog und Verlauf. Ordne jeder Zeile die benötigte Antwortform zu. Führe erst setQueryData aus, dann beide Invalidierungen. Beobachte die Zahl der GETs.

**Falls die Gruppe festhängt** · Ohne das zurückgegebene oder erwartete Promise endet der Pending-Zustand früher. Zeige die Auswirkung mit gedrosseltem Netzwerk.

## 25–45 · Umsetzung im Tandem

1. Schreibe im erfolgreichen Callback den Kurs unter details(course.id).queryKey.
2. Warte per Promise.all auf die Invalidierungen von catalog und orders.
3. Setze den Entwurf danach zurück.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Entferne vorübergehend History aus dem Baum und prüfe, ob die Invalidierung sofort einen GET auslöst.

## 45–55 · Abnahme

Nach einem Reset und einer Buchung zeigen Karte und Detail zwei freie Plätze. Der Verlauf zeigt eine Buchung über 240 €. Eine leere Teilnehmerzeile steht für den nächsten Auftrag bereit.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist ein einzelner Beleg kein Ersatz für die Bestellliste?

**Musterantwort** · Er kennt weder alle älteren Aufträge noch deren Sortierung.

Nächste Stunde · Serverfehler und konkurrierende Buchungen. Warum kann eine lokal zulässige Buchung wenige Sekunden später scheitern?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z23/`.

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,3 +1,5 @@
 import { zodResolver } from "@hookform/resolvers/zod";
+import { catalog, details, orders } from "./queries";
+import { client } from "../client";
 import { useMutation } from "@tanstack/react-query";
 import { request } from "../api";
@@ -21,4 +23,12 @@
     mutationFn: async (payload: Payload) =>
       receiptSchema.parse(await request("orders", payload)),
+    onSuccess: async ({ course }) => {
+      client.setQueryData(details(course.id).queryKey, course);
+      await Promise.all([
+        client.invalidateQueries({ queryKey: catalog.queryKey }),
+        client.invalidateQueries({ queryKey: orders.queryKey }),
+      ]);
+      form.reset();
+    },
   });
   const submit = form.handleSubmit((data) => {
```

