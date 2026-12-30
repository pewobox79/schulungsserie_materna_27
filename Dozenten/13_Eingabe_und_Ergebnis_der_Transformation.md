# 13 · Eingabe und Ergebnis der Transformation

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S13/` · `Fields.tsx`, `model.ts`, `useBooking.ts`

**Lernziel** · Du kannst am Breakpoint erklären, warum days im Feld Text und im erfolgreichen Submit eine Zahl ist.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 12 · Warum zeigen wir den Fehler an der späteren Zeile?

**Erwarteter Anschluss** · Das ist die gewählte Korrekturregel. Das erste Vorkommen gilt als Referenz.

## 05–15 · Fachlicher Zusammenhang

**Weshalb zeigt der Editor für das Erinnerungsfeld einen String, obwohl der Auftrag eine Zahl benötigt?**

Das native Eingabefeld liefert Text. Die Regex beschränkt die erlaubte Schreibweise auf eine Ziffer von 1 bis 7. Erst danach wird Number angewendet. z.input beschreibt den Entwurf, z.output den gültigen Wert. Das dritte Generic von useForm benennt das transformierte Ergebnis.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
type Draft = z.input<typeof schema>
type Valid = z.output<typeof schema>
```

Warum können zwei Typen aus demselben Schema verschieden sein?

**Antwort zum Ausschnitt** · Das Schema kann zwischen Eingabe und Ausgabe transformieren. Im Projekt ändert days seinen Typ.

## 15–25 · Live-Demo

Vergleiche Number für leeren Text und für 2.5. Setze im Submit einen Breakpoint. Lies getValues für days und danach den Typ von data.days. Lass erklären, weshalb beide Werte gleichzeitig richtig sind.

**Falls die Gruppe festhängt** · Wenn eine Zahl bereits am Schemaeingang ankommt, prüfe valueAsNumber oder eine frühere Umwandlung. Es soll genau eine Stelle für die Umwandlung geben.

## 25–45 · Umsetzung im Tandem

1. Ergänze days mit dem Starttext 1.
2. Prüfe die Schreibweise und transformiere zu number.
3. Verwende Draft, unknown und Valid bei useForm und in den typisierten Kontextzugriffen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Erweitere den zulässigen Bereich bis 14 und trenne Schreibweise und numerische Grenzen.

## 45–55 · Abnahme

Leer, 0, 08 und 2.5 scheitern. Die Eingabe 3 ergibt im Submit eine Zahl. Verwerfen stellt den Text 1 her.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Was repräsentiert unknown in der Mitte?

**Musterantwort** · Hier definieren wir keinen eigenen Resolver-Kontext. Der dritte Typ beschreibt das Submit-Ergebnis.

Nächste Stunde · Den Buchungsauftrag explizit aufbauen. Warum könnte ein Onlineauftrag einen alten Raum enthalten?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z13/`.

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -5,10 +5,10 @@
   useFieldArray,
 } from "react-hook-form";
-import type { Draft } from "./useBooking";
+import type { Draft, Valid } from "./model";
 export function Contact() {
   const {
     register,
     formState: { errors },
-  } = useFormContext<Draft>();
+  } = useFormContext<Draft, unknown, Valid>();
   return (
     <>
@@ -24,4 +24,9 @@
         {errors.contact?.message}
       </p>
+      <label>
+        Erinnerung in Tagen
+        <input {...register("days")} />
+        <span role="alert">{errors.days?.message}</span>
+      </label>
     </>
   );
@@ -32,5 +37,5 @@
     register,
     formState: { errors },
-  } = useFormContext<Draft>();
+  } = useFormContext<Draft, unknown, Valid>();
   const mode = useWatch({ control, name: "mode" });
   return (
@@ -86,5 +91,5 @@
     register,
     formState: { errors },
-  } = useFormContext<Draft>();
+  } = useFormContext<Draft, unknown, Valid>();
   const { fields, append, remove } = useFieldArray({ control, name: "people" });
   return (
@@ -123,5 +128,5 @@
 }
 export function Estimate({ price }: { price: number }) {
-  const { control } = useFormContext<Draft>();
+  const { control } = useFormContext<Draft, unknown, Valid>();
   const people = useWatch({ control, name: "people" });
   return (
@@ -135,5 +140,5 @@
     reset,
     formState: { isDirty },
-  } = useFormContext<Draft>();
+  } = useFormContext<Draft, unknown, Valid>();
   return (
     <div>
```

### model.ts

```diff
--- Start/model.ts
+++ Ziel/model.ts
@@ -7,4 +7,8 @@
 export const schema = z
   .object({
+    days: z
+      .string()
+      .regex(/^[1-7]$/, "1 bis 7 Tage")
+      .transform(Number),
     contact: email,
     mode: z.enum(["online", "onsite"]),
@@ -30,2 +34,3 @@
   });
 export type Draft = z.input<typeof schema>;
+export type Valid = z.output<typeof schema>;
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,11 +1,12 @@
 import { zodResolver } from "@hookform/resolvers/zod";
 import { useForm } from "react-hook-form";
-import { schema, type Draft } from "./model";
+import { schema, type Draft, type Valid } from "./model";
 export type { Draft };
 export function useBooking() {
-  const form = useForm<Draft>({
+  const form = useForm<Draft, unknown, Valid>({
     resolver: zodResolver(schema),
     mode: "onBlur",
     defaultValues: {
+      days: "1",
       contact: "",
       mode: "online",
```

