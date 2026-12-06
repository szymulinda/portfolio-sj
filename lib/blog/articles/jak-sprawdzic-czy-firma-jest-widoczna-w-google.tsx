import { InlineLink } from "@/components/InlineLink";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogChecklist from "@/components/blog/BlogChecklist";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import { BlogP } from "@/components/blog/BlogProse";
import BlogSectionHeading from "@/components/blog/BlogSectionHeading";
import BlogTable from "@/components/blog/BlogTable";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "jak-sprawdzic-czy-firma-jest-widoczna-w-google",
  title: "Jak sprawdzić, czy firma budowlana jest widoczna w Google",
  description:
    "Jak sprawdzić widoczność firmy budowlanej w Google: checklista na komputer i telefon, jak czytać mapę z 3 firmami i co robić dalej.",
  publishedAt: "2026-12-06",
  draft: true,
  category: "WIDOCZNOŚĆ",
  lead:
    "Zanim zamówisz stronę albo reklamę, sprawdź, czy widać Cię w Google tak jak inwestora z telefonu - checklisty na komputer i telefon oraz tabela „co dalej”.",
  summary: [
    "Sprawdzaj frazy usługa + miasto w trybie prywatnym - nie po samej nazwie firmy z zalogowanego konta.",
    "Mapa z trzema firmami to osobny wynik od pozycji strony w niebieskich linkach pod mapą.",
    "Zapisz datę, frazę, czy widać profil i stronę - bez arkusza zostaje tylko wrażenie „chyba jest OK”.",
    "Brak profilu, słaba strona lub widoczność tylko na nazwę firmy wymagają innych kolejnych kroków.",
  ],
  wordCount: 1002,
  toc: [
    { id: "przygotowanie", title: "Przygotowanie przed sprawdzeniem" },
    { id: "komputer", title: "Checklista na komputerze" },
    { id: "telefon", title: "Checklista na telefonie" },
    { id: "wynik", title: "Jak czytać wynik" },
    { id: "dalej", title: "Co znaczy wynik i co dalej" },
  ],
};

export function Content() {
  return (
    <>
      <BlogP>
        Zanim zamówisz stronę albo reklamę, sprawdź, czy w ogóle widać Cię w Google - tak jak
        inwestor z telefonu. Poniżej checklisty na komputer i telefon, jak czytać mapę z trzema
        firmami i tabela „co dalej”.
      </BlogP>
      <BlogP>
        To nie jest audyt SEO. To 20-30 minut u siebie - z kartką i trybem prywatnym. Jeśli wolisz,
        żebym zrobił to razem z Tobą:{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          bezpłatne sprawdzenie
        </InlineLink>
        .
      </BlogP>
      <BlogCallout variant="rozmowy">
        <BlogP>
          Właściciel często mówi: „u mnie widać stronę”. Potem okazuje się, że sprawdzał z
          zalogowanego telefonu albo po nazwie firmy. Inwestor wpisuje usługę i miasto - i widzi
          zupełnie inną mapę. Ten tekst jest po to, żebyś sprawdził to samo, co on.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="przygotowanie" index={1}>
        Przygotowanie przed sprawdzeniem
      </BlogSectionHeading>
      <BlogP>
        Wypisz 3-5 fraz: usługa + Twoje miasto. Przykłady: „remont łazienki Opole”, „dekarz
        Krapkowice”, „firma budowlana Nysa”. Dodaj jedną frazę z powiatem albo sąsiednią gminą, w
        której realnie jeździsz.
      </BlogP>
      <BlogP>
        Sprawdzaj w trybie prywatnym / gościa. Na telefonie: bez zalogowanego Google albo w
        przeglądarce prywatnej. Inaczej Google pokaże wyniki „pod Ciebie” - i możesz myśleć, że
        jesteś wyżej niż inwestor z miasta.
      </BlogP>
      <BlogP>
        Zanotuj: data, urządzenie, fraza, czy była mapa, czy widać Twoją wizytówkę, czy widać
        stronę. Po miesiącu porównasz notatki - wtedy widać postęp albo brak ruchu.
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Czego nie robić: nie sprawdzaj tylko nazwy firmy; nie ufaj jednemu wynikowi z domu; nie
          oceniaj pozycji po reklamach na górze. Reklamy to płatne - znikają, gdy ktoś przestanie
          płacić.
        </BlogP>
      </BlogCallout>
      <BlogP>
        Przygotuj też kartkę z kolumnami: fraza | mapa (tak/nie) | Twoja pozycja | strona (tak/nie)
        | uwagi. Po teście masz dowód, nie wrażenie. Ten sam arkusz powtórz po 30 dniach - wtedy
        widać, czy poprawki profilu coś dały. Bez arkusza zostaje tylko wrażenie „chyba jest OK” albo „chyba mnie nie ma”.
      </BlogP>

      <BlogSectionHeading id="komputer" index={2}>
        Checklista na komputerze
      </BlogSectionHeading>
      <BlogChecklist
        ordered
        items={[
          "Otwórz okno prywatne w Chrome lub Firefox.",
          "Wejdź na google.pl.",
          "Wpisz pierwszą frazę z listy (usługa + miasto).",
          "Spójrz na górę: czy jest blok mapy z 3 firmami?",
          "Czy wśród tych 3 jest Twoja wizytówka (nazwa, ocena, telefon)?",
          "Przewiń wyniki organiczne pod mapą - czy jest Twoja strona?",
          "Otwórz swoją stronę (jeśli jest) - czy ładuje się szybko i widać telefon?",
          "Powtórz dla pozostałych fraz. Zanotuj różnice między miastami.",
          "Dla porównania otwórz profil konkurencji z mapy - zdjęcia, opinie, link.",
          "Zapisz zrzut ekranu pierwszej strony wyników do folderu „widoczność”.",
        ]}
      />
      <BlogP>
        Jeśli zamiast mapy widzisz tylko reklamy i długie wyniki - i tak zapisz, czy Twoja domena
        jest w pierwszej „ekranie” bez przewijania. Brak mapy nie znaczy, że „nie trzeba
        wizytówki”. Często mapa pojawia się przy frazach lokalnych z telefonu silniej niż z
        komputera.
      </BlogP>

      <BlogSectionHeading id="telefon" index={3}>
        Checklista na telefonie
      </BlogSectionHeading>
      <BlogChecklist
        ordered
        items={[
          "Włącz tryb prywatny w przeglądarce (Safari / Chrome).",
          "Wpisz tę samą frazę co na komputerze.",
          "Sprawdź, czy mapa z 3 firmami jest zaraz pod reklamami (albo na samej górze).",
          "Kliknij „więcej miejsc” / listę - czy jesteś w top 3, top 10, czy wcale.",
          "Wejdź w profil konkurencji: ile zdjęć, ile opinii, czy mają stronę.",
          "Sprawdź swoją wizytówkę: godziny, zdjęcia, obszar, przycisk „zadzwoń”.",
          "Otwórz stronę z telefonu - czy CTA (telefon / formularz) jest od razu widać?",
          "Spróbuj drugiej sieci (np. LTE zamiast Wi-Fi domu) - lokalizacja wpływa na mapę.",
        ]}
      />
      <BlogP>
        Na telefonie decyzja jest szybsza. Jeśli Twój profil nie ma zdjęć, a konkurencja ma 40
        realizacji - inwestor wybiera ich numer, nawet gdy „strona istnieje”. Dlatego test z
        telefonu jest ważniejszy niż sam komputer.
      </BlogP>
      <BlogP>
        Jeśli nie masz jeszcze wizytówki, wynik testu i tak jest cenny: widzisz, kto zajmuje mapę w
        Twoim mieście i czego im nie brakuje (opinie, zdjęcia, kategoria). To lista do nadrobienia,
        nie powód do rezygnacji.
      </BlogP>

      <BlogCtaCard place="blog-srodek" slug={meta.slug} />

      <BlogSectionHeading id="wynik" index={4}>
        Jak czytać wynik
      </BlogSectionHeading>
      <BlogP>
        Mapa z trzema firmami to lokalny pakiet. To nie to samo co pozycja strony w niebieskich
        linkach. Możesz być na mapie i nie mieć strony w topie - albo odwrotnie.
      </BlogP>
      <BlogP>
        Wyniki pod mapą to klasyczne wyniki wyszukiwania. Tam powinna być Twoja domena z sensownym
        tytułem (usługa + miasto), nie tylko strona główna z hasłem „witamy”.
      </BlogP>
      <BlogP>
        Reklamy na górze to płatne. Brak reklam nie znaczy, że „nie trzeba nic robić”. Znaczy tylko,
        że nikt w tej chwili nie kupuje kliknięć na tę frazę - albo budżet konkurencji jest niski.
      </BlogP>
      <BlogP>
        Typowe nieporozumienia: „nie ma mnie, bo nie mam strony” (możesz mieć profil bez strony);
        „mam stronę, więc jestem w top 3” (bez wizytówki mapa Cię pomija); „raz byłem pierwszy, więc
        jest OK” (mapa zmienia się z lokalizacją i dniem).
      </BlogP>
      <BlogP>
        Czytaj też jakość wyniku, nie tylko „jest / nie ma”. Profil bez zdjęć i z pustymi godzinami
        przegrywa z konkurencją nawet gdy jesteś w top 3. Strona bez telefonu na telefonie kończy
        kliknięciem i powrotem do mapy. Widoczność bez możliwości kontaktu to połowa roboty.
      </BlogP>

      <BlogSectionHeading id="dalej" index={5}>
        Co znaczy wynik i co dalej
      </BlogSectionHeading>
      <BlogTable caption="Interpretacja wyniku testu widoczności w Google">
        <thead>
          <tr>
            <th>Co widzisz</th>
            <th>Co to znaczy</th>
            <th>Co dalej</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Jesteś w top 3 na mapie</td>
            <td>Profil działa lokalnie</td>
            <td>Dopilnuj opinii, zdjęć, spójnej strony</td>
          </tr>
          <tr>
            <td>Profil jest, ale poza top 3</td>
            <td>Konkurencja wygrywa zaufaniem / bliskością</td>
            <td>
              Zdjęcia, opinie, kategorie, obszar - patrz{" "}
              <InlineLink href="/blog/wizytowka-google-firma-budowlana">
                wizytówka bez biura
              </InlineLink>
            </td>
          </tr>
          <tr>
            <td>Brak wizytówki</td>
            <td>Nie startujesz w mapie</td>
            <td>Załóż i zweryfikuj profil</td>
          </tr>
          <tr>
            <td>Strona nie w wynikach</td>
            <td>Brak lub słaba strona pod zapytania</td>
            <td>
              Podstrony usług/miast -{" "}
              <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
                ile kosztuje strona
              </InlineLink>
            </td>
          </tr>
          <tr>
            <td>Widać Cię tylko z nazwy firmy</td>
            <td>Brand OK, usługi lokalne słabe</td>
            <td>Buduj frazy usługa + miasto, nie tylko nazwę</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Po sprawdzeniu: jedno zdjęcie sytuacji (mapa / wynik), lista fraz, notatka „jestem / nie
        ma mnie”. Z tym można iść na rozmowę o stronie albo o wizytówce - bez zgadywania.
      </BlogP>
      <BlogP>
        Plan na 30 dni po teście: tydzień 1 - popraw profil albo załóż go; tydzień 2 - dodaj zdjęcia
        i usługi; tydzień 3 - poproś o 2-3 opinie po odbiorach; tydzień 4 - powtórz te same frazy i
        porównaj notatkę. Jeśli nadal cisza na mapie, rozmawiaj o stronie pod usługi i miasta.
      </BlogP>
      <BlogCallout variant="rozmowy">
        <BlogP>
          Sytuacje z rozmów (bez nazwisk): właściciel sprawdzał tylko nazwę firmy i myślał, że „jest w
          Google”, a na „remont + miasto” nie było ani profilu, ani strony. Inny: profil był, ale poza
          top 10, bo zero zdjęć i trzy opinie sprzed dwóch lat. Trzeci: strona istniała, ale telefon
          był tylko w stopce - z telefonu inwestor nie dzwonił. Test widoczności ma złapać takie rzeczy
          zanim wydasz na reklamę.
        </BlogP>
      </BlogCallout>
      <BlogChecklist
        title="Checklista notatki po teście (wypełnij w notesie):"
        items={[
          "Data i urządzenie (komputer / telefon)",
          "Lista 3-5 fraz",
          "Dla każdej: mapa tak/nie, pozycja profilu, strona tak/nie",
          "Jedno zdjęcie ekranu pierwszej strony wyników",
          "Jedna decyzja na 30 dni (profil / zdjęcia / strona / nic nie zmieniaj)",
        ]}
      />
      <BlogP>
        O źródłach zleceń poza Google:{" "}
        <InlineLink href="/blog/jak-pozyskac-zlecenia-budowlane">
          jak pozyskać zlecenia budowlane
        </InlineLink>
        . O reklamach:{" "}
        <InlineLink href="/blog/reklama-firmy-budowlanej">
          reklama firmy budowlanej
        </InlineLink>
        .
      </BlogP>
    </>
  );
}