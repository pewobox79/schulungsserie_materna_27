# 07 · Preisvorschau ohne zweiten State

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S07/` · `App.tsx`, `Fields.tsx`

**Lernziel** · Du kannst den Gesamtpreis aus einem beobachteten Formularwert und einem Kurspreis berechnen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 06 · Warum ist eine generierte Zeilen-ID keine fachliche Teilnehmer-ID?

**Erwarteter Anschluss** · Sie dient der Identität im Formular und hat keine garantierte Bedeutung in der API.

## 05–15 · Fachlicher Zusammenhang

**Welche Daten bestimmen den Gesamtpreis und wann kann eine gespeicherte Summe veralten?**

Der Einzelpreis stammt aus dem Kurs. Die Anzahl stammt aus dem Entwurf. Die Summe ist das Produkt beider Eingaben. Eine zusätzliche State-Variable müsste bei append, remove, reset und Preisänderungen nachgeführt werden. Ein direkt berechneter Wert bleibt bei jedem Render konsistent.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const amount = people.length * price
```

Wann ist diese Berechnung falsch, obwohl die Formel stimmt?

**Antwort zum Ausschnitt** · Wenn eine Eingabe aus einem veralteten Snapshot gelesen wird oder der Preis nicht zum gewählten Kurs gehört.

## 15–25 · Live-Demo

Schreibe die Formel auf. Ändere zuerst die Zahl der Personen und anschließend nur den Namen. Zeige, dass ein Abonnement des ganzen Arrays auch auf Namensänderungen reagieren kann. Unterscheide korrekte Berechnung und Optimierung.

**Falls die Gruppe festhängt** · Wer fields als vollständigen Live-Entwurf liest, verwechselt Struktur mit aktuellen Werten. Für eine reine Längenanzeige wäre die Länge der Feldliste ebenfalls nutzbar.

## 25–45 · Umsetzung im Tandem

1. Baue Estimate mit price als Prop und useWatch für people.
2. Zeige die Zahl der Plätze und den Preis in output.
3. Verwende keinen Effekt und keinen zusätzlichen State.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Verwende Intl.NumberFormat für einen deutschen Eurobetrag.

## 45–55 · Abnahme

Eine Person kostet 240 €, drei Personen 720 €. Nach Entfernen einer Zeile stehen 480 € in der Vorschau. Umbenennen verändert die Summe nicht.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum wird der Preis später nicht als verbindlicher Betrag gesendet?

**Musterantwort** · Die API kennt den gültigen Tarif und berechnet die bestätigte Summe selbst.

Nächste Stunde · Entwurf verwerfen und Ausgangswerte verstehen. Wie erkennt das Formular, dass alle Änderungen zurückgenommen wurden?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/usewatch)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z07/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -2,5 +2,5 @@
 import { useBooking } from "./useBooking";
 import { FormProvider } from "react-hook-form";
-import { Contact, Delivery, People } from "./Fields";
+import { Contact, Delivery, People, Estimate } from "./Fields";
 export function Booking({ course }: { course: Course }) {
   const { form, submit } = useBooking();
@@ -16,4 +16,5 @@
           <Delivery />
           <People />
+          <Estimate price={course.price} />
           <button>Prüfen</button>
         </form>
```

### Fields.tsx

```diff
--- Start/Fields.tsx
+++ Ziel/Fields.tsx
@@ -113,2 +113,11 @@
   );
 }
+export function Estimate({ price }: { price: number }) {
+  const { control } = useFormContext<Draft>();
+  const people = useWatch({ control, name: "people" });
+  return (
+    <output>
+      {people.length} Plätze · {people.length * price} €
+    </output>
+  );
+}
```

