import { InlineLink } from "@/components/InlineLink";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogChecklist from "@/components/blog/BlogChecklist";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import { BlogP } from "@/components/blog/BlogProse";
import BlogSectionHeading from "@/components/blog/BlogSectionHeading";
import BlogTable from "@/components/blog/BlogTable";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "fixly-oferteo-czy-wlasna-strona",
  title: "Fixly i Oferteo czy własna strona - co się bardziej opłaca",
  description:
    "Fixly i Oferteo czy własna strona: porównanie kto płaci, ile ekip, czyje źródło, kiedy portal ma sens i jak policzyć koszt zlecenia.",
  publishedAt: "2026-12-06",
  draft: true,
  category: "PORTALE",
  lead:
    "Fixly i Oferteo dają szybki kontakt do kogoś, kto już szuka ekipy; własna strona i wizytówka budują źródło, które zostaje przy firmie. Pytanie brzmi: co zostaje po roku i ile kosztuje jedno zamknięte zlecenie.",
  summary: [
    "Na portalu płacisz za dostęp do kontaktu współdzielonego z innymi ekipami; strona i profil są Twoim kanałem.",
    "Portal ma sens przy lukach w grafiku lub nowym rynku - policz P/Z względem zysku X z typowego zlecenia.",
    "Sensowny mix: wizytówka, strona pod usługi i miasta, polecenia; portal tylko w słabszych tygodniach z limitem.",
    "W 15 minut możesz zapisać jedną decyzję: zostaw, ogranicz lub pauza 30 dni - zamiast kolejnej opinii z grupy.",
  ],
  wordCount: 1002,
  toc: [
    { id: "porownanie", title: "Tabela porównania" },
    { id: "kiedy", title: "Kiedy portal ma sens" },
    { id: "rachunek", title: "Jak policzyć koszt zlecenia z portalu" },
    { id: "polaczenie", title: "Portal + własne źródło" },
    { id: "decyzja", title: "Jak podjąć decyzję w 15 minut" },
  ],
};

export function Content() {
  return (
    <>
      <BlogP>
        Fixly i Oferteo dają szybki kontakt do kogoś, kto już szuka ekipy. Własna strona i
        wizytówka budują źródło, które zostaje przy firmie. Pytanie właściciela nie brzmi „które jest
        lepsze w ogóle”, tylko: „co zostaje po roku i ile naprawdę kosztuje mnie jedno zlecenie”.
      </BlogP>
      <BlogP>
        Na Oferteo wykonawca kupuje punkty, którymi odblokowuje kontakt do klienta. Na Fixly też
        płacisz za możliwość odpowiedzi na zlecenie. Poniżej tabela, rachunek z podstawieniem i
        momenty, w których portal ma sens.
      </BlogP>
      <BlogCallout variant="wskazowka">
        <BlogP>
          Ten tekst nie namawia do wyłączenia Oferteo z dnia na dzień. Namawia do zrobienia rachunku
          i do decyzji: portal jako dopychacz albo portal jako jedyne źródło, które zjada marżę.
          Liczby z Twojego miesiąca ważą więcej niż opinia z grupy.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="porownanie" index={1}>
        Tabela porównania
      </BlogSectionHeading>
      <BlogTable caption="Portal Fixly lub Oferteo kontra własna strona i wizytówka">
        <thead>
          <tr>
            <th>Kryterium</th>
            <th>Portal (Fixly / Oferteo)</th>
            <th>Własna strona + wizytówka</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Kto płaci</td>
            <td>Ty - punkty / odpowiedzi</td>
            <td>Ty - wdrożenie i utrzymanie</td>
          </tr>
          <tr>
            <td>Za co płacisz</td>
            <td>Dostęp do kontaktu / możliwość odpowiedzi</td>
            <td>Struktura, treści, profil, pomiar</td>
          </tr>
          <tr>
            <td>Ile ekip dostaje kontakt</td>
            <td>Wiele - wyścig ofert</td>
            <td>Ty - kto Cię znalazł, dzwoni do Ciebie</td>
          </tr>
          <tr>
            <td>Czyje źródło</td>
            <td>Portalu</td>
            <td>Twoje (domena, profil)</td>
          </tr>
          <tr>
            <td>Co zostaje po roku</td>
            <td>Historia odpowiedzi; bez ciągłych punktów - cisza</td>
            <td>Strona, opinie, zdjęcia, pozycja lokalna</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Portal nie jest „zły”. Jest drogi w czasie i w konkurencji o ten sam kontakt. Strona nie
        daje zapytań w tydzień jak świeże ogłoszenie - za to nie resetuje się do zera, gdy skończą
        się punkty.
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Typowy błąd porównania: patrzysz tylko na „ile leadów weszło”, a nie ile umów. Albo
          porównujesz koszt punktów z kosztem strony, zapominając, że strona zostaje na kolejne
          sezony. Rachunek musi uwzględniać czas dojazdów i wycen, które nic nie dały.
        </BlogP>
        <BlogP>
          Drugi błąd: liczysz „zlecenie z portalu” jako darmowe, bo „i tak bym pojechał na wycenę”.
          Czas brygady i paliwo to koszt. Bez nich P/Z wygląda sztucznie dobrze.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="kiedy" index={2}>
        Kiedy portal ma sens
      </BlogSectionHeading>
      <BlogChecklist
        items={[
          "Masz wolne terminy i chcesz szybko zapełnić kalendarz",
          "Wchodzisz na nowy rynek (inne miasto / nowa usługa) i nie masz jeszcze opinii lokalnie",
          "Sezon jest słaby, a polecenia stoją - portal jako dopychacz na 4-8 tygodni",
          "Policzysz koszt za zamknięte zlecenie i wciąż wychodzi sensownie względem zysku",
        ]}
      />
      <BlogP>
        Portal przestaje mieć sens, gdy: kupujesz kontakty „na zapas”, nie dzwonisz w 15 minut, albo
        80% wycen to wyścig cenowy z pięcioma ekipami. Wtedy płacisz za udział w licytacji, nie za
        klienta.
      </BlogP>
      <BlogCallout variant="rozmowy">
        <BlogP>
          W rozmowach słyszę: „na Oferteo jest ruch, ale zamykam co dziesiąte”. To nie jest problem
          portalu jako takiego - to rachunek, którego trzeba doglądać co miesiąc. Drugi typ rozmowy:
          „wyłączę portal, jak tylko będzie strona”. Lepiej: ogranicz portal stopniowo, gdy własne
          źródło zaczyna dawać telefony.
        </BlogP>
      </BlogCallout>
      <BlogChecklist
        title="Checklista „czy portal ma jeszcze sens w tym miesiącu”:"
        ordered
        items={[
          "Ile masz wolnych tygodni w kalendarzu?",
          "Jaki był P/Z w poprzednim miesiącu?",
          "Czy masz już wizytówkę i stronę pod usługi?",
          "Czy oddzwaniasz w 15 minut na leady z portalu?",
          "Czy leady są z Twojego obszaru dojazdu?",
        ]}
      />

      <BlogSectionHeading id="rachunek" index={3}>
        Jak policzyć koszt zlecenia z portalu
      </BlogSectionHeading>
      <BlogP>
        Weź, ile wydałeś na punkty / odpowiedzi w miesiącu - oznacz jako{" "}
        <strong className="text-[var(--text)]">P</strong>. Policz, ile wycen wystawiłeś z tego
        źródła - <strong className="text-[var(--text)]">W</strong>. Ile zleceń zamknąłeś -{" "}
        <strong className="text-[var(--text)]">Z</strong>. Koszt jednego zamkniętego zlecenia to P
        dzielone przez Z (nie przez W).
      </BlogP>
      <BlogP>
        Dopisz czas: godziny na dojazdy i oferty, które nic nie dały. Jeśli godzinę pracy ekipy
        wyceniasz u siebie, dodaj te godziny do P. Dopiero wtedy porównujesz z zyskiem netto z
        typowego zlecenia (X).
      </BlogP>
      <BlogP>
        Jeśli P/Z jest blisko X albo wyższe - portal Cię zjada. Jeśli P/Z jest wyraźnie poniżej X i
        masz wolne terminy - możesz go zostawić jako uzupełnienie. Podstaw swoje liczby; nie ma tu
        „średniej branży”, która pasuje do każdej ekipy.
      </BlogP>
      <BlogChecklist
        title="Checklista miesięczna:"
        ordered
        items={[
          "Suma wydatków na portal (P)",
          "Liczba odpowiedzi / odblokowań",
          "Liczba wycen (W)",
          "Liczba zamkniętych (Z)",
          "P/Z vs zysk X z typowego zlecenia",
          "Decyzja: zostaw / ogranicz / wyłącz na 30 dni",
        ]}
      />
      <BlogP>
        Przykład bez Twoich kwot: jeśli w miesiącu P jest równe dwóm X, a Z wynosi 1, to jedno
        zamknięte zlecenie „zjadło” zysk z dwóch typowych robót. Jeśli Z wynosi 4 przy tym samym P,
        rachunek wygląda inaczej. Różnica jest w liczbach, nie w opinii o portalu.
      </BlogP>

      <BlogCtaCard place="blog-srodek" slug={meta.slug} />

      <BlogSectionHeading id="polaczenie" index={4}>
        Portal + własne źródło
      </BlogSectionHeading>
      <BlogP>
        Sensowny układ na 90 dni: własna wizytówka i strona pod usługi + miasta (źródło Twoje),
        polecenia (jak dotychczas), portal tylko w lukach kalendarza. Gdy Google i opinie zaczną
        dawać telefony, ograniczasz punkty zamiast dokładać.
      </BlogP>
      <BlogP>
        U firmy budowlanej z Opola (ATB-BUD) po stronie i wizytówce właściciel zgłosił napływ zapytań
        od firm (stan 26.10.2026) przy wcześniejszej widoczności lokalnej (12.10.2026). To przykład
        własnego kanału - nie argument „wyłącz Oferteo jutro”.
      </BlogP>
      <BlogP>
        Więcej o miksie źródeł:{" "}
        <InlineLink href="/blog/jak-pozyskac-zlecenia-budowlane">
          jak pozyskać zlecenia budowlane
        </InlineLink>
        . O kosztach strony:{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona internetowa firmy budowlanej
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Praktyczna zasada: nie kupuj punktów „bo jest promocja”, kupuj limitem powiązanym z lukami w
        grafiku. Gdy grafik pełny - portal na pauzie. Gdy grafik pusty i P/Z wychodzi OK - włączasz
        na krótko.
      </BlogP>
      <BlogP>
        Własne źródło nie wyklucza portalu na zawsze. Wyklucza traktowanie portalu jak jedynej
        „reklamy firmy”. Gdy masz wizytówkę, opinie i stronę pod usługi, lead z Google często jest
        spokojniejszy: mniej porównań cenowych w pięć minut, więcej rozmowy o zakresie. To właśnie
        widać w rachunku umów, nie w liczbie odblokowanych kontaktów.
      </BlogP>

      <BlogSectionHeading id="decyzja" index={5}>
        Jak podjąć decyzję w 15 minut
      </BlogSectionHeading>
      <BlogChecklist
        ordered
        items={[
          "Policz P/Z z ostatniego miesiąca na portalu.",
          "Sprawdź w Google 3 frazy usługa + miasto (mapa + strona).",
          "Jeśli nie ma wizytówki albo strony - najpierw to, potem punkty „na zapas”.",
          "Jeśli P/Z jest OK i masz dziury w grafiku - portal jako dopychacz.",
          "Jeśli P/Z boli - odetnij na 30 dni i zbuduj własne źródło.",
        ]}
      />
      <BlogP>
        Po 15 minutach powinieneś mieć jedną decyzję na kartce: zostaw / ogranicz / pauza 30 dni.
        Reszta to wykonanie, nie kolejne opinie z grupy FB.
      </BlogP>
      <BlogCallout variant="rozmowy">
        <BlogP>
          Sytuacje z rozmów: ekipa żyła z Oferteo przez dwa sezony, P/Z był OK przy pełnym grafiku, a
          po ciszy zimowej punkty „zjadały” marżę bez umów - wtedy pauza i wizytówka. Inna ekipa weszła
          na Fixly tylko na nową usługę w sąsiednim powiecie, bo lokalnie nie miała jeszcze opinii -
          portal jako most, nie fundament. Trzecia: wyłączyła portal z dnia na dzień bez własnego
          kanału i została bez telefonów na miesiąc. Lepiej schodzić stopniowo.
        </BlogP>
      </BlogCallout>
      <BlogP>
        Jeśli wybierasz własne źródło, zacznij od widoczności i zakresu strony, nie od „ładnego
        logo”. Porównanie widełek rynkowych:{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona
        </InlineLink>
        . Test Map:{" "}
        <InlineLink href="/blog/jak-sprawdzic-czy-firma-jest-widoczna-w-google">
          jak sprawdzić widoczność
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Chcesz przejrzeć widoczność i rachunek źródeł razem?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Formularz na landingu
        </InlineLink>{" "}
        albo{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          strona internetowa dla firmy budowlanej
        </InlineLink>
        .
      </BlogP>
    </>
  );
}