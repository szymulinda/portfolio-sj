# Raport poprawek po review: Zlecenia z Google

Gałąź: `zlecenia-z-google` (push wyłącznie na `zlecenia-z-google`, bez `main`, bez zmian w `netlify.toml`, bez nowych zależności npm, wyłącznie krótkie myślniki `-`).

## 1. Zmiany w punktach 1-6

1. **Nagłówek MAIN na telefonie**
   - W `lib/zlecenia-config.ts` w `ZLECENIA_COPY.main.h1Before` wstawiono twardą spację przed słowem "za": `...wizytówka i opinie\u00A0za`.
   - Na 390 px słowo "za" pozostaje w jednej linii ze słowem "opinie".

2. **Daty i `ref` po załadowaniu strony (bez wypiekania przy buildzie)**
   - `components/zlecenia/ZleceniaBooking.tsx` + `app/zlecenia-z-google/rozmowa/page.tsx`: dni i godziny liczone wyłącznie po zamontowaniu w `useEffect` (w statycznym HTML renderuje się szary szkielet 3 kafli dni + 8 kafli godzin o tych samych wymiarach, `ZleceniaBookingSkeleton`, więc układ nie skacze).
   - `components/zlecenia/ZleceniaStartForm.tsx`: `ref` (10 znaków alfanumerycznych) generowany w `useEffect` po zamontowaniu (w statycznym HTML `value=""`); przycisk płatności jest aktywny dopiero po wygenerowaniu `ref` (a gdy warunki to `"Treść w przygotowaniu."`, pozostaje całkowicie zablokowany jako `"Zapisy ruszają wkrótce"`).

3. **Dni wolne w wyborze terminu (`BLOCKED_DATES`)**
   - W `lib/zlecenia-config.ts` dodano `BLOCKED_DATES`: `2026-12-31`, `2027-01-01`, `2027-01-06`, `2027-03-29`, `2027-05-03`, `2027-05-27`, `2027-08-15`, `2027-11-01`, `2027-11-11`, `2027-12-24`, `2027-12-31`.
   - `lib/zlecenia-dates.ts` (`getUpcomingMonThuDays`) pomija daty z `BLOCKED_DATES` i dobiera kolejne dni pn-czw, utrzymując 3 pozycje.
   - `components/zlecenia/ZleceniaBooking.tsx` filtruje tą samą listą również terminy z `SLOTS_URL`.
   - Zweryfikowano na żywo dla daty `2026-12-29`: `2026-12-31` został pominięty, a lista dni pokazuje: `Jutro / śr. 30.12`, `Poniedziałek / 04.01`, `Wtorek / 05.01`.

4. **Strona `/zlecenia-z-google/warunki` - pełny Markdown (elementy React, bez `dangerouslySetInnerHTML`)**
   - Dodano moduł `lib/zlecenia-markdown.tsx` i podpięto go w `app/zlecenia-z-google/warunki/page.tsx` ze stylami w `app/zlecenia-z-google/zlecenia.css`.
   - Obsługiwane elementy: `#`, `##`, `###` (19 px, 800), listy numerowane `1.` z podpunktami wciętymi o 4 spacje (numerowanymi i punktowanymi), listy punktowane `-`, `**pogrubienia**`, podkreślone `[linki](url)` z walidacją protokołu, tabele pipe (`| a | b |`) z liniami `#E4E4E7` i poziomym przewijaniem na telefonie oraz cytaty `> `. Tekst bazowy: 16 px `#3F3F46`.
   - Przeprowadzono test z tymczasową treścią zawierającą wszystkie elementy (`zlecenia_zrzuty/warunki-test-390.png` i `zlecenia_zrzuty/warunki-test-1440.png`), a następnie przywrócono dokładnie `"Treść w przygotowaniu."` w `content/warunki-zlecenia.md` i zweryfikowano, że przycisk płatności na `/zlecenia-z-google/start` nadal jest zablokowany (`disabled`, `"Zapisy ruszają wkrótce"`).

5. **Telefon i WhatsApp**
   - W `lib/zlecenia-config.ts` wpisano:
     - `PHONE = "+48693720677"` (`PHONE_DISPLAY = "693 720 677"`)
     - `WHATSAPP_URL = "https://wa.me/48693720677"`
   - Potwierdzono obecność przycisku `"Zadzwoń"` (`href="tel:+48693720677"`) w dolnym pasku MAIN na 390 px oraz wiersza z przyciskiem `"Napisz do mnie na WhatsAppie"` (`href="https://wa.me/48693720677"`) na `/zlecenia-z-google/rozmowa`.

6. **Polityka prywatności - nowa sekcja**
   - W `lib/pages/polityka.ts` zmieniono `updated` na `"29.12.2026"` oraz dodano sekcję `id: "zlecenia-z-google"` (`"Zapis i płatność za usługę Zlecenia z Google"`, 5 akapitów 1:1) bezpośrednio po sekcji `"Formularze w reklamach na Facebooku i Instagramie"`.

## 2. Wynik `npm run build` i ESLint dla zmienionych plików

- `npx eslint app/zlecenia-z-google components/zlecenia lib/zlecenia-config.ts lib/zlecenia-dates.ts lib/zlecenia-terms.ts lib/zlecenia-markdown.tsx lib/pages/polityka.ts`: **0 błędów, 0 ostrzeżeń** (exit code 0).
- `npm run build`: **sukces** (exit code 0, Next.js 16.3.3 Turbopack, TypeScript OK, wszystkie 35 tras wygenerowane bez błędów).

## 3. Wynik testu hydracji (produkcja `next start`)

- Statyczny HTML z serwera:
  - `/zlecenia-z-google/rozmowa`: zawiera szkielet `.zlecenia-day-skeleton` i `.zlecenia-time-skeleton`, brak dat wypieczonych przy buildzie (`rozmowa_has_skeleton: true`, `rozmowa_has_no_baked_dates: true`).
  - `/zlecenia-z-google/start`: ukryte pole `ref` w statycznym HTML jest puste (`value=""`), a po zamontowaniu w przeglądarce otrzymuje losowy 10-znakowy identyfikator alfanumeryczny (np. `vAQJxb3Xs8`).
- Konsola przeglądarki (Playwright Chromium, `npm run start`, sprawdzone strony: `main-390`, `main-1440`, `rozmowa-390`, `rozmowa-1440`, `start-390`, `start-1440`, `warunki-390`, `warunki-1440`, `polityka-390`):
  - **0 ostrzeżeń w konsoli** (w tym 0 ostrzeżeń o hydracji React).
  - **0 błędów w konsoli** i **0 błędów strony (`pageerror`)**.
  - **0 poziomego przepełnienia** na każdym z widoków.

## 4. Zrzuty ekranu (`zlecenia_zrzuty/`)

Nowe i zaktualizowane zrzuty po poprawkach:
- `zlecenia_zrzuty/main-390.png` (widoczny nagłówek bez wiszącego "za" oraz dolny pasek z przyciskami `"Zadzwoń"` i `"Umów rozmowę"`)
- `zlecenia_zrzuty/rozmowa-390.png` (pominięty 31.12, dni `Jutro / śr. 30.12`, `Poniedziałek / 04.01`, `Wtorek / 05.01` + widoczny przycisk `"Napisz do mnie na WhatsAppie"`)
- `zlecenia_zrzuty/rozmowa-1440.png` (jw. w widoku desktopowym)
- `zlecenia_zrzuty/warunki-test-390.png` (tymczasowy test pełnego Markdowna: `##`, `###`, zagnieżdżone listy `1.`, pogrubienia, podkreślone linki, cytat `>`, tabela z przewijaniem poziomym)
- `zlecenia_zrzuty/warunki-test-1440.png` (jw. w widoku desktopowym)
- `zlecenia_zrzuty/polityka-390.png` (widoczna data `29.12.2026` i nowa sekcja `"Zapis i płatność za usługę Zlecenia z Google"`)

Dodatkowo odświeżono pozostałe zrzuty (`main-1440.png`, `start-390.png`, `start-1440.png`, `warunki-390.png`, `warunki-1440.png`) oraz zachowano wcześniejsze zrzuty stron niezmienianych (`film-*`, `dziekuje-*`, `umowione-*`).
