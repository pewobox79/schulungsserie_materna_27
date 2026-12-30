# 21 · Unabhängige Buchungshistorie

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S21/` · `App.tsx`, `queries.ts`

**Lernziel** · Du kannst eine unabhängige Bestellliste laden und ihre Fehler lokal behandeln.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 20 · Warum bleibt ein aktiver Eintrag nach fünfzehn Sekunden bestehen?

**Erwarteter Anschluss** · Die Aufbewahrungsfrist für inaktive Einträge hat noch nicht begonnen.

## 05–15 · Fachlicher Zusammenhang

**Muss der Verlauf warten, bis die Detaildaten eines Kurses geladen sind?**

Der Verlauf hat eine eigene Identität und benötigt keine ausgewählte ID. Er kann gleichzeitig mit dem Detail laden, sobald der Katalog die untergeordneten Komponenten rendert. Eine eigene Fehleransicht verhindert, dass ein fehlgeschlagener Verlauf das Formular verdrängt.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const summary = orders.map(o => [o.id, o.total])
```

Warum wird die Beleg-ID statt der Kurs-ID verwendet?

**Antwort zum Ausschnitt** · Mehrere Belege können denselben Kurs betreffen.

## 15–25 · Live-Demo

Skizziere den tatsächlichen Start der drei Requests auf einer Zeitachse. Markiere, wann der Katalog das erste Mal die Kinder rendert. Vergleiche den zeitlichen Beginn von Details und Verlauf in der Netzwerkanalyse.

**Falls die Gruppe festhängt** · Wenn der Verlauf von der Kurs-ID abhängt, wurde der aktuelle Filter versehentlich zur Voraussetzung gemacht. Die API liefert alle Bestellungen des Laborservers.

## 25–45 · Umsetzung im Tandem

1. Definiere orders mit einem eigenen Key und orderSchema.array().
2. Implementiere History mit Anzahl, Kurs, Personenzahl und Betrag.
3. Zeige History neben dem Detail im Komponentenbaum.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Rufe GET /api/orders im Browser auf und vergleiche die Felder mit dem Modell.

## 45–55 · Abnahme

Nach dem Zurücksetzen erscheint Buchungen (0). GET /api/orders und das Detail können nach dem Katalog überlappend starten. Nur die History soll bei einem Fehler ihres Endpunkts ausfallen.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist eine leere Historie ein Erfolg?

**Musterantwort** · Ein gültiges leeres Array beantwortet die Frage vollständig. Es wurden noch keine Buchungen gespeichert.

Nächste Stunde · Einen validierten Auftrag buchen. Wie unterscheiden wir einen gültigen Submit von einer erfolgreich gespeicherten Buchung?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z21/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -1,5 +1,5 @@
 import { useQuery } from "@tanstack/react-query";
 import { useState } from "react";
-import { catalog, details } from "./queries";
+import { catalog, details, orders } from "./queries";
 import { type Course } from "../api";
 import { useBooking } from "./useBooking";
@@ -55,4 +55,5 @@
       ))}
       <Detail id={id} />
+      <History />
     </>
   );
@@ -69,2 +70,17 @@
   );
 }
+function History() {
+  const r = useQuery(orders);
+  if (!r.data)
+    return <p>{r.isError ? "Verlauf nicht verfügbar" : "Verlauf lädt …"}</p>;
+  return (
+    <section>
+      <h2>Buchungen ({r.data.length})</h2>
+      {r.data.map((x) => (
+        <p key={x.id}>
+          {x.title} · {x.count} Plätze · {x.total} €
+        </p>
+      ))}
+    </section>
+  );
+}
```

### queries.ts

```diff
--- Start/queries.ts
+++ Ziel/queries.ts
@@ -17,2 +17,8 @@
       ),
   });
+import { orderSchema } from "./model";
+export const orders = queryOptions({
+  queryKey: ["orders"],
+  queryFn: async ({ signal }) =>
+    orderSchema.array().parse(await request("orders", undefined, signal)),
+});
```

