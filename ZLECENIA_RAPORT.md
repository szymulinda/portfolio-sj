# Raport wdrożenia: Zlecenia z Google

Gałąź: `zlecenia-z-google` (utworzona od `main`, bez pusha i bez merge do `main`, bez zmian w `netlify.toml`, `app/sitemap.ts` i `package.json`).

## 1. Lista nowych i zmienionych plików

### Pliki zmienione
- `public/__forms.html` - dopisane ukryte formularze Netlify `zlecenia-start` oraz `zlecenia-rozmowa`.

### Pliki nowe
- `content/warunki-zlecenia.md` - treść robocza: `Treść w przygotowaniu.`
- `lib/zlecenia-config.ts` - pojedynczy plik konfiguracyjny z ceną, linkiem Stripe, pustymi polami opcjonalnymi, opiniami 1:1, listą korzyści, krokami, FAQ oraz tekstami.
- `lib/zlecenia-dates.ts` - obliczanie 3 najbliższych dni pn-czw i formatowanie terminów w strefie `Europe/Warsaw`.
- `lib/zlecenia-terms.ts` - serwerowy odczyt `content/warunki-zlecenia.md` podczas builda i sprawdzanie obecności `public/zlecenia/google.svg`.
- `app/zlecenia-z-google/layout.tsx` - osobny layout z fontem Plus Jakarta Sans (`latin`, `latin-ext`, wagi 400-800) oraz `robots: noindex, nofollow`.
- `app/zlecenia-z-google/zlecenia.css` - style izolowane dla podstron oferty (`.zlecenia-root`, `.cta`, `.cta-pulse`, akordeon, kalendarz, pasek mobilny, `prefers-reduced-motion`).
- `app/zlecenia-z-google/page.tsx` - strona główna oferty (MAIN).
- `app/zlecenia-z-google/film/page.tsx` - krótka strona z filmem (FILM).
- `app/zlecenia-z-google/start/page.tsx` - zapis z płatnością (START).
- `app/zlecenia-z-google/rozmowa/page.tsx` - wybór terminu rozmowy (ROZMOWA).
- `app/zlecenia-z-google/dziekuje/page.tsx` - potwierdzenie po płatności.
- `app/zlecenia-z-google/umowione/page.tsx` - potwierdzenie po wyborze terminu z parametrem `?termin=`.
- `app/zlecenia-z-google/warunki/page.tsx` - strona warunków czytająca `content/warunki-zlecenia.md` (max szerokość 720 px).
- `components/zlecenia/ZleceniaIcons.tsx` - ikony SVG i faliste przerywane linie łączące kroki.
- `components/zlecenia/ZleceniaLogo.tsx` - logo tekstowe `szymon jurkun.`.
- `components/zlecenia/ZleceniaFooter.tsx` - stopka dla wszystkich podstron oferty.
- `components/zlecenia/ZleceniaReviews.tsx` - dwie karty opinii z gwiazdkami i fallbackiem napisu `Google`.
- `components/zlecenia/ZleceniaFeatureList.tsx` - lista korzyści z kółkami z ptaszkiem (z obsługą `SHOW_PANEL_FEATURES`).
- `components/zlecenia/ZleceniaTrackedLink.tsx` - linki CTA z pomiarem `trackBudowlane`.
- `components/zlecenia/ZleceniaVideo.tsx` - wspólny komponent wideo (autoplay muted, unmute, wersja pionowa mobilna, poster fallback i progi 25/50/75/end).
- `components/zlecenia/ZleceniaFaq.tsx` - akordeon pytań z pomiarem `zlecenia_faq_open`.
- `components/zlecenia/ZleceniaStartForm.tsx` - formularz Netlify `zlecenia-start`, blokada przycisku płatności i przekierowanie Stripe.
- `components/zlecenia/ZleceniaBooking.tsx` - wybór dnia/godziny (`Europe/Warsaw`), formularz Netlify `zlecenia-rozmowa` i przekierowanie na `/zlecenia-z-google/umowione`.
- `components/zlecenia/ZleceniaUmowioneSlot.tsx` - odczyt i formatowanie `?termin=` w strefie `Europe/Warsaw`.
- `zlecenia_zrzuty/*.png` - 14 zrzutów ekranu (7 stron x 2 szerokości: 390 px i 1440 px).
- `ZLECENIA_RAPORT.md` - niniejszy raport.

## 2. Wynik `npm run build` i `npm run lint`

- `npm run build`: ZAKOŃCZONY SUKCESEM (exit code 0, Next.js 16.3.3 Turbopack, TypeScript OK, wszystkie 7 tras `/zlecenia-z-google*` wygenerowane statycznie bez błędów).
- `npx eslint app/zlecenia-z-google components/zlecenia lib/zlecenia-config.ts lib/zlecenia-dates.ts lib/zlecenia-terms.ts`: 0 błędów, 0 ostrzeżeń.
- `npm run lint` (całe repozytorium): 9 błędów i 1 ostrzeżenie, wyłącznie w istniejących, niezmienianych plikach spoza tego zadania (`components/GoogleRankDemo.tsx`, `components/blog/BlogStickyBar.tsx`, `components/budowlane/BudowlaneFormContext.tsx`, `components/budowlane/CountUp.tsx`, `components/budowlane/StickyMobileCta.tsx`, `lib/blog/posts.ts`).

## 3. Zrzuty wszystkich 7 stron (390 px i 1440 px)

Wszystkie zrzuty zapisane w folderze `zlecenia_zrzuty/` (każda strona: HTTP 200, 0 błędów w konsoli, brak poziomego przepełnienia na 390 px i 1440 px, załadowany font Plus Jakarta Sans, brak `BudowlaneHeader` i `BudowlaneFooter`):

- `/zlecenia-z-google`: `zlecenia_zrzuty/main-390.png`, `zlecenia_zrzuty/main-1440.png`
- `/zlecenia-z-google/film`: `zlecenia_zrzuty/film-390.png`, `zlecenia_zrzuty/film-1440.png`
- `/zlecenia-z-google/start`: `zlecenia_zrzuty/start-390.png`, `zlecenia_zrzuty/start-1440.png`
- `/zlecenia-z-google/rozmowa`: `zlecenia_zrzuty/rozmowa-390.png`, `zlecenia_zrzuty/rozmowa-1440.png`
- `/zlecenia-z-google/dziekuje`: `zlecenia_zrzuty/dziekuje-390.png`, `zlecenia_zrzuty/dziekuje-1440.png`
- `/zlecenia-z-google/umowione?termin=2027-01-12T17:30:00%2B01:00`: `zlecenia_zrzuty/umowione-390.png`, `zlecenia_zrzuty/umowione-1440.png`
- `/zlecenia-z-google/warunki`: `zlecenia_zrzuty/warunki-390.png`, `zlecenia_zrzuty/warunki-1440.png`

## 4. Test formularzy

- `public/__forms.html`: obecne oba formularze `zlecenia-start` (pola: `form-name`, `bot-field`, `imie`, `nazwisko`, `firma`, `telefon`, `email`, `zgoda_warunki`, `zgoda_whatsapp`, `terms_version`, `czas_wyslania`, `ref`) oraz `zlecenia-rozmowa` (pola: `form-name`, `bot-field`, `imie`, `telefon`, `termin_iso`, `zrodlo`).
- Blokada płatności na `/zlecenia-z-google/start`: potwierdzono w działającej aplikacji, że dopóki `content/warunki-zlecenia.md` zawiera `"Treść w przygotowaniu."`, przycisk ma stan `disabled`, kolor tła `#D4D4D8` (`rgb(212, 212, 216)`), brak animacji, napis `"Zapisy ruszają wkrótce"` i formularz nie wysyła danych. Sprawdzanie odbywa się serwerowo przy buildzie (`isWarunkiReady()`).
- Adres Stripe po wpisaniu testowego e-maila `jan.test@firma.pl` (przykładowy 10-znakowy `ref`: `A1B2C3D4E5`, bez dokonywania płatności):
  `https://buy.stripe.com/6oU4gB4ZL9cJ0HIdy45c400?prefilled_email=jan.test%40firma.pl&client_reference_id=A1B2C3D4E5&locale=pl`
- Formularz `/zlecenia-z-google/rozmowa`: zweryfikowano wybór 3 najbliższych dni pn-czw od jutra, 8 godzin `16:00-19:30`, wysyłkę `POST /__forms.html` z `form-name=zlecenia-rozmowa` oraz `zrodlo=meta` (z `utm_source`) i przekierowanie na `/zlecenia-z-google/umowione?termin=...` z formatowaniem w strefie `Europe/Warsaw` (np. `wtorek 12.01, 17:30`).

## 5. Potwierdzenie noindex, sitemap i gałęzi

- `meta[name="robots"]`: zweryfikowano wartość `noindex, nofollow` na wszystkich 7 stronach.
- `/sitemap.xml`: zweryfikowano brak jakiegokolwiek wpisu `zlecenia-z-google`.
- Gałąź i push: wszystkie commity i push wyłącznie na gałąź `zlecenia-z-google`; gałąź `main` oraz plik `netlify.toml` pozostały nietknięte.

## 6. Adres podglądu gałęzi z Netlify

Brak statusu podglądu z Netlify w GitHub Checks w momencie wygenerowania raportu (jeśli Netlify ma włączone branch deploys dla gałęzi `zlecenia-z-google`, adres pojawi się w panelu Netlify pod prefiksem `zlecenia-z-google--<nazwa-strony>.netlify.app`).
