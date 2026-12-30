# 11 · Eine bedingte Pflichtangabe mit refine

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S11/` · `Fields.tsx`, `model.ts`

**Lernziel** · Du kannst eine Pflichtangabe in Abhängigkeit von einem zweiten Feld formulieren.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 10 · Wo wird der Meldungstext gepflegt?

**Erwarteter Anschluss** · Die fachliche Regel im Schema liefert den Text. Die Oberfläche bestimmt seine Platzierung.

## 05–15 · Fachlicher Zusammenhang

**Warum kann room kein allgemeines Pflichtfeld sein?**

Ob Raum benötigt wird, hängt vom Format ab. Eine Objektregel sieht beide Eigenschaften. Der Pfad room bestimmt, an welcher Stelle die Verletzung gemeldet wird. trim läuft vor dem Vergleich. Ein bei Online ausgeblendeter Raum darf im Entwurf bestehen bleiben.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const valid = mode === "online" || room.trim().length > 0
```

In welchem der vier Fälle ist die Aussage falsch?

**Antwort zum Ausschnitt** · Nur bei Vor Ort und einem nach trim leeren Raum.

## 15–25 · Live-Demo

Erstelle eine kleine Wahrheitstabelle aus Online oder Vor Ort und leerem oder gefülltem Raum. Teste danach nur Leerzeichen. Unterscheide die Entscheidung des Schemas vom Zeitpunkt der erneuten Formularprüfung.

**Falls die Gruppe festhängt** · Ein Fehler ohne konkreten path erscheint nicht automatisch am Raumfeld. Lies im Fehlerobjekt nach, an welchem Schlüssel er liegt.

## 25–45 · Umsetzung im Tandem

1. Implementiere refine auf dem Objekt.
2. Erlaube Online ohne Raum.
3. Verlange für Vor Ort einen bereinigten Raum und gib die Meldung unter dem sichtbaren Feld aus.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Erprobe trigger für room beim Formatwechsel und bespreche, ob sofortige Hinweise erwünscht sind.

## 45–55 · Abnahme

Online ohne Raum besteht. Vor Ort mit Leerzeichen scheitert. B12 besteht. Wechsel anschließend zu Online und sende erneut ab.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum kann ein Hinweis nach dem Wechsel vorübergehend veraltet sein?

**Musterantwort** · Die Bedingung hängt von einem weiteren Feld ab. Eine vollständige Prüfung erfolgt spätestens beim Submit.

Nächste Stunde · Doppelte Personen mit superRefine erkennen. Wie zeigen wir zwei verschiedene Dubletten in drei Zeilen gleichzeitig an?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z11/`.

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -28,5 +28,9 @@
 }
 export function Delivery() {
-  const { control, register } = useFormContext<Draft>();
+  const {
+    control,
+    register,
+    formState: { errors },
+  } = useFormContext<Draft>();
   const mode = useWatch({ control, name: "mode" });
   return (
@@ -48,4 +52,5 @@
           Raum
           <input {...register("room")} />
+          <span role="alert">{errors.room?.message}</span>
         </label>
       )}
```

### model.ts

```diff
--- Start/model.ts
+++ Ziel/model.ts
@@ -5,9 +5,14 @@
   email,
 });
-export const schema = z.object({
-  contact: email,
-  mode: z.enum(["online", "onsite"]),
-  room: z.string().trim(),
-  people: z.array(person).min(1).max(4),
-});
+export const schema = z
+  .object({
+    contact: email,
+    mode: z.enum(["online", "onsite"]),
+    room: z.string().trim(),
+    people: z.array(person).min(1).max(4),
+  })
+  .refine((v) => v.mode === "online" || !!v.room, {
+    path: ["room"],
+    message: "Raum erforderlich",
+  });
 export type Draft = z.input<typeof schema>;
```

