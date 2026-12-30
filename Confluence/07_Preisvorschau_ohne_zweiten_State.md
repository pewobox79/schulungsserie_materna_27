# 07 · Preisvorschau ohne zweiten State

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S07/` · `App.tsx`, `Fields.tsx`

**Lernziel** · Du kannst den Gesamtpreis aus einem beobachteten Formularwert und einem Kurspreis berechnen.

Testdaten für die Anmeldung sind team@example.org, Ada mit ada@example.org, Bea mit bea@example.org und Cem mit cem@example.org. Für Vor Ort eignet sich B12.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 06 · Warum ist eine generierte Zeilen-ID keine fachliche Teilnehmer-ID?

## 05–15 · Fachlicher Zusammenhang

**Welche Daten bestimmen den Gesamtpreis und wann kann eine gespeicherte Summe veralten?**

Der Einzelpreis stammt aus dem Kurs. Die Anzahl stammt aus dem Entwurf. Die Summe ist das Produkt beider Eingaben. Eine zusätzliche State-Variable müsste bei append, remove, reset und Preisänderungen nachgeführt werden. Ein direkt berechneter Wert bleibt bei jedem Render konsistent.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const amount = people.length * price
```

Wann ist diese Berechnung falsch, obwohl die Formel stimmt?

## 15–25 · Beobachtungsauftrag

Schreibe die Formel auf. Ändere zuerst die Zahl der Personen und anschließend nur den Namen. Zeige, dass ein Abonnement des ganzen Arrays auch auf Namensänderungen reagieren kann. Unterscheide korrekte Berechnung und Optimierung.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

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

Nächste Stunde · Entwurf verwerfen und Ausgangswerte verstehen. Wie erkennt das Formular, dass alle Änderungen zurückgenommen wurden?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/usewatch)
