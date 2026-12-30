# 26 · Direktlinks ersetzen die lokale Auswahl

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S26/` · `App.tsx`

**Lernziel** · Du kannst den Kurs allein aus einem kopierten Link wiederherstellen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/26`. Die entsprechende Zielroute beginnt bei `/ziel/26`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 25 · Warum steht die Routerinstanz außerhalb von App?

**Erwarteter Anschluss** · Sie soll nicht bei jedem Render neu entstehen und ihre Navigation verlieren.

## 05–15 · Fachlicher Zusammenhang

**Was muss ein Link enthalten, damit ein anderes Team denselben Kurs öffnen kann?**

Die URL trägt die fachliche Kurs-ID. Die Route liest sie über useParams und reicht sie an Detail weiter. Die Abfrage nutzt weiterhin dieselbe Optionsfunktion. Ein zweiter lokaler Auswahlzustand könnte von der Browserhistorie abweichen und wird deshalb entfernt.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
<Link to="/kurs/$id" params={{ id: course.id }}>Öffnen</Link>
```

Welche Werte sind zur Laufzeit im Link sichtbar?

**Antwort zum Ausschnitt** · Der konkrete Kursbezeichner ersetzt den Platzhalter in der Adresse.

## 15–25 · Live-Demo

Öffne zunächst die alte Ansicht und kopiere nach Auswahl von TypeScript die Adresse. Vergleiche mit dem neuen Pfad kurs/ts. Zeige den Unterschied zwischen dem Platzhalter $id in der Definition und dem Wert ts in der URL.

**Falls die Gruppe festhängt** · Die URL gehört zur Route, die ID zum Query Key und der Entwurf zum Formular. Ein Fehler auf einer Ebene lässt sich nicht durch eine zweite ID-Variable dauerhaft korrigieren.

## 25–45 · Umsetzung im Tandem

1. Ersetze Auswahlbuttons durch Links mit params.
2. Entferne pick und den lokalen ID-State.
3. Lege kurs/$id als Kind an und rendere Detail mit der gelesenen ID.
4. Belasse die Historie zunächst auf Home.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Öffne den ausgebuchten Kurs über einen Direktlink und kontrolliere die Submit-Sperre.

## 45–55 · Abnahme

Der Link für TypeScript endet auf /kurs/ts. Ein Reload zeigt TypeScript mit 210 €. Eine unbekannte ID wird als nicht verfügbar angezeigt. Zurück führt zum Katalog.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum bleibt Detail als eigene Komponente sinnvoll?

**Musterantwort** · Die Datenabfrage und die Darstellung können unabhängig von der Quelle der ID verwendet werden.

Nächste Stunde · Einen teilbaren Verfügbarkeitsfilter entwickeln. Wie wird aus einer frei editierbaren URL eine zuverlässige Filterentscheidung?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)

## Musterlösung im Codevergleich

Vollständiger Zielstand in `src/Z26/`.

### App.tsx

```diff
--- Start/App.tsx
+++ Ziel/App.tsx
@@ -1,4 +1,3 @@
 import { useQuery } from "@tanstack/react-query";
-import { useState } from "react";
 import { catalog, details, orders } from "./queries";
 import { type Course } from "../api";
@@ -44,5 +43,4 @@
 }
 function Home() {
-  const [id, pick] = useState("react");
   const r = useQuery(catalog);
   if (r.isPending) return <p>Katalog lädt …</p>;
@@ -66,8 +64,9 @@
         <article key={c.id}>
           {c.title} · {c.free} frei{" "}
-          <button onClick={() => pick(c.id)}>Öffnen</button>
+          <Link to="/kurs/$id" params={{ id: c.id }}>
+            Öffnen
+          </Link>
         </article>
       ))}
-      <Detail id={id} />
       <History />
     </>
@@ -134,6 +133,15 @@
   ),
 });
+const coursePage = createRoute({
+  getParentRoute: () => root,
+  path: "kurs/$id",
+  component: CoursePage,
+});
+function CoursePage() {
+  const { id } = coursePage.useParams();
+  return <Detail id={id} />;
+}
 const router = createRouter({
-  routeTree: root.addChildren([home, help]),
+  routeTree: root.addChildren([home, help, coursePage]),
   basepath: location.pathname.split("/").slice(0, 3).join("/"),
 });
```

