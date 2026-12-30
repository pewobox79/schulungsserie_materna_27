# 14 · Den Buchungsauftrag explizit aufbauen

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S14/` · `App.tsx`, `model.ts`, `useBooking.ts`

**Lernziel** · Du kannst eine reine Funktion schreiben, die aus einem Entwurf einen fachlich passenden API-Auftrag bildet.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 13 · Was repräsentiert unknown in der Mitte?

**Erwarteter Anschluss** · Hier definieren wir keinen eigenen Resolver-Kontext. Der dritte Typ beschreibt das Submit-Ergebnis.

## 05–15 · Fachlicher Zusammenhang

**Warum könnte ein Onlineauftrag einen alten Raum enthalten?**

Der Entwurf ist für komfortables Bearbeiten optimiert. Der Auftrag beschreibt eine fachliche Aktion. Eine reine Funktion übernimmt nur ausdrücklich zugelassene Eigenschaften, ergänzt die Kurs-ID und entfernt room für Online. Die API bestimmt den Preis anhand des Kurses.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const location = v.mode === "onsite" ? { room: v.room } : {}
```

Weshalb verwenden wir im zweiten Fall ein leeres Objekt?

**Antwort zum Ausschnitt** · Beim Einfügen in den Auftrag wird dadurch kein Schlüssel für den Raum angelegt.

## 15–25 · Live-Demo

Trage B12 ein und wechsle auf Online. Vergleiche am Breakpoint den Entwurf mit dem Ergebnis von toRequest. Untersuche mit dem in-Operator, ob room wirklich fehlt.

**Falls die Gruppe festhängt** · Ein pauschaler Spread des Entwurfs transportiert auch zukünftige Hilfsfelder. Lasse die Gruppe ein fiktives internes Notizfeld ergänzen und seinen Weg verfolgen.

## 25–45 · Umsetzung im Tandem

1. Schreibe toRequest für courseId und Valid.
2. Übernimm Kontakt, Personen, Format und Tage.
3. Ergänze room ausschließlich für onsite.
4. Übergib die ID von Booking an den Hook.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Schreibe zwei kleine Tests für die Präsenz und Abwesenheit des Raum-Schlüssels.

## 45–55 · Abnahme

Die Onlinevariante hat keinen Schlüssel room. Die Präsenzvariante enthält B12. In beiden Aufträgen ist days numerisch und es fehlt jede Preisinformation.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist room mit leerem Inhalt etwas anderes als ein fehlender Schlüssel?

**Musterantwort** · Ein API-Vertrag kann zwischen nicht übermittelt und ausdrücklich geleert unterscheiden.

Nächste Stunde · Kapazität als fachlicher Formularfehler. Darf ein Team mit vier Personen buchen, wenn das Schema vier erlaubt, der Kurs aber nur drei Plätze hat?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z14/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -4,5 +4,5 @@
 import { Contact, Delivery, People, Estimate, DraftActions } from "./Fields";
 export function Booking({ course }: { course: Course }) {
-  const { form, submit } = useBooking();
+  const { form, submit } = useBooking(course.id);
   return (
     <section>
```

### model.ts

```diff
--- Start/model.ts
+++ Ziel/model.ts
@@ -35,2 +35,13 @@
 export type Draft = z.input<typeof schema>;
 export type Valid = z.output<typeof schema>;
+export function toRequest(courseId: string, v: Valid) {
+  return {
+    courseId,
+    contact: v.contact,
+    mode: v.mode,
+    days: v.days,
+    people: v.people,
+    ...(v.mode === "onsite" ? { room: v.room } : {}),
+  };
+}
+export type Payload = ReturnType<typeof toRequest>;
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,7 +1,7 @@
 import { zodResolver } from "@hookform/resolvers/zod";
 import { useForm } from "react-hook-form";
-import { schema, type Draft, type Valid } from "./model";
+import { schema, toRequest, type Draft, type Valid } from "./model";
 export type { Draft };
-export function useBooking() {
+export function useBooking(courseId: string) {
   const form = useForm<Draft, unknown, Valid>({
     resolver: zodResolver(schema),
@@ -15,5 +15,7 @@
     },
   });
-  const submit = form.handleSubmit((data) => console.log(data));
+  const submit = form.handleSubmit((data) =>
+    console.log(toRequest(courseId, data)),
+  );
   return { form, submit };
 }
```

