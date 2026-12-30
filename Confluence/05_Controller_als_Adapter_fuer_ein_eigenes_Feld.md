# 05 · Controller als Adapter für ein eigenes Feld

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S05/` · `Fields.tsx`

**Lernziel** · Du kannst die Schnittstelle eines eigenen Eingabeelements mit dem Feldvertrag von Controller verbinden.

Verwendet nur fiktive Eingaben.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 04 · Warum entfernen wir room nicht sofort?

## 05–15 · Fachlicher Zusammenhang

**Die UI-Komponente erwartet current und choose. Wie lässt sie sich einbinden, wenn sie kein normales Change-Event liefert?**

Controller übersetzt zwischen der Formularsteuerung und einem anderen Komponentenvertrag. value liefert den aktuellen Wert, onChange empfängt die Änderung, onBlur meldet das Verlassen und ref ermöglicht die Fokussierung. Die Oberfläche darf einen anderen Namen für jede dieser Funktionen verwenden.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
<FormatPicker current={field.value} choose={field.onChange} leave={field.onBlur} focus={field.ref} />
```

Welcher Weg führt vom Nutzer zum Formular und welcher zurück?

## 15–25 · Beobachtungsauftrag

Verdrahte zunächst nur current mit einem festen Wert. Zeige, wie die Auswahl zurückspringt. Verbinde danach choose und prüfe per setFocus, wohin die Ref zeigt. Zeichne zwei Pfeile für Wert und Rückmeldung.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Extrahiere FormatPicker mit current, choose, leave und focus.
2. Binde ihn über Controller an mode.
3. Entferne register für dieses Feld.
4. Delivery soll weiter mit useWatch reagieren.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Benenne die vier Adapter-Props um, ohne die Formularlogik zu ändern.

## 45–55 · Abnahme

Die Wahl Vor Ort bleibt sichtbar, der Raum erscheint und der Submit enthält onsite. Die Tastatur erreicht weiterhin das Select.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Weshalb reicht nur onChange nicht aus?

Nächste Stunde · Dynamische Teilnehmer mit useFieldArray. Nach dem Entfernen der ersten Person darf die zweite Person ihre Eingaben nicht verlieren. Welche Identität bleibt stabil?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/usecontroller/controller)
