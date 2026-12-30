# 27 · Einen teilbaren Verfügbarkeitsfilter entwickeln

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S27/` · `App.tsx`

**Lernziel** · Du kannst externe Filterwerte prüfen und eine passende Ansicht ohne zusätzlichen API-Abruf ableiten.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/27`. Die entsprechende Zielroute beginnt bei `/ziel/27`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 26 · Warum bleibt Detail als eigene Komponente sinnvoll?

**Erwarteter Anschluss** · Die Datenabfrage und die Darstellung können unabhängig von der Quelle der ID verwendet werden.

## 05–15 · Fachlicher Zusammenhang

**Wie wird aus einer frei editierbaren URL eine zuverlässige Filterentscheidung?**

Ein Search-Parameter beschreibt die aktuelle Ansicht. validateSearch prüft die externe Eingabe. Das Zod-Enum begrenzt sie auf all und free. catch liefert einen Ersatzwert bei fehlenden oder ungültigen Werten. Die gesamte Liste befindet sich bereits im Cache, daher wird lokal gefiltert.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const show = z.enum(["all", "free"]).catch("all")
```

Schreibt der Ersatzwert die Browseradresse um?

**Antwort zum Ausschnitt** · Er bestimmt den Wert der Auswertung. Eine Bereinigung der sichtbaren Adresse braucht eine Navigation.

## 15–25 · Live-Demo

Ergänze in der Adresse ?show=unbekannt. Vergleiche den Adresstext mit dem geprüften Modus. Beobachte die Zahl der Kurse und der GETs beim Wechsel ohne Seitenreload.

**Falls die Gruppe festhängt** · Wird der Modus zusätzlich lokal gespeichert, kann Zurück einen alten Filter zeigen. Prüfe, ob die Anzeige direkt aus home.useSearch entsteht.

## 25–45 · Umsetzung im Tandem

1. Erstelle das Filterschema und binde es an Home.
2. Ergänze Links für Alle und Freie Kurse.
3. Leite visible und die Trefferzahl aus der geladenen Liste und dem geprüften Modus ab.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Entwerfe einen dritten Modus für ausschließlich ausgebuchte Kurse.

## 45–55 · Abnahme

Mit frischen Labordaten zeigt Alle drei und Freie Kurse zwei Einträge. Ein ungültiger Modus liefert drei Treffer. Der Filterwechsel benötigt keine weitere Kursliste vom Server.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Wann müsste show Teil des Query Keys sein?

**Musterantwort** · Wenn der Server je nach Modus ein anderes Ergebnis liefert und wir diese Antworten getrennt speichern.

Nächste Stunde · Den Filter über den Detailweg erhalten. Warum zeigt der Link zur Liste plötzlich wieder alle Kurse?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z27/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -43,4 +43,5 @@
 }
 function Home() {
+  const { show } = home.useSearch();
   const r = useQuery(catalog);
   if (r.isPending) return <p>Katalog lädt …</p>;
@@ -53,6 +54,16 @@
     );
   if (!r.data.length) return <p>Kein Kurs</p>;
+  const visible = r.data.filter((c) => show === "all" || c.free > 0);
   return (
     <>
+      <nav>
+        <Link to="/" search={{ show: "all" }}>
+          Alle
+        </Link>
+        <Link to="/" search={{ show: "free" }}>
+          Freie Kurse
+        </Link>
+      </nav>
+      <p>{visible.length} Treffer</p>
       <button disabled={r.isFetching} onClick={() => void r.refetch()}>
         Aktualisieren
@@ -61,5 +72,5 @@
         <p role="alert">Letzter Stand · Abruf fehlgeschlagen</p>
       )}
-      {r.data.map((c) => (
+      {visible.map((c) => (
         <article key={c.id}>
           {c.title} · {c.free} frei{" "}
@@ -118,7 +129,10 @@
   ),
 });
+import { z } from "zod";
+const filters = z.object({ show: z.enum(["all", "free"]).catch("all") });
 const home = createRoute({
   getParentRoute: () => root,
   path: "/",
+  validateSearch: (v) => filters.parse(v),
   component: Home,
 });
```

