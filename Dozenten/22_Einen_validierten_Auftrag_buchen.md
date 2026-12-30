# 22 · Einen validierten Auftrag buchen

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S22/` · `App.tsx`, `useBooking.ts`

**Lernziel** · Du kannst einen geprüften Gruppenauftrag versenden und seinen HTTP-Status vom Formularstatus unterscheiden.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 21 · Warum ist eine leere Historie ein Erfolg?

**Erwarteter Anschluss** · Ein gültiges leeres Array beantwortet die Frage vollständig. Es wurden noch keine Buchungen gespeichert.

## 05–15 · Fachlicher Zusammenhang

**Wie unterscheiden wir einen gültigen Submit von einer erfolgreich gespeicherten Buchung?**

Die Gruppe kennt mutate bereits. Hier zählt die Übergabegrenze. Der Hook baut aus Valid einen Payload. Die Mutation ruft die HTTP-API auf und prüft den Beleg. mutate startet die asynchrone Arbeit und gibt kein Promise für handleSubmit zurück. Deshalb sperrt mutation.isPending das Formular.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
mutation.mutate(toRequest(courseId, data))
```

Welche Funktion bestimmt die Form der Nutzdaten?

**Antwort zum Ausschnitt** · toRequest erzeugt den Auftrag. mutate reicht ihn an die Mutation weiter.

## 15–25 · Live-Demo

Lasse einen Teilnehmer die vorhandene Mutationserfahrung in einer Minute zusammenfassen. Zeige im Netzwerk-Tab zuerst eine ungültige Abgabe ohne Request und anschließend eine gültige mit POST. Vergleiche Payload und Antwort.

**Falls die Gruppe festhängt** · isSubmitting kann hier früher enden als der Request. Wer die Lebensdauer angleichen will, muss ein Promise zurückgeben und dessen Fehler behandeln.

## 25–45 · Umsetzung im Tandem

1. Ergänze useMutation in useBooking.
2. Übermittle den Auftrag an orders, prüfe receiptSchema und zeige Status und Fehler an.
3. Sperre das Fieldset beim Senden und verhindere Buchungen bei null Plätzen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Untersuche im Debugger, welche Variablen der mutationFn tatsächlich übergeben werden.

## 45–55 · Abnahme

Ein ungültiger Name erzeugt keinen POST. Eine gültige Einzelbuchung ergibt 201 und 240 €. Die Zahl im Katalog bleibt in diesem Zwischenstand veraltet. Ein Reload zeigt den gespeicherten Stand.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum ist ein erfolgreicher POST noch kein aktualisierter Katalog?

**Musterantwort** · Der Schreibvorgang und die beobachteten Leseergebnisse haben getrennte Zustände.

Nächste Stunde · Drei Cache-Einträge nachführen. Welche Ansichten müssen nach genau einer Buchung aktualisiert sein?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z22/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -7,5 +7,5 @@
 import { Contact, Delivery, People, Estimate, DraftActions } from "./Fields";
 export function Booking({ course }: { course: Course }) {
-  const { form, submit } = useBooking(course.id, course.free);
+  const { form, submit, mutation } = useBooking(course.id, course.free);
   return (
     <section>
@@ -16,11 +16,20 @@
       <FormProvider {...form}>
         <form noValidate onSubmit={submit}>
-          <Contact />
-          <Delivery />
-          <People />
-          <Estimate price={course.price} />
-          <p role="alert">{form.formState.errors.root?.capacity?.message}</p>
-          <DraftActions />
-          <button>Prüfen</button>
+          <fieldset disabled={mutation.isPending}>
+            <Contact />
+            <Delivery />
+            <People />
+            <Estimate price={course.price} />
+            <p role="alert">{form.formState.errors.root?.capacity?.message}</p>
+            <DraftActions />
+            <button disabled={!course.free}>Buchen</button>
+          </fieldset>
+          <p role="status">
+            {mutation.isPending
+              ? "Sende …"
+              : mutation.isSuccess
+                ? "Gebucht"
+                : mutation.error?.message}
+          </p>
         </form>
       </FormProvider>
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,3 +1,6 @@
 import { zodResolver } from "@hookform/resolvers/zod";
+import { useMutation } from "@tanstack/react-query";
+import { request } from "../api";
+import { receiptSchema, type Payload } from "./model";
 import { useForm } from "react-hook-form";
 import { schema, toRequest, type Draft, type Valid } from "./model";
@@ -15,4 +18,8 @@
     },
   });
+  const mutation = useMutation({
+    mutationFn: async (payload: Payload) =>
+      receiptSchema.parse(await request("orders", payload)),
+  });
   const submit = form.handleSubmit((data) => {
     if (data.people.length > free) {
@@ -20,6 +27,6 @@
       return;
     }
-    console.log(toRequest(courseId, data));
+    mutation.mutate(toRequest(courseId, data));
   });
-  return { form, submit };
+  return { form, submit, mutation };
 }
```

