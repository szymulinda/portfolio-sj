import { InlineLink } from "@/components/InlineLink";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "jak-zdobyc-klientow-firma-budowlana-internet",
  title: "Jak zdobyć klientów dla firmy budowlanej przez internet (bez czekania na polecenia)",
  description:
    "Polecenia, Fixly i Oferteo, grupy, OLX, reklamy i Google - porównanie kosztów, porównania ceną i tego, czy źródło jest Twoje.",
  publishedAt: "2026-12-05",
  draft: true,
  toc: [
    { id: "polecenia", title: "Polecenia - mocne i ograniczone" },
    { id: "portale", title: "Fixly, Oferteo i podobne" },
    { id: "social", title: "Grupy, OLX, reklamy" },
    { id: "google", title: "Google: strona i wizytówka" },
    { id: "tabela", title: "Porównanie w tabeli" },
    { id: "wniosek", title: "Własne źródło obok portali" },
  ],
};

export function Content() {
  return (
    <>
      <p className="body-copy mt-6">
        Polecenia są najlepsze, dopóki płyną. Potem sezon siada, a stałe koszty zostają. Internet nie
        zastąpi dobrej roboty na budowie. Może jednak dać drugie źródło telefonów, które nie zależy
        od tego, kto akurat Cię wspomni przy kawie.
      </p>
      <p className="body-copy mt-4">
        Poniżej porównuję typowe drogi bez krytyki marek portali. Chodzi o to, żebyś świadomie
        wybrał mix. Ofertę strony + wizytówki + prowadzenia mam na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronach dla firm budowlanych
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Nie musisz wybierać jednej drogi na zawsze. Musisz wiedzieć, która droga buduje coś Twojego,
        a która wynajmuje Ci zapytania na miesiąc.
      </p>

      <h2 id="polecenia" className="scroll-mt-24 mt-14">
        Polecenia - mocne i ograniczone
      </h2>
      <p className="body-copy mt-6">
        Klient z polecenia już trochę ufa. Mniej tłumaczenia, krótsza rozmowa. Minus: nie skalujesz
        tego na życzenie. Gdy znajomi skończą remonty, kalendarz pustoszeje.
      </p>
      <p className="body-copy mt-4">
        Warto prosić o opinię w Google po odbiorze - wtedy polecenie zostawia ślad też dla obcych.
        Jak to robić bez nagród:{" "}
        <InlineLink href="/blog/wizytowka-google-firma-budowlana">
          wizytówka Google dla firmy budowlanej
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Polecenia warto spisywać. Skąd przyszedł klient? Od kogo? Po jakim zleceniu? Po roku zobaczysz,
        które roboty generują kolejne - i które kończą się ciszą. To nie arkusz dla arkusza. To mapa,
        gdzie warto dokładać zdjęcia i podstrony.
      </p>
      <p className="body-copy mt-4">
        Samo polecenie nie zastąpi obecności w Google. Osoba, której dali numer, i tak często
        sprawdza firmę w wyszukiwarce przed telefonem. Jeśli znajdzie pustą wizytówkę albo starą
        stronę, wraca do listy z portalu.
      </p>

      <h2 id="portale" className="scroll-mt-24 mt-14">
        Fixly, Oferteo i podobne
      </h2>
      <p className="body-copy mt-6">
        Portale łączą osoby z potrzebą z wykonawcami. Plus: szybki dostęp do zapytań, gdy nie masz
        jeszcze własnego ruchu. Minus: ten sam kontakt często dostaje kilka ekip. Klient porównuje
        oferty i często wybiera ceną. Płacisz czasem abonamentem, czasem za lead - zasady zależą od
        portalu i pakietu.
      </p>
      <p className="body-copy mt-4">
        [DO SPRAWDZENIA: aktualne modele rozliczeń Fixly i Oferteo na dzień publikacji - bez
        zgadywania stawek]
      </p>
      <p className="body-copy mt-4">
        Portale mogą zostać w mixie. Nie budują jednak aktywa, które zabierasz ze sobą. Gdy
        wyłączysz konto, zapytania znikają.
      </p>
      <p className="body-copy mt-4">
        Typowy przebieg: dostajesz zgłoszenie, dzwonisz, jedziesz na oględziny, robisz wycenę. Potem
        okazuje się, że klient zbiera jeszcze trzy oferty. To nie znaczy, że portal jest „zły”.
        Znaczy, że sprzedajesz w modelu porównania ceną - i musisz mieć na to czas oraz nerwy.
      </p>
      <p className="body-copy mt-4">
        Jeśli zostajesz na portalach, mierz skuteczność. Ile leadów miesięcznie, ile oględzin, ile
        umów, jaki przychód. Bez tych liczb płacisz za ruch, którego nie umiesz ocenić.
      </p>

      <h2 id="social" className="scroll-mt-24 mt-14">
        Grupy, OLX, reklamy
      </h2>
      <p className="body-copy mt-6">
        Grupy lokalne na Facebooku bywają skuteczne przy małych robotach. Wymagają czasu, odpowiedzi
        i odporności na „ile za metr?” bez oględzin. OLX działa podobnie: ogłoszenie, telefon,
        porównanie.
      </p>
      <p className="body-copy mt-4">
        Reklamy (Google Ads, Meta) dają ruch szybciej niż organiczna widoczność. Płacisz za klik lub
        za wynik według ustawień kampanii. Bez strony i wizytówki, które domykają zaufanie, płacisz
        za telefony, które i tak odpadają po pierwszej rozmowie.
      </p>
      <p className="body-copy mt-4">
        [DO SPRAWDZENIA: przykładowy koszt kliknięcia w Twojej branży i lokalizacji - tylko jeśli
        masz własne dane z kampanii]
      </p>
      <p className="body-copy mt-4">
        Ogłoszenia w grupach działają najlepiej, gdy masz gotowe zdjęcia realizacji i jasny obszar.
        Sam tekst „przyjmę zlecenia” tonie w dziesiątkach podobnych. Konkret: „łazienki pod klucz,
        Opole i powiat, zdjęcia z ostatnich trzech mieszkań” - to już rozmowa.
      </p>
      <p className="body-copy mt-4">
        Reklamy mają sens, gdy landing (strona lub podstrona) zbiera telefon i zdjęcie do wyceny.
        Pchanie ruchu na pustą wizytówkę marnuje budżet. Najpierw domknij stronę i wizytówkę, potem
        dokładaj płatny ruch.
      </p>

      <h2 id="google" className="scroll-mt-24 mt-14">
        Google: strona i wizytówka
      </h2>
      <p className="body-copy mt-6">
        Klient wpisuje usługę i miasto. Widzi mapę i wyniki. Dzwoni do firm, które wyglądają na
        prawdziwe: realizacje, obszar, numer, opinie. Żeby tam być, potrzebujesz wizytówki i strony
        z podstronami pod usługi oraz miasta - nie samej „ładnej wizytówki”.
      </p>
      <p className="body-copy mt-4">
        To nie jest gwarancja pierwszego miejsca. To budowa własnego źródła zapytań. Pozycjonowanie
        lokalne - czyli żeby klienci z okolicy znajdowali Cię w Google - robi się treścią, danymi
        i prowadzeniem, nie hasłem na banerze.
      </p>
      <p className="body-copy mt-4">
        Koszty pakietów i rat:{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona dla firmy budowlanej
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        W praktyce układ wygląda tak: wizytówka łapie telefon z mapy, strona tłumaczy zakres i
        pokazuje realizacje, formularz zbiera zdjęcie, a prowadzenie dokłada nowe podstrony i wpisy.
        Bez któregoś z tych elementów lejek przecieka.
      </p>
      <p className="body-copy mt-4">
        Dla ekip remontowych szczegóły układu strony rozpisałem osobno:{" "}
        <InlineLink href="/blog/strona-internetowa-dla-firmy-remontowej">
          strona internetowa dla firmy remontowej
        </InlineLink>
        .
      </p>

      <h2 id="tabela" className="scroll-mt-24 mt-14">
        Porównanie w tabeli
      </h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9rem] text-[var(--text-muted)]">
          <thead>
            <tr className="border-b border-[var(--line-strong)] text-[var(--text)]">
              <th className="py-3 pr-4 font-medium">Źródło</th>
              <th className="py-3 pr-4 font-medium">Koszt</th>
              <th className="py-3 pr-4 font-medium">Klient porównuje kilka ekip?</th>
              <th className="py-3 font-medium">Źródło jest Twoje?</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--line)]">
              <td className="py-3 pr-4">Polecenia</td>
              <td className="py-3 pr-4">Czas i dobra robota</td>
              <td className="py-3 pr-4">Rzadko</td>
              <td className="py-3">Częściowo (relacje)</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <td className="py-3 pr-4">Fixly / Oferteo</td>
              <td className="py-3 pr-4">Abonament lub opłata za lead</td>
              <td className="py-3 pr-4">Często tak</td>
              <td className="py-3">Nie</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <td className="py-3 pr-4">Grupy / OLX</td>
              <td className="py-3 pr-4">Czas, czasem boost</td>
              <td className="py-3 pr-4">Tak</td>
              <td className="py-3">Słabo</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <td className="py-3 pr-4">Reklamy</td>
              <td className="py-3 pr-4">Budżet dzienny</td>
              <td className="py-3 pr-4">Bywa</td>
              <td className="py-3">Ruch najemny</td>
            </tr>
            <tr>
              <td className="py-3 pr-4">Strona + wizytówka Google</td>
              <td className="py-3 pr-4">Wdrożenie + opcjonalne prowadzenie</td>
              <td className="py-3 pr-4">Mniej, gdy domykasz zaufanie</td>
              <td className="py-3">Tak</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="body-copy mt-4">
        Tabela nie mówi „rzuć portale”. Mówi: wiedz, za co płacisz i co zostaje Twoje po wyłączeniu
        konta.
      </p>

      <h2 id="wniosek" className="scroll-mt-24 mt-14">
        Własne źródło obok portali
      </h2>
      <p className="body-copy mt-6">
        Sensowny układ na start: nie wyłączaj od razu tego, co dziś daje telefony. Dokładaj własne
        źródło z Google - stronę i wizytówkę - żeby za rok nie zaczynać od zera, gdy portal podniesie
        stawki albo zmieni zasady.
      </p>
      <p className="body-copy mt-4">
        Pierwszy miesiąc po publikacji to pomiar: ile telefonów, ile zapytań z formularza, skąd
        ludzie dzwonią. W pakietach START i WZROST jest licznik i raport - właśnie po to, żebyś nie
        zgadywał.
      </p>
      <p className="body-copy mt-4">
        Od 2. miesiąca możesz wziąć prowadzenie (690 zł netto/mies., min. 3 miesiące), zostać przy
        opiece 249 zł albo zabrać pliki. Decyzja po liczbach, nie po obietnicy.
      </p>
      <p className="body-copy mt-4">
        Jeśli chcesz przejść checklistę pod Twoje miasto i usługi, napisz przez{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          formularz bezpłatnego sprawdzenia
        </InlineLink>
        . Oddzwonię z krótką oceną widoczności w Google - bez zobowiązań.
      </p>
      <p className="body-copy mt-4">
        Na koniec jedno zdanie porządkujące: polecenia budują reputację, portale wynajmują zapytania,
        reklamy kupują ruch, a strona z wizytówką buduje źródło, które zostaje przy firmie. Mix ma
        sens. Sam wynajem - rzadko na dłuższą metę.
      </p>
      <p className="body-copy mt-4">
        Plan na 90 dni, bez magii: tydzień 1-2 - strona i wizytówka (albo rozbudowa tego, co masz).
        Tydzień 3-4 - pierwsze realizacje i SMS o opinie po odbiorach. Miesiąc 2 - raport z telefonów
        i decyzja o prowadzeniu. Miesiąc 3 - kolejne podstrony pod usługi albo miasta z listy.
      </p>
      <p className="body-copy mt-4">
        Jeśli w tym czasie portale nadal dają robotę - zostaw je. Celem nie jest ideologiczna wojna z
        Fixly czy Oferteo. Celem jest mieć własne źródło, gdy sezon na portalach jest słaby albo gdy
        porównanie ceną zjada marżę.
      </p>
      <p className="body-copy mt-4">
        Policz też swój czas. Godzina na wyceny „do szuflady” to godzina poza budową. Własne zapytania
        z Google nie eliminują wycen. Częściej dają rozmowy z ludźmi, którzy już zobaczyli realizacje
        i obszar - więc mniej startujesz od zera.
      </p>
      <p className="body-copy mt-4">
        Chcesz ten plan dopasować do Twojego miasta i specjalizacji? Wejdź na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          strony dla firm budowlanych
        </InlineLink>{" "}
        albo od razu wypełnij{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">formularz sprawdzenia</InlineLink>
        .
      </p>
    </>
  );
}
