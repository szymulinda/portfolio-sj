import { InlineLink } from "@/components/InlineLink";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogChecklist from "@/components/blog/BlogChecklist";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import { BlogP } from "@/components/blog/BlogProse";
import BlogSectionHeading from "@/components/blog/BlogSectionHeading";
import BlogTable from "@/components/blog/BlogTable";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "ile-kosztuje-strona-internetowa-firmy-budowlanej",
  title: "Ile kosztuje strona internetowa dla firmy budowlanej w 2026",
  description:
    "Ile kosztuje strona internetowa dla firmy budowlanej w 2026: tabela poziomów, koszty po publikacji, pytania do wykonawcy i rachunek zwrotu.",
  publishedAt: "2026-12-06",
  draft: true,
  category: "KOSZTY",
  lead:
    "Pytanie „ile kosztuje strona” pada od razu - i słusznie. Poniżej mapa rynku na 2026, tabela poziomów i lista pytań do wykonawcy, żeby porównywać oferty po zakresie, nie po samej kwocie.",
  summary: [
    "Porównuj poziomy (szablon, freelancer, agencja, strona pod Google) pod kątem podstron, wizytówki i pomiaru - nie tylko ceny końcowej.",
    "Wizytówka sama odpowiada „czy firma istnieje”; podstrony usług i miast budują zapytania z wyszukiwarki.",
    "Po publikacji liczą się domena, hosting i ewentualna opieka lub prowadzenie treści - spisz to w rocznym budżecie.",
    "Zwrot licz przez C wdrożenia i zysk X z typowego zlecenia; dopisz koszt portali i godzin na wyceny bez umowy.",
  ],
  wordCount: 1306,
  toc: [
    { id: "widelki", title: "Tabela poziomów na rynku" },
    { id: "roznica", title: "Wizytówka kontra strona pod Google" },
    { id: "cena", title: "Co wpływa na cenę" },
    { id: "po", title: "Koszty po publikacji" },
    { id: "pytania", title: "Pytania do wykonawcy przed zamówieniem" },
    { id: "zwrot", title: "Rachunek zwrotu z podstawieniem" },
  ],
};

export function Content() {
  return (
    <>
      <BlogP>
        Pytanie „ile kosztuje strona” pada od razu - i słusznie. Poniżej masz mapę rynku na 2026,
        tabelę poziomów (co dostajesz, czego brakuje), koszty po publikacji i listę pytań do
        wykonawcy. Jeśli rozważasz{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          strona internetowa dla firmy budowlanej
        </InlineLink>{" "}
        jako własną inwestycję, najpierw ustal zakres: usługi, miasta, materiały - potem porównuj
        oferty.
      </BlogP>
      <BlogP>
        Ten tekst jest dla właściciela ekipy. Kwoty pakietów z mojej oferty celowo pomijam - landing
        i rozmowa są od tego. Tu chodzi o to, za co realnie płacisz na rynku i jak nie porównywać
        jabłka z gruszką. Jeśli ktoś podaje jedną kwotę bez listy podstron i bez wizytówki - nie
        wiesz, czy kupujesz narzędzie do zapytań, czy plik HTML „na szybko”.
      </BlogP>
      <BlogP>
        Właściciel zwykle pyta też: „czy w ogóle mi się to zwróci?”. Na to jest osobna sekcja z
        rachunkiem, w którym podstawiasz swój zysk z typowego zlecenia. Bez wymyślonych „średnich z
        branży”.
      </BlogP>

      <BlogSectionHeading id="widelki" index={1}>
        Tabela poziomów na rynku
      </BlogSectionHeading>
      <BlogP>
        Dla orientacji: według poradnika Orange dla firm (3.12.2025) prosta strona one page kosztuje
        w agencji ok. 2 500-4 000 zł, u freelancera od 1 500 zł, a strona z 5-8 podstronami ok. 4
        500-9 000 zł. To widełki rynkowe z datą - nie moja oferta.
      </BlogP>
      <BlogTable caption="Poziomy stron dla firm budowlanych na rynku">
        <thead>
          <tr>
            <th>Poziom</th>
            <th>Co dostajesz</th>
            <th>Czego zwykle brakuje</th>
            <th>Dla kogo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Szablon / kreator</td>
            <td>Szybki start, telefon, kilka sekcji</td>
            <td>Podstrony usług/miast, wizytówka, pomiar</td>
            <td>Test „czy w ogóle chcę być online”</td>
          </tr>
          <tr>
            <td>Tania strona u freelancera</td>
            <td>Układ, galeria, formularz</td>
            <td>Treści pod Google, spójna wizytówka</td>
            <td>Jedna usługa, wąski obszar</td>
          </tr>
          <tr>
            <td>Strona w agencji</td>
            <td>Projekt, proces, zespół</td>
            <td>Bywa: brak lokalnych podstron mimo ceny</td>
            <td>Gdy potrzebujesz procesu i opieki</td>
          </tr>
          <tr>
            <td>Podstrony usług/miast + wizytówka</td>
            <td>Struktura pod zapytania, profil, pomiar</td>
            <td>Wymaga materiałów i czasu od Ciebie</td>
            <td>Kilka usług, zasięg do ok. 50 km</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Nie porównaj samej ceny końcowej. Sprawdź, czy w cenie są teksty, czy dostajesz pusty
        szablon. Czy ktoś ustawia wizytówkę Google. Czy jest raport z telefonów po miesiącu. Oferta
        „strona za X” bez tych odpowiedzi to często tylko układ graficzny.
      </BlogP>
      <BlogCallout variant="rozmowy">
        <BlogP>
          Przykład z rozmów: właściciel dostał dwie wyceny - jedną „tanią” i jedną droższą. Tania nie
          obejmowała tekstów usług ani profilu. Droższa miała podstrony i wizytówkę. Po doprecyzowaniu
          zakresu tania „urosła” do podobnego rzędu. Porównuj zakres, nie nagłówek maila.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="roznica" index={2}>
        Wizytówka kontra strona pod Google
      </BlogSectionHeading>
      <BlogP>
        Prosta wizytówka odpowiada na pytanie: „czy ta firma istnieje?”. Ma telefon, kilka zdjęć i
        opis. To lepsze niż brak strony. Nie rozwiązuje sytuacji, gdy ktoś wpisuje „remont łazienki
        + miasto” i porównuje trzy firmy z mapy.
      </BlogP>
      <BlogP>
        Strona ustawiona pod Google ma osobne podstrony pod usługi i miasta, realizacje z
        lokalizacją, formularz i spójną wizytówkę. To nie jest „ładniejszy szablon”. To narzędzie do
        zapytań. Więcej o profilu bez biura:{" "}
        <InlineLink href="/blog/wizytowka-google-firma-budowlana">
          wizytówka Google bez lokalu
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        O źródłach zapytań obok portali:{" "}
        <InlineLink href="/blog/jak-pozyskac-zlecenia-budowlane">
          jak pozyskać zlecenia budowlane
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        W rozmowach słyszę: „chcę stronę jak konkurencja”. Potem okazuje się, że konkurencja ma osiem
        podstron usług i świeże zdjęcia. Za to się płaci, nie za gradient w nagłówku. Drugie
        częste pytanie: „wystarczy Facebook?”. Facebook nie zastępuje Map Google przy frazie usługa
        + miasto - tam inwestor i tak kończy porównanie.
      </BlogP>
      <BlogChecklist
        title="Checklista: czy potrzebujesz tylko wizytówki, czy strony pod zapytania?"
        items={[
          "Masz jedną usługę i jeden obszar - start od wizytówki + prosta strona z telefonem",
          "Masz 3+ usługi albo kilka miast - planuj podstrony, nie one-page „o nas”",
          "Konkurencja już jest na mapie z opiniami - sama „ładna strona” nie wystarczy",
          "Chcesz mierzyć telefony - ustal pomiar przed startem, nie po trzech miesiącach",
        ]}
      />

      <BlogSectionHeading id="cena" index={3}>
        Co wpływa na cenę
      </BlogSectionHeading>
      <BlogP>
        Cena nie bierze się z „liczby kolorów”. Bierze się z pracy przed pierwszym sensownym
        telefonem. Im więcej trzeba ustalić o Twojej ofercie, tym dłużej trwa wdrożenie - i tym
        wyższa jest uczciwa wycena.
      </BlogP>
      <BlogChecklist
        items={[
          "Liczba usług i miast z własnymi podstronami",
          "Własne zdjęcia realizacji zamiast stocku",
          "Formularz wyceny (np. ze zdjęciem / metrażem)",
          "Wizytówka Google: kategorie, obszar, opinie",
          "Gotowość materiałów po Twojej stronie",
          "Kto pisze teksty - Ty czy wykonawca",
          "Pomiar telefonów i zapytań po starcie",
        ]}
      />
      <BlogP>
        Jeśli „robicie wszystko co budowlane” bez priorytetów, najpierw trzeba to uporządkować - i
        to też jest czas w projekcie. Im więcej zgaduję o ofercie, tym dłużej trwa wdrożenie.
        Przygotuj przed rozmową: 5 zdjęć realizacji, listę usług, listę miast, numer który odbierasz.
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Typowe błędy kosztowe po stronie zamawiającego: zmieniasz zakres w połowie („dodaj jeszcze
          pięć miast”), nie dostarczasz zdjęć przez miesiąc, a potem „strona stoi”. Albo kupujesz
          najtańszy wariant i po starcie dopłacasz za wszystko, co było „poza”. Lepiej doprecyzować
          listę podstron na umowie.
        </BlogP>
      </BlogCallout>

      <BlogCtaCard place="blog-srodek" slug={meta.slug} />

      <BlogSectionHeading id="po" index={4}>
        Koszty po publikacji
      </BlogSectionHeading>
      <BlogP>
        Po starcie zostają: domena, serwer, ewentualna opieka techniczna albo prowadzenie (wpisy na
        wizytówce, nowe podstrony, raport z telefonów). Domena .pl i serwer to zwykle od
        kilkudziesięciu do kilkuset zł rocznie, zależnie od dostawcy.
      </BlogP>
      <BlogP>
        Opieka techniczna to aktualizacje, kopie i reakcja, gdy coś padnie. Prowadzenie to rozwój
        treści i wizytówki - nie to samo co hosting. Strona bez nowych realizacji i bez odpowiedzi
        na opinie starzeje się. Nie znika z dnia na dzień. Po prostu zaczyna przegrywać z firmami,
        które doklejają świeże budowy.
      </BlogP>
      <BlogTable caption="Koszty utrzymania strony po publikacji">
        <thead>
          <tr>
            <th>Po publikacji</th>
            <th>Po co</th>
            <th>Kto może ogarnąć</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Domena .pl</td>
            <td>Adres firmy w sieci</td>
            <td>Ty (konto u rejestratora)</td>
          </tr>
          <tr>
            <td>Serwer / hosting</td>
            <td>Działanie strony</td>
            <td>Ty albo wykonawca</td>
          </tr>
          <tr>
            <td>Opieka techniczna</td>
            <td>Aktualizacje, awarie</td>
            <td>Wykonawca / IT</td>
          </tr>
          <tr>
            <td>Prowadzenie</td>
            <td>Treści, wizytówka, raport</td>
            <td>Ty + ewentualnie partner</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogChecklist
        title="Checklista kosztów rocznych do spisania u siebie:"
        items={[
          "Domena .pl - odnowienie",
          "Serwer / hosting",
          "Poczta firmowa (jeśli osobno)",
          "Opieka techniczna albo Twój czas",
          "Prowadzenie treści (opcjonalnie)",
        ]}
      />
      <BlogP>
        Pytanie właściciela: „czy po publikacji coś jeszcze płacę?”. Tak - minimum domena i hosting.
        Reszta zależy od tego, czy chcesz, żeby ktoś dokładał realizacje i raportował telefony, czy
        robisz to sam w sobotę.
      </BlogP>

      <BlogSectionHeading id="pytania" index={5}>
        Pytania do wykonawcy przed zamówieniem
      </BlogSectionHeading>
      <BlogP>
        Zanim podpiszesz, zapytaj wprost. Lista na rozmowę albo w mailu z wyceną:
      </BlogP>
      <BlogChecklist
        ordered
        items={[
          "Czyja będzie domena i na czyim koncie hosting?",
          "Czy po zakończeniu współpracy dostanę pliki strony?",
          "Czy w zakresie jest wizytówka Google (kategorie, obszar, zdjęcia)?",
          "Czy teksty usług piszesz Ty, czy mam je dostarczyć?",
          "Ile podstron usług i miast jest w cenie?",
          "Czy jest pomiar telefonów i zapytań - i jak wygląda raport?",
          "Co jest po publikacji: opieka, prowadzenie, czy koniec?",
          "Jak wygląda płatność (zaliczka / reszta po akceptacji)?",
          "Kto odpowiada na poprawki i w jakim terminie?",
          "Czy nazwa, telefon i obszar będą spójne ze stroną i wizytówką?",
        ]}
      />
      <BlogP>
        Jeśli wykonawca nie chce mówić o plikach i domenie - to sygnał. Strona ma zostać przy firmie,
        nie w abonamencie bez wyjścia. Zapisz odpowiedzi w notatce obok wyceny - po miesiącu łatwo
        zapomnieć, co było „w cenie”. Dobre odpowiedzi brzmią konkretnie: „domena na Twoim koncie”,
        „pliki po zakończeniu”, „wizytówka w zakresie”, „raport telefonów po 30 dniach”. Złe:
        „jakoś się dogadamy” albo „hosting u nas, bez wyjścia”.
      </BlogP>

      <BlogSectionHeading id="zwrot" index={6}>
        Rachunek zwrotu z podstawieniem
      </BlogSectionHeading>
      <BlogP>
        Weź zysk netto z typowego zlecenia, które chcesz zamykać z Google - oznaczmy go jako{" "}
        <strong className="text-[var(--text)]">X</strong> zł. Weź cenę wdrożenia, którą rozważasz -
        oznaczmy jako <strong className="text-[var(--text)]">C</strong> zł. Podziel C przez X. Wynik
        to liczba takich zleceń, przy której strona „wraca”.
      </BlogP>
      <BlogP>
        Przykład rachunku bez wymyślania Twoich liczb: jeśli jedno zlecenie daje Ci X zł zysku, a
        wdrożenie kosztuje C, to przy X = C strona zwraca się przy pierwszym takim zleceniu. Przy X
        dwa razy mniejszym od C potrzebujesz dwóch. Dopisz też koszt opieki albo prowadzenia, jeśli
        z nich korzystasz.
      </BlogP>
      <BlogP>
        Drugi rachunek: ile godzin tracisz na wyceny „do szuflady” z portali. Jeśli własna strona
        odetnie część tych wyjazdów, zwrot liczy się też w czasie wróconym na budowę. Trzeci
        rachunek: porównaj C z tym, ile wydajesz rocznie na punkty portalu bez własnego kanału.
      </BlogP>
      <BlogP>
        Czwarte pytanie właściciela: „a jeśli przez trzy miesiące nie będzie telefonu?”. Wtedy
        sprawdzasz bazę: wizytówka, zdjęcia, frazy usługa + miasto, czy ktoś odbiera. Strona bez
        profilu i bez pomiaru to nie „niewidoczna inwestycja” - to niedokończone wdrożenie. Najpierw
        domknij checklistę widoczności, potem oceniaj zwrot.
      </BlogP>
      <BlogP>
        U firmy budowlanej z Opola (ATB-BUD) po publikacji strony właściciel zgłosił 6+ zapytań od
        firm w niecałe 2 tygodnie (stan na 26.10.2026; widoczność w Google sprawdzana 12.10.2026,
        lokalizacja Opole). To przykład własnego źródła - nie szablon „gwarancji telefonów”.
      </BlogP>
      <BlogP>
        Podsumowanie decyzji zakupowej: wypisz zakres (usługi, miasta, wizytówka, pomiar), zbierz
        dwie-trzy wyceny na ten sam zakres, podstaw X i C do rachunku, dopytaj o domenę i pliki.
        Dopiero potem podpisujesz. Cena bez zakresu to loteria.
      </BlogP>
      <BlogP>
        Chcesz najpierw zobaczyć, gdzie jesteś dziś w Google?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Bezpłatne sprawdzenie
        </InlineLink>{" "}
        albo checklista:{" "}
        <InlineLink href="/blog/jak-sprawdzic-czy-firma-jest-widoczna-w-google">
          jak sprawdzić widoczność firmy w Google
        </InlineLink>
        .
      </BlogP>
    </>
  );
}