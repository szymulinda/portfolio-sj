# Raport wdrożenia Warunków usługi: Zlecenia z Google

Gałąź: `zlecenia-z-google` (push wyłącznie na `zlecenia-z-google`, bez `main`, bez zmian w `netlify.toml`, bez nowych zależności npm, wyłącznie krótkie myślniki `-`).

## 1. Co zmieniono

- `content/warunki-zlecenia.md` - wgrana finalna treść Warunków usługi (`Wersja 2027-01-v1. Obowiązują od 4 stycznia 2027 r.`, § 1-14 oraz Załącznik 1 z tabelą podmiotów przetwarzających) 1:1 bez jakichkolwiek zmian treści, słów, interpunkcji ani cudzysłowów.
- Renderer Markdown (`lib/zlecenia-markdown.tsx`) nie wymagał żadnych poprawek - wszystkie elementy treści wyrenderowały się poprawnie od pierwszego uruchomienia.
- Zaktualizowano zrzuty w `zlecenia_zrzuty/`: `warunki-390.png`, `warunki-1440.png`, `start-390.png`, `start-1440.png` oraz dodano `stripe-przekierowanie.png`.

## 2. Weryfikacja `/zlecenia-z-google/warunki` (390 px i 1440 px)

- HTTP 200, 0 ostrzeżeń i 0 błędów w konsoli przeglądarki, 0 poziomego przepełnienia strony na 390 px (`390/390`) i 1440 px (`1440/1440`).
- Wyrenderowane 15 nagłówków `<h2>`: `§ 1. Kto świadczy usługę` do `§ 14. Zmiany Warunków i postanowienia końcowe` oraz `Załącznik 1. Umowa powierzenia przetwarzania danych osobowych (art. 28 RODO)`.
- Podpunkty zagnieżdżone (`<ol>` w `<ol>`): 10 podpunktów w § 2 ust. 1 oraz 6 podpunktów w Załączniku 1 ust. 4.
- Pogrubienia w Załączniku 1: `Przedmiot.`, `Zakres danych.`, `Czas.`, `Obowiązki Usługodawcy:`, `Obowiązki Klienta.`, `Dalsze powierzenie.`.
- Tabela podmiotów przetwarzających: 3 kolumny, 4 wiersze danych; na 390 px kontener tabeli przewija się poziomo (`clientWidth: 348 px`, `scrollWidth: 480 px`) bez rozpychania strony.
- Linki: `kontakt@szymonjurkun.pl` (`mailto:kontakt@szymonjurkun.pl`, podkreślony) oraz `Polityki prywatności` (`/polityka-prywatnosci`, podkreślony, zwraca HTTP 200).

## 3. Test `/zlecenia-z-google/start` i przekierowania do Stripe

- Przycisk `"Przejdź do płatności"` jest teraz aktywny (`disabled: false`, tło `#E8500E`, klasa `cta cta-pulse`), ponieważ `content/warunki-zlecenia.md` nie zawiera już `"Treść w przygotowaniu."`.
- Test lokalny na `npm run start` bez mockowania Netlify Forms (dane testowe: `Jan`, `Test`, `Firma Test`, `600 100 200`, `test@example.com`, zaznaczona zgoda na Warunki):
  - Lokalny serwer Next.js (`next start`) nie obsługuje Netlify Forms na statycznym `/__forms.html`, więc `POST /__forms.html` zwrócił HTTP `500`, formularz wyświetlił poprawny komunikat błędu `"Coś poszło nie tak. Spróbuj jeszcze raz albo napisz na kontakt@szymonjurkun.pl."` i nie przekierował przed zapisaniem formularza.
- Test z zasymulowaną odpowiedzią HTTP `200` z Netlify Forms (`POST /__forms.html`):
  - Wysłany payload Netlify (`zlecenia-start`): `form-name=zlecenia-start&bot-field=&imie=Jan&nazwisko=Test&firma=Firma+Test&telefon=600+100+200&email=test%40example.com&zgoda_warunki=tak&zgoda_whatsapp=nie&terms_version=2027-01-v1&czas_wyslania=2026-12-29T14%3A28%3A09.720Z&ref=zDdrQRNpfR`.
  - Nastąpiło pełne przekierowanie przeglądarki na adres Stripe (bez dokonywania płatności):
    `https://buy.stripe.com/6oU4gB4ZL9cJ0HIdy45c400?prefilled_email=test%40example.com&client_reference_id=zDdrQRNpfR&locale=pl`
  - Strona Stripe (`SZYMONJURKUN` - "Zasubskrybuj produkt Zlecenia z Google") załadowała się w języku polskim z uzupełnionym polem e-mail `test@example.com` (zrzut w `zlecenia_zrzuty/stripe-przekierowanie.png`).

## 4. Wyniki `npm run build` i ESLint

- `npx eslint app/zlecenia-z-google components/zlecenia lib/zlecenia-config.ts lib/zlecenia-dates.ts lib/zlecenia-terms.ts lib/zlecenia-markdown.tsx`: **0 błędów, 0 ostrzeżeń** (exit code 0).
- `npm run build`: **sukces** (exit code 0, Next.js 16.3.3 Turbopack, TypeScript OK, wszystkie 35 tras wygenerowane bez ostrzeżeń).

## 5. Nowe i zaktualizowane zrzuty (`zlecenia_zrzuty/`)

- `zlecenia_zrzuty/warunki-390.png`
- `zlecenia_zrzuty/warunki-1440.png`
- `zlecenia_zrzuty/start-390.png` (aktywny przycisk `"Przejdź do płatności"`)
- `zlecenia_zrzuty/start-1440.png` (aktywny przycisk `"Przejdź do płatności"`)
- `zlecenia_zrzuty/stripe-przekierowanie.png` (strona płatności Stripe po przekierowaniu, bez płatności)
