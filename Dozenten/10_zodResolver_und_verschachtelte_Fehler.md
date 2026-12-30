# 10 · zodResolver und verschachtelte Fehler

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S10/` · `Fields.tsx`, `useBooking.ts`

**Lernziel** · Du kannst eine Zod-Meldung an der richtigen Tabellenzeile darstellen und den ungültigen Submit nachweisen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 09 · Weshalb ist die sichtbare Formularoberfläche noch unverändert?

**Erwarteter Anschluss** · Der Callback liest das Prüfergebnis nur aus und trägt keine Fehler in React Hook Form ein.

## 05–15 · Fachlicher Zusammenhang

**Wer ordnet die Meldung aus people.1.name dem richtigen Feld zu?**

Der Resolver erhält die aktuellen Werte und übersetzt die Zod-Issues in die Fehlerstruktur von React Hook Form. handleSubmit ruft bei Erfolg den Callback mit den geparsten Werten auf. Beim Fehlschlag geht die Meldung an das passende Feld. Die erste Person hat Index null.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
errors.people?.[index]?.email?.message
```

Welche Elemente dieses Pfads dürfen fehlen?

**Antwort zum Ausschnitt** · Die Fehlerliste, der Eintrag und der einzelne E-Mail-Fehler können jeweils fehlen.

## 15–25 · Live-Demo

Lasse die zweite Person ungültig. Vergleiche den Zod-Pfad aus dem vorherigen Versuch mit errors.people?.[1]?.name. Setze einen Breakpoint in den gültigen Callback und sende erneut ab.

**Falls die Gruppe festhängt** · Die optionale Verkettung schützt vor noch nicht vorhandenen Fehlerzweigen. Ein Index außerhalb des jeweiligen map-Aufrufs zeigt oft auf die falsche Zeile.

## 25–45 · Umsetzung im Tandem

1. Aktiviere zodResolver mit schema.
2. Entferne die alte Kontaktregel und safeParse im Submit.
3. Zeige Fehler für Name und E-Mail direkt an der jeweiligen Zeile.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Ergänze einen zweiten handleSubmit-Callback und protokolliere die Fehlerstruktur beim ungültigen Submit.

## 45–55 · Abnahme

Eine ungültige zweite Adresse markiert nur das zugehörige Feld. Der gültige Callback bleibt aus. Nach Korrektur erscheint das bereinigte Objekt in der Konsole.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Wo wird der Meldungstext gepflegt?

**Musterantwort** · Die fachliche Regel im Schema liefert den Text. Die Oberfläche bestimmt seine Platzierung.

Nächste Stunde · Eine bedingte Pflichtangabe mit refine. Warum kann room kein allgemeines Pflichtfeld sein?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z10/`.

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -18,7 +18,5 @@
           aria-invalid={!!errors.contact}
           aria-describedby="contact-error"
-          {...register("contact", {
-            validate: (v) => v.includes("@") || "Kontakt prüfen",
-          })}
+          {...register("contact")}
         />
       </label>
@@ -79,5 +77,9 @@
 }
 export function People() {
-  const { control, register } = useFormContext<Draft>();
+  const {
+    control,
+    register,
+    formState: { errors },
+  } = useFormContext<Draft>();
   const { fields, append, remove } = useFieldArray({ control, name: "people" });
   return (
@@ -89,8 +91,10 @@
             Name {i + 1}
             <input {...register(`people.${i}.name`)} />
+            <span role="alert">{errors.people?.[i]?.name?.message}</span>
           </label>
           <label>
             E-Mail {i + 1}
             <input {...register(`people.${i}.email`)} />
+            <span role="alert">{errors.people?.[i]?.email?.message}</span>
           </label>
           <button
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,2 +1,3 @@
+import { zodResolver } from "@hookform/resolvers/zod";
 import { useForm } from "react-hook-form";
 import { schema, type Draft } from "./model";
@@ -4,4 +5,5 @@
 export function useBooking() {
   const form = useForm<Draft>({
+    resolver: zodResolver(schema),
     mode: "onBlur",
     defaultValues: {
@@ -12,7 +14,5 @@
     },
   });
-  const submit = form.handleSubmit((data) =>
-    console.log(schema.safeParse(data)),
-  );
+  const submit = form.handleSubmit((data) => console.log(data));
   return { form, submit };
 }
```

