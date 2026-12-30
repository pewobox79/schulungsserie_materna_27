# 28 · Den Filter über den Detailweg erhalten

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S28/` · `App.tsx`

**Lernziel** · Du kannst eine gefilterte Ansicht über einen direkten Detailaufruf und einen expliziten Rückweg erhalten.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/28`. Die entsprechende Zielroute beginnt bei `/ziel/28`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 27 · Wann müsste show Teil des Query Keys sein?

**Erwarteter Anschluss** · Wenn der Server je nach Modus ein anderes Ergebnis liefert und wir diese Antworten getrennt speichern.

## 05–15 · Fachlicher Zusammenhang

**Warum zeigt der Link zur Liste plötzlich wieder alle Kurse?**

Der Browser-Zurück-Button kennt die Historie. Ein ausdrücklich gesetzter Link erzeugt dagegen ein neues Ziel. Der ursprüngliche Modus muss auf dem Hinweg im Detail-Link und auf dem Rückweg im Listen-Link stehen. Beide Routen prüfen dieselbe Eingabe.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const { show } = coursePage.useSearch()
```

Wann ist der ursprüngliche Modus bereits verloren?

**Antwort zum Ausschnitt** · Wenn der Link zur Detailseite ihn nicht mitgegeben hat.

## 15–25 · Live-Demo

Beginne unter Freie Kurse. Kopiere den Detail-Link in einen leeren Tab ohne Vorgeschichte. Vergleiche dort einen generischen Katalog-Link mit einem Link, der den Modus explizit übernimmt.

**Falls die Gruppe festhängt** · Wird nur der Rückweg angepasst, kann der Modus beim Öffnen der Detailseite bereits fehlen. Prüfe die Adresse vor und nach jedem Klick.

## 25–45 · Umsetzung im Tandem

1. Reiche show über search an die Detailseite weiter.
2. Validiere den Modus dort mit demselben Schema.
3. Ergänze Zur Ergebnisliste mit dem geprüften Wert.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Vergleiche das Verhalten der globalen Katalognavigation mit dem fachlichen Rückweg und beschrifte beide eindeutig.

## 45–55 · Abnahme

Ein aus der gefilterten Übersicht kopierter Detail-Link enthält show=free. Öffnen in einem neuen Tab und Zur Ergebnisliste zeigt nur freie Kurse. Ein Direktlink ohne Modus führt zu Alle.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum genügt history.back hier nicht?

**Musterantwort** · Ein geteilter Direktlink hat im neuen Tab eventuell keine passende vorherige Katalogseite.

Nächste Stunde · Router-Loader und Query-Cache verbinden. Wie vermeiden wir einen separaten Request im Loader und anschließend denselben im Detail?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z28/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -75,5 +75,5 @@
         <article key={c.id}>
           {c.title} · {c.free} frei{" "}
-          <Link to="/kurs/$id" params={{ id: c.id }}>
+          <Link to="/kurs/$id" params={{ id: c.id }} search={{ show }}>
             Öffnen
           </Link>
@@ -150,9 +150,18 @@
   getParentRoute: () => root,
   path: "kurs/$id",
+  validateSearch: (v) => filters.parse(v),
   component: CoursePage,
 });
 function CoursePage() {
   const { id } = coursePage.useParams();
-  return <Detail id={id} />;
+  const { show } = coursePage.useSearch();
+  return (
+    <>
+      <Link to="/" search={{ show }}>
+        Zur Ergebnisliste
+      </Link>
+      <Detail id={id} />
+    </>
+  );
 }
 const router = createRouter({
```

