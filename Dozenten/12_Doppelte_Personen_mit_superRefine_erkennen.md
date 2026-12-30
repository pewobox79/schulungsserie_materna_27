# 12 · Doppelte Personen mit superRefine erkennen

**Teamakademie · Modul 2 · Zod und fachliche Prüfungen · 60 Minuten**

**Arbeitsbereich** `src/S12/` · `model.ts`

**Lernziel** · Du kannst mehrere Dubletten in einem Prüfdurchlauf finden und den passenden Eingaben zuordnen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 11 · Warum kann ein Hinweis nach dem Wechsel vorübergehend veraltet sein?

**Erwarteter Anschluss** · Die Bedingung hängt von einem weiteren Feld ab. Eine vollständige Prüfung erfolgt spätestens beim Submit.

## 05–15 · Fachlicher Zusammenhang

**Wie zeigen wir zwei verschiedene Dubletten in drei Zeilen gleichzeitig an?**

Die Fachregel vergleicht Teilnehmeradressen unabhängig von der Großschreibung. Ein Set merkt sich bereits beobachtete Schlüssel. Bei jeder Wiederholung erzeugt addIssue eine Meldung mit dem aktuellen Index. Der Kontakt ist ausdrücklich von dieser Liste getrennt.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const path = ["people", index, "email"]
```

Warum ist index hier eine Zahl?

**Antwort zum Ausschnitt** · Der Pfad adressiert das Element eines Arrays und anschließend dessen Eigenschaft.

## 15–25 · Live-Demo

Schreibe a, A und a als lokale Teile derselben Domain auf. Gehe die Liste einmal der Reihe nach durch. Notiere den Set-Inhalt nach jeder Zeile und zeichne die beiden Fehlerpfade ein.

**Falls die Gruppe festhängt** · Ein Set außerhalb der Prüfung behält Werte aus früheren Versuchen. Teste zweimal denselben gültigen Entwurf. Nach dem Ändern einer anderen Zeile erneut absenden.

## 25–45 · Umsetzung im Tandem

1. Ergänze superRefine.
2. Nutze einen frischen Set pro Prüfung und die bereinigte Adresse in Kleinbuchstaben als Vergleichsschlüssel.
3. Melde jede Wiederholung an ihrer E-Mail-Zeile.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Formuliere eine alternative Regel, die alle beteiligten Zeilen einschließlich der ersten markiert.

## 45–55 · Abnahme

Ada@example.org, ada@example.org und ADA@example.org melden beim Submit Fehler in Zeile zwei und drei. Nach unterschiedlichen Adressen besteht der Entwurf.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum zeigen wir den Fehler an der späteren Zeile?

**Musterantwort** · Das ist die gewählte Korrekturregel. Das erste Vorkommen gilt als Referenz.

Nächste Stunde · Eingabe und Ergebnis der Transformation. Weshalb zeigt der Editor für das Erinnerungsfeld einen String, obwohl der Auftrag eine Zahl benötigt?

**Vertiefende Dokumentation** · [Zod](https://zod.dev/basics) · [Zod API](https://zod.dev/api) · [Resolver](https://github.com/react-hook-form/resolvers)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z12/`.

### model.ts

```diff
--- Start/model.ts
+++ Ziel/model.ts
@@ -15,4 +15,17 @@
     path: ["room"],
     message: "Raum erforderlich",
+  })
+  .superRefine((v, ctx) => {
+    const seen = new Set<string>();
+    v.people.forEach((person, i) => {
+      const key = person.email.toLowerCase();
+      if (seen.has(key))
+        ctx.addIssue({
+          code: "custom",
+          path: ["people", i, "email"],
+          message: "Doppelte E-Mail",
+        });
+      seen.add(key);
+    });
   });
 export type Draft = z.input<typeof schema>;
```

