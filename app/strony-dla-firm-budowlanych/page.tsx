import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import SectionShell from "@/components/SectionShell";
import Button from "@/components/Button";
import FaqItem from "@/components/FaqItem";
import Reveal from "@/components/Reveal";
import BudowlaneContactForm from "@/components/BudowlaneContactForm";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList } from "@/lib/schema";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  stronyBudowlane as c,
} from "@/lib/pages/strony-budowlane";
import { getPublishedPosts } from "@/lib/blog/posts";
import { InlineLink } from "@/components/InlineLink";

export const metadata = pageMetadata({
  title: c.title,
  description: c.description,
  path: "/strony-dla-firm-budowlanych",
});

export default function Page() {
  const guides = getPublishedPosts().slice(0, 4);

  return (
    <main>
      <JsonLd data={breadcrumbList("/strony-dla-firm-budowlanych", "Strony dla firm budowlanych")} />

      <section className="scroll-mt-24 py-[48px] md:py-[80px]">
        <div className="page-wrap">
          <Reveal>
            <h1
              className={`${fraunces.className} max-w-[18ch] text-[clamp(2.4rem,5.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[var(--text)]`}
            >
              {c.h1}
            </h1>
          </Reveal>
          <Reveal index={1}>
            <p className="lead mt-6 max-w-[42ch]">{c.heroSupport}</p>
          </Reveal>
          <Reveal index={2}>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Button href="#formularz" variant="primary">
                {c.ctaPrimary}
              </Button>
              <a
                href={`tel:${PHONE_TEL}`}
                className="text-[1.05rem] font-medium text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--bg-alt)] py-[40px] md:py-[64px]">
        <div className="page-wrap section-block">
          <p className="section-kicker">Problem</p>
          <Reveal>
            <h2 className={fraunces.className}>{c.problemHeading}</h2>
          </Reveal>
          {c.problem.map((paragraph, index) => (
            <Reveal key={paragraph} index={index}>
              <p className="body-copy mt-6 max-w-[70ch]">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <SectionShell label="Wyszukiwanie">
        <Reveal>
          <h2 className={fraunces.className}>{c.searchHeading}</h2>
        </Reveal>
        <ol className="mt-10 max-w-[70ch] space-y-6">
          {c.search.map((item, index) => (
            <Reveal key={item} index={index} as="li">
              <p className="body-copy">
                <span className={`${fraunces.className} mr-3 text-[var(--accent)]`}>
                  {index + 1}.
                </span>
                {item}
              </p>
            </Reveal>
          ))}
        </ol>
      </SectionShell>

      <section className="bg-[var(--bg-alt)] py-[40px] md:py-[64px]">
        <div className="page-wrap section-block">
          <p className="section-kicker">Dowód</p>
          <Reveal>
            <h2 className={fraunces.className}>{c.proofHeading}</h2>
          </Reveal>
          <Reveal index={1}>
            <p className="lead mt-6 max-w-[70ch]">{c.proofLead}</p>
          </Reveal>
          <ul className="mt-8 max-w-[70ch] space-y-3">
            {c.proofResults.map((result) => (
              <li key={result} className="body-copy flex gap-3">
                <span className="text-[var(--accent)]" aria-hidden>
                  -
                </span>
                <span>{result}</span>
              </li>
            ))}
          </ul>
          <p className="body-copy mt-6 max-w-[70ch]">{c.proofNote}</p>
          <p className="body-copy mt-4 max-w-[70ch]">{c.proofLeads}</p>
          <p className="mt-6">
            <a
              href={c.proofUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]"
            >
              {c.proofUrlLabel}
            </a>
          </p>
        </div>
      </section>

      <SectionShell label="Oferta">
        <Reveal>
          <h2 className={fraunces.className}>{c.packagesHeading}</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {c.packages.map((plan, index) => (
            <Reveal key={plan.name} index={index}>
              <article
                className={`bg-[var(--surface)] p-7 ${
                  plan.featured
                    ? "ring-1 ring-[var(--accent)]"
                    : "ring-1 ring-[var(--line)]"
                }`}
              >
                {plan.featured ? (
                  <p className="label mb-3 text-[var(--accent)]">Polecany</p>
                ) : null}
                <h3 className={`${fraunces.className} font-semibold`}>{plan.name}</h3>
                <p className="body-copy mt-2">{plan.tagline}</p>
                <p
                  className={`${fraunces.className} mt-6 text-[clamp(1.3rem,2vw,1.6rem)] font-semibold leading-[1.2]`}
                >
                  {plan.price} netto
                  {"priceSuffix" in plan && plan.priceSuffix ? (
                    <span className="text-[1rem] font-medium text-[var(--text-muted)]">
                      {" "}
                      {plan.priceSuffix}
                    </span>
                  ) : null}
                </p>
                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="body-copy flex gap-3">
                      <span className="text-[var(--accent)]" aria-hidden>
                        -
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 max-w-[70ch] space-y-3">
          {c.packagesFoot.map((line) => (
            <p key={line} className="body-copy">
              {line}
            </p>
          ))}
        </div>
      </SectionShell>

      <section className="bg-[var(--bg-alt)] py-[40px] md:py-[64px]">
        <div className="page-wrap section-block">
          <p className="section-kicker">Proces</p>
          <Reveal>
            <h2 className={fraunces.className}>{c.processHeading}</h2>
          </Reveal>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {c.process.map((step, index) => (
              <Reveal key={step.title} index={index} as="li">
                <p className={`${fraunces.className} text-[var(--accent)]`}>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className={`${fraunces.className} mt-3 font-semibold`}>{step.title}</h3>
                <p className="body-copy mt-3">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <SectionShell label="Zakres">
        <Reveal>
          <h2 className={fraunces.className}>{c.forWhomHeading}</h2>
        </Reveal>
        <ul className="mt-8 max-w-[70ch] space-y-3">
          {c.forWhom.map((item) => (
            <li key={item} className="body-copy flex gap-3">
              <span className="text-[var(--accent)]" aria-hidden>
                -
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="lead mt-8 max-w-[70ch]">{c.forWhomNote}</p>
      </SectionShell>

      <SectionShell label="FAQ">
        <Reveal>
          <h2 className={fraunces.className}>{c.faqHeading}</h2>
        </Reveal>
        <div className="mt-10 max-w-[70ch]">
          {c.faqs.map((faq) => (
            <FaqItem key={faq.question}>
              <span>{faq.question}</span>
              <p className="body-copy">{faq.answer}</p>
            </FaqItem>
          ))}
        </div>
      </SectionShell>

      <section id="formularz" className="scroll-mt-24 bg-[var(--bg-alt)] py-[40px] md:py-[64px]">
        <div className="page-wrap section-block">
          <p className="section-kicker">Kontakt</p>
          <Reveal>
            <h2 className={fraunces.className}>{c.formHeading}</h2>
          </Reveal>
          <Reveal index={1}>
            <p className="lead mt-6 max-w-[70ch]">{c.formLead}</p>
          </Reveal>
          <Reveal index={2}>
            <BudowlaneContactForm />
          </Reveal>
          <p className="body-copy mt-8">
            Albo zadzwoń:{" "}
            <a
              href={`tel:${PHONE_TEL}`}
              className="font-medium text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
            >
              {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </section>

      <SectionShell label="Blog">
        <Reveal>
          <h2 className={fraunces.className}>{c.guidesHeading}</h2>
        </Reveal>
        <p className="lead mt-6 max-w-[70ch]">{c.guidesLead}</p>
        {guides.length > 0 ? (
          <ul className="mt-10 max-w-[70ch] space-y-6">
            {guides.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className={`${fraunces.className} text-[1.2rem] font-semibold text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]`}
                >
                  {post.title}
                </Link>
                <p className="body-copy mt-2">{post.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="body-copy mt-8 max-w-[70ch]">
            Szkice artykułów są w przygotowaniu. Listę znajdziesz wkrótce na{" "}
            <InlineLink href="/blog">blogu</InlineLink>.
          </p>
        )}
        <p className="mt-8">
          <InlineLink href="/blog">Wszystkie poradniki</InlineLink>
        </p>
      </SectionShell>
    </main>
  );
}
