# 24 · Serverfehler und konkurrierende Buchungen

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S24/` · `App.tsx`, `useBooking.ts`

**Lernziel** · Du kannst eine Ablehnung einem Feld zuordnen und einen echten Kapazitätskonflikt in zwei Tabs reproduzieren.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 23 · Warum ist ein einzelner Beleg kein Ersatz für die Bestellliste?

**Erwarteter Anschluss** · Er kennt weder alle älteren Aufträge noch deren Sortierung.

## 05–15 · Fachlicher Zusammenhang

**Warum kann eine lokal zulässige Buchung wenige Sekunden später scheitern?**

Eine 422-Antwort benennt hier ein korrigierbares Kontaktfeld. Ein 409-Konflikt bedeutet, dass die tatsächliche Kapazität nicht mehr reicht. Der Hook aktualisiert die betroffenen Ressourcen und erhält den Entwurf. Die lokale Vorprüfung verbessert die Bedienung. Die letzte Entscheidung trifft die API.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
form.setError("contact", { type: "server", message: err.message })
```

Wo würde ein echter Kapazitätskonflikt hingehören?

**Antwort zum Ausschnitt** · Er betrifft die gesamte Buchung. Die UI zeigt ihn beim Auftrag und lädt die Kapazität neu.

## 15–25 · Live-Demo

Öffne zwei Tabs auf demselben Laborserver. Bereite in A drei Personen vor. Buche in B eine Person. Sende A ohne Reload ab. Erkläre den Unterschied zum separaten Test mit belegt@example.org. Die automatische Fokusaktualisierung ist im Labor deaktiviert.

**Falls die Gruppe festhängt** · Wenn beide Tabs verschiedene Server benutzen, gibt es keinen gemeinsamen Bestand. Vergleiche Host und Port. Bei einem Reload verschwindet der lokale Entwurf.

## 25–45 · Umsetzung im Tandem

1. Ordne den Kontaktfehler mit setError zu.
2. Invalidiere bei 409 Katalog und Detail.
3. Setze beim Korrigieren den Mutationsstatus zurück.
4. Lösche den Entwurf nur nach erfolgreicher Buchung.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Vergleiche den Zwei-Tab-Versuch mit dem automatisierten Test für vier gleichzeitige Aufträge.

## 45–55 · Abnahme

belegt@example.org erzeugt 422 am Kontakt. Im Zwei-Tab-Versuch erhält A einen 409, zeigt zwei freie Plätze und behält die Eingaben. Nach Entfernen einer Zeile ist eine neue Buchung möglich.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum löst eine Client-Sperre das Konkurrenzproblem nicht?

**Musterantwort** · Andere Browser und Prozesse teilen diese Sperre nicht. Der Server muss die Vergabe selbst absichern.

Nächste Stunde · Das vorhandene Portal unter einen Router setzen. Wer bleibt beim Wechsel zur Hilfe montiert und welcher Zustand geht verloren?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z24/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -15,5 +15,11 @@
       </p>
       <FormProvider {...form}>
-        <form noValidate onSubmit={submit}>
+        <form
+          onChange={() => {
+            if (!mutation.isPending) mutation.reset();
+          }}
+          noValidate
+          onSubmit={submit}
+        >
           <fieldset disabled={mutation.isPending}>
             <Contact />
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -3,5 +3,5 @@
 import { client } from "../client";
 import { useMutation } from "@tanstack/react-query";
-import { request } from "../api";
+import { request, ApiError } from "../api";
 import { receiptSchema, type Payload } from "./model";
 import { useForm } from "react-hook-form";
@@ -31,4 +31,15 @@
       form.reset();
     },
+    onError: async (err) => {
+      if (err instanceof ApiError && err.field === "contact") {
+        form.setError("contact", { type: "server", message: err.message });
+        return;
+      }
+      if (err instanceof ApiError && err.status === 409)
+        await Promise.all([
+          client.invalidateQueries({ queryKey: catalog.queryKey }),
+          client.invalidateQueries({ queryKey: details(courseId).queryKey }),
+        ]);
+    },
   });
   const submit = form.handleSubmit((data) => {
```

