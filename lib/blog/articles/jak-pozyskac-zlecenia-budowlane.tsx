import { InlineLink } from "@/components/InlineLink";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogChecklist from "@/components/blog/BlogChecklist";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import BlogProof from "@/components/blog/BlogProof";
import { BlogP } from "@/components/blog/BlogProse";
import BlogSectionHeading from "@/components/blog/BlogSectionHeading";
import BlogTable from "@/components/blog/BlogTable";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "jak-pozyskac-zlecenia-budowlane",
  title: "Jak pozyskać zlecenia budowlane i skąd je brać (bez czekania na polecenia)",
  description:
    "Jak pozyskać zlecenia budowlane i skąd je brać: tabela źródeł, mix 2-3 kanałów, sezon jesień-zima oraz własne źródło z Google.",
  publishedAt: "2026-12-06",
  draft: false,
  category: "KLIENCI Z GOOGLE",
  lead:
    "Jak pozyskać zlecenia budowlane, gdy sezon siada, a znajomi kończą remonty? Internet nie zastąpi dobrej roboty na budowie, ale może dać drugie źródło telefonów niezależne od poleceń.",
  summary: [
    "Porównaj źródła pod kątem tego, ile ekip dostaje ten sam kontakt i czy kanał zostaje przy firmie po wyłączeniu konta.",
    "Wystarczą 2-3 aktywne kanały naraz - mierz umowy i koszt zamkniętego zlecenia z portalu, nie same leady.",
    "Jesień i zima to czas na wizytówkę, podstrony usług i test widoczności, zanim ruszy wiosenny sezon.",
    "Własna strona i wizytówka w Google budują źródło, które nie resetuje się do zera, gdy skończą się punkty na portalu.",
  ],
  wordCount: 1154,
  toc: [
    { id: "sytuacje", title: "Trzy sytuacje z rozmów" },
    { id: "tabela", title: "Tabela źródeł zleceń" },
    { id: "mix", title: "Jak połączyć 2-3 źródła" },
    { id: "sezon", title: "Sezon: jesień i zima pod wiosnę" },
    { id: "google", title: "Google: strona i wizytówka" },
    { id: "plan", title: "Plan na 90 dni" },
  ],
};

export function Content() {
  return (
    <>
      <BlogP>
        Jak pozyskać zlecenia budowlane, gdy sezon siada, a znajomi kończą remonty? Albo krócej: skąd
        brać zlecenia budowlane. Internet nie zastąpi dobrej
        roboty na budowie. Może jednak dać drugie źródło telefonów, które nie zależy od tego, kto
        akurat Cię wspomni przy kawie.
      </BlogP>
      <BlogP>
        Poniżej masz tabelę źródeł, typowy mix 2-3 kanałów i plan na słabsze miesiące. Chodzi o to,
        żebyś świadomie wybrał, jak pozyskać klientów bez oddawania całego kalendarza portalom.
        Jeśli szukasz wykonawcy, zobacz:{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          strona internetowa dla firmy budowlanej
        </InlineLink>{" "}
        z bezpłatnym sprawdzeniem widoczności.
      </BlogP>

      <BlogSectionHeading id="sytuacje" index={1}>
        Trzy sytuacje z rozmów
      </BlogSectionHeading>
      <BlogCallout variant="rozmowy">
        <BlogP>
          Sytuacja pierwsza: zlecenia tylko z poleceń. Kalendarz pełny, dopóki ktoś kogoś zna. Potem
          cisza. Właściciel mówi: „nie potrzebuję internetu”.
        </BlogP>
        <BlogP>
          Sytuacja druga: po sezonie cisza, a stałe koszty zostają. Portale dają leady, ale wyceny idą
          „do szuflady”. Pytanie nie brzmi „czy brać Fixly”, tylko „ile kosztuje mnie umowa z tego
          kanału”.
        </BlogP>
        <BlogP>
          Sytuacja trzecia: firma pod miastem powiatowym. Mapa w Google pokazuje trzy firmy z
          sąsiedniego miasta. Lokalna ekipa ma dobrą robotę i zero wizytówki. Inwestor wybiera to, co
          widać na telefonie - nie to, co „wszyscy w okolicy znają”.
        </BlogP>
      </BlogCallout>
      <BlogP>
        We wszystkich trzech sytuacjach pytanie właściciela jest to samo: skąd brać zlecenia
        budowlane, gdy dotychczasowy kanał przestaje wystarczać. Odpowiedź nie brzmi „wyłącz
        polecenia”. Brzmi: dodaj źródło, które zostaje przy firmie, i mierz umowy, nie same
        telefony.
      </BlogP>

      <BlogSectionHeading id="tabela" index={2}>
        Tabela źródeł zleceń
      </BlogSectionHeading>
      <BlogP>
        Zlecenia budowlane biorą się z kilku kanałów naraz. Poniżej porównanie pod kątem kosztu,
        tego, ile ekip dostaje ten sam kontakt, i tego, czy źródło zostaje Twoje.
      </BlogP>
      <BlogTable caption="Porównanie źródeł zleceń budowlanych">
        <thead>
          <tr>
            <th>Źródło</th>
            <th>Koszt</th>
            <th>Ile ekip dostaje kontakt?</th>
            <th>Źródło jest Twoje?</th>
            <th>Kiedy ma sens</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Polecenia</td>
            <td>Czas i dobra robota</td>
            <td>Zwykle 1</td>
            <td>Częściowo (relacje)</td>
            <td>Zawsze jako baza jakości</td>
          </tr>
          <tr>
            <td>Oferteo / Fixly</td>
            <td>Punkty lub pakiet</td>
            <td>Kilka naraz</td>
            <td>Nie</td>
            <td>Szybki dopływ, gdy brak własnego ruchu</td>
          </tr>
          <tr>
            <td>Grupy FB</td>
            <td>Czas</td>
            <td>Wiele odpowiedzi</td>
            <td>Słabo</td>
            <td>Drobne roboty lokalne</td>
          </tr>
          <tr>
            <td>OLX</td>
            <td>Ogłoszenie / boost</td>
            <td>Porównanie ofert</td>
            <td>Słabo</td>
            <td>Proste usługi, szybki telefon</td>
          </tr>
          <tr>
            <td>Przetargi publiczne</td>
            <td>Czas + formalności</td>
            <td>Oferty konkurencyjne</td>
            <td>Częściowo (referencje)</td>
            <td>Gdy masz papiery i cierpliwość</td>
          </tr>
          <tr>
            <td>Generalny wykonawca</td>
            <td>Relacja, czasem odroczona płatność</td>
            <td>Lista podwykonawców</td>
            <td>Częściowo</td>
            <td>Gdy robisz jedną branżę dobrze</td>
          </tr>
          <tr>
            <td>Google: strona + wizytówka</td>
            <td>Wdrożenie + prowadzenie</td>
            <td>Mniej, gdy domykasz zaufanie</td>
            <td>Tak</td>
            <td>Stałe źródło obok poleceń</td>
          </tr>
          <tr>
            <td>Baner / auto</td>
            <td>Jednorazowo + utrzymanie</td>
            <td>Lokalni sąsiedzi</td>
            <td>Tak (lokalnie)</td>
            <td>Gdy stoisz długo na budowie</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Na Oferteo wykonawca kupuje punkty, którymi odblokowuje kontakt do klienta. Na Fixly też
        płacisz za możliwość odpowiedzi na zlecenie. Kwot tu nie podaję - zmieniają się pakietami.
        Liczy się rachunek: ile punktów, ile oględzin, ile umów.
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Typowe błędy przy źródłach: traktujesz każdy telefon z portalu jak „klienta”, nie liczysz
          dojazdów w koszcie; wrzucasz to samo ogłoszenie na OLX i grupy FB bez zdjęć realizacji;
          bierzesz przetarg „bo jest”, choć nie masz ludzi na formalności. Każdy kanał ma koszt czasu -
          zapisuj go obok punktów i boostów.
        </BlogP>
      </BlogCallout>
      <BlogP>
        Szersze porównanie portali ze stroną:{" "}
        <InlineLink href="/blog/fixly-oferteo-czy-wlasna-strona">
          Fixly i Oferteo czy własna strona
        </InlineLink>
        . Formy reklamy obok:{" "}
        <InlineLink href="/blog/reklama-firmy-budowlanej">
          reklama firmy remontowej i budowlanej - co działa, a co tylko kosztuje
        </InlineLink>
        .
      </BlogP>

      <BlogSectionHeading id="mix" index={3}>
        Jak połączyć 2-3 źródła
      </BlogSectionHeading>
      <BlogP>
        Nie musisz mieć wszystkiego naraz. Sensowny start dla małej ekipy: polecenia jako jakość,
        Google (strona + wizytówka) jako własne źródło, portal tylko w słabszych miesiącach albo przy
        nowej usłudze.
      </BlogP>
      <BlogP>
        Przykład mixu A: w sezonie bierzesz robotę z poleceń i z Google. Gdy telefon cichnie,
        dokładasz pakiet na portalu na 4-6 tygodni i mierzysz umowy, nie same leady. Gdy Google
        zaczyna dawać rozmowy - ograniczasz portal, zamiast go „wyłączać z ideologii”.
      </BlogP>
      <BlogP>
        Przykład mixu B: polecenia + baner na budowie + wizytówka. Działa, gdy stoisz długo na jednej
        inwestycji i sąsiedzi planują podobne roboty. Bez wizytówki baner kończy się numerem na
        kartce, którego nikt nie sprawdza w Mapach.
      </BlogP>
      <BlogP>
        Przykład mixu C (firma pod miastem powiatowym): wizytówka z obszarem gmin, w których
        naprawdę jeździsz + strona z 2-3 usługami + 1-2 grupy FB lokalne. Portal dopiero gdy te trzy
        nie zapełniają lutego albo marca. Inaczej płacisz za kontakty, które i tak mógłbyś dostać z
        mapy po miesiącu pracy nad profilem.
      </BlogP>
      <BlogChecklist
        title="Checklista mixu na kartce (odpowiedz w jednym zdaniu na punkt):"
        items={[
          "Które źródło daje dziś najwięcej umów (nie leadów)?",
          "Które źródło zostaje Twoje po wyłączeniu konta?",
          "Ile godzin w miesiącu tracisz na wyceny bez umowy?",
          "Czy masz kogoś, kto prowadzi wizytówkę i zbiera opinie?",
          "Jaki limit punktów / budżetu ustawiasz na słabszy miesiąc?",
          "Po ilu tygodniach bez umowy z danego kanału go ograniczasz?",
        ]}
      />
      <BlogCallout variant="wskazowka">
        <BlogP>
          Zasada: maksymalnie trzy aktywne kanały naraz. Czwarty i piąty rozpraszają - nie masz czasu
          oddzwonić w 15 minut, a to na portalach i w Google zabija zamknięcie.
        </BlogP>
      </BlogCallout>

      <BlogCtaCard place="blog-srodek" slug={meta.slug} />

      <BlogSectionHeading id="sezon" index={4}>
        Sezon: jesień i zima pod wiosnę
      </BlogSectionHeading>
      <BlogP>
        Jesienią i zimą wiele ekip „czeka na wiosnę”. Tymczasem inwestor planuje remont łazienki albo
        elewację zimą - i szuka wykonawcy, zanim ruszy sezon. Jeśli wtedy nie ma Cię w Google,
        wybierze kogoś z mapy.
      </BlogP>
      <BlogP>
        Co robić w słabszych miesiącach: domknąć wizytówkę (zdjęcia, obszar, opinie po odbiorach),
        dodać brakujące podstrony usług, spisać listę miast, w których naprawdę pracujesz, zrobić
        prosty test widoczności. Checklista testu:{" "}
        <InlineLink href="/blog/jak-sprawdzic-czy-firma-jest-widoczna-w-google">
          jak sprawdzić, czy firma jest widoczna w Google
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Listę kontrolną na listopad-luty możesz potraktować jak mini projekt obok budów:
      </BlogP>
      <BlogChecklist
        ordered
        items={[
          "Zrób zdjęcia 5 ostatnich realizacji (przed / w trakcie / po) z nazwą miasta w opisie.",
          "Poproś o opinię po każdym odbiorze - SMS z linkiem, bez nagród.",
          "Uzupełnij usługi w wizytówce i na stronie tymi samymi nazwami.",
          "Wypisz 3-5 fraz usługa + miasto i sprawdź mapę raz w miesiącu.",
          "Ustal limit punktów na portal (albo wyłącz) i trzymaj się go.",
          "Spisz miasta i gminy dojazdu - to będzie obszar działania i treść podstron.",
        ]}
      />
      <BlogP>
        Zimą warto też ogarnąć materiały: krótkie opisy realizacji, listę usług, których nie
        bierzesz, godziny oddzwaniania. Wiosna bez materiałów = strona i wizytówka bez dowodów.
        Inwestor w kwietniu porównuje trzy firmy w 10 minut - wygrywa ten, kto ma świeże zdjęcia i
        telefon, który ktoś odbiera.
      </BlogP>
      <BlogP>
        Jeśli zimą zostajesz na portalach, ustaw limit: ile punktów miesięcznie i przy jakim koszcie
        umowy wyłączasz pakiet. Bez limitu „tylko na chwilę” staje się stałym kosztem. Zapisuj w
        notesie: tydzień, wydatek, wyceny, umowy. Po czterech tygodniach widać, czy portal dokłada
        kalendarz, czy tylko zajęcie.
      </BlogP>

      <BlogSectionHeading id="google" index={5}>
        Google: strona i wizytówka
      </BlogSectionHeading>
      <BlogP>
        Osoba z telefonem wpisuje usługę i miasto. Widzi mapę i wyniki. Dzwoni do firm, które
        wyglądają na prawdziwe: realizacje, obszar, numer, opinie. Żeby tam być, potrzebujesz
        wizytówki i strony z podstronami - nie samej „ładnej wizytówki”.
      </BlogP>
      <BlogP>
        Własne źródło z Google odpowiada na pytanie: „co zostaje, gdy skończą się punkty na
        portalu?”. Domena, zdjęcia, opinie i podstrony usług nie znikają z konta Oferteo. Wymagają
        jednak startu: materiały, spójne dane, ktoś kto odpowiada na telefon z zapytania.
      </BlogP>
      <BlogProof />
      <BlogP>
        Przykład: firma budowlana z Opola (ATB-BUD) po publikacji nowej strony była 1. w Google na
        „nadzór inwestorski opole” (stan na 12.10.2026, wyniki bezpłatne), a właściciel zgłosił co
        najmniej 6 zapytań od firm w niecałe 2 tygodnie (stan na 26.10.2026). To przykład, nie
        gwarancja.
      </BlogP>
      <BlogP>
        Ustawienia profilu bez biura:{" "}
        <InlineLink href="/blog/wizytowka-google-firma-budowlana">
          wizytówka Google dla firmy budowlanej bez biura
        </InlineLink>
        . Widełki rynkowe strony:{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona internetowa dla firmy budowlanej
        </InlineLink>
        .
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Typowy błąd: strona jest, wizytówka pusta, albo odwrotnie. Inwestor porównuje obie w minutę.
          Rozjazd nazwy, telefonu albo obszaru kończy rozmowę, zanim zadzwoni. Drugi błąd: strona
          „wszystko budowlane” bez miast - wtedy w Mapach wygrywa ktoś z węższą ofertą i zdjęciami z
          Twojej gminy.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="plan" index={6}>
        Plan na 90 dni
      </BlogSectionHeading>
      <BlogP>
        Tydzień 1-2: strona i wizytówka (albo rozbudowa tego, co masz) oraz lista 3-5 fraz „usługa +
        miasto”. Tydzień 3-4: pierwsze realizacje w galerii i SMS o opinię po odbiorach. Miesiąc 2:
        raport z telefonów i decyzja o portalu / Ads. Miesiąc 3: kolejne podstrony z listy albo
        ograniczenie kanału, który nie daje umów.
      </BlogP>
      <BlogTable caption="Plan wdrożenia na 90 dni">
        <thead>
          <tr>
            <th>Okres</th>
            <th>Co robisz</th>
            <th>Jak poznasz, że działa</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Dni 1-14</td>
            <td>Profil, telefon, 3 frazy, zdjęcia startowe</td>
            <td>Widać Cię w Mapach albo wiesz, czego brakuje</td>
          </tr>
          <tr>
            <td>Dni 15-45</td>
            <td>Podstrony usług, opinie, baner/auto jeśli możesz</td>
            <td>Pierwsze zapytania spoza poleceń</td>
          </tr>
          <tr>
            <td>Dni 46-90</td>
            <td>Raport źródeł; portal tylko w lukach</td>
            <td>Wiesz, które źródło zamyka umowy</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Nie wyłączaj od razu tego, co dziś daje telefony. Dokładaj własne źródło równolegle. Celem
        nie jest wojna z Oferteo. Celem jest mieć skąd brać zlecenia budowlane, gdy sezon na
        portalach i poleceniach jest słaby.
      </BlogP>
      <BlogP>
        Chcesz checklistę pod Twoje miasto?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Bezpłatne sprawdzenie widoczności
        </InlineLink>{" "}
        - oddzwonię z krótką oceną, bez zobowiązań.
      </BlogP>
    </>
  );
}