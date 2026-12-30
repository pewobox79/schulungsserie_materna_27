# 02 · Eine Formularinstanz für mehrere Komponenten

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S02/` · `App.tsx`, `Fields.tsx` neu

**Lernziel** · Du kannst ein Formular auf mehrere Komponenten verteilen und nachweisen, dass alle dieselbe Formularinstanz verwenden.

Verwendet nur fiktive Eingaben.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 01 · Was teilt ein zweiter Aufruf von useBooking mit dem ersten?

## 05–15 · Fachlicher Zusammenhang

**Contact soll ausgelagert werden. Weshalb fehlt die Eingabe im Elternformular, wenn Contact selbst useBooking aufruft?**

Ein Hook-Aufruf gehört zur aufrufenden Komponente. Zwei Aufrufe erzeugen zwei unabhängige Formulare. FormProvider stellt die Methoden einer konkreten Instanz für Nachfahren bereit. useFormContext liest die nächstgelegene Instanz. Der Typparameter hilft dem Editor, er verbindet keine Objekte zur Laufzeit.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const { register } = useFormContext<Draft>()
```

Woher kommt die hier gelesene Instanz?

## 15–25 · Beobachtungsauftrag

Baue absichtlich ein zweites useBooking in Contact ein. Tippe team@example.org und sende im Elternteil ab. Zeige den leeren Wert im ersten Formular. Ersetze den zweiten Aufruf durch useFormContext und wiederhole exakt dieselbe Eingabe.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Verschiebe Contact in Fields.tsx.
2. Lege FormProvider mit allen Formularmethoden um das Formular.
3. Verwende useFormContext mit Draft in Contact.
4. Behalte genau einen useBooking-Aufruf.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Setze eine zweite Anzeige neben Contact und bestimme, welchen Provider sie liest.

## 45–55 · Abnahme

Der Kontakt gelangt aus der Kindkomponente in den Submit des Elternteils. Ein zusätzlicher Layout-Wrapper zwischen Provider und Contact ändert nichts.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Wann sind zwei Provider sinnvoll?

Nächste Stunde · Validierung beim Verlassen des Felds. Ein Kontaktfehler soll erst beim Verlassen erscheinen. Welche Rolle spielen Ereignis, Regel und Darstellung?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/useformcontext)
