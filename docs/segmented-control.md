# ScrollableSegmentedControl – specyfikacja

Wzorzec: przełącznik zakładek (`tabnav`) ze strony apple.com/pl/mac-mini (galeria „AI”).
Pomiary wykonane 6.12.2026 w Chromium (Playwright) z emulacją iPhone'a oraz na szerokościach 320–1920 px.
Nie na fizycznym iPhonie.

## Zachowanie Apple: zaobserwowane

**Budowa:** kapsuła (tło, wypełnienie 4 px, promień 999 px, `overflow: hidden`) → maska (`mask-image`) → lista
(`display: flex`, przesuwana `transform: translateX`). Wskaźnik i strzałki leżą w kapsule, poza listą.

| Właściwość | < 768 px | ≥ 768 px |
|---|---|---|
| Wysokość kapsuły / opcji | 44 / 36 px | 56 / 44 px |
| Wypełnienie kapsuły | 4 px | 6 px |
| Opcja: odstęp poziomy, tekst | 0 16 px, 14 px | 0 22 px, 17 px |
| Strzałki | koło 36 px, przezroczyste, ikona 7×12, kolor 56% (hover 64%) | jak obok |

- **Szerokość:** opcje mają naturalną szerokość z tekstu, bez odstępów między sobą.
- **Wszystko się mieści:** kapsuła ma szerokość treści i jest wyśrodkowana na stronie. Brak maski, strzałki ukryte.
- **Nadmiar:** kapsuła zajmuje całą szerokość. **Lista nie jest kontenerem przewijania.** Nie ma listenerów
  touch, pointer ani wheel. Przesunięcie palcem i poziome kółko nic nie robią, a pionowy gest przewija stronę.
- **Wybór (tap, strzałka, klawiatura):** wybrana opcja jest centrowana w kapsule, przy krańcach lista dosuwa się do brzegu.
  Lista i wskaźnik (pozycja i szerokość) animują się razem: 0,32 s `ease-out`.
  Kolejna zmiana w trakcie animacji płynnie zmienia cel.
- **Strzałki** wybierają poprzednią/następną opcję (zmieniają zaznaczenie, nie tylko pozycję).
  Ich widoczność zależy od **przesunięcia, nie od zaznaczenia**: gdy lista dojdzie do końca, prawa strzałka znika,
  nawet jeśli wybrana jest przedostatnia opcja. Pojawienie: opacity 80 ms po 40 ms, zniknięcie: po 200 ms.
- **Maska** działa tylko po stronie widocznej strzałki: przezroczystość 0–36 px (pod strzałką), przejście do pełnej
  widoczności na 36–58 px.
- **Tekst:** nieaktywne opcje mają krycie 0,8. Kolor wybranej zmienia się po 160 ms (160 ms `ease-in`), czyli gdy
  wskaźnik jest w połowie drogi. Wybrana opcja ma `pointer-events: none`.
- **Klawiatura:** jeden przystanek Tab, strzałki ←/→ wybierają (bez zawijania), Home/End nie są obsługiwane.
  Fokus z klawiatury jest rysowany obrysem na wskaźniku.
- **Bez autoodtwarzania:** po 8 s bez interakcji zaznaczenie się nie zmienia.

## Przypuszczenia (niesprawdzone)

- Zachowanie natywnego Safari na iOS przy prawdziwym dotyku (testy używały syntetycznych zdarzeń dotyku w Chromium).
- Kolejność przełączania maski względem startu animacji (wygląda na natychmiastową zmianę klasy przy wyborze).

## Nasza implementacja

`segmented-control.js` (klasa `ScrollableSegmentedControl`), style `.seg*` w `app.css`, dwie instancje w `index.html`.
Rozdzielone stany: wybór (`aria-checked`), przesunięcie (wyliczane z wyboru), nadmiar (`is-overflowing`, `can-prev`,
`can-next`), interakcja (klik, strzałki, klawiatura → `select`), animacja (CSS; `is-instant` przy pomiarze).
`ResizeObserver` przelicza położenie po zmianie rozmiaru, obrocie i powiększeniu tekstu, `MutationObserver` po zmianie
listy opcji. `destroy()` odpina wszystko.

Świadome różnice:
- **Semantyka:** `radiogroup`/`radio` zamiast `tablist`/`tab`, bo to filtry, a nie zakładki sterujące panelami.
- **Geometria:** na każdej szerokości jak u Apple poniżej 768 px (44/36 px, 14 px). Zwarty interfejs aplikacji nie
  potrzebuje wersji 56 px.
- **Wyrównanie:** kapsuła jest wyrównana do lewej, zgodnie z resztą nagłówka aplikacji, a nie wyśrodkowana.
- **Kolory:** tokeny aplikacji (jasny i ciemny motyw), a nie kolory Apple.
- **Obrys fokusu:** pojawia się tylko przy fokusie z klawiatury (`:focus-visible`). U Apple pojawiał się też po strzałce
  wybranej w Playwright.
- **`overflow: clip`:** w masce zamiast `hidden`. Fokus na opcji nie może przesunąć przewijalnego kontenera,
  bo pozycję wyznacza wyłącznie transformacja.

Testy: `node tests/segmented-control.test.js` (`BROWSER=webkit` / `BROWSER=firefox` dla innych silników).
