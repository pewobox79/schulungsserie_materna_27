# 03 · Validierung beim Verlassen des Felds

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S03/` · `Fields.tsx`, `useBooking.ts`

**Lernziel** · Du kannst vorhersagen, wann ein Fehler erscheint, und ihn mit dem richtigen Feld verknüpfen.

Verwendet nur fiktive Eingaben.

## 00–05 · Vorwissen aktivieren

Rückgriff auf 02 · Wann sind zwei Provider sinnvoll?

## 05–15 · Fachlicher Zusammenhang

**Ein Kontaktfehler soll erst beim Verlassen erscheinen. Welche Rolle spielen Ereignis, Regel und Darstellung?**

mode bestimmt den ersten Prüfzeitpunkt. Die Regel entscheidet über das Ergebnis. errors liefert die Meldung für die Oberfläche. Nach einem fehlerhaften Submit gilt für betroffene Felder standardmäßig reValidateMode onChange. Die vereinfachte Prüfung auf @ dient hier allein dem Vergleich der Ereignisse.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
validate: value => value.includes("@") || "Kontakt prüfen"
```

Welche beiden Arten von Rückgabewerten kann die Regel erzeugen?

## 15–25 · Beobachtungsauftrag

Gib abc ein, bleibe im Feld, drücke Tab und ergänze @. Wiederhole den Versuch nach einem ungültigen Submit. Markiere für beide Durchgänge den ersten Zeitpunkt, zu dem sich die Meldung ändert.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Konfiguriere onBlur im Hook.
2. Liefere über validate true oder Kontakt prüfen.
3. Verknüpfe den Meldungsbereich über aria-describedby und setze aria-invalid aus dem Fehlerzustand.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Vergleiche bei drei Tastendrücken die Aufrufzahlen für onChange und onBlur.

## 45–55 · Abnahme

abc zeigt beim Tabwechsel einen Hinweis. Ein ungültiger Submit erzeugt keinen erfolgreichen Logeintrag. Korrigiere danach zu team@example.org und beobachte den Hinweis.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Warum akzeptiert die Regel ein einzelnes @?

Nächste Stunde · Bedingte Felder mit useWatch. Das Feld Raum soll nur bei Vor Ort sichtbar sein. Was passiert mit seinem Wert beim Ausblenden?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/useform/register)
