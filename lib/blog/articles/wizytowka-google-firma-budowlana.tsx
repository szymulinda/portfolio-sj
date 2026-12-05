import { InlineLink } from "@/components/InlineLink";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "wizytowka-google-firma-budowlana",
  title: "Wizytówka Google dla firmy budowlanej - jak ją ustawić, żeby dzwonili klienci",
  description:
    "Mapa z trzema firmami, kategorie, obszar działania bez biura, zdjęcia realizacji, opinie po odbiorze i powiązanie ze stroną.",
  publishedAt: "2026-12-05",
  draft: true,
  toc: [
    { id: "mapa", title: "Dlaczego mapa z trzema firmami" },
    { id: "kategorie", title: "Kategorie i usługi" },
    { id: "obszar", title: "Obszar działania bez biura" },
    { id: "zdjecia", title: "Zdjęcia realizacji" },
    { id: "opinie", title: "Opinie po odbiorze robót" },
    { id: "wpisy", title: "Wpisy i powiązanie ze stroną" },
  ],
};

export function Content() {
  return (
    <>
      <p className="body-copy mt-6">
        Klient z telefonem wpisuje usługę i miasto. Często najpierw widzi mapę z trzema firmami.
        Dopiero potem listę stron. Jeśli nie ma Cię na mapie albo wizytówka jest pusta, przegrywasz
        zanim ktoś otworzy Twoją stronę. Poniżej ustawienia, które mają sens w budowlance - bez
        magicznych gwarancji pozycji.
      </p>
      <p className="body-copy mt-4">
        Wizytówkę ustawiam razem ze stroną w pakietach na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronach dla firm budowlanych
        </InlineLink>
        . Tu masz checklistę, którą możesz przejść sam albo ze mną na rozmowie.
      </p>
      <p className="body-copy mt-4">
        Nie traktuj wizytówki jako „dodatku do strony”. Dla lokalnych usług to często pierwsze
        miejsce, w którym klient sprawdza, czy firma wygląda na prawdziwą: telefon, zdjęcia,
        opinie, godziny, obszar. Strona domyka szczegóły. Wizytówka otwiera drzwi.
      </p>

      <h2 id="mapa" className="scroll-mt-24 mt-14">
        Dlaczego mapa z trzema firmami
      </h2>
      <p className="body-copy mt-6">
        Lokalne zapytania typu „firma remontowa + miasto” albo „dekarz + powiat” często pokazują
        lokalny pakiet mapy. Trzy wizytówki z ocenami, zdjęciami i przyciskiem „zadzwoń” są nad
        zwykłymi wynikami. Inwestor porównuje je w minutę.
      </p>
      <p className="body-copy mt-4">
        Strona i wizytówka muszą mówić to samo: nazwa, telefon, obszar, zakres prac. Rozjazd danych
        osłabia zaufanie u człowieka i u Google. Jeśli na stronie masz jeden numer, a w wizytówce
        drugi - popraw to od razu.
      </p>
      <p className="body-copy mt-4">
        Nie da się „kupić” stałego miejsca w trójce mapy. Da się jednak nie odpadać z gry przez
        braki: brak zdjęć, brak kategorii, brak obszaru, brak odpowiedzi na opinie. To rzeczy, na
        które masz wpływ w ciągu jednego popołudnia.
      </p>
      <p className="body-copy mt-4">
        Gdy ktoś szuka wykonawcy wieczorem, nie czyta długiego „o nas”. Klika telefon albo zdjęcia.
        Dlatego profil bez galerii i bez opinii wygląda jak firma, której nie warto sprawdzać dalej.
      </p>

      <h2 id="kategorie" className="scroll-mt-24 mt-14">
        Kategorie i usługi
      </h2>
      <p className="body-copy mt-6">
        Wybierz kategorię główną, która najlepiej opisuje to, za co chcesz brać pieniądze - nie
        „wszystko co budowlane”. Dopisz usługi konkretnie: remont łazienki, stan surowy, dach,
        kosztorys, nadzór. Im precyzyjniej, tym łatwiej dopasować zapytanie klienta do Twojej karty.
      </p>
      <p className="body-copy mt-4">
        Kategorie dodatkowe dobieraj uczciwie. Jeśli nie robisz instalacji gazowych, nie dodawaj ich
        „na zapas”. Złe dopasowanie kończy się telefonami spoza Twojej specjalizacji i stratą czasu
        obu stron.
      </p>
      <p className="body-copy mt-4">
        Te same usługi warto mieć na stronie jako osobne podstrony z miastem. Więcej o układzie dla
        ekip wykończeniowych:{" "}
        <InlineLink href="/blog/strona-internetowa-dla-firmy-remontowej">
          strona dla firmy remontowej
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Opisy usług w wizytówce trzymaj krótkie i konkretne. Napisz, co obejmuje typowe zlecenie i
        gdzie pracujesz. Unikaj pustych haseł typu „solidność i terminowość” bez dowodu w zdjęciach
        i opiniach.
      </p>

      <h2 id="obszar" className="scroll-mt-24 mt-14">
        Obszar działania bez biura
      </h2>
      <p className="body-copy mt-6">
        Wiele ekip nie przyjmuje klientów w biurze. Pracujecie z samochodu i z placu. W wizytówce
        możesz ukryć dokładny adres i ustawić obszar działania - miasta i okolice, do których
        realnie dojeżdżacie.
      </p>
      <p className="body-copy mt-4">
        Nie zaznaczaj pół Polski „na zapas”. Obszar ma być zgodny z tym, co piszesz na stronie i z
        tym, gdzie faktycznie bierzesz zlecenia. Inaczej zbierasz telefony spoza zasięgu i tracisz
        czas.
      </p>
      <p className="body-copy mt-4">
        Google poprosi o weryfikację profilu. Sposób zależy od firmy i od tego, co Google zaproponuje
        w danym momencie - nie opisuję tu procedury, której nie jesteś pewien na dzień publikacji.
        Ważne: dokończ weryfikację, zanim zaczniesz prosić o opinie.
      </p>
      <p className="body-copy mt-4">
        Jeśli działasz w kilku powiatach, wypisz je też na stronie. Spójność obszaru między
        wizytówką a podstronami miast to podstawa lokalnej widoczności - czyli tego, żeby klienci z
        okolicy znajdowali Cię w Google.
      </p>
      <p className="body-copy mt-4">
        [DO SPRAWDZENIA: lista miast i gmin, które realnie obsługujesz - do wpisania przed
        publikacją szkicu]
      </p>

      <h2 id="zdjecia" className="scroll-mt-24 mt-14">
        Zdjęcia realizacji
      </h2>
      <p className="body-copy mt-6">
        Stock z kaskiem nic nie mówi. Wrzuć własne zdjęcia z budowy: etapy, detale, efekt po
        sprzątnięciu. Przy każdym wpisie albo w galerii dodaj krótki opis: miejscowość (bez numeru
        domu), zakres, czas.
      </p>
      <p className="body-copy mt-4">
        Na stronie te same realizacje powinny wracać z większym opisem. Wizytówka przyciąga klik.
        Strona domyka zaufanie.
      </p>
      <p className="body-copy mt-4">
        Rób zdjęcia systematycznie: przed startem, w trakcie kluczowych etapów, po sprzątnięciu.
        Telefon wystarczy. Ważniejsze jest światło i powtarzalność kadru niż drogi aparat.
      </p>
      <p className="body-copy mt-4">
        Unikaj tablic rejestracyjnych, twarzy domowników i numerów domów bez zgody. Przy odbiorze
        zapytaj o publikację - jedno zdanie w SMS albo na protokole załatwia sprawę.
      </p>
      <p className="body-copy mt-4">
        Co kilka tygodni dodawaj nowe ujęcia. Profil, który od roku pokazuje te same trzy zdjęcia,
        wygląda na nieaktywną firmę - nawet jeśli na budowie jesteś codziennie.
      </p>

      <h2 id="opinie" className="scroll-mt-24 mt-14">
        Opinie po odbiorze robót
      </h2>
      <p className="body-copy mt-6">
        Najlepszy moment na prośbę o opinię to odbiór - gdy klient jest zadowolony i ma telefon w
        ręku. Wyślij SMS z linkiem do wizytówki. Bez nagród, zniżek i „za opinię dam X zł”. Zasady
        Google zabraniają kupowania opinii i nagradzania za nie.
      </p>
      <p className="body-copy mt-4">
        W pakiecie START na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronie oferty
        </InlineLink>{" "}
        jest SMS do proszenia klientów o opinię - gotowy do użycia po odbiorze.
      </p>
      <p className="body-copy mt-4">
        Odpowiadaj na opinie. Także na krytyczne, spokojnie i rzeczowo. To widać publicznie. Krótka
        odpowiedź pokazuje, że firma żyje i bierze odpowiedzialność.
      </p>
      <p className="body-copy mt-4">
        Nie proś o opinię w środku konfliktu o płatność albo usterkę. Najpierw domknij sprawę. Potem
        - jeśli klient jest zadowolony z rozwiązania - możesz poprosić o ocenę całego przebiegu.
      </p>
      <p className="body-copy mt-4">
        Zbieranie opinii to nawyk, nie jednorazowa akcja. Ustal w firmie, kto wysyła SMS po
        odbiorze: Ty, brygadzista czy biuro. Bez właściciela procesu opinie przestają wpływać po
        dwóch miesiącach.
      </p>

      <h2 id="wpisy" className="scroll-mt-24 mt-14">
        Wpisy i powiązanie ze stroną
      </h2>
      <p className="body-copy mt-6">
        Wpisy w wizytówce (aktualności, zdjęcia z budowy, krótkie ogłoszenie o wolnym terminie)
        utrzymują profil przy życiu. Nie muszą być długie. Muszą być regularne.
      </p>
      <p className="body-copy mt-4">
        W profilu dodaj link do strony - najlepiej do podstrony usług albo realizacji, nie tylko do
        pustej strony głównej. Na stronie powtórz te same dane NAP: nazwa, telefon, obszar.
      </p>
      <p className="body-copy mt-4">
        W prowadzeniu od 2. miesiąca (690 zł netto/mies., minimum 3 miesiące) zajmuję się wpisami,
        zdjęciami realizacji i odpowiedziami na opinie - żeby profil nie stał. Szczegóły pakietów:
        {" "}
        <InlineLink href="/blog/ile-kosztuje-strona-internetowa-firmy-budowlanej">
          ile kosztuje strona dla firmy budowlanej
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Jeśli dopiero liczysz, skąd mają płynąć zapytania obok poleceń i portali, zajrzyj też do{" "}
        <InlineLink href="/blog/jak-zdobyc-klientow-firma-budowlana-internet">
          jak zdobyć klientów przez internet
        </InlineLink>
        .
      </p>
      <p className="body-copy mt-4">
        Checklist na dziś: kategoria, obszar, 10 własnych zdjęć, link do strony, plan SMS po
        odbiorze, pierwsza odpowiedź na istniejącą opinię. To nie zajmuje tygodnia. Zajmuje decyzję,
        że wizytówka jest narzędziem sprzedaży, nie wizytówką „bo trzeba”.
      </p>
      <p className="body-copy mt-4">
        Częsty błąd: wizytówka jest, ale nikt jej nie prowadzi. Po publikacji strony zostaje
        właściciel procesu - Ty albo prowadzenie. Bez tego po trzech miesiącach wracasz do pustych
        zdjęć i braku odpowiedzi na opinie.
      </p>
      <p className="body-copy mt-4">
        Drugi błąd: inna nazwa firmy w CEIDG, inna na stronie, inna na wizytówce. Ujednolić nazwę i
        telefon. Potem dopiero budować opinie i wpisy.
      </p>
      <p className="body-copy mt-4">
        Trzeci błąd: prośba o opinię „przy okazji” na grupie albo w komentarzu pod postem z nagrodą.
        Trzymaj się linku do wizytówki i SMS po odbiorze. Czyste opinie ważą więcej niż kupione
        gwiazdki, które i tak mogą zniknąć.
      </p>
      <p className="body-copy mt-4">
        Jeśli dopiero składasz budżet całej układanki, wróć do pakietów START (3 500 zł netto) i
        WZROST (5 900 zł netto) oraz prowadzenia 690 zł netto/mies. na{" "}
        <InlineLink href="/strony-dla-firm-budowlanych">
          stronie oferty dla budowlanki
        </InlineLink>
        . Wizytówka jest w tych pakietach - nie dokładasz jej „potem kiedyś”.
      </p>
      <p className="body-copy mt-4">
        Chcesz, żebym sprawdził Twoją wizytówkę i stronę obok siebie?{" "}
        <InlineLink href="/strony-dla-firm-budowlanych#formularz">
          Bezpłatne sprawdzenie
        </InlineLink>{" "}
        zajmuje 15 minut rozmowy. Dostajesz konkret: co poprawić dziś, a co ma sens dopiero przy
        nowych podstronach.
      </p>
    </>
  );
}
