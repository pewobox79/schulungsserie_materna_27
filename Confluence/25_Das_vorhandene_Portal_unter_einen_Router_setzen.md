# 25 · Das vorhandene Portal unter einen Router setzen

**Teamakademie · Modul 4 · TanStack Router und Abnahme · 60 Minuten**

**Arbeitsbereich** `src/S25/` · `App.tsx`

**Lernziel** · Du kannst eine vorhandene Ansicht als Indexroute in einen gemeinsamen Seitenrahmen integrieren.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12. Beginnt mit frischem Laborbestand. Für Zwei-Tab-Tests nur einmal vor dem Öffnen des zweiten Tabs zurücksetzen. Die Übungsroute beginnt bei `/start/25`. Die entsprechende Zielroute beginnt bei `/ziel/25`.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 24 · Warum löst eine Client-Sperre das Konkurrenzproblem nicht?

## 05–15 · Fachlicher Zusammenhang

**Wer bleibt beim Wechsel zur Hilfe montiert und welcher Zustand geht verloren?**

Der gemeinsame Rahmen liegt in der Root-Route. Outlet zeigt die passende Kindroute. Home enthält den bisherigen Arbeitsplatz. Der QueryClient liegt außerhalb des Routers und überlebt interne Navigation. Lokale Formularwerte gehören weiterhin zur entfernten Komponente.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const root = createRootRoute({ component: () => <Outlet /> })
```

Was fehlt bei einer sichtbaren Navigation ohne Seiteninhalt oft im Layout?

## 15–25 · Beobachtungsauftrag

Zeichne den Baum QueryClientProvider, RouterProvider, Root, Outlet und Home. Entferne Outlet testweise. Erkläre das sichtbare Menü bei fehlendem Inhalt. Stelle Outlet wieder her und wechsle zur Hilfe.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Benenne die bisherige App in Home um.
2. Definiere Root, Index und Hilfe mit Links.
3. Erzeuge den Router auf Modulebene.
4. Nutze als basepath die ersten beiden Laborsegmente inklusive führendem Slash.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Ergänze einen kurzen Hinweis auf den Entwurfsverlust im Hilfetext.

## 45–55 · Abnahme

Hilfe und Katalog sind über Links, Zurück und Vorwärts erreichbar. Nach Wechsel zur Hilfe und zurück ist der ungespeicherte Entwurf verloren. Serverbuchungen bleiben bestehen.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum steht die Routerinstanz außerhalb von App?

Nächste Stunde · Direktlinks ersetzen die lokale Auswahl. Was muss ein Link enthalten, damit ein anderes Team denselben Kurs öffnen kann?

**Vertiefende Dokumentation** · [Routen im Code](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) · [Search](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) · [Externe Daten](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)
