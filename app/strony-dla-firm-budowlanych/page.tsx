import Image from "next/image";
import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import Button from "@/components/Button";
import FaqItem from "@/components/FaqItem";
import Reveal from "@/components/Reveal";
import HeroAccent from "@/components/HeroAccent";
import BudowlaneContactForm from "@/components/BudowlaneContactForm";
import BudowlaneHeroStart from "@/components/budowlane/BudowlaneHeroStart";
import BudowlaneHeroCall from "@/components/budowlane/BudowlaneHeroCall";
import GoogleMapsMock from "@/components/budowlane/GoogleMapsMock";
import GoogleRankDemo from "@/components/GoogleRankDemo";
import StickyMobileCta from "@/components/budowlane/StickyMobileCta";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList } from "@/lib/schema";
import {
  PHONE_DISPLAY,
  stronyBudowlane as c,
} from "@/lib/pages/strony-budowlane";
import { getPublishedPosts } from "@/lib/blog/posts";
import { BudowlanePhoneLink } from "@/components/budowlane/BudowlanePhoneLink";

export const metadata = pageMetadata({
  title: c.title,
  description: c.description,
  path: "/strony-dla-firm-budowlanych",
});

const trustIcons = {
  map: (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M6.5 4.5h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3A2 2 0 0 1 17.5 19.5 13.5 13.5 0 0 1 4.5 6.5a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  preview: (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M4 6.5h16v11H4z" />
      <path d="M8 18.5h8" />
    </svg>
  ),
};

export default function Page() {
  const guides = getPublishedPosts().slice(0, 4);

  return (
    <main className="page-budowlane">
      <JsonLd data={breadcrumbList("/strony-dla-firm-budowlanych", "Strony dla firm budowlanych")} />

      <section id="budowlane-hero" className="budowlane-hero scroll-mt-24">
        <div className="page-wrap">
          <div className="budowlane-hero__grid">
            <div className="budowlane-hero__copy">
              <Reveal>
                <p className="budowlane-hero__kicker">{c.heroKicker}</p>
              </Reveal>
              <Reveal index={1}>
                <h1 className={`${fraunces.className} max-w-[16ch] sm:max-w-[20ch]`}>
                  {c.h1Before}
                  <HeroAccent>{c.h1Accent}</HeroAccent>
                  {c.h1After}
                </h1>
              </Reveal>
              <Reveal index={2}>
                <p className="budowlane-hero__support lead mt-5">{c.heroSupport}</p>
              </Reveal>
              <Reveal index={3}>
                <BudowlaneHeroCall className="budowlane-hero-call--desktop mt-8" />
              </Reveal>
            </div>

            <div className="budowlane-hero__card-col">
              <Reveal index={1}>
                <BudowlaneHeroStart />
              </Reveal>
            </div>

            <Reveal index={3} className="budowlane-hero__talk-mobile-wrap">
              <BudowlaneHeroCall className="budowlane-hero-call--mobile" />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="budowlane-hero-pills-band">
        <div className="page-wrap">
          <ul className="budowlane-hero-pills">
            {c.heroTrust.map((item) => (
              <li key={item.label} className="budowlane-hero-pill">
                <span className="budowlane-hero-pill__icon">{trustIcons[item.icon]}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="budowlane-dark-band">
        <div className="budowlane-section budowlane-section--dark budowlane-section--proof">
          <div className="page-wrap">
            <p className="section-kicker">Dowód</p>
            <Reveal>
              <h2 className={`${fraunces.className} budowlane-proof-heading`}>{c.proofHeading}</h2>
            </Reveal>
            <div className="budowlane-proof-visual mt-10">
              <div className="budowlane-proof-visual__demo">
                <GoogleRankDemo />
              </div>
              <div className="budowlane-proof-visual__device">
                <div className="budowlane-device budowlane-device--phone budowlane-device--phone-proof">
                  <div className="budowlane-device__bezel">
                    <Image
                      src="/projects/atb-bud/site-mobile-390.webp"
                      alt="Zrzut strony atb-bud.pl na telefonie"
                      width={390}
                      height={844}
                      className="budowlane-device__screen"
                      sizes="(max-width: 1024px) 200px, 220px"
                    />
                  </div>
                </div>
                <p className="budowlane-proof-visual__link">
                  <a
                    href={c.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {c.proofUrlLabel}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="budowlane-section">
        <div className="page-wrap">
          <p className="section-kicker">Proces</p>
          <Reveal>
            <h2 className={fraunces.className}>{c.processHeading}</h2>
          </Reveal>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {c.process.map((step, index) => (
              <Reveal key={step.title} index={index} as="li">
                <article className="budowlane-card budowlane-card--hover !p-6">
                  <p className={`${fraunces.className} text-[var(--accent)]`}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className={`${fraunces.className} mt-3 font-semibold`}>{step.title}</h3>
                  <p className="body-copy mt-3">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="formularz" className="budowlane-dark-band scroll-mt-[5.5rem]">
        <div className="budowlane-section budowlane-section--dark budowlane-section--form">
          <div className="page-wrap">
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
              <BudowlanePhoneLink miejsce="formularz" className="font-medium underline underline-offset-4">
                {PHONE_DISPLAY}
              </BudowlanePhoneLink>
            </p>
          </div>
        </div>
      </section>

      <section className="budowlane-section">
        <div className="page-wrap">
          <div className="budowlane-card">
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
        </div>
      </section>

      <section className="budowlane-section">
        <div className="page-wrap">
          <div className="budowlane-card budowlane-card--split">
            <div>
              <p className="section-kicker">Wyszukiwanie</p>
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
            </div>
            <GoogleMapsMock />
          </div>
        </div>
      </section>

      <section className="budowlane-section budowlane-faq-section">
        <div className="page-wrap">
          <p className="section-kicker text-center">FAQ</p>
          <Reveal>
            <h2 className={`${fraunces.className} text-center`}>{c.faqHeading}</h2>
          </Reveal>
          <div className="budowlane-faq mt-10 mx-auto max-w-[760px]">
            {c.faqs.map((faq) => (
              <FaqItem key={faq.question} className="budowlane-faq-item">
                <span className="budowlane-faq-q">{faq.question}</span>
                <p className="budowlane-faq-a">{faq.answer}</p>
              </FaqItem>
            ))}
          </div>
        </div>
      </section>

      <section className="budowlane-section">
        <div className="page-wrap">
          <div className="budowlane-card budowlane-end-cta">
            <Reveal>
              <h2 className={`${fraunces.className} max-w-[22ch]`}>{c.endCtaHeading}</h2>
            </Reveal>
            <Reveal index={1}>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
                <Button href="#formularz" variant="primary">
                  {c.endCtaButton}
                </Button>
                <BudowlanePhoneLink
                  miejsce="cta-koniec"
                  className="text-[1.05rem] font-medium text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]"
                >
                  {PHONE_DISPLAY}
                </BudowlanePhoneLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {guides.length > 0 ? (
        <section className="budowlane-section pb-16">
          <div className="page-wrap">
            <div className="budowlane-card">
              <p className="section-kicker">Blog</p>
              <Reveal>
                <h2 className={fraunces.className}>{c.guidesHeading}</h2>
              </Reveal>
              <p className="lead mt-6 max-w-[70ch]">{c.guidesLead}</p>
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
            </div>
          </div>
        </section>
      ) : (
        <div className="pb-16" aria-hidden />
      )}

      <StickyMobileCta />
    </main>
  );
}
