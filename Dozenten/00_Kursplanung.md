# Teamakademie · Vom Formular zur Gruppenbuchung

**32 PowerSessions zu je 60 Minuten · React 19 und TypeScript mit Vite**

Ein Team meldet bis zu vier Personen für einen Kurs an. Der Entwurf darf während der Bearbeitung unvollständig sein. Ein abgesendeter Auftrag muss fachlich stimmen. Die API entscheidet anhand der aktuellen Kapazität über die Buchung. Der Verlauf zeigt nur bestätigte Aufträge.

## Voraussetzungen und Einstieg

Komponenten, State, Events, Listen, TypeScript und Promises werden vorausgesetzt. Die bekannten Grundlagen von useMutation werden in Stunde 22 angewendet. Wer neu einsteigt, beginnt direkt mit dem zugehörigen Startordner.

1. Das Projektarchiv entpacken und im Ordner Akademie mit package.json ein Terminal öffnen. Empfohlen wird Node 24 mit npm. Beim ersten Installieren wird Zugriff auf die npm-Registry benötigt.
2. Die Befehle einzeln ausführen. Die von Vite ausgegebene lokale Adresse öffnen.

```bash
npm ci
npm test
npm run dev
```

3. In der Übersicht die gewünschte Stunde auswählen. Bei Stunde 01 nur Dateien in `src/S01` bearbeiten. Der Link Ziel öffnet die vollständige Referenz in `src/Z01`. Der nächste Startordner entspricht dem Ziel der vorherigen Stunde. Eigene Varianten werden nicht automatisch weitergetragen.
4. Zum Schluss `npm run build` ausführen. Der Typcheck erfasst alle Übungsstände. Bei einem Fehler in einem früheren Versuch die eigene Änderung sichern und dessen Startstand aus dem ZIP wiederherstellen.
5. Die Labor-API wird vom Vite-Server bereitgestellt. Für die Produktionsvorschau nach dem Build `npx vite preview` verwenden. Eine bloße statische Kopie von dist enthält keinen Server.

## Testdaten

| Eingabe | Beispiel |
|---|---|
| Kontakt | team@example.org |
| Personen | Ada mit ada@example.org, Bea mit bea@example.org, Cem mit cem@example.org |
| Format | Online oder Vor Ort mit B12 |
| Erinnerung | 1 Tag |
| Ablehnung ab Stunde 22 | belegt@example.org als Kontakt |
| Anfangsbestand | React 3 × 240 €, Barrierefreiheit 0 × 190 €, TypeScript 6 × 210 € |

Pro Person wird ein Platz gebucht. Nur fiktive Daten verwenden. Der lokale Server teilt seine Daten zwischen Tabs und Stunden. Reload löscht den lokalen Entwurf und den Query-Cache, gebuchte Plätze bleiben erhalten. Die Schaltfläche Labordaten zurücksetzen löscht alle Buchungen dieser Serverinstanz. Sie ist für den Beginn eines Versuchs gedacht. Vor einem Zwei-Tab-Test einmal zurücksetzen und erst dann beide Tabs öffnen. Ein Neustart des Servers beginnt ebenfalls mit frischen Daten.

## Orientierung im Code

| Datei | Aufgabe |
|---|---|
| src/main.tsx | Auswahl der Stunde, QueryClientProvider und Navigation im Labor |
| src/api.ts und server.mjs | HTTP-Transport und Laborserver mit 400 ms Wartezeit |
| src/client.ts | Gemeinsamer QueryClient ohne automatische Wiederholungen und ohne Fokus-Refetch |
| App.tsx | Seiten, Darstellung und später der Routenbaum |
| useBooking.ts | Formulareinstieg, Submit und ab Stunde 22 die Mutation |
| Fields.tsx | Formularkomponenten ab Stunde 02 |
| model.ts | Schemas und Auftragsbildung ab Stunde 09 |
| queries.ts | Optionen für die Datenabfragen ab Stunde 17 |

Die Labor-API simuliert ausgewählte Regeln. Sie hat keine Anmeldung, keine dauerhafte Datenbank und keine produktionsreife Eingabeprüfung. Es werden keine E-Mails verschickt. Der Picker ist eine eigene React-Komponente. Für KoliBri müssen die Event- und Fokus-Schnittstellen der tatsächlich eingesetzten Version geprüft werden.

## Hinweise für die Kursleitung

Beginne jede Stunde mit der Startansicht. Zeige den Zielstand erst nach der Vorhersage. Im Live Coding jeweils nur den entscheidenden Mechanismus demonstrieren. Die Gruppe ergänzt die Integration selbst. Nutze den Codevergleich am Ende der Seite, wenn ein Paar nicht weiterkommt. Plus steht für eine Ergänzung, Minus für eine entfernte Zeile. Die vollständige Lösung ist über Ziel im Projekt verfügbar.

**Zeitmanagement.** Plane 5 Minuten für den Rückgriff, 10 für die Erklärung, 10 für den Versuch, 20 für die Aufgabe, 10 für die Abnahme und 5 für die Lernkontrolle. Nach zehn Minuten Partnerarbeit wechseln die Rollen. Die Vertiefung ersetzt verbleibende Übungszeit. Bei Zeitdruck den Zielstand öffnen und die Abnahme gemeinsam durchführen.

**Diagnose.** Vergib an jedem Modulende bis zu drei Punkte. Je ein Punkt gilt dem nachvollziehbaren Normalfall, dem selbst ausgeführten Fehlerfall und einer Erklärung am Code. Bei weniger als zwei Punkten den fehlenden Nachweis in den ersten fünf Minuten der Folgestunde erneut aufgreifen.

| Ende | Nachweis | Typische Lücke |
|---|---|---|
| 08 | Zweite Person hinzufügen, erste löschen, Entwurf verwerfen | Index und Identität verwechselt |
| 16 | Online-Auftrag ohne Raum und mit numerischen Tagen erklären | Rohdaten und Ergebnis verwechselt |
| 24 | 422 und 409 im Netzwerk-Tab unterscheiden | Feldfehler und veraltete Kapazität vermischt |
| 32 | Zwei Buchungen, 720 € und ein freier Kurs im Filter | Filter, Cache oder Belege doppelt gespeichert |

**Für Confluence.** Als übergeordnete Seite die Übersicht verwenden. Darunter vier Modulseiten mit je acht nummerierten Unterseiten anlegen. Die 32 Dateien im Confluence-Paket enthalten keine Musterlösungen. Im Dozentenpaket stehen die vollständigen Unterrichtsseiten einschließlich Antworten. Beide Fassungen haben dieselben Nummern. Den Dozentenbereich getrennt halten. Die Markdown-Dateien verwenden Überschriften, Listen, Tabellen und Codeblöcke. Der Importweg hängt von der jeweiligen Confluence-Installation ab. Der Kurs setzt keine Confluence-Makros voraus.

## Lernpfad

### Modul 1 · Custom Hooks und React Hook Form

Ein Formular über einen eigenen Hook steuern, in Teilkomponenten gliedern und ein Team mit bis zu vier Personen bearbeiten.

- **01** · useBooking als Schnittstelle zu useForm
- **02** · Eine Formularinstanz für mehrere Komponenten
- **03** · Validierung beim Verlassen des Felds
- **04** · Bedingte Felder mit useWatch
- **05** · Controller als Adapter für ein eigenes Feld
- **06** · Dynamische Teilnehmer mit useFieldArray
- **07** · Preisvorschau ohne zweiten State
- **08** · Entwurf verwerfen und Ausgangswerte verstehen

### Modul 2 · Zod und fachliche Prüfungen

Entwurf, geprüfte Werte und API-Auftrag anhand eines konkreten Datensatzes unterscheiden.

- **09** · Ein Schema für den gesamten Entwurf
- **10** · zodResolver und verschachtelte Fehler
- **11** · Eine bedingte Pflichtangabe mit refine
- **12** · Doppelte Personen mit superRefine erkennen
- **13** · Eingabe und Ergebnis der Transformation
- **14** · Den Buchungsauftrag explizit aufbauen
- **15** · Kapazität als fachlicher Formularfehler
- **16** · Die Antwort der API absichern

### Modul 3 · TanStack Query und HTTP

Eine Gruppenbuchung senden, Konflikte behandeln und die betroffenen Daten im Cache aktualisieren.

- **17** · Den Katalog über HTTP laden
- **18** · Erstes Laden und Hintergrundfehler trennen
- **19** · Detailabfragen nach Kurs-ID
- **20** · Frische und Aufbewahrung messen
- **21** · Unabhängige Buchungshistorie
- **22** · Einen validierten Auftrag buchen
- **23** · Drei Cache-Einträge nachführen
- **24** · Serverfehler und konkurrierende Buchungen

### Modul 4 · TanStack Router und Abnahme

Eine gefilterte Ansicht teilen und den Buchungsablauf in zwei Browser-Tabs nachweisen.

- **25** · Das vorhandene Portal unter einen Router setzen
- **26** · Direktlinks ersetzen die lokale Auswahl
- **27** · Einen teilbaren Verfügbarkeitsfilter entwickeln
- **28** · Den Filter über den Detailweg erhalten
- **29** · Router-Loader und Query-Cache verbinden
- **30** · Der Verlauf bekommt eine eigene Route
- **31** · Bestätigung aus der Serverantwort
- **32** · Abnahme unter realistischen Konflikten

