# 04 · Bedingte Felder mit useWatch

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S04/` · `App.tsx`, `Fields.tsx`, `useBooking.ts`

**Lernziel** · Du kannst die Sichtbarkeit eines Felds von einem anderen Wert abhängig machen und den ausgeblendeten Wert im Entwurf überprüfen.

Verwendet nur fiktive Eingaben.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 03 · Warum akzeptiert die Regel ein einzelnes @?

**Erwarteter Anschluss** · Sie prüft ausschließlich das Vorkommen dieses Zeichens. Das vollständige Schema folgt in Stunde 09.

## 05–15 · Fachlicher Zusammenhang

**Das Feld Raum soll nur bei Vor Ort sichtbar sein. Was passiert mit seinem Wert beim Ausblenden?**

useWatch abonniert das Feld mode an der vorhandenen Steuerung. Eine Änderung löst die Neuberechnung der betroffenen Ansicht aus. Mit dem Standard shouldUnregister false darf ein ausgeblendeter Wert im Entwurf bleiben. Sichtbarkeit, fachliche Gültigkeit und späterer Versand sind drei getrennte Entscheidungen.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const mode = useWatch({ control, name: "mode" })
```

Welche Komponente sollte diesen Wert abonnieren?

**Antwort zum Ausschnitt** · Delivery entscheidet über das Raumfeld. Diese Komponente benötigt den aktuellen Wert.

## 15–25 · Live-Demo

Schreibe zuerst getValues für mode in den Renderpfad. Wechsle das Format ohne andere Aktion. Vergleiche nach dem Umbau auf useWatch. Zeige anschließend im Submit, dass ein verborgener Raum noch im Entwurf stehen kann.

**Falls die Gruppe festhängt** · Zufällige Renderdurchläufe können getValues aktuell erscheinen lassen. Die entscheidende Frage lautet, wer die Komponente über eine Änderung informiert.

## 25–45 · Umsetzung im Tandem

1. Erweitere Draft um mode mit online oder onsite und room.
2. Initialisiere beides.
3. Implementiere Delivery mit nativem Select, useWatch für mode und bedingt eingeblendetem Raumfeld.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Wiederhole den Wechsel mit shouldUnregister true und dokumentiere die Auswirkung.

## 45–55 · Abnahme

Vor Ort zeigt Raum. Trage B12 ein, schalte auf Online und wieder zurück. B12 bleibt erhalten. Bei Online ist das Feld verborgen.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum entfernen wir room nicht sofort?

**Musterantwort** · Beim versehentlichen Umschalten soll die Eingabe erhalten bleiben. Der Auftrag filtert sie später heraus.

Nächste Stunde · Controller als Adapter für ein eigenes Feld. Die UI-Komponente erwartet current und choose. Wie lässt sie sich einbinden, wenn sie kein normales Change-Event liefert?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/usewatch)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z04/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -2,5 +2,5 @@
 import { useBooking } from "./useBooking";
 import { FormProvider } from "react-hook-form";
-import { Contact } from "./Fields";
+import { Contact, Delivery } from "./Fields";
 export function Booking({ course }: { course: Course }) {
   const { form, submit } = useBooking();
@@ -14,4 +14,5 @@
         <form noValidate onSubmit={submit}>
           <Contact />
+          <Delivery />
           <button>Prüfen</button>
         </form>
```

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -1,3 +1,3 @@
-import { useFormContext } from "react-hook-form";
+import { useFormContext, useWatch } from "react-hook-form";
 import type { Draft } from "./useBooking";
 export function Contact() {
@@ -24,2 +24,23 @@
   );
 }
+export function Delivery() {
+  const { control, register } = useFormContext<Draft>();
+  const mode = useWatch({ control, name: "mode" });
+  return (
+    <>
+      <label>
+        Format
+        <select {...register("mode")}>
+          <option value="online">Online</option>
+          <option value="onsite">Vor Ort</option>
+        </select>
+      </label>
+      {mode === "onsite" && (
+        <label>
+          Raum
+          <input {...register("room")} />
+        </label>
+      )}
+    </>
+  );
+}
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,8 +1,12 @@
 import { useForm } from "react-hook-form";
-export type Draft = { contact: string };
+export type Draft = {
+  contact: string;
+  mode: "online" | "onsite";
+  room: string;
+};
 export function useBooking() {
   const form = useForm<Draft>({
     mode: "onBlur",
-    defaultValues: { contact: "" },
+    defaultValues: { contact: "", mode: "online", room: "" },
   });
   const submit = form.handleSubmit((data) => console.log("Entwurf", data));
```

