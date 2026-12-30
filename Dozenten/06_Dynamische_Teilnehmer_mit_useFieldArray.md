# 06 · Dynamische Teilnehmer mit useFieldArray

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S06/` · `App.tsx`, `Fields.tsx`, `useBooking.ts`

**Lernziel** · Du kannst Zeilen hinzufügen und entfernen, ohne Eingaben einer falschen Person zuzuordnen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 05 · Weshalb reicht nur onChange nicht aus?

**Erwarteter Anschluss** · Ein kontrolliertes Feld benötigt seinen aktuellen Wert zurück. Für Blur-Prüfung und programmgesteuerten Fokus kommen weitere Verbindungen hinzu.

## 05–15 · Fachlicher Zusammenhang

**Nach dem Entfernen der ersten Person darf die zweite Person ihre Eingaben nicht verlieren. Welche Identität bleibt stabil?**

fields beschreibt die Struktur der Liste. field.id dient React als stabiler Key. Der Index gehört zum aktuellen Feldpfad und kann sich nach remove ändern. Bei append übergeben wir ein vollständiges Ausgangsobjekt. Für laufende Änderungen eines Feldwerts eignen sich registrierte Felder oder ein Abonnement.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const path = `people.${index}.email` as const
```

Was passiert nach dem Löschen der ersten Zeile mit dem zweiten Pfad?

**Antwort zum Ausschnitt** · Aus people.1.email wird people.0.email. Der React-Key bleibt an derselben Zeile.

## 15–25 · Live-Demo

Lege Ada, Bea und Cem an. Schreibe für jede Zeile ID, Index und Pfad auf. Entferne Ada. Lass erklären, warum Bea nun unter people.0.name erreichbar ist, obwohl die React-Identität bestehen bleibt.

**Falls die Gruppe festhängt** · Bei unerwarteten Submits fehlt häufig type=button. Bei wandernden Werten zuerst den Key und anschließend den registrierten Pfad prüfen.

## 25–45 · Umsetzung im Tandem

1. Ergänze people mit name und email sowie einer initialen Zeile.
2. Implementiere People mit append und remove.
3. Begrenze die Oberfläche auf eine bis vier Personen.
4. Verwende row.id als Key und den Index im Feldnamen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Ergänze move und prüfe, ob E-Mail und Name gemeinsam die Position wechseln.

## 45–55 · Abnahme

Nach Entfernen der ersten Zeile bleiben Bea und Cem korrekt zugeordnet. Bei einer Person ist Entfernen gesperrt. Bei vier Personen ist Hinzufügen gesperrt. Kein Listenbutton sendet ab.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist eine generierte Zeilen-ID keine fachliche Teilnehmer-ID?

**Musterantwort** · Sie dient der Identität im Formular und hat keine garantierte Bedeutung in der API.

Nächste Stunde · Preisvorschau ohne zweiten State. Welche Daten bestimmen den Gesamtpreis und wann kann eine gespeicherte Summe veralten?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/usefieldarray)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z06/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -2,5 +2,5 @@
 import { useBooking } from "./useBooking";
 import { FormProvider } from "react-hook-form";
-import { Contact, Delivery } from "./Fields";
+import { Contact, Delivery, People } from "./Fields";
 export function Booking({ course }: { course: Course }) {
   const { form, submit } = useBooking();
@@ -15,4 +15,5 @@
           <Contact />
           <Delivery />
+          <People />
           <button>Prüfen</button>
         </form>
```

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -1,3 +1,8 @@
-import { useFormContext, useWatch, Controller } from "react-hook-form";
+import {
+  useFormContext,
+  useWatch,
+  Controller,
+  useFieldArray,
+} from "react-hook-form";
 import type { Draft } from "./useBooking";
 export function Contact() {
@@ -73,2 +78,37 @@
   );
 }
+export function People() {
+  const { control, register } = useFormContext<Draft>();
+  const { fields, append, remove } = useFieldArray({ control, name: "people" });
+  return (
+    <fieldset>
+      <legend>Teilnehmer</legend>
+      {fields.map((row, i) => (
+        <div className="row" key={row.id}>
+          <label>
+            Name {i + 1}
+            <input {...register(`people.${i}.name`)} />
+          </label>
+          <label>
+            E-Mail {i + 1}
+            <input {...register(`people.${i}.email`)} />
+          </label>
+          <button
+            type="button"
+            disabled={fields.length === 1}
+            onClick={() => remove(i)}
+          >
+            Entfernen
+          </button>
+        </div>
+      ))}
+      <button
+        type="button"
+        disabled={fields.length >= 4}
+        onClick={() => append({ name: "", email: "" })}
+      >
+        Person hinzufügen
+      </button>
+    </fieldset>
+  );
+}
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -4,9 +4,15 @@
   mode: "online" | "onsite";
   room: string;
+  people: { name: string; email: string }[];
 };
 export function useBooking() {
   const form = useForm<Draft>({
     mode: "onBlur",
-    defaultValues: { contact: "", mode: "online", room: "" },
+    defaultValues: {
+      contact: "",
+      mode: "online",
+      room: "",
+      people: [{ name: "", email: "" }],
+    },
   });
   const submit = form.handleSubmit((data) => console.log("Entwurf", data));
```

