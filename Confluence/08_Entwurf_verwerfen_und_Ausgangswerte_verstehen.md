# 08 · Entwurf verwerfen und Ausgangswerte verstehen

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S08/` · `App.tsx`, `Fields.tsx`

**Lernziel** · Du kannst einen kompletten Gruppenentwurf verwerfen und den wiederhergestellten Zustand prüfen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 07 · Warum wird der Preis später nicht als verbindlicher Betrag gesendet?

## 05–15 · Fachlicher Zusammenhang

**Wie erkennt das Formular, dass alle Änderungen zurückgenommen wurden?**

isDirty beschreibt die Abweichung von den Ausgangswerten. Ein bereits besuchtes Feld kann unverändert sein. reset stellt die Formularwerte und standardmäßig die zugehörigen Zustände wieder her. Ein Reset mit neuen Werten kann die Vergleichsbasis verschieben.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const { isDirty } = form.formState
```

Wann kann ein besuchtes Feld unverändert sein?

## 15–25 · Beobachtungsauftrag

Ändere den Kontakt und entferne den Text wieder. Füge eine Person hinzu, wechsle auf Vor Ort und löse einen Fehler aus. Lass die Gruppe vor dem Reset die erwartete Zeilenzahl und das Format aufschreiben.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Zeige isDirty in DraftActions.
2. Ergänze einen Button Verwerfen, der reset ohne Argumente aufruft.
3. Prüfe die Auswirkungen auf Vorschau, bedingte Felder und Meldungen.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Setze einen kompletten Beispieldatensatz mit reset als neue Basis und vergleiche ihn mit dem ursprünglichen Entwurf.

## 45–55 · Abnahme

Nach Verwerfen bleibt eine leere Zeile, Online ist ausgewählt, der Preis beträgt 240 € und der Entwurf gilt als unverändert. Es erfolgt kein Submit.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum sagt isDirty nichts über einen erfolgreichen Serveraufruf aus?

Nächste Stunde · Ein Schema für den gesamten Entwurf. Wie überprüfen wir alle Personen unabhängig davon, welche Felder gerade sichtbar sind?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/useform/reset)
