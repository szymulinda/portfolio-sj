export const PHONE_DISPLAY = "+48 693 720 677";
export const PHONE_TEL = "+48693720677";

export type RankDemoPhrase = {
  query: string;
  position: 1 | 2 | 3;
  resultTitle: string;
  resultUrl: string;
  aboveLabel?: string;
};

export type ProofBadge = {
  title: string;
  detail: string;
  count?: number;
  countSuffix?: string;
};

export const stronyBudowlane = {
  title: "Strona internetowa dla firmy budowlanej - klienci z Google | Szymon Jurkun",
  description:
    "Strona internetowa dla firmy budowlanej, wizytówka Google i prowadzenie - żeby zlecenia z okolicy trafiały do Ciebie, nie do konkurencji.",
  processHeading: "Strona internetowa dla firmy budowlanej - jak to wygląda",
  heroKicker: "Dla firm budowlanych · Cała Polska",
  h1Before: "Strony dla firm budowlanych, które ",
  h1Accent: "przynoszą telefony",
  h1After: " z Google",
  h1: "Strony dla firm budowlanych, które przynoszą telefony z Google",
  heroSupport:
    "Strona i wizytówka Google, dzięki którym klienci z okolicy dzwonią do Ciebie, a nie do konkurencji.",
  heroTalk: "Wolisz porozmawiać?",
  heroTalkAside: "Odbieram sam.",
  ctaPrimary: "Bezpłatne sprawdzenie Twojej firmy w\u00A0Google",

  problemHeading: "Polecenia i portale przestają wystarczać",
  problem: [
    "Jak długo możesz liczyć tylko na polecenia? W sezonie telefon dzwoni. Po sezonie jest cisza, a stałe koszty zostają.",
    "Na Fixly i Oferteo ten sam kontakt często dostaje kilka ekip naraz. Klient porównuje oferty i wybiera ceną. Ty tracisz czas na wyceny, z których nic nie wychodzi.",
    "Bez własnego źródła zapytań firma stoi, gdy kończą się znajomi i grupy na Facebooku.",
  ],

  searchHeading: "Tak szuka klient, który ma robotę do zrobienia",
  search: [
    "Wpisuje w Google usługę i miasto - na przykład „remont łazienki Opole”.",
    "Patrzy na mapę z trzema firmami i na wyniki pod spodem. Dzwoni do pierwszych, które wyglądają na prawdziwe: mają zdjęcia realizacji, obszar działania i numer pod ręką.",
    "Wniosek jest prosty: liczy się strona z podstronami pod usługi i miasta oraz wizytówka Google ustawiona pod Twoją okolicę.",
  ],

  proofHeading: "Dowód - firma budowlana z Opola",
  /** Rank check date shown in captions (DD.MM.YYYY). */
  proofRankCheckedAt: "6.12.2026",
  /** Lead inquiries date from the owner (DD.MM.YYYY). */
  proofLeadsCheckedAt: "26.10.2026",
  proofUrl: "https://atb-bud.pl",
  proofUrlLabel: "atb-bud.pl",

  rankDemo: [
    {
      query: "nadzór inwestorski opole",
      position: 1,
      resultTitle: "ATB-BUD - Nadzór inwestorski Opole",
      resultUrl: "atb-bud.pl",
    },
    {
      query: "roboty budowlane opole",
      position: 1,
      resultTitle: "ATB-BUD - Roboty budowlane Opole",
      resultUrl: "atb-bud.pl",
    },
    {
      query: "kosztorysy budowlane opole",
      position: 3,
      resultTitle: "ATB-BUD - Kosztorysy budowlane Opole",
      resultUrl: "atb-bud.pl",
    },
  ] as RankDemoPhrase[],

  proofBadges: [
    {
      title: "1. miejsce w Google",
      detail: "nadzór inwestorski Opole",
      count: 1,
    },
    {
      title: "1. miejsce w Google",
      detail: "roboty budowlane Opole",
      count: 1,
    },
    {
      title: "W odpowiedzi Google na górze wyników",
      detail: "przy nadzorze i kosztorysach",
    },
    {
      title: "Wizytówka 5,0",
      detail: "4 opinie",
      count: 5,
      countSuffix: ",0",
    },
    {
      title: "6+ zapytań od firm",
      detail: "w niecałe 2 tygodnie od publikacji",
      count: 6,
      countSuffix: "+",
    },
  ] as ProofBadge[],

  /** Compact badges for the in-article proof card. */
  blogProofBadges: [
    "1. miejsce - nadzór inwestorski Opole",
    "1. miejsce - roboty budowlane Opole",
    "3. - kosztorysy budowlane Opole",
  ] as string[],

  /**
   * Shared ATB proof sentence for blog articles (C, E, F, A).
   * Never call ATB-BUD a "klient".
   */
  atbProofSentence:
    "Przykład: firma budowlana z Opola (ATB-BUD) po publikacji nowej strony jest 1. w Google na „nadzór inwestorski opole” i „roboty budowlane opole” (stan na 6.12.2026, wyniki bezpłatne), a właściciel zgłosił co najmniej 6 zapytań od firm w niecałe 2 tygodnie od publikacji (stan na 26.10.2026). To przykład, nie gwarancja.",

  process: [
    {
      title: "Telefon",
      description: "15 minut. Sprawdzam Twoją firmę w Google.",
    },
    {
      title: "Rozmowa z planem i ceną",
      description: "Wiesz, co robimy, za ile i w jakim terminie.",
    },
    {
      title: "Umowa, 30% i projekt",
      description: "Projekt w 5 dni roboczych od startu.",
    },
    {
      title: "Akceptacja, 70%, publikacja",
      description: "Potem prowadzenie albo przekazanie plików.",
    },
  ],

  faqHeading: "Pytania",
  faqs: [
    {
      question: "Ile to kosztuje?",
      answer:
        "Zależy od liczby usług i miast, w których pracujesz. Cenę podaję na pierwszej rozmowie, zanim cokolwiek podpiszesz. Można rozłożyć płatność na raty.",
    },
    {
      question: "Czy gwarantujesz pierwsze miejsce w Google?",
      answer:
        "Nie. Nikt uczciwy tego nie gwarantuje. Gwarantuję to, na co mam wpływ: stronę i wizytówkę zrobione pod to, jak inwestor szuka w Google, 70% płatności dopiero po akceptacji gotowej strony i raport z liczbą telefonów i zapytań.",
    },
    {
      question: "Mam zlecenia z poleceń. Po co mi to?",
      answer:
        "Polecenia są najlepsze, ale nie da się nimi sterować. Google daje drugie źródło zleceń na czas, gdy poleceń jest mniej. A polecony klient, który sprawdzi Cię w Google, zobaczy solidną firmę zamiast pustki.",
    },
    {
      question: "Ile mojego czasu to zajmie?",
      answer:
        "Dwie krótkie rozmowy i materiały: zdjęcia z realizacji, lista usług i miast. Teksty piszę ja.",
    },
    {
      question: "Mam już stronę - czy trzeba robić nową?",
      answer:
        "Nie zawsze. Czasem wystarczy rozbudowa: podstrony pod usługi i miasta, formularz, poprawa wizytówki. Na rozmowie mówię wprost, co ma sens.",
    },
    {
      question: "Czy strona i wizytówka są moje?",
      answer:
        "Tak. Domena jest na Ciebie, wizytówka na Twoim koncie Google. Gdy kończymy współpracę, dostajesz pliki strony.",
    },
    {
      question: "Czy muszę brać prowadzenie?",
      answer:
        "Nie. Po pierwszym miesiącu wybierasz: prowadzenie, sama opieka techniczna albo przekazanie plików i koniec współpracy.",
    },
    {
      question: "Kto będzie robił moją stronę?",
      answer:
        "Ja, Szymon Jurkun. Sam robię strony i sam odbieram telefon - bez pośredników. Pracuję zdalnie w całej Polsce: telefon i WhatsApp.",
    },
  ],

  formHeading: "Sprawdzę bezpłatnie, gdzie jest Twoja firma w Google",
  formLead: "Oddzwonię w ciągu godziny (pn-czw, w godzinach pracy).",
  formSuccess: "Dzięki! Zadzwonię w ciągu godziny w dni robocze.",

  endCtaHeading: "Sprawdzę, gdzie jest dziś Twoja firma w Google",
  endCtaButton: "Bezpłatne sprawdzenie",

  guidesHeading: "Poradniki",
  guidesLead: "Krótkie teksty dla właścicieli firm budowlanych i remontowych.",

  heroTrust: [
    { label: "Wizytówka Google w pakiecie", icon: "map" as const },
    { label: "Pomiar telefonów", icon: "phone" as const },
    { label: "Projekt przed płatnością", icon: "preview" as const },
  ],
};

export function getBudowlaneProofCaption() {
  const c = stronyBudowlane;
  return `Stan na ${c.proofRankCheckedAt}: Google, wyniki bezpłatne bez reklam, lokalizacja Opole. Zapytania: dane od właściciela firmy, stan na ${c.proofLeadsCheckedAt}.`;
}
