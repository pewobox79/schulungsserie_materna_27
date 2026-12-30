# 02 · Eine Formularinstanz für mehrere Komponenten

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S02/` · `App.tsx`, `Fields.tsx` neu

**Lernziel** · Du kannst ein Formular auf mehrere Komponenten verteilen und nachweisen, dass alle dieselbe Formularinstanz verwenden.

Verwendet nur fiktive Eingaben.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 01 · Was teilt ein zweiter Aufruf von useBooking mit dem ersten?

**Erwarteter Anschluss** · Er verwendet dieselbe Implementierung. Jede Instanz erhält ihre eigene Formularsteuerung.

## 05–15 · Fachlicher Zusammenhang

**Contact soll ausgelagert werden. Weshalb fehlt die Eingabe im Elternformular, wenn Contact selbst useBooking aufruft?**

Ein Hook-Aufruf gehört zur aufrufenden Komponente. Zwei Aufrufe erzeugen zwei unabhängige Formulare. FormProvider stellt die Methoden einer konkreten Instanz für Nachfahren bereit. useFormContext liest die nächstgelegene Instanz. Der Typparameter hilft dem Editor, er verbindet keine Objekte zur Laufzeit.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const { register } = useFormContext<Draft>()
```

Woher kommt die hier gelesene Instanz?

**Antwort zum Ausschnitt** · Aus dem nächstgelegenen FormProvider oberhalb der Komponente im React-Baum.

## 15–25 · Live-Demo

Baue absichtlich ein zweites useBooking in Contact ein. Tippe team@example.org und sende im Elternteil ab. Zeige den leeren Wert im ersten Formular. Ersetze den zweiten Aufruf durch useFormContext und wiederhole exakt dieselbe Eingabe.

**Falls die Gruppe festhängt** · Bei fehlendem Kontext die Grenze des Providers im React-Baum prüfen. Ein Provider, den eine Komponente erst zurückgibt, steht einem Hook in derselben Komponente noch nicht zur Verfügung.

## 25–45 · Umsetzung im Tandem

1. Verschiebe Contact in Fields.tsx.
2. Lege FormProvider mit allen Formularmethoden um das Formular.
3. Verwende useFormContext mit Draft in Contact.
4. Behalte genau einen useBooking-Aufruf.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Setze eine zweite Anzeige neben Contact und bestimme, welchen Provider sie liest.

## 45–55 · Abnahme

Der Kontakt gelangt aus der Kindkomponente in den Submit des Elternteils. Ein zusätzlicher Layout-Wrapper zwischen Provider und Contact ändert nichts.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Wann sind zwei Provider sinnvoll?

**Musterantwort** · Bei zwei unabhängigen Entwürfen mit jeweils eigener Abgabe und eigenem Reset.

Nächste Stunde · Validierung beim Verlassen des Felds. Ein Kontaktfehler soll erst beim Verlassen erscheinen. Welche Rolle spielen Ereignis, Regel und Darstellung?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/useformcontext)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z02/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -1,4 +1,6 @@
 import { demo, type Course } from "../api";
 import { useBooking } from "./useBooking";
+import { FormProvider } from "react-hook-form";
+import { Contact } from "./Fields";
 export function Booking({ course }: { course: Course }) {
   const { form, submit } = useBooking();
@@ -9,11 +11,10 @@
         {course.free} frei · {course.price} € pro Person
       </p>
-      <form noValidate onSubmit={submit}>
-        <label>
-          Kontakt
-          <input {...form.register("contact")} />
-        </label>
-        <button>Prüfen</button>
-      </form>
+      <FormProvider {...form}>
+        <form noValidate onSubmit={submit}>
+          <Contact />
+          <button>Prüfen</button>
+        </form>
+      </FormProvider>
     </section>
   );
```

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -0,0 +1,11 @@
+import { useFormContext } from "react-hook-form";
+import type { Draft } from "./useBooking";
+export function Contact() {
+  const { register } = useFormContext<Draft>();
+  return (
+    <label>
+      Kontakt
+      <input {...register("contact")} />
+    </label>
+  );
+}
```

