# 01 · useBooking als Schnittstelle zu useForm

**Teamakademie · Modul 1 · Custom Hooks und React Hook Form · 60 Minuten**

**Arbeitsbereich** `src/S01/` · `App.tsx`, `useBooking.ts` neu

**Lernziel** · Du kannst den Weg vom Eingabefeld über useBooking bis zum Submit-Callback erklären und im Debugger zeigen.

Verwendet nur fiktive Eingaben.

## 00–05 · Vorwissen aktivieren

Öffnet das Kursgerüst. Bestimmt, wo die Kursdaten herkommen und welche Komponente den ersten Entwurf besitzen soll.

## 05–15 · Fachlicher Zusammenhang

**Das Team will den Submit-Ablauf ändern, ohne die Eingabefelder anzufassen. Welche Funktion soll dafür verantwortlich sein?**

Die Komponente kennt die Anordnung der Felder. Der Hook kennt den Anfangszustand und den Weg vom Submit zum geprüften Wert. useForm liefert ein Objekt mit Methoden. handleSubmit nimmt eine Funktion entgegen und baut daraus einen Eventhandler. Erst beim Absenden liest dieser die registrierten Werte. Die Rückgabe {form, submit} ist eine bewusste erste Schnittstelle, die wir später erweitern.

### Code lesen

Der Ausschnitt zeigt den entscheidenden Mechanismus. Er steht im Kontext der genannten Dateien.

```tsx
const submit = form.handleSubmit(onValid) // später im JSX: onSubmit={submit}
```

Welche beiden Funktionen existieren hier vor dem ersten Tastendruck?

## 15–25 · Beobachtungsauftrag

Schreibe die drei Stationen register, handleSubmit und Callback an die Tafel. Setze einen Breakpoint beim Erzeugen von submit und einen in console.log. Tippe Ada und drücke Enter. Lass die Gruppe anhand der Reihenfolge erklären, weshalb submit ohne Klammern am Formular steht.

Notiere die entscheidende Codezeile und vergleiche das Ergebnis mit deiner Vorhersage.

## 25–45 · Umsetzung im Tandem

1. Lege useBooking.ts an.
2. Definiere Draft mit contact als String und initialisiere useForm mit leerem Kontakt.
3. Gib form und submit zurück.
4. Verbinde in Booking das Feld mit form.register und das Formular mit submit.
5. Protokolliere den Entwurf.

Wechselt nach zehn Minuten die Rollen. Eine Person programmiert, die andere prüft den Datenfluss und nennt einen Grenzfall.

**Vertiefung bei Zeitreserve** · Rendere zwei Booking-Instanzen. Belege durch verschiedene Eingaben, dass beide getrennt bleiben.

## 45–55 · Abnahme

Tippen erzeugt keine Abgabe. Enter und Prüfen liefern jeweils genau ein Objekt mit contact. Die Kursanzeige bleibt stehen.

Haltet den entscheidenden Beleg fest. Das kann ein Feldwert, eine Meldung, ein Request oder eine konkrete Zeile im Debugger sein.

## 55–60 · Lernkontrolle

Was teilt ein zweiter Aufruf von useBooking mit dem ersten?

Nächste Stunde · Eine Formularinstanz für mehrere Komponenten. Contact soll ausgelagert werden. Weshalb fehlt die Eingabe im Elternformular, wenn Contact selbst useBooking aufruft?

**Vertiefende Dokumentation** · [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [useForm](https://react-hook-form.com/docs/useform) · [Formular-API](https://react-hook-form.com/docs/useform)
