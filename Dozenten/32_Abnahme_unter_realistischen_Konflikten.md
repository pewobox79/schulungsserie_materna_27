# 32 · Abnahme unter realistischen Konflikten

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S32/` · `App.tsx`

**Lernziel** · Du kannst einen Konflikt vollständig nachstellen und Restplätze, Beleganzahl, Gesamtwert und Filter unabhängig prüfen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/32`. Die entsprechende Zielroute beginnt bei `/ziel/32`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 31 · Warum berechnen wir den bestätigten Betrag nicht aus der Vorschau?

**Erwarteter Anschluss** · Die Vorschau gehört zum Entwurf. Die tatsächlich akzeptierte Summe stammt aus der Antwort.

## 05–15 · Fachlicher Zusammenhang

**Wie weisen wir nach, dass Filter, Kapazität, Beleg und Gesamtwert dieselbe Buchung beschreiben?**

Für eine Abnahme braucht es überprüfbare Regeln über mehrere Ansichten. Ein gescheiterter Auftrag darf weder freie Plätze verringern noch den Gesamtwert erhöhen. Bei null freien Plätzen muss die Detailseite den Zustand erklären. Die Gesamtsumme ergibt sich aus den bestätigten Aufträgen.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const sum = orders.reduce((acc, order) => acc + order.total, 0)
```

Welchen konkreten Fehler verhindert die Null am Ende?

**Antwort zum Ausschnitt** · Eine leere Liste liefert den Startwert 0 und löst keine Ausnahme wegen eines fehlenden ersten Elements aus.

## 15–25 · Live-Demo

Starte mit zurückgesetzten Labordaten. Öffne in A React über Freie Kurse und bereite drei Personen vor. Buche in B eine Person. Sende A, korrigiere den Konflikt auf zwei Personen und kehre über Zur Ergebnisliste zurück. Lass jede Zahl vor dem Klick vorhersagen.

**Falls die Gruppe festhängt** · Bei falscher Summe zuerst den Laborbestand und die Anzahl erfolgreicher POSTs kontrollieren. Fehlgeschlagene Versuche und Vorschauwerte gehören nicht in die Rechnung.

## 25–45 · Umsetzung im Tandem

1. Kennzeichne ausgebuchte Details und sperre das gesamte Formular bei null.
2. Berechne in History die Summe aller bestätigten Beträge mit reduce und dem Startwert 0.
3. Führe die Zwei-Tab-Abnahme und npm test durch.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Formuliere eine zusätzliche Regression für einen abgelehnten Kontakt und prüfe, dass der Gesamtwert unverändert bleibt.

## 45–55 · Abnahme

B erhält 240 €. A bekommt zuerst 409 und nach Korrektur 480 €. Der Verlauf hat zwei Belege über zusammen 720 €. Freie Kurse enthält nur TypeScript. Alle zeigt React mit null Plätzen. Das React-Formular ist gesperrt.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Welche Ebene entscheidet jeweils über Entwurf, Kapazität und Filter?

**Musterantwort** · React Hook Form verwaltet den Entwurf, der Server entscheidet über die Kapazität, Query hält deren beobachtete Kopie und der Router trägt den Filter.

Abschluss · Zeigt bei der Übergabe je eine Stelle für Entwurf, Auftrag, Serverantwort und Filter. Nennt eine noch fehlende Absicherung für den Produktiveinsatz.

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z32/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -25,4 +25,5 @@
         {course.free} frei · {course.price} € pro Person
       </p>
+      {!course.free && <p role="status">Ausgebucht</p>}
       <FormProvider {...form}>
         <form
@@ -33,5 +34,5 @@
           onSubmit={submit}
         >
-          <fieldset disabled={mutation.isPending}>
+          <fieldset disabled={mutation.isPending || !course.free}>
             <Contact />
             <Delivery />
@@ -43,9 +44,5 @@
           </fieldset>
           <p role="status">
-            {mutation.isPending
-              ? "Sende …"
-              : mutation.isSuccess
-                ? "Gebucht"
-                : mutation.error?.message}
+            {mutation.isPending ? "Sende …" : mutation.error?.message}
           </p>
         </form>
@@ -110,6 +107,8 @@
   if (!r.data)
     return <p>{r.isError ? "Verlauf nicht verfügbar" : "Verlauf lädt …"}</p>;
+  const total = r.data.reduce((sum, o) => sum + o.total, 0);
   return (
     <section>
+      <p>Gesamtwert: {total} €</p>
       <h2>Buchungen ({r.data.length})</h2>
       {r.data.map((x) => (
```

