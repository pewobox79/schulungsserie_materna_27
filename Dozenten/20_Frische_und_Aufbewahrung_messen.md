# 20 · Frische und Aufbewahrung messen

**Teamakademie · Modul 3 · TanStack Query und HTTP · 60 Minuten**

**Arbeitsbereich** `src/S20/` · `App.tsx`, `queries.ts`

**Lernziel** · Du kannst aus einer Zeitachse vorhersagen, welche Daten verfügbar sind und ob ein Request startet.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 19 · Warum darf der Katalog einen anderen Key als das Detail haben?

**Erwarteter Anschluss** · Liste und einzelner Kurs haben verschiedene Antwortformen und können unabhängig aktualisiert werden.

## 05–15 · Fachlicher Zusammenhang

**Wann wird eine bekannte Detailansicht sofort sichtbar und wann braucht sie eine neue Antwort?**

staleTime misst ab der letzten erfolgreichen Aktualisierung die Frische. gcTime betrifft ungenutzte Cache-Einträge ab Wegfall des letzten Beobachters. Eine abgelaufene Frist startet für sich allein keinen Polling-Abruf. Die Zeiten sind für die Demonstration bewusst kurz gewählt.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const timing = { staleTime: 5_000, gcTime: 15_000 }
```

Was passiert nach acht Sekunden ohne Beobachter?

**Antwort zum Ausschnitt** · Ein frisch geladener Eintrag ist inzwischen veraltet, aber noch vorhanden.

## 15–25 · Live-Demo

Starte jeden Versuch mit frisch geladenem React und wechsle dann zu TypeScript. Kehre nach zwei, acht und siebzehn Sekunden zurück. Filtere im Netzwerk-Tab auf courses/react. Markiere je Versuch vorhandene Daten, Ladehinweis und HTTP-Aufruf.

**Falls die Gruppe festhängt** · Die Messung ist unbrauchbar, wenn der Tab neu geladen wird. Dabei entsteht auch ein neuer QueryClient. Die Zeiten beginnen außerdem an unterschiedlichen Ereignissen.

## 25–45 · Umsetzung im Tandem

1. Konfiguriere fünf Sekunden Frische und fünfzehn Sekunden Aufbewahrung für Details.
2. Zeige die Aktualisierung bei vorhandenen Daten getrennt vom ersten Laden an.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Setze staleTime auf Infinity und beobachte den Wiedereinstieg nach einer vollständigen Entfernung.

## 45–55 · Abnahme

Nach zwei Sekunden ist React sofort ohne Abruf da. Nach acht Sekunden erscheinen alte Daten mit Aktualisierung. Nach siebzehn Sekunden ohne Beobachter kommt der erste Ladezustand zurück.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum bleibt ein aktiver Eintrag nach fünfzehn Sekunden bestehen?

**Musterantwort** · Die Aufbewahrungsfrist für inaktive Einträge hat noch nicht begonnen.

Nächste Stunde · Unabhängige Buchungshistorie. Muss der Verlauf warten, bis die Detaildaten eines Kurses geladen sind?

**Vertiefende Dokumentation** · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Cache-Verhalten](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z20/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -62,4 +62,9 @@
   if (r.isPending) return <p>Details laden …</p>;
   if (r.isError) return <p role="alert">Kurs nicht verfügbar</p>;
-  return <Booking key={id} course={r.data} />;
+  return (
+    <>
+      {r.isFetching && <small>Details aktualisieren …</small>}
+      <Booking key={id} course={r.data} />
+    </>
+  );
 }
```

### queries.ts

```diff
--- Start/queries.ts
+++ Ziel/queries.ts
@@ -9,4 +9,6 @@
 export const details = (id: string) =>
   queryOptions({
+    staleTime: 5000,
+    gcTime: 15000,
     queryKey: ["course", id],
     queryFn: async ({ signal }) =>
```

