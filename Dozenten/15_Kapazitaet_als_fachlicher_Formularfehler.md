# 15 · Kapazität als fachlicher Formularfehler

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S15/` · `App.tsx`, `useBooking.ts`

**Lernziel** · Du kannst eine formweite Kapazitätsgrenze prüfen und den Versand eines zu großen Teams verhindern.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 14 · Warum ist room mit leerem Inhalt etwas anderes als ein fehlender Schlüssel?

**Erwarteter Anschluss** · Ein API-Vertrag kann zwischen nicht übermittelt und ausdrücklich geleert unterscheiden.

## 05–15 · Fachlicher Zusammenhang

**Darf ein Team mit vier Personen buchen, wenn das Schema vier erlaubt, der Kurs aber nur drei Plätze hat?**

Das Schema begrenzt die allgemeine Gruppengröße. Die tatsächliche Kapazität hängt vom aktuellen Kurs ab. Nach erfolgreicher Strukturprüfung vergleicht der Hook die Anzahl mit free. Ein Fehler auf root.capacity betrifft die gesamte Anmeldung. Der Wert kann bis zur Buchung veralten.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
if (data.people.length > free) return
```

Was fehlt, damit der Abbruch für die Person verständlich ist?

**Antwort zum Ausschnitt** · Vor dem Rücksprung braucht es einen Fehler mit einer sichtbaren, korrigierbaren Meldung.

## 15–25 · Live-Demo

Erstelle vier vollständig gültige Personen für React. Zeige, dass die Einzelregeln bestehen. Halte unmittelbar vor dem Auftrag an und vergleiche Gruppengröße und Restplätze.

**Falls die Gruppe festhängt** · Wenn trotz Meldung ein Auftrag erscheint, fehlt der frühe Rücksprung nach setError. Der Aufruf selbst beendet die Funktion nicht.

## 25–45 · Umsetzung im Tandem

1. Übergib free an useBooking.
2. Setze bei zu wenigen freien Plätzen den Fehler root.capacity, brich den Submit ab und zeige den Hinweis vor den Aktionen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Vergleiche den Grenzfall genau drei mit vier Personen. Erkläre, wieso der Operator größer und nicht größer gleich lautet.

## 45–55 · Abnahme

Vier gültige Personen für React erzeugen eine Gruppenmeldung und keinen Auftrag. Nach Entfernen einer Person und erneutem Absenden wird der Auftrag ausgegeben.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum muss der Server die Kapazität ebenfalls prüfen?

**Musterantwort** · Zwischen Anzeige und Submit kann ein anderes Team denselben Platz buchen.

Nächste Stunde · Die Antwort der API absichern. Wer überprüft, ob der Server freie Plätze versehentlich als Text sendet?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z15/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -4,5 +4,5 @@
 import { Contact, Delivery, People, Estimate, DraftActions } from "./Fields";
 export function Booking({ course }: { course: Course }) {
-  const { form, submit } = useBooking(course.id);
+  const { form, submit } = useBooking(course.id, course.free);
   return (
     <section>
@@ -17,4 +17,5 @@
           <People />
           <Estimate price={course.price} />
+          <p role="alert">{form.formState.errors.root?.capacity?.message}</p>
           <DraftActions />
           <button>Prüfen</button>
```

### useBooking.ts

```diff
--- Start/useBooking.ts
+++ Ziel/useBooking.ts
@@ -3,5 +3,5 @@
 import { schema, toRequest, type Draft, type Valid } from "./model";
 export type { Draft };
-export function useBooking(courseId: string) {
+export function useBooking(courseId: string, free: number) {
   const form = useForm<Draft, unknown, Valid>({
     resolver: zodResolver(schema),
@@ -15,7 +15,11 @@
     },
   });
-  const submit = form.handleSubmit((data) =>
-    console.log(toRequest(courseId, data)),
-  );
+  const submit = form.handleSubmit((data) => {
+    if (data.people.length > free) {
+      form.setError("root.capacity", { message: "Zu wenige Plätze" });
+      return;
+    }
+    console.log(toRequest(courseId, data));
+  });
   return { form, submit };
 }
```

