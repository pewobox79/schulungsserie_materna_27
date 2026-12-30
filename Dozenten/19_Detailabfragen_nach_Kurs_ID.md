# 19 · Detailabfragen nach Kurs-ID

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S19/` · `App.tsx`, `queries.ts`

**Lernziel** · Du kannst Kursdaten im Cache trennen und die Lebensdauer des Entwurfs unabhängig davon steuern.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 18 · Woran unterscheiden wir einen Fehler mit verwendbaren Daten?

**Erwarteter Anschluss** · Die Query besitzt einen letzten erfolgreichen Wert. isRefetchError beschreibt den fehlgeschlagenen Folgeabruf.

## 05–15 · Fachlicher Zusammenhang

**Wie vermeiden wir, dass im TypeScript-Formular die Restplätze des React-Kurses auftauchen?**

Die fachliche Identität einer Detailantwort besteht aus Ressourcentyp und ID. Die Funktion details erzeugt für jede ID passende Optionen. Der React-Key am Formular löst eine andere Aufgabe. Er trennt lokale Entwürfe. Der Query Key trennt Serverdaten.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const key = ["course", id] as const
```

Welche Kurse dürfen diesen Eintrag gemeinsam verwenden?

**Antwort zum Ausschnitt** · Nur Abfragen derselben ID und derselben Antwortform.

## 15–25 · Live-Demo

Skizziere die Einträge courses, course mit react und course mit ts. Lass alle drei Kurse nacheinander öffnen. Entferne kurz die ID im Query Key und zeige die Abweichung. Stelle den Key wieder her.

**Falls die Gruppe festhängt** · Ein stabiler Query Key allein löscht keinen lokalen Entwurf. Prüfe bei alten Eingaben den React-Key des Formulars.

## 25–45 · Umsetzung im Tandem

1. Ergänze details mit ID, URL-Kodierung und Schemaprüfung.
2. Gib jeder Karte einen Öffnen-Button.
3. Lade den gewählten Kurs in Detail und binde seine ID als Key an Booking.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Wechsle die Auswahl bei gedrosseltem Netzwerk und untersuche abgebrochene Requests.

## 45–55 · Abnahme

React kostet 240 €, TypeScript 210 €. Ein Wechsel verwirft den bisherigen Entwurf. Der ausgebuchte Kurs zeigt null freie Plätze.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum darf der Katalog einen anderen Key als das Detail haben?

**Musterantwort** · Liste und einzelner Kurs haben verschiedene Antwortformen und können unabhängig aktualisiert werden.

Nächste Stunde · Frische und Aufbewahrung messen. Wann wird eine bekannte Detailansicht sofort sichtbar und wann braucht sie eine neue Antwort?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z19/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -1,4 +1,5 @@
 import { useQuery } from "@tanstack/react-query";
-import { catalog } from "./queries";
+import { useState } from "react";
+import { catalog, details } from "./queries";
 import { type Course } from "../api";
 import { useBooking } from "./useBooking";
@@ -28,4 +29,5 @@
 }
 export default function App() {
+  const [id, pick] = useState("react");
   const r = useQuery(catalog);
   if (r.isPending) return <p>Katalog lädt …</p>;
@@ -48,9 +50,16 @@
       {r.data.map((c) => (
         <article key={c.id}>
-          {c.title} · {c.free} frei
+          {c.title} · {c.free} frei{" "}
+          <button onClick={() => pick(c.id)}>Öffnen</button>
         </article>
       ))}
-      <Booking course={r.data[0]} />
+      <Detail id={id} />
     </>
   );
 }
+function Detail({ id }: { id: string }) {
+  const r = useQuery(details(id));
+  if (r.isPending) return <p>Details laden …</p>;
+  if (r.isError) return <p role="alert">Kurs nicht verfügbar</p>;
+  return <Booking key={id} course={r.data} />;
+}
```

### queries.ts

```diff
--- Start/queries.ts
+++ Ziel/queries.ts
@@ -7,2 +7,10 @@
     courseSchema.array().parse(await request("courses", undefined, signal)),
 });
+export const details = (id: string) =>
+  queryOptions({
+    queryKey: ["course", id],
+    queryFn: async ({ signal }) =>
+      courseSchema.parse(
+        await request("courses/" + encodeURIComponent(id), undefined, signal),
+      ),
+  });
```

