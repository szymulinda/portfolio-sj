import { InlineLink } from "@/components/InlineLink";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "strona-internetowa-dla-firmy-remontowej",
  title: "Strona internetowa dla firmy remontowej - co musi mieć, żeby dzwonili klienci",
  description:
    "Podstrony usług z miastem, realizacje przed/po, telefon na wierzchu, formularz wyceny ze zdjęciem, obszar, opinie i szybkość na telefonie.",
  publishedAt: "2026-12-05",
  draft: true,
  toc: [
    { id: "podstrony", title: "Podstrony pod usługi z miastem" },
    { id: "przed-po", title: "Realizacje przed i po" },
    { id: "telefon", title: "Telefon na wierzchu" },
    { id: "formularz", title: "Formularz wyceny ze zdjęciem" },
    { id: "obszar", title: "Obszar działania i opinie" },
    { id: "szybkosc", title: "Szybkość na telefonie" },
  ],
};

export function Content() {
  return (
    <>
      <p className="body-copy mt-6">
        Firma remontowa wygrywa zaufaniem i dowodem. Klient boi się zaliczki i ekipy, która znika w
        połowie. Strona ma pokazać, że robisz konkretne prace w konkretnym terenie - i dać mu jeden
        ruch: telefon albo wysłanie zdjęcia do wyceny.
      </p>
      <p className="body-copy mt-4">
        Poniższa lista to minimum, które wdrażam przy stronach dla ekip wykończeniowych i
        remontowych. Pełna oferta (strona, wizytówka, prowadzenie) jest na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronach dla firm budowlanych
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Nie potrzebujesz sklepu internetowego ani bloga na 50 wpisów na start. Potrzebujesz jasnych
        podstron, zdjęć z prawdziwych mieszkań i numeru, który da się kliknąć kciukiem na budowie
        albo kanapie.
      </p>

      <h2 id="podstrony" className="scroll-mt-24 mt-14">
        Podstrony pod usługi z miastem
      </h2>
      <p className="body-copy mt-6">
        „Usługi remontowe kompleksowo” nic nie mówi. Osobne adresy pod łazienki, wykończenia,
        malowanie, gładzie, elektrykę - z miastem w tytule i w treści - odpowiadają na to, co ktoś
        wpisuje w Google wieczorem na kanapie.
      </p>
      <p className="body-copy mt-4">
        Na każdej podstronie: zakres (co robisz / czego nie bierzesz), typowy przebieg, 2-3
        realizacje z tej usługi, obszar, przycisk telefonu i formularz. Nie kopiuj tego samego
        tekstu ze zmienioną nazwą miasta - Google i klient to wyczują.
      </p>
      <p className="body-copy mt-4">
        Przykład myślenia o strukturze: zamiast jednej strony „oferta” zrób „remont łazienki +
        miasto”, „wykończenia pod klucz + miasto”, „malowanie mieszkań + miasto”. Nawet jeśli na
        start masz trzy podstrony, lepiej mieć trzy konkretne niż jedną ogólną.
      </p>
      <p className="body-copy mt-4">
        W pakiecie START jest miejsce na do 3 podstron. W WZROST - do 8, w tym miasta z realizacjami
        i poradnik. Dobór listy robimy na rozmowie, nie „z katalogu szablonu”.
      </p>
      <p className="body-copy mt-4">
        Jeśli działasz w kilku miastach, nie twórz pustych landingów. Każde miasto powinno mieć
        własne realizacje albo własny opis obszaru. Inaczej marnujesz czas i zaufanie.
      </p>

      <h2 id="przed-po" className="scroll-mt-24 mt-14">
        Realizacje przed i po
      </h2>
      <p className="body-copy mt-6">
        Zdjęcie „po” jest dobre. Para „przed / po” z tego samego kadru sprzedaje lepiej. Dopisz
        miasto lub dzielnicę, metraż albo zakres (bez adresu i tablic rejestracyjnych). Zgoda klienta
        na publikację - przy odbiorze.
      </p>
      <p className="body-copy mt-4">
        Te same realizacje wrzucaj też do wizytówki Google. Jak ją ustawić:{" "}
        <InlineLink href="/blog/wizytowka-google-firma-budowlana">
          wizytówka Google dla firmy budowlanej
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Układaj galerię według usług, nie według daty wrzucenia plików. Klient szuka łazienki - chce
        pięć łazienek, nie album ze wszystkim naraz.
      </p>
      <p className="body-copy mt-4">
        Jeśli nie masz jeszcze „przed”, zacznij zbierać od dziś. Jedno zdjęcie przed rozbiórką
        zmienia wiarygodność całego portfolio za pół roku.
      </p>
      <p className="body-copy mt-4">
        Opis realizacji nie musi być eseje. Trzy zdania: co było, co zrobiliście, ile mniej więcej
        trwało. To wystarczy, żeby odróżnić prawdziwą ekipę od strony ze stockiem.
      </p>

      <h2 id="telefon" className="scroll-mt-24 mt-14">
        Telefon na wierzchu
      </h2>
      <p className="body-copy mt-6">
        Większość ruchu w tej branży idzie z telefonu. Numer ma być klikalny w nagłówku i przy
        wezwaniu do kontaktu. Formularz nie zastępuje telefonu - uzupełnia go, gdy ktoś pisze po
        godzinach.
      </p>
      <p className="body-copy mt-4">
        Na małych ekranach unikaj numeru schowanego w stopce. Jeśli trzeba przewinąć trzy ekrany, żeby
        zadzwonić, część osób wraca do mapy.
      </p>
      <p className="body-copy mt-4">
        Ustal, kto odbiera. Jeśli w godzinach budowy nie możesz mówić, ustaw krótką zapowiedź albo
        oddzwanianie w stałym oknie. Klient woli jasną regułę niż ciszę.
      </p>

      <h2 id="formularz" className="scroll-mt-24 mt-14">
        Formularz wyceny ze zdjęciem
      </h2>
      <p className="body-copy mt-6">
        Zwykłe „imię, mail, wiadomość” kończy się tekstem „proszę o wycenę łazienki”. Potem i tak
        dzwonisz i dopytujesz. Lepszy formularz zbiera: rodzaj prac, miasto, przybliżony metraż,
        termin i zdjęcie stanu obecnego.
      </p>
      <p className="body-copy mt-4">
        W pakiecie WZROST na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronie oferty
        </InlineLink>{" "}
        formularz ze zdjęciem jest w zakresie - właśnie pod takie zapytania.
      </p>
      <p className="body-copy mt-4">
        Zdjęcie w formularzu nie zastępuje oględzin. Skraca pierwszą rozmowę. Widzisz, czy to wymiana
        płytek, czy wyburzanie ściany - zanim spalisz dojazd.
      </p>
      <p className="body-copy mt-4">
        Nie pytaj o wszystko naraz. Za długi formularz odstrasza. Kilka sensownych pól + zdjęcie bije
        dziesięć pól „na przyszłość”.
      </p>

      <h2 id="obszar" className="scroll-mt-24 mt-14">
        Obszar działania i opinie
      </h2>
      <p className="body-copy mt-6">
        Wypisz miasta i gminy, do których dojeżdżasz. To samo ustaw w wizytówce. Opinie z Google na
        stronie (albo wyraźne linki do nich) skracają strach przed zaliczką.
      </p>
      <p className="body-copy mt-4">
        Jeśli dopiero budujesz mix źródeł zapytań (portale + własne Google), zajrzyj do{" "}
        <InlineLink href="/blog/jak-zdobyc-klientow-firma-budowlana-internet">
          jak zdobyć klientów przez internet
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Obszar napisany wprost chroni obie strony. Klient z drugiego końca województwa nie traci
        czasu, a Ty nie jedziesz „na wszelki wypadek”.
      </p>
      <p className="body-copy mt-4">
        Opinie proś po odbiorze SMS-em, bez nagród. Szczegóły procesu są w tekście o wizytówce.
        Na stronie wystarczy pokazać, że opinie istnieją i że odpowiadasz.
      </p>

      <h2 id="szybkosc" className="scroll-mt-24 mt-14">
        Szybkość na telefonie
      </h2>
      <p className="body-copy mt-6">
        Ciężkie zdjęcia z budowy bez kompresji zabijają stronę na zasięgu z placu. Galeria ma się
        otwierać szybko. Jeśli strona ładuje się kilka sekund, klient wraca do mapy i dzwoni do
        kogoś innego.
      </p>
      <p className="body-copy mt-4">
        Przy budżecie i wyborze zakresu (START czy WZROST) pomoże tekst{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona dla firmy budowlanej
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Szybkość to nie ozdoba. To część sprzedaży. Im dłużej ładuje się galeria, tym większa szansa,
        że ktoś wybierze firmę, która „po prostu się otworzyła”.
      </p>
      <p className="body-copy mt-4">
        Checklist na start strony remontowej: 3 podstrony usług z miastem, 6-10 realizacji (najlepiej
        z „przed/po”), klikany telefon, formularz ze zdjęciem, wypisany obszar, link do wizytówki,
        lekkie zdjęcia. Resztę (kolejne miasta, poradniki, prowadzenie) dokładasz, gdy lecą pierwsze
        zapytania.
      </p>
      <p className="body-copy mt-4">
        Częste pytania przed startem: „czy one-page wystarczy?”. Przy jednej usłudze i jednym mieście
        - czasem tak. Przy łazienkach, wykończeniach i malowaniu w kilku dzielnicach - zwykle nie.
        Klient szuka konkretu. Ogólna przewijana strona chowa go pod foldem.
      </p>
      <p className="body-copy mt-4">
        „Czy muszę pisać teksty sam?”. Możesz dostarczyć punkty: usługi, miasta, co jest w cenie, czego
        nie bierzesz. Resztę składamy tak, żeby czytał właściciel firmy, nie copywriter z korporacji.
      </p>
      <p className="body-copy mt-4">
        „Czy po publikacji koniec?”. Po 1. miesiącu masz raport. Potem wybierasz prowadzenie 690 zł
        netto/mies., opiekę 249 zł albo pliki. Strona bez aktualnych realizacji starzeje się szybciej
        niż myślisz - szczególnie w remoncie, gdzie zdjęcia sprzed trzech lat wyglądają na cudzą firmę.
      </p>
      <p className="body-copy mt-4">
        Jeśli porównujesz koszty wdrożenia i rat, pełne liczby START / WZROST / prowadzenie są na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronie oferty
        </InlineLink>{" "}
        oraz w artykule o koszcie strony. Tu liczy się checklista zawartości - bez niej nawet droga
        strona nie zbiera telefonów.
      </p>
      <p className="body-copy mt-4">
        Chcesz checklistę pod Twoje usługi i miasta?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Napisz przez formularz
        </InlineLink>{" "}
        - oddzwonię z krótką oceną widoczności w Google.
      </p>
    </>
  );
}
