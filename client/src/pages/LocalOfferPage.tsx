/** Generic local offer page for the Olsztyn pages (copy in shared/localOfferPages.ts). */
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ui } from "@/components/audit/auditUi";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Globe } from "@/components/ui/globe";
import { GeoForm } from "./GeoServicePage";
import { StronaForm } from "@/components/service/StronaForm";
import { GEO_FORM_ID } from "@shared/geoService";
import type { LocalOffer } from "@shared/localOfferPages";
import { CHART_AI, CHART_AIO_CTR, CHART_MENTIONS, CHART_REVIEWS, CHART_TOP10, CHART_WEBSITE, HERO_MICROCOPY, PROOF_AUDIT, PROOF_STRONY, PROOF_STRONY_DM } from "@shared/serviceBlocks";
import { HeroBuild, StepsTimeline, useOfferTracking } from "@/components/service/OfferMotion";
import { BenefitsSection, CtaBand, DataChart, FormSection, GuideCards, PackageCards, PainSection, ProofStrip, SampleAudit, ServiceHeader } from "@/components/service/ServiceBlocks";

const linkCls = `underline underline-offset-2 ${ui.focus}`;

/** Mobile-only bar with price and CTA; shows after the hero, hides when the form is on screen. */
function StickyCta({ price, cta }: { price: string; cta: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById(GEO_FORM_ID);
      const formTop = form ? form.getBoundingClientRect().top : Infinity;
      setShow(window.scrollY > 600 && formTop > window.innerHeight * 0.85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      data-cta-zone="sticky"
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#d9dce3] bg-card px-4 py-3 shadow-[0_-4px_16px_rgba(11,16,32,0.08)] backdrop-blur transition-transform duration-300 sm:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold leading-tight">{price}</p>
        <a href={`#${GEO_FORM_ID}`} tabIndex={show ? 0 : -1} className={`${ui.cta} ${ui.focus} !px-4 !py-2 text-sm`}>{cta}</a>
      </div>
    </div>
  );
}

export default function LocalOfferPage({ page: p }: { page: LocalOffer }) {
  useOfferTracking(p.id);
  const showBuild = p.id === "strony-dobre-miasto";
  // On the website-offer page the proof (portfolio) comes before the research data, which sits lower.
  const painBlock = <PainSection id="dm-pain" pain={p.pain} tone="paper" />;
  const portfolioBlock = p.portfolio && (
    <section className={`${ui.section}`} aria-labelledby="dm-portfolio">
      <div className={ui.container}>
        <h2 id="dm-portfolio" className={ui.h2}>{p.portfolio.h2}</h2>
        <p className={`mt-3 ${ui.body}`}>{p.portfolio.intro}</p>
        {showBuild && p.example && <div className="mt-8"><HeroBuild example={p.example} /></div>}
        <ul className="mt-8 space-y-3">
          {p.portfolio.items.map((it) => (
            <li key={it.href} className="reveal">
              <a href={it.href} target="_blank" rel="noopener" className={linkCls}>{it.name}</a>
              <span className={`block ${ui.body}`}>{it.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
  // Proof (client results, founder's recommendations). On the website offer it comes right after the service list.
  const proofBlocks = (
    <>
      <ResultsSection />
      <TestimonialsSection />
    </>
  );
  const areaBlock = (
    <section className={`${ui.section} bg-white`} aria-labelledby="dm-area">
      <div className={ui.container}>
        <h2 id="dm-area" className={ui.h2}>Zobacz też</h2>
        <ul className="mt-4 space-y-2">
          {p.links.map((l) => (
            <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
  const dataBlocks = (
    <>
        <DataChart id="dm-chart" chart={p.id === "ai-olsztyn" ? CHART_AI : p.id === "wizytowka-google" ? CHART_REVIEWS : p.id === "sklepy-internetowe" || p.id === "pozycjonowanie-stron" || p.id === "agencja-seo-barczewo" ? CHART_TOP10 : p.id === "audyt-seo" ? CHART_AIO_CTR : CHART_WEBSITE} tone={p.id === "ai-olsztyn" ? "paper" : "white"} />

        {p.id === "ai-olsztyn" && <DataChart id="dm-chart2" chart={CHART_REVIEWS} tone="white" />}

        {p.id === "strony-olsztyn" && (
          <>
            <DataChart id="dm-chart3" chart={CHART_MENTIONS} tone="paper" />
            <DataChart id="dm-chart4" chart={CHART_TOP10} tone="white" />
          </>
        )}

        {p.market && (
        <section className={`${ui.section} ${p.id === "ai-olsztyn" ? "" : "bg-white"}`} aria-labelledby="dm-market">
          <div className={`${ui.container} reveal`}>
            <h2 id="dm-market" className={ui.h2}>{p.market.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{p.market.intro}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-[#d9dce3]">
                    {p.market.table.head.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {p.market.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-[#eceef2]">
                      {r.map((c, i) => <td key={c} className={`py-2 pr-4 ${i === 0 ? "font-semibold" : ""}`}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {p.market.body.map((t) => <p key={t} className={`mt-5 ${ui.body}`}>{t}</p>)}
            <p className="mt-5 text-sm text-[#555a66]">{p.market.note}</p>
          </div>
        </section>
        )}
    </>
  );
  return (
    <div className="svc-page min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{p.seo.title}</title>
        <meta name="description" content={p.seo.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={p.seo.canonical} />
        <meta property="og:title" content={p.seo.title} />
        <meta property="og:description" content={p.seo.description} />
        <meta property="og:url" content={p.seo.canonical} />
      </Helmet>

      {/* The website-offer page keeps the header minimal: nothing leads away from the offer. */}
      <ServiceHeader cta={showBuild ? "Umów rozmowę" : "Bezpłatny audyt"} links={showBuild ? [] : [
        { href: "/olsztyn", label: "Olsztyn" },
        { href: "/pozycjonowanie-geo", label: "Pozycjonowanie GEO" },
        { href: "/blog", label: "Blog" },
      ]} />

      <main>
        <section className="px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className={showBuild ? `${ui.wide} grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center lg:grid-cols-[minmax(0,1fr)_22rem]` : `${ui.wide} grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center lg:grid-cols-[minmax(0,1fr)_22rem]`}>
            <div className={showBuild ? "max-w-3xl" : undefined}>
              <p className={ui.eyebrow}>{p.hero.eyebrow}</p>
              <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
                {p.hero.h1}
              </h1>
              <p className={`mt-5 ${ui.body}`}>{p.hero.lead}</p>
              <p className="mt-5 text-lg font-semibold">
                <mark className="bg-[#00c88a] px-1 text-[#14161c]">{p.hero.price}</mark>
              </p>
              <div className="mt-8" data-cta-zone="hero">
                <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>{p.hero.cta}</a>
              </div>
              <p className="mt-3 text-sm text-[#555a66]">{HERO_MICROCOPY}</p>
            </div>
            <Globe />
          </div>
          <ProofStrip countUp={showBuild} items={p.id === "strony-dobre-miasto" ? PROOF_STRONY_DM : p.id === "strony-olsztyn" ? PROOF_STRONY : PROOF_AUDIT} />
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-answer">
          <div className={`${ui.container} reveal`}>
            <h2 id="dm-answer" className={ui.h2}>Krótka odpowiedź</h2>
            <p className={`mt-5 ${ui.body}`}>{p.answer}</p>
          </div>
        </section>

        {!showBuild && painBlock}

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-services">
          <div className={ui.container}>
            <h2 id="dm-services" className={ui.h2}>{p.services.h2}</h2>
            <ol className="mt-8 space-y-6">
              {p.services.items.map((it, i) => (
                <li key={it.title} className="reveal flex gap-4">
                  <span aria-hidden="true" className="font-heading text-2xl font-bold text-[#555a66]">{i + 1}</span>
                  <div>
                    <h3 className="font-heading text-xl font-bold">{it.title}</h3>
                    <p className={`mt-1 ${ui.body}`}>{it.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {showBuild && proofBlocks}

        <BenefitsSection id="dm-benefits" benefits={p.benefits} tone="paper" />

        {p.criteria && (
          <section className={`${ui.section} bg-white`} aria-labelledby="dm-criteria">
            <div className={ui.container}>
              <h2 id="dm-criteria" className={ui.h2}>{p.criteria.h2}</h2>
              <p className={`mt-3 ${ui.body}`}>{p.criteria.intro}</p>
              <ol className="mt-6 space-y-5">
                {p.criteria.items.map((it) => (
                  <li key={it.title} className="reveal">
                    <h3 className="font-heading text-xl font-bold">{it.title}</h3>
                    <p className={`mt-1 ${ui.body}`}>{it.body}</p>
                  </li>
                ))}
              </ol>
              {p.criteria.note && <p className="mt-5 text-sm text-[#555a66]">{p.criteria.note}</p>}
            </div>
          </section>
        )}

        {p.proof && (
          <section className={`${ui.section} bg-white`} aria-labelledby="dm-proof">
            <div className={`${ui.container} reveal`}>
              <h2 id="dm-proof" className={ui.h2}>{p.proof.h2}</h2>
              <div className="mt-6 rounded-xl border border-[#dcd8cf] p-6">
                <h3 className="font-heading text-xl font-bold">{p.proof.name}</h3>
                <p className={ui.muted}>W {p.proof.period} od wdrożenia:</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-[#3a3e48]">
                  {p.proof.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
              <p className="mt-6">
                <Link href={p.proof.link.href} className={linkCls}>{p.proof.link.label}</Link>
              </p>
            </div>
          </section>
        )}

        <CtaBand copy={p.cta} />

        {showBuild && portfolioBlock}

        {p.id === "ai-olsztyn" && <SampleAudit id="dm-sample" onlyCity tone="white" />}

        {!showBuild && dataBlocks}

        {!showBuild && <CtaBand copy={p.cta2} />}

        <PackageCards id="dm-price" h2={p.price.h2} featured={p.id === "audyt-seo" ? "audyt" : p.id === "ai-olsztyn" || p.id === "wizytowka-google" || p.id === "sklepy-internetowe" || p.id === "pozycjonowanie-stron" || p.id === "agencja-seo-barczewo" ? "geo" : "strona"} tone={p.id === "ai-olsztyn" ? "paper" : "white"} lead={p.priceLead} only={p.priceLead ? ["strona"] : undefined}>
          <p className={ui.body}>{p.price.body}</p>
          <p className="mt-4">
            <Link href={p.price.more.href} className={linkCls}>{p.price.more.label}</Link>
          </p>
        </PackageCards>

        {!showBuild && portfolioBlock}

        {!showBuild && areaBlock}

        {!showBuild && proofBlocks}

        <section className={`${ui.section}`} aria-labelledby="dm-steps">
          <div className={ui.container}>
            <h2 id="dm-steps" className={ui.h2}>{p.steps.h2}</h2>
            <StepsTimeline steps={p.steps.steps} endNote={showBuild ? "Strona gotowa od 5 dni roboczych" : undefined} />
          </div>
        </section>

        <FormSection id="dm-form" h2={p.form.h2} body={p.form.body} tone="white" aside={p.formAside}>
          {showBuild ? <StronaForm location={p.id} /> : <GeoForm location={p.id} />}
        </FormSection>

        <section className={`${ui.section}`} aria-labelledby="dm-faq">
          <div className={ui.container}>
            <h2 id="dm-faq" className={ui.h2}>Najczęstsze pytania</h2>
            <div className="mt-6 divide-y divide-[#dcd8cf] border-y border-[#dcd8cf]">
              {p.faq.map((item) => (
                <details key={item.q} className="reveal group py-4">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded font-semibold ${ui.focus} [&::-webkit-details-marker]:hidden`}>
                    {item.q}
                    <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[#3a3e48]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {showBuild ? (
          <>
            {painBlock}
            {dataBlocks}
            {areaBlock}
          </>
        ) : (
          <GuideCards id="dm-guides" tone="white" />
        )}
      </main>

      <footer className="px-4 sm:px-6 py-8">
        <div className={`${ui.wide} flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#555a66]`}>
          <span>© BoostNow · ul. Marii Konopnickiej 11, 11-040 Dobre Miasto</span>
          <Link href="/polityka-prywatnosci" className={linkCls}>Polityka prywatności</Link>
          <Link href="/regulamin" className={linkCls}>Regulamin</Link>
        </div>
      </footer>
      <StickyCta price={p.price.monthly} cta={p.hero.cta.replace(/ o stronie$/, "")} />
    </div>
  );
}
