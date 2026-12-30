# 09 · Ein Schema für den gesamten Entwurf

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S09/` · `model.ts` neu, `useBooking.ts`

**Lernziel** · Du kannst eine verschachtelte Anmeldung zur Laufzeit prüfen und einen Fehlerpfad bis zur betroffenen Person verfolgen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 08 · Warum sagt isDirty nichts über einen erfolgreichen Serveraufruf aus?

**Erwarteter Anschluss** · Der Vergleich bezieht sich auf Formularwerte. Ein Netzwerkstatus wird separat verwaltet.

## 05–15 · Fachlicher Zusammenhang

**Wie überprüfen wir alle Personen unabhängig davon, welche Felder gerade sichtbar sind?**

Ein Objektschema prüft einzelne Eigenschaften. Ein Array-Schema wendet das Personenschema auf jede Zeile an. safeParse liefert ein Ergebnis mit success. Nur der Erfolgszweig enthält die bereinigten Daten. z.input leitet die erwartete Eingabe aus der Definition ab.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const result = schema.safeParse(candidate)
```

Welcher Zugriff ist nur bei result.success erlaubt?

**Antwort zum Ausschnitt** · result.data enthält nur bei Erfolg den geparsten Wert. Sonst wird result.error ausgewertet.

## 15–25 · Live-Demo

Verwende einen gültigen Kontakt und lasse den zweiten Namen leer. Klappe in der Konsole error.issues auf und lies den Pfad von außen nach innen. Ergänze den Namen und untersuche data.

**Falls die Gruppe festhängt** · Wenn der Breakpoint nicht erreicht wird, blockiert eventuell die alte Prüfung des Kontakts. Nutze für diesen Versuch eine gültige Kontaktadresse.

## 25–45 · Umsetzung im Tandem

1. Erstelle model.ts mit wiederverwendbarer E-Mail-Regel, Personenschema und Buchungsschema.
2. Erlaube eine bis vier Personen.
3. Leite Draft ab und protokolliere safeParse im bisherigen Submit.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Prüfe direkt im Editor über ein Testobjekt den Unterschied zwischen einer leeren Liste und einer Liste mit einer leeren Zeile.

## 45–55 · Abnahme

Bei gültigem Kontakt und leerem zweiten Namen enthält der Pfad people, 1, name. Ein gültiger Name mit Randabständen wird bereinigt. Noch erscheint keine Zod-Meldung an der Zeile.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Weshalb ist die sichtbare Formularoberfläche noch unverändert?

**Musterantwort** · Der Callback liest das Prüfergebnis nur aus und trägt keine Fehler in React Hook Form ein.

Nächste Stunde · zodResolver und verschachtelte Fehler. Wer ordnet die Meldung aus people.1.name dem richtigen Feld zu?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z09/`.

### model.ts

```diff
--- Start/model.ts
+++ Ziel/model.ts
@@ -0,0 +1,13 @@
+import { z } from "zod";
+const email = z.string().trim().pipe(z.email("E-Mail prüfen"));
+const person = z.object({
+  name: z.string().trim().min(2, "Mindestens zwei Zeichen"),
+  email,
+});
+export const schema = z.object({
+  contact: email,
+  mode: z.enum(["online", "onsite"]),
+  room: z.string().trim(),
+  people: z.array(person).min(1).max(4),
+});
+export type Draft = z.input<typeof schema>;
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -1,9 +1,5 @@
 import { useForm } from "react-hook-form";
-export type Draft = {
-  contact: string;
-  mode: "online" | "onsite";
-  room: string;
-  people: { name: string; email: string }[];
-};
+import { schema, type Draft } from "./model";
+export type { Draft };
 export function useBooking() {
   const form = useForm<Draft>({
@@ -16,5 +12,7 @@
     },
   });
-  const submit = form.handleSubmit((data) => console.log("Entwurf", data));
+  const submit = form.handleSubmit((data) =>
+    console.log(schema.safeParse(data)),
+  );
   return { form, submit };
 }
```

