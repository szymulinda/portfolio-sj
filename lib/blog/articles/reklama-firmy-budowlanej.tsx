import { InlineLink } from "@/components/InlineLink";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogChecklist from "@/components/blog/BlogChecklist";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import { BlogP } from "@/components/blog/BlogProse";
import BlogSectionHeading from "@/components/blog/BlogSectionHeading";
import BlogTable from "@/components/blog/BlogTable";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "reklama-firmy-budowlanej",
  title: "Reklama firmy budowlanej - co działa lokalnie zanim wydasz budżet",
  description:
    "Reklama firmy budowlanej lokalnie: tabela form (Google, FB, portale, baner, auto), czas do zapytań i kolejność wdrażania dla małej ekipy.",
  publishedAt: "2026-12-06",
  draft: true,
  category: "REKLAMA",
  lead:
    "Reklama firmy budowlanej nie zaczyna się od wrzucenia budżetu w Facebooka - zaczyna się od tego, skąd inwestor ma Cię znaleźć, zanim kupisz kliknięcia.",
  summary: [
    "Najpierw wizytówka i strona ze spójnym telefonem; płatne kliknięcia i portale dopiero w lukach kalendarza.",
    "Tabela form pokazuje koszt startu i czas do zapytań - odwrócona kolejność pali budżet.",
    "Google Ads wymaga zweryfikowanego profilu, CTA na stronie i limitu dziennego z notatką telefonów.",
    "Baner i auto dogrywają lokalnie, ale kończą się na mapie - bez profilu numer znika z pamięci.",
  ],
  wordCount: 1008,
  toc: [
    { id: "przeglad", title: "Przegląd form reklamy" },
    { id: "kolejnosc", title: "Kolejność wdrażania dla małej firmy" },
    { id: "google", title: "Google: wizytówka, strona, reklamy" },
    { id: "offline", title: "Baner, auto, ulotki" },
    { id: "portale", title: "Portale i social" },
    { id: "plan", title: "Plan na 90 dni" },
  ],
};

export function Content() {
  return (
    <>
      <BlogP>
        Reklama firmy budowlanej nie zaczyna się od „wrzuć budżet w Facebooka”. Zaczyna się od
        pytania: skąd inwestor ma Cię znaleźć, zanim kupisz kliknięcia. Poniżej przegląd form,
        tabela kosztów startu i kolejność dla małej ekipy.
      </BlogP>
      <BlogP>
        Nie ma tu kwot z moich pakietów. Są ramy: co robić najpierw, co później, co zostawić na
        sezon. Landing:{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          strony dla firm budowlanych
        </InlineLink>
        .
      </BlogP>
      <BlogCallout variant="rozmowy">
        <BlogP>
          W rozmowach słyszę: „wydaliśmy na Ads, a telefon milczy”. Często okazuje się, że nie było
          wizytówki, strona nie miała telefonu na górze, a leady wpadały w sobotę bez oddzwonienia.
          Reklama nie naprawia braku bazy.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="przeglad" index={1}>
        Przegląd form reklamy
      </BlogSectionHeading>
      <BlogTable caption="Formy reklamy lokalnej dla firmy budowlanej">
        <thead>
          <tr>
            <th>Forma</th>
            <th>Koszt startu</th>
            <th>Czas do pierwszych zapytań</th>
            <th>Kto to robi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Wizytówka Google</td>
            <td>Czas + zdjęcia; bez budżetu reklam</td>
            <td>Tygodnie (opinie, zdjęcia)</td>
            <td>Ty lub ktoś od strony</td>
          </tr>
          <tr>
            <td>Strona (usługi + miasta)</td>
            <td>Wdrożenie + utrzymanie</td>
            <td>Tygodnie-miesiące</td>
            <td>Wykonawca + Twoje materiały</td>
          </tr>
          <tr>
            <td>Reklamy Google</td>
            <td>Budżet dzienny + ustawienie</td>
            <td>Dni (przy dobrych frazach)</td>
            <td>Ty / agencja / freelancer</td>
          </tr>
          <tr>
            <td>Facebook / Instagram</td>
            <td>Budżet + kreacje</td>
            <td>Dni-tygodnie</td>
            <td>Ty / osoba od social</td>
          </tr>
          <tr>
            <td>Portale (Oferteo, Fixly)</td>
            <td>Punkty / odpowiedzi</td>
            <td>Od razu (przy wolnych zleceniach)</td>
            <td>Ty</td>
          </tr>
          <tr>
            <td>Baner na budowie</td>
            <td>Druk + zgody</td>
            <td>Od ekspozycji; efekt lokalny</td>
            <td>Ty</td>
          </tr>
          <tr>
            <td>Oklejone auto</td>
            <td>Oklejenie jednorazowo</td>
            <td>Ciągły; trudny do zmierzenia</td>
            <td>Ty + studio</td>
          </tr>
          <tr>
            <td>Ulotki</td>
            <td>Druk + rozdawanie czasu</td>
            <td>Szybko lokalnie; często słaby zwrot</td>
            <td>Ty / ekipa</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Na Oferteo wykonawca kupuje punkty, którymi odblokowuje kontakt do klienta. Na Fixly też
        płacisz za możliwość odpowiedzi na zlecenie. To reklama „na kontakt”, nie własny kanał.
      </BlogP>
      <BlogCallout variant="wskazowka">
        <BlogP>
          Czytaj tabelę od lewej: najpierw to, co buduje własne źródło (wizytówka, strona), potem to,
          co kupuje kontakt na chwilę (Ads, portale), na końcu nośniki lokalne (baner, auto). Odwrót
          kolejności pali kasę.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="kolejnosc" index={2}>
        Kolejność wdrażania dla małej firmy
      </BlogSectionHeading>
      <BlogChecklist
        ordered
        items={[
          "Wizytówka Google: kategorie, obszar, zdjęcia, opinie.",
          "Strona z telefonem, usługami i miastami - spójna z wizytówką.",
          "Oznakowanie budowy / auta (nazwa + telefon + miasto).",
          "Dopiero potem płatne: Google Ads albo portal w lukach kalendarza.",
          "Facebook / Instagram jako uzupełnienie zdjęć - nie jako jedyne źródło.",
          "Ulotki na końcu, jeśli wiesz dokładnie komu i gdzie je wręczasz.",
        ]}
      />
      <BlogP>
        Odwrócona kolejność (płatne kliknięcia bez wizytówki i bez strony) pali budżet. Inwestor
        klika, nie wie z kim rozmawia, nie ma opinii - i dzwoni do konkurencji z mapy.
      </BlogP>
      <BlogP>
        Dla ekipy 2-5 osób realistyczny start to punkty 1-3 w pierwszym miesiącu. Punkty 4-6 dopiero
        gdy ktoś odbiera telefon i spina leady w notesie. Bez tego „reklama” to chaos.
      </BlogP>
      <BlogP>
        Pytanie właściciela: „ile mam wydać na start?”. Najpierw policz czas na wizytówkę i materiały
        (zdjęcia, lista usług, miasta). Potem ewentualny koszt strony. Budżet kliknięć dokładaj
        dopiero gdy wiesz, że telefon ktoś odbierze i że masz gdzie odesłać inwestora (profil albo
        strona). Kwoty pakietów z mojej oferty tu nie podaję - to rozmowa po sprawdzeniu widoczności.
      </BlogP>
      <BlogP>
        Jeśli firma stoi pod miastem powiatowym, lokalne nośniki (baner, auto) i wizytówka z obszarem
        gmin często dają więcej niż szeroki Ads na całe województwo. Wąski obszar = mniej pustych
        kliknięć i mniej dojazdów „na chybił trafił”.
      </BlogP>

      <BlogSectionHeading id="google" index={3}>
        Google: wizytówka, strona, reklamy
      </BlogSectionHeading>
      <BlogP>
        Wizytówka i strona to baza. Reklamy Google dokładasz, gdy baza istnieje i mierzysz
        telefony. Inaczej płacisz za kliknięcia w pustkę.
      </BlogP>
      <BlogP>
        Jak ustawić profil bez lokalu:{" "}
        <InlineLink href="/blog/wizytowka-google-firma-budowlana">
          wizytówka Google dla firmy budowlanej
        </InlineLink>
        . Jak sprawdzić, czy widać Cię dziś:{" "}
        <InlineLink href="/blog/jak-sprawdzic-czy-firma-jest-widoczna-w-google">
          jak sprawdzić widoczność
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Reklamy lokalne: wąskie frazy (usługa + miasto), obszar dojazdu, numer telefonu jako cel.
        Bez limitu dziennego i bez wykluczania fraz typu „praca”, „za darmo” budżet znika na
        kliknięcia, z których nic nie sprzedasz.
      </BlogP>
      <BlogChecklist
        title="Checklista przed pierwszym Ads:"
        items={[
          "Wizytówka zweryfikowana, zdjęcia, telefon działa",
          "Strona ma CTA telefon / formularz powyżej pierwszego ekranu",
          "Lista 5-10 fraz usługa + miasto (i wykluczenia)",
          "Limit dzienny i notatka: ile kliknięć, ile telefonów",
          "Kto oddzwania w ciągu dnia roboczego",
        ]}
      />

      <BlogCtaCard place="blog-srodek" slug={meta.slug} />

      <BlogSectionHeading id="offline" index={4}>
        Baner, auto, ulotki
      </BlogSectionHeading>
      <BlogP>
        Baner na ogrodzeniu działa, gdy przechodzą lub przejeżdżają ludzie z okolicy inwestycji.
        Zanim powiesisz baner na ogrodzeniu, sprawdź w urzędzie gminy, czy obowiązuje uchwała
        krajobrazowa.
      </BlogP>
      <BlogP>
        Oklejone auto: nazwa, telefon, miasto, jedna usługa. Bez QR „do wszystkiego” i bez ściany
        tekstu. Ulotki: tylko z konkretnym celem (osiedle, sąsiedzi budowy, skrzynki w zasięgu) -
        inaczej to koszt papieru.
      </BlogP>
      <BlogP>
        Offline nie zastąpi Map Google, ale dogrywa lokalnie. Sąsiad widzi baner, wpisuje nazwę w
        telefon - i wtedy musi znaleźć wizytówkę albo stronę. Bez tego baner kończy się na „gdzieś
        widziałem numer”.
      </BlogP>
      <BlogP>
        Checklista banera i auta: nazwa czytelna z 10-15 m, telefon duży, jedna usługa albo „firma
        budowlana + miasto”, bez ściany usług. Na budowie: zgoda inwestora + sprawdzenie uchwały
        krajobrazowej. Na aucie: spójność z wizytówką (ten sam numer).
      </BlogP>
      <BlogP>
        Ulotki mają sens przy konkretnym momencie: sąsiedzi po elewacji, osiedle po odbiorze
        mieszkań, skrzynki w zasięgu dojazdu. Rozrzut „po całym mieście” rzadko wraca w umowach.
        Zawsze dodaj QR albo krótki adres strony / wizytówki - sam numer na kartce ginie.
      </BlogP>

      <BlogSectionHeading id="portale" index={5}>
        Portale i social
      </BlogSectionHeading>
      <BlogP>
        Portale: dopychacz w słabszych miesiącach, nie fundament. Rachunek P/Z (wydatek / zamknięte
        zlecenia) opisuję w{" "}
        <InlineLink href="/blog/fixly-oferteo-czy-wlasna-strona">
          Fixly i Oferteo czy własna strona
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Facebook i Instagram: dobre do pokazywania realizacji i zbierania zapytań z posta. Słabe
        jako jedyne źródło bez wizytówki - bo lokalne „remont + miasto” i tak kończy się w Google.
      </BlogP>
      <BlogCallout variant="uwaga">
        <BlogP>
          Typowy błąd social: postujesz zdjęcia bez miasta i bez CTA. Albo płatisz za zasięg do osób
          spoza dojazdu. Trzymaj obszar jak w wizytówce. Dobry post: miasto, zakres, zdjęcie realizacji,
          telefon albo link do wizytówki.
        </BlogP>
      </BlogCallout>

      <BlogSectionHeading id="plan" index={6}>
        Plan na 90 dni
      </BlogSectionHeading>
      <BlogChecklist
        items={[
          "Dni 1-14: wizytówka + sprawdzenie 3-5 fraz w Google",
          "Dni 15-45: strona / uzupełnienie usług i zdjęć; baner lub auto jeśli możesz",
          "Dni 46-90: mały test płatny (Ads albo portal) tylko jeśli baza stoi; mierz telefony",
        ]}
      />
      <BlogP>
        Miks źródeł (polecenia + Google + portal):{" "}
        <InlineLink href="/blog/jak-pozyskac-zlecenia-budowlane">
          jak pozyskać zlecenia budowlane
        </InlineLink>
        . Koszty strony:{" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona
        </InlineLink>
        .
      </BlogP>
      <BlogP>
        Po 90 dniach powinieneś wiedzieć: które źródło daje umowy, które tylko zajęcie, i czy warto
        dokładać budżet płatny. Bez tej wiedzy „reklama firmy budowlanej” zostaje zgadywaniem.
      </BlogP>
      <BlogTable caption="Typowe błędy reklamy firmy budowlanej">
        <thead>
          <tr>
            <th>Błąd</th>
            <th>Co zrobić zamiast</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ads bez wizytówki</td>
            <td>Najpierw profil i telefon, potem budżet</td>
          </tr>
          <tr>
            <td>FB zamiast Map Google</td>
            <td>Social jako zdjęcia; lokalne frazy w Google</td>
          </tr>
          <tr>
            <td>Ulotki „wszędzie”</td>
            <td>Tylko konkretne osiedle / sąsiedzi budowy</td>
          </tr>
          <tr>
            <td>Portal bez limitu P/Z</td>
            <td>Miesięczny rachunek i pauza przy pełnym grafiku</td>
          </tr>
        </tbody>
      </BlogTable>
      <BlogP>
        Jeśli masz 15 minut w tym tygodniu: zrób test 3 fraz na telefonie, popraw wizytówkę albo
        zapisz, czego brakuje, i dopiero wtedy myśl o płatnym. Ta kolejność chroni budżet lepiej niż
        kolejna „promocja na leady”. Zapisz też w notesie: skąd był ostatni telefon, który dał umowę
        - to Twój punkt startu do kolejności kanałów w następnym miesiącu pracy na budowie i w biurze.
      </BlogP>
      <BlogP>
        Chcesz ułożyć kolejność pod Twoją ekipę?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Formularz sprawdzenia
        </InlineLink>
        .
      </BlogP>
    </>
  );
}