import { faqs, pricingPlans, projects, site } from "@/lib/content";

export const SITE_URL = "https://szymonjurkun.pl";

/** Ręczne typy zamiast schema-dts - bez dodatkowej zależności w buildzie. */
export type JsonLd = Record<string, unknown>;

export const PERSON_ID = `${SITE_URL}/o-mnie#person`;
export const SERVICE_ID = `${SITE_URL}/#professional-service`;

export function professionalService(pageUrl: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: "Szymon Jurkun - strony internetowe i aplikacje",
    description: site.description,
    url: pageUrl,
    priceRange: "3500-20000 PLN",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 50.6751,
        longitude: 17.9213,
      },
      geoRadius: 80000,
    },
    founder: {
      "@id": PERSON_ID,
    },
    knowsLanguage: "pl",
  };
}

export function person(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Szymon Jurkun",
    jobTitle: "Inżynier oprogramowania",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Akademia Górniczo-Hutnicza im. Stanisława Staszica w Krakowie",
    },
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Tworzenie stron internetowych",
      "Aplikacje webowe",
      "SEO techniczne",
      "Sztuczna inteligencja",
      "Automatyzacja",
    ],
    sameAs: ["https://www.linkedin.com/in/szymon-jurkun-701b3b336"],
    worksFor: {
      "@id": SERVICE_ID,
    },
  };
}

export type FaqItemData = {
  question: string;
  answer: string;
};

export function faqPage(items: FaqItemData[] = faqs): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbList(path: string, name: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona główna",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function blogBreadcrumbList(slug: string, title: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona główna",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${SITE_URL}/blog/${slug}`,
      },
    ],
  };
}

export function articleJsonLd({
  slug,
  title,
  description,
  publishedAt,
}: {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
}): JsonLd {
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: publishedAt,
    inLanguage: "pl-PL",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@id": PERSON_ID,
      "@type": "Person",
      name: "Szymon Jurkun",
    },
    publisher: {
      "@type": "Person",
      name: "Szymon Jurkun",
      url: SITE_URL,
    },
  };
}

export function serviceOffers(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Tworzenie stron internetowych",
    url: `${SITE_URL}/cennik`,
    provider: {
      "@id": SERVICE_ID,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Pakiety stron internetowych",
      itemListElement: pricingPlans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        price: plan.priceValue,
        priceCurrency: "PLN",
      })),
    },
  };
}

export function portfolioProjects(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portfolio - projekty własne i wdrożenia",
    itemListElement: projects.map((project, index) => {
      const item: Record<string, unknown> = {
        "@type": project.url ? "WebSite" : "CreativeWork",
        name: project.title,
        description: project.summary,
      };
      if (project.url) {
        item.url = project.url;
      }

      return {
        "@type": "ListItem",
        position: index + 1,
        item,
      };
    }),
  };
}
