export const PRICE = 990;
export const STRIPE_URL = "https://buy.stripe.com/6oU4gB4ZL9cJ0HIdy45c400";
export const PHONE = "+48693720677";
export const PHONE_DISPLAY = "693 720 677";
export const WHATSAPP_URL = "https://wa.me/48693720677";
export const VIDEO_URL = "";
export const VIDEO_URL_VERTICAL = "";
export const VIDEO_POSTER = "/szymon-portret.webp";
export const SLOTS_URL = "";
export const BOOKING_FALLBACK_URL = "";
export const TERMS_VERSION = "2027-01-v2";
export const SHOW_PANEL_FEATURES = true;

export const BLOCKED_DATES: readonly string[] = [
  "2026-12-31",
  "2027-01-01",
  "2027-01-06",
  "2027-03-29",
  "2027-05-03",
  "2027-05-27",
  "2027-08-15",
  "2027-11-01",
  "2027-11-11",
  "2027-12-24",
  "2027-12-31",
];

export const WARUNKI_PLACEHOLDER = "Treść w przygotowaniu.";
export const CONTACT_EMAIL = "kontakt@szymonjurkun.pl";
export const TIMEZONE = "Europe/Warsaw";

export type ZleceniaReview = {
  name: string;
  date: string;
  text: string;
};

export type ZleceniaFeature = {
  text: string;
  panel?: boolean;
};

export type ZleceniaStep = {
  n: number;
  title: string;
  time: string;
  text: string;
};

export type ZleceniaStartStep = {
  n: number;
  title: string;
  time: string;
};

export type ZleceniaFaqItem = {
  question: string;
  answer: string;
  answerWithoutPanel?: string;
};

export const REVIEWS: readonly ZleceniaReview[] = [
  {
    name: "ATB BUD",
    date: "listopad 2026",
    text: "Polecamy Pan Szymon obsługuje naszą stronę www oraz SEO i google. Kontakt wzorowy oraz wykonanie zgodnie z ustaleniami",
  },
  {
    name: "Endriu W.",
    date: "październik 2026",
    text: "Pan Szymon wykonał dla mojej firmy stronę internetową (...). Całość została zrealizowana bardzo sprawnie - cały proces trwał około 5 dni.",
  },
];

export const FEATURES: readonly ZleceniaFeature[] = [
  { text: "Strona, która zbiera zapytania" },
  { text: "Wizytówka Google ustawiona i prowadzona" },
  { text: "SMS do klienta, gdy nie odbierzesz telefonu" },
  { text: "SMS do klienta w minutę po każdym zapytaniu" },
  { text: "Każde zapytanie od razu na Twoim WhatsAppie" },
  { text: "Lista zapytań w telefonie z dużymi przyciskami", panel: true },
  { text: "Przypomnienie dla klienta po wysłanej wycenie", panel: true },
  { text: "Prośba o opinię jednym kliknięciem po zleceniu" },
  { text: "Zmiany na stronie, kiedy potrzebujesz" },
  { text: "Domena na Ciebie, pierwszy rok w cenie" },
  { text: "Co tydzień podsumowanie na WhatsAppie" },
  { text: "Raport co miesiąc: telefony z wizytówki, zapytania, skąd przyszły" },
];

export const STEPS: readonly ZleceniaStep[] = [
  {
    n: 1,
    title: "Rozmowa",
    time: "15 minut",
    text: "Na WhatsAppie. Sprawdzam Twoją firmę w Google na żywo i mówię, czy to ma sens.",
  },
  {
    n: 2,
    title: "Ustawiam system",
    time: "7 dni roboczych",
    text: "Stronę, wizytówkę i wiadomości. Twoja praca: jedna rozmowa (30 minut) i zdjęcia z realizacji na WhatsApp.",
  },
  {
    n: 3,
    title: "Start",
    time: "krótki telefon",
    text: "Pokazuję, co gdzie przychodzi. Dalej odbierasz telefony, a resztę pilnuję ja.",
  },
];

export const START_STEPS: readonly ZleceniaStartStep[] = [
  { n: 1, title: "Zapis", time: "2 minuty" },
  { n: 2, title: "Rozmowa wdrożeniowa", time: "30 minut" },
  { n: 3, title: "Działa", time: "7 dni roboczych" },
];

export const FAQ: readonly ZleceniaFaqItem[] = [
  {
    question: "Kiedy zobaczę efekty?",
    answer:
      "SMS-y do klientów i powiadomienia na WhatsAppie działają od pierwszego dnia. Pozycja w Google rośnie tygodniami, nie dniami - dlatego co tydzień widzisz w podsumowaniu, ile było nieodebranych telefonów, zapytań i próśb o opinię.",
  },
  {
    question: "Mam zlecenia z poleceń. Po co mi to?",
    answer:
      "Polecenia są najlepsze, ale ich nie zaplanujesz. Google to drugie źródło klientów, gdy poleceń jest mniej.",
  },
  {
    question: "Sam oddzwaniam do klientów.",
    answer:
      "I dobrze. System łapie te telefony, których nie odebrałeś, i od razu wysyła klientowi SMS, żeby nie dzwonił do kolejnej firmy, zanim oddzwonisz.",
  },
  {
    question: "Miałem już agencję i nic z tego nie było.",
    answer:
      "Dlatego nie ma umowy na rok i jestem z Tobą na lata, nie na próbę. Na starcie spisujemy z Twojej wizytówki, ile osób dzwoniło i klikało z Google przez ostatnie pół roku. Jeśli po 90 dniach nie będzie ich więcej, pracuję dalej za darmo, aż będzie (warunki w § 6a Warunków usługi). Co tydzień widzisz liczby, a nie obietnice.",
  },
  {
    question: "Czy muszę zmieniać numer telefonu?",
    answer:
      "Nie. Odbierasz na swój numer jak zawsze. W telefonie ustawiasz raz krótki kod przekierowania - tylko nieodebrane połączenia trafiają do systemu, który wysyła klientowi SMS. Działa na abonament we wszystkich sieciach (na kartę w Plusie i Orange przekierowanie jest zablokowane - sprawdzę to z Tobą na rozmowie).",
  },
  {
    question: "Czy muszę instalować aplikację?",
    answer:
      "Nie. Wszystko ustawiam ja. O każdym zapytaniu dowiadujesz się na WhatsAppie, a wszystkie zapytania masz na prostej liście w telefonie. Otwierasz ją jak stronę, nic nie instalujesz ze sklepu.",
    answerWithoutPanel:
      "Nie. Wszystko ustawiam ja. O każdym zapytaniu dowiadujesz się na WhatsAppie, który już masz w telefonie.",
  },
  {
    question: "Jak działa prośba o opinię?",
    answer:
      "Przy odbiorze roboty pytasz klienta, czy możesz mu podesłać link do opinii. Potem w panelu klikasz Poproś o opinię i gotowa wiadomość z linkiem otwiera się w Twoim telefonie. Jedno kliknięcie i idzie. Każdy klient dostaje tę samą prośbę.",
    answerWithoutPanel:
      "Przy odbiorze roboty pytasz klienta, czy możesz mu podesłać link do opinii. Potem piszesz mi na WhatsAppie jego numer, a dostajesz gotową wiadomość z linkiem. Jedno kliknięcie i idzie z Twojego telefonu. Każdy klient dostaje tę samą prośbę.",
  },
  {
    question: "Jak zrezygnować?",
    answer:
      "Piszesz mi wiadomość. Wypowiedzenie trwa 30 dni. Płacisz co miesiąc kartą albo BLIKiem, potwierdzenie przychodzi na maila.",
  },
  {
    question: "Jak płacę?",
    answer:
      "Kartą albo BLIKiem, co miesiąc automatycznie. Potwierdzenie przychodzi na maila. Za pierwszy miesiąc oddaję pieniądze, jeśli uznasz, że to nie dla Ciebie - bez podawania powodu.",
  },
];

export function getVisibleFeatures(): readonly ZleceniaFeature[] {
  return SHOW_PANEL_FEATURES
    ? FEATURES
    : FEATURES.filter((item) => !item.panel);
}

export function getVisibleFaq(): { question: string; answer: string }[] {
  return FAQ.map((item) => ({
    question: item.question,
    answer:
      !SHOW_PANEL_FEATURES && item.answerWithoutPanel
        ? item.answerWithoutPanel
        : item.answer,
  }));
}

export function buildStripeUrl(email: string, ref: string): string {
  return `${STRIPE_URL}?prefilled_email=${encodeURIComponent(email)}&client_reference_id=${encodeURIComponent(ref)}&locale=pl`;
}

export const ZLECENIA_COPY = {
  brandName: "szymon jurkun",
  offerName: "Zlecenia z Google",
  pricePerMonth: `${PRICE} zł`,
  perMonthSuffix: "/ miesiąc",
  starsAriaLabel: "5 na 5 gwiazdek",
  googleFallbackLabel: "Google",
  videoSoonLabel: "Film pojawi się wkrótce",
  footer: {
    copyright: "© 2026 Szymon Jurkun",
    email: CONTACT_EMAIL,
    privacyLabel: "Polityka prywatności",
    privacyHref: "/polityka-prywatnosci",
    termsLabel: "Warunki usługi",
    termsHref: "/zlecenia-z-google/warunki",
  },
  main: {
    headerCta: "Umów rozmowę",
    h1Before:
      "Stałe zlecenia z Google dla firm budowlanych: strona, wizytówka i opinie\u00A0za",
    h1Accent: `${PRICE} zł miesięcznie 👇`,
    unmuteLabel: "Kliknij, żeby włączyć dźwięk",
    step1Prefix: "Krok 1:",
    step1Text:
      " Obejrzyj 3-minutowy film. Zobaczysz, co robię i jak to działa u Ciebie.",
    heroCta: "Umów 15 minut rozmowy",
    heroSub: "Bez opłaty na start · Zwrot pieniędzy za 1. miesiąc",
    priceHeading: "Cena",
    priceSub: "30 dni wypowiedzenia · Bez opłaty na start",
    priceCta: "Umów 15 minut rozmowy",
    priceShield: "Zwrot pieniędzy za 1. miesiąc",
    includedLabel: "WSZYSTKO W CENIE",
    directStartLink: "Wolisz bez rozmowy? Zacznij od razu",
    stepsHeading: "Jak wygląda współpraca",
    faqHeading: "Pytania",
    finalHeading: "Chcesz więcej zleceń w tym roku?",
    finalText:
      "15 minut na WhatsAppie. Sprawdzę Twoją firmę w Google na żywo i powiem uczciwie, czy to ma u Ciebie sens.",
    finalCta: "Umów 15 minut rozmowy",
    mobileCall: "Zadzwoń",
    mobileBook: "Umów rozmowę",
  },
  film: {
    h1Before: "Stałe zlecenia z Google dla Twojej firmy budowlanej\u00A0za",
    h1Accent: `${PRICE} zł miesięcznie 👇`,
    badgeName: "Szymon Jurkun",
    badgeRole: "strony i systemy dla firm budowlanych",
    unmuteLabel: "Włącz dźwięk",
    ctaTitle: "Chcę więcej zleceń",
    ctaSub: "Umów bezpłatną rozmowę (15 minut)",
    subLine: "Bez opłaty na start · Bez umowy na rok · 30 dni wypowiedzenia",
    detailsTitle: "Co dostajesz",
    noTalkHeading: "Nie chcesz rozmawiać?",
    noTalkCta: "Zacznij od razu",
    shieldText: "Zwrot pieniędzy za 1. miesiąc, bez podawania powodu",
  },
  start: {
    perks: ["0 zł na start", "Bez umowy na rok", "30 dni wypowiedzenia"] as const,
    submitLabel: "Przejdź do płatności",
    submittingLabel: "Wysyłanie...",
    disabledLabel: "Zapisy ruszają wkrótce",
    errorMessage:
      "Coś poszło nie tak. Spróbuj jeszcze raz albo napisz na kontakt@szymonjurkun.pl.",
    shieldText: "Zwrot pieniędzy za 1. miesiąc, bez podawania powodu",
    paymentNote:
      "Płatność kartą albo BLIKiem co miesiąc. Potwierdzenie przychodzi na maila.",
    quickWinPrefix: "Szybki efekt:",
    quickWinText:
      " w pierwszym tygodniu poprawiam Twoją wizytówkę Google i dostajesz gotową prośbę o opinię dla ostatnich klientów - wysyłasz ją tym, którzy się na to zgodzą.",
    preferTalk: "Wolisz najpierw porozmawiać?",
    preferTalkCta: "Umów rozmowę",
    whatsappConsentLabel:
      "Chcę dostawać na WhatsAppie powiadomienia o nowych zapytaniach i podsumowania (bez tego system nie wyśle Ci informacji o klientach).",
  },
  rozmowa: {
    heading: "Umów bezpłatną rozmowę",
    subtitle: "15 minut na WhatsAppie. Sprawdzę Twoją firmę w Google na żywo.",
    staticSlotsNote: "Potwierdzę termin na WhatsAppie w ciągu kilku godzin.",
    selectedPrefix: "Wybrany termin: ",
    confirmCta: "Potwierdź rozmowę",
    submittingLabel: "Wysyłanie...",
    confirmNote: "Potwierdzę termin na WhatsAppie.",
    fallbackCta: "Wybierz termin w kalendarzu",
    whatsappTitle: "Wolisz od razu?",
    whatsappCta: "Napisz do mnie na WhatsAppie",
    errorMessage:
      "Coś poszło nie tak. Spróbuj jeszcze raz albo napisz na kontakt@szymonjurkun.pl.",
    defaultSlots: [
      "16:00",
      "16:30",
      "17:00",
      "17:30",
      "18:00",
      "18:30",
      "19:00",
      "19:30",
    ] as const,
  },
  dziekuje: {
    heading: "Dziękuję, płatność przyjęta.",
    text: "Napiszę do Ciebie na WhatsAppie w ciągu 24 godzin, żeby umówić 30 minut rozmowy wdrożeniowej.",
  },
  umowione: {
    heading: "Gotowe. Potwierdzę termin na WhatsAppie. Do usłyszenia!",
    slotLabel: "Wybrany termin:",
  },
  warunki: {
    heading: "Warunki usługi",
  },
} as const;
