import { InlineLink } from "@/components/InlineLink";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogChecklist from "@/components/blog/BlogChecklist";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import { BlogP } from "@/components/blog/BlogProse";
import BlogSectionHeading from "@/components/blog/BlogSectionHeading";
import BlogTable from "@/components/blog/BlogTable";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "wizytowka-google-firma-budowlana",
  title: "Wizytówka Google dla firmy budowlanej bez biura - jak ją ustawić",
  description:
    "Wizytówka Google dla firmy budowlanej bez biura: kroki ustawienia, obszar działania, typowe błędy, opinie po odbiorze i SMS z linkiem.",
  publishedAt: "2026-12-06",
  draft: true,
  category: "WIZYTÓWKA GOOGLE",
  lead:
    "Wizytówka Google dla firmy budowlanej bez biura to normalny układ w branży: pracujesz z samochodu i z placu, a profil ustawiasz pod obszar działania z ukrytym adresem.",
  summary: [
    "Model usług w terenie z ukrytym adresem pozwala być na mapie bez lokalu i bez udawania biura.",
    "Po weryfikacji ustaw kategorie, obszar gmin, usługi, zdjęcia realizacji i godziny realnego odbioru telefonu.",
    "Fałszywy adres, nazwa-hasło i obszar „cała Polska” grożą zawieszeniem profilu w sezonie.",
    "Opinie po odbiorze (SMS bez nagród) i spójność ze stroną budują zaufanie szybciej niż sama „ładna wizytówka”.",
  ],
  wordCount: 1300,
  toc: [
    { id: "po-co", title: "Po co wizytówka bez biura" },
    { id: "zaloz", title: "Jak założyć wizytówkę Google" },
    { id: "kroki", title: "Kroki ustawienia po weryfikacji" },
    { id: "bledy", title: "Typowe błędy i czym grożą" },
    { id: "opinie", title: "Opinie po odbiorze robót" },
    { id: "strona", title: "Powiązanie ze stroną" },
  ],
};

export function Content() {
  return (
    <>
      <BlogP>
        Wizytówka Google dla firmy budowlanej bez biura to normalny układ w branży: pracujesz z
        samochodu i z placu, a nie z lokalu usługowego. Profil Firmy w Google możesz ustawić pod
        obszar działania i ukryć dokładny adres - żeby w Mapach widać było telefon, zdjęcia i opinie,
        a nie prywatny adres.
      </BlogP>
      <BlogP>
        Wizytówkę ustawiam razem ze stroną w ofercie na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronach dla firm budowlanych
        </InlineLink>
        . Tu masz kroki, checklistę błędów i gotowy schemat SMS o opinię - bez gwarancji pozycji.
      </BlogP>
      <BlogP>
        Osoba z telefonem wpisuje usługę i miasto. Często najpierw widzi mapę z trzema firmami.
        Pusta wizytówka albo brak profilu kończy rozmowę, zanim ktoś otworzy stronę. Pytanie
        właściciela brzmi: „jak założyć wizytówkę Google, skoro nie mam biura?”. Odpowiedź: model
        usług w terenie, ukryty adres, prawdziwy obszar.
      </BlogP>

      <BlogSectionHeading id="po-co" index={1}>
        Po co wizytówka bez biura
      </BlogSectionHeading>
      <BlogP>
        Lokalne zapytania często pokazują pakiet mapy. Trzy profile z ocenami i przyciskiem
        „zadzwoń” są nad zwykłymi wynikami. Wizytówka Google bez lokalu nadal może tam być - pod
        warunkiem, że wybierzesz model „obsługuję w terenie”, a nie wymyślisz biura, którego nie ma.
      </BlogP>
      <BlogP>
        Strona i wizytówka muszą mówić to samo: nazwa, telefon, obszar, zakres. Rozjazd danych
        osłabia zaufanie u człowieka i w Google. W rozmowach słyszę: „mam adres domu w profilu i
        dzwonią z zapytaniem o dojazd pod drzwi”. Ukrycie adresu i jasny obszar kończy ten problem.
      </BlogP>
      <BlogP>
        Drugi powód: opinie. Inwestor porównuje dwie ekipy w 30 sekund. Profil z 12 opiniami i
        zdjęciami dachu z Twojego powiatu wygrywa z „ładną stroną” bez Map. Trzeci powód: telefon z
        przycisku „zadzwoń” - bez przepisywania numeru z ulotki.
      </BlogP>
      <BlogP>
        Kiedy wizytówka sama nie wystarczy? Gdy masz kilka usług i miast, a konkurencja ma podstrony
        pod każde zapytanie. Wtedy profil + strona idą w pakiecie. Sam profil to start, nie
        kompletny system zapytań.
      </BlogP>

      <BlogSectionHeading id="zaloz" index={2}>
        Jak założyć wizytówkę Google
      </BlogSectionHeading>
      <BlogP>
        Zaloguj się na konto Google, wejdź na business.google.com/add i dodaj firmę. Nazwa ma
        brzmieć jak w CEIDG / na umowach - bez doklejania miast i usług do nazwy.
      </BlogP>
      <BlogP>
        Przy pytaniu o siedzibę wybierz nie, jeśli nie przyjmujesz nikogo pod stałym adresem. Potem
        telefon, link do strony i weryfikacja. Google poprosi o weryfikację firmy - sposób zależy od
        firmy (np. krótkie nagranie wideo albo telefon).
      </BlogP>
      <BlogP>
        Jeśli profil już istnieje, zgłoś prawa dostępu zamiast zakładać drugi. Dwa profile tej
        samej firmy mylą ludzi. Sprawdź też, czy ktoś kiedyś nie dodał Cię „z zewnątrz” (stary
        numer, zła nazwa) - wtedy najpierw przejmij istniejący wpis.
      </BlogP>
      <BlogChecklist
        title="Checklista przed założeniem:"
        items={[
          "Dokładna nazwa jak na fakturze / CEIDG",
          "Numer telefonu, który odbierasz w sezonie",
          "Adres strony (nawet tymczasowy) albo gotowość, że dodasz później",
          "Lista miast i gmin do obszaru działania",
          "5-10 własnych zdjęć realizacji na telefonie",
        ]}
      />

      <BlogSectionHeading id="kroki" index={3}>
        Kroki ustawienia po weryfikacji
      </BlogSectionHeading>
      <BlogP>
        Po weryfikacji przejdź checklistę. Każdy punkt odpowiada na pytanie: „czy inwestor z telefonu
        zobaczy prawdziwą firmę?”.
      </BlogP>
      <BlogChecklist
        ordered
        items={[
          <>
            <strong className="text-[var(--text)]">Kategoria główna</strong> - to, za co chcesz brać
            pieniądze (np. firma remontowa, dekarz), nie „wszystko budowlane”.
          </>,
          <>
            <strong className="text-[var(--text)]">Kategorie dodatkowe</strong> - tylko to, co
            naprawdę robisz. Złe dopasowanie = telefony spoza zakresu.
          </>,
          <>
            <strong className="text-[var(--text)]">Ukryty adres + obszar działania</strong> - wpisz
            miasta i gminy, w których naprawdę pracujesz. Nie zaznaczaj pół województwa „na zapas”.
          </>,
          <>
            <strong className="text-[var(--text)]">Usługi</strong> - konkretnie: remont łazienki, dach,
            stan surowy, kosztorys. Krótki opis, bez pustych haseł.
          </>,
          <>
            <strong className="text-[var(--text)]">Godziny</strong> - godziny, w których realnie
            odbierasz telefon albo oddzwaniasz.
          </>,
          <>
            <strong className="text-[var(--text)]">Zdjęcia realizacji</strong> - własne, z opisem
            miasta (bez numeru domu), zakresu i etapu. Lepiej 10 prawdziwych niż 40 ze stocka.
          </>,
          <>
            <strong className="text-[var(--text)]">Pierwszy wpis</strong> - krótka aktualność: wolny
            termin, świeża budowa, obszar. Profil wygląda na żywy.
          </>,
        ]}
      />
      <BlogP>
        Obszar działania ma być zgodny ze stroną. Jeśli na stronie piszesz „Opole i powiat”, a w
        wizytówce zaznaczasz pół Śląska - zbierasz telefony spoza zasięgu i tracisz czas.
      </BlogP>
      <BlogP>
        Po ustawieniu zrób test z telefonu znajomego spoza domu: wpisz „Twoja usługa + miasto” i
        sprawdź, czy profil widać oraz czy dane się zgadzają. Więcej o teście:{" "}
        <InlineLink href="/blog/jak-sprawdzic-czy-firma-jest-widoczna-w-google">
          jak sprawdzić widoczność w Google
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Co z opisem firmy? Krótki tekst: kim jesteście, jakie roboty bierzecie, w jakich miastach i
        gminach jeździcie, jak się umówić na wycenę. Bez pustych haseł typu „najwyższa jakość w
        regionie”. Inwestor szuka dowodu (zdjęcia, opinie, telefon), nie sloganu.
      </BlogP>
      <BlogP>
        Usługi w profilu warto zsynchronizować z podstronami na stronie - te same nazwy, te same
        miasta. Inaczej ktoś klika „remont łazienki” w Mapach, a na stronie ląduje na ogólnym „o
        nas”. To gubi zapytanie w 10 sekund.
      </BlogP>

      <BlogCtaCard place="blog-srodek" slug={meta.slug} />

      <BlogSectionHeading id="bledy" index={4}>
        Typowe błędy i czym grożą
      </BlogSectionHeading>
      <BlogTable caption="Typowe błędy wizytówki Google firm budowlanych">
        <thead>
          <tr>
            <th>Błąd</th>
            <th>Dlaczego kuszą</th>
            <th>Czym grozi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Adres wirtualny / cudzy</td>
            <td>„Żeby być w mieście na mapie”</td>
            <td>Zawieszenie lub utrata profilu</td>
          </tr>
          <tr>
            <td>Nazwa z doklejonymi słowami kluczowymi</td>
            <td>„Żeby wyżej w Google”</td>
            <td>Odrzucenie nazwy / zawieszenie</td>
          </tr>
          <tr>
            <td>Zdjęcia ze stocka</td>
            <td>Szybko i „ładnie”</td>
            <td>Brak zaufania; ryzyko zgłoszeń</td>
          </tr>
          <tr>
            <td>Obszar „cała Polska”</td>
            <td>„Więcej zapytań”</td>
            <td>Telefony spoza zasięgu, słaba jakość</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Google traktuje wizytówkę jako odwzorowanie realnej firmy. Fałszywy adres albo nazwa typu
        „Najlepszy Remont Łazienki Opole Centrum” to nie „trik SEO”. To ryzyko, że profil zniknie w
        najgorszym momencie sezonu.
      </BlogP>
      <BlogP>
        Inne częste potknięcia: godziny „24/7” gdy nie odbierasz; kategoria główna „sklep”, choć
        robisz remonty; brak odpowiedzi na opinie przez pół roku. Żadne z tego nie „podnosi” Cię w
        Mapach. Wszystkie obniżają zaufanie u człowieka, który ma zadzwonić.
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Jeśli ktoś proponuje „adres wirtualny w centrum, żebyś był wyżej” - odmawiaj. Krótka
          przewaga na mapie nie jest warta zawieszenia wizytówki w kwietniu.
        </BlogP>
      </BlogCallout>
      <BlogCallout variant="rozmowy">
        <BlogP>
          Sytuacja z rozmów: firma pod miastem powiatowym chciała „być w mieście wojewódzkim na
          mapie”, więc wpisała cudzy adres. Profil dostał problemy z weryfikacją i zaufaniem.
          Poprawny układ: ukryty adres, obszar z gminami, w których naprawdę stawiacie ekipę. Inna
          rozmowa: nazwa z doklejonym „remont łazienek Opole” - Google i tak prosi o zgodność z
          dokumentami firmy. Lepiej wygrać zdjęciami i opiniami niż nazwą-hasłem.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="opinie" index={5}>
        Opinie po odbiorze robót
      </BlogSectionHeading>
      <BlogP>
        Najlepszy moment na prośbę o opinię to odbiór - gdy ktoś jest zadowolony i ma telefon w
        ręku. Nie nagradzaj za opinię (rabat, prezent). Zasady Google tego zabraniają. Prośba ma być
        zwykłą prośbą po dobrze zrobionej robocie.
      </BlogP>
      <BlogCallout variant="wskazowka">
        <BlogP>Gotowy SMS (wstaw swój link do opinii z profilu):</BlogP>
        <BlogP>
          Dzień dobry, tu [Imię] z [Nazwa firmy]. Dziękuję za współpracę przy odbiorze. Jeśli wszystko
          OK, będę wdzięczny za krótką opinię w Google: [link]. Pozdrawiam.
        </BlogP>
      </BlogCallout>
      <BlogP>
        Na złe opinie odpowiadaj spokojnie i rzeczowo: co ustaliliście, co poprawicie, jak się
        skontaktować. Czytają to kolejne osoby zlecające - nie tylko autor wpisu. Unikaj kłótni i
        danych osobowych w odpowiedzi publicznej.
      </BlogP>
      <BlogP>
        Ustal, kto w firmie wysyła SMS po odbiorze: Ty, brygadzista czy biuro. Bez właściciela
        procesu opinie przestają wpływać po dwóch miesiącach. Cel: stały rytm, nie „zróbmy 20
        opinii w jeden weekend”.
      </BlogP>
      <BlogChecklist
        title="Checklista opinii:"
        items={[
          "Link do opinii zapisany w telefonie / w SMS-szablonie",
          "Prośba po odbiorze, nie „jak będziecie mieli czas”",
          "Zero nagród za gwiazdki",
          "Odpowiedź na każdą opinię w 7 dni",
          "Nie prosisz rodziny o fałszywe wpisy",
        ]}
      />

      <BlogSectionHeading id="strona" index={6}>
        Powiązanie ze stroną
      </BlogSectionHeading>
      <BlogP>
        W profilu dodaj link do strony - najlepiej do usług albo realizacji. Na stronie powtórz
        nazwę, telefon i obszar. Wpisy w wizytówce utrzymują profil przy życiu.
      </BlogP>
      <BlogP>
        Co tydzień albo co dwa: jeden wpis (świeża budowa, wolny termin, obszar). Co miesiąc: nowe
        zdjęcia z realizacji. Po każdym odbiorze: SMS o opinię. To nie jest „marketing na full
        etat”. To 20-30 minut tygodniowo, które utrzymują profil przy życiu, gdy konkurencja też
        dokłada treści.
      </BlogP>
      <BlogChecklist
        title="Checklista spójności strona ↔ wizytówka:"
        items={[
          "Ta sama nazwa firmy (bez doklejek w profilu)",
          "Ten sam telefon, który ktoś odbiera",
          "Ten sam obszar miast i gmin",
          "Te same nazwy usług (łazienka, dach, stan surowy - nie synonimy na chybił trafił)",
          "Link ze strony do wizytówki i z wizytówki do strony",
        ]}
      />
      <BlogP>
        U firmy budowlanej z Opola (ATB-BUD) spójna wizytówka i strona szły w parze z widocznością w
        lokalnych wynikach (sprawdzenie 12.10.2026, lokalizacja Opole) oraz zapytań od firm
        zgłoszonych przez właściciela do 26.10.2026. Profil bez zdjęć i bez obszaru takiej roboty
        nie zrobi.
      </BlogP>
      <BlogP>
        Pytanie na koniec: „czy sam ogarnę wizytówkę?”. Tak - jeśli przejdziesz kroki z tego tekstu
        i nie pójdziesz w triki z adresem. Jeśli wolisz, żebym przeszedł ustawienia razem ze stroną,
        jest do tego rozmowa na landingu. Ważne: profil bez regularnych zdjęć i bez opinii po
        odbiorach szybko wygląda na martwy - nawet gdy kategorie i godziny są dobrze ustawione.
      </BlogP>
      <BlogP>
        Skąd brać zapytania obok poleceń:{" "}
        <InlineLink href="/blog/jak-pozyskac-zlecenia-budowlane">
          jak pozyskać zlecenia budowlane
        </InlineLink>
        . Widełki kosztów strony:{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Chcesz, żebym przeszedł Twoją wizytówkę i stronę obok siebie?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Formularz sprawdzenia
        </InlineLink>{" "}
        - 15 minut rozmowy, bez zobowiązań.
      </BlogP>
    </>
  );
}