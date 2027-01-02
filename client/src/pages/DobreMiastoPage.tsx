/**
 * /dobre-miasto: local service page that owns "seo / pozycjonowanie Dobre
 * Miasto". Copy lives in shared/dobreMiastoPage.ts (also used by JSON-LD).
 */
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ui } from "@/components/audit/auditUi";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Globe } from "@/components/ui/globe";
import { GeoForm } from "./GeoServicePage";
import { GEO_FORM_ID } from "@shared/geoService";
import { CHART_AI, CHART_REVIEWS, HERO_MICROCOPY, PROOF_AUDIT } from "@shared/serviceBlocks";
import { BenefitsSection, CtaBand, DataChart, FormSection, GuideCards, PackageCards, PainSection, ProofStrip, SampleAudit, ServiceHeader } from "@/components/service/ServiceBlocks";

import {
  DOBRE_MIASTO_ANSWER,
  DOBRE_MIASTO_AREA,
  DOBRE_MIASTO_BENEFITS,
  DOBRE_MIASTO_CASE,
  DOBRE_MIASTO_CHECK,
  DOBRE_MIASTO_CTA,
  DOBRE_MIASTO_CTA2,
  DOBRE_MIASTO_FAQ,
  DOBRE_MIASTO_FORM,
  DOBRE_MIASTO_HERO,
  DOBRE_MIASTO_LOCAL_TEST,
  DOBRE_MIASTO_MARKET,
  DOBRE_MIASTO_MEASURE,
  DOBRE_MIASTO_PAIN,
  DOBRE_MIASTO_PRICE,
  DOBRE_MIASTO_SEO,
  DOBRE_MIASTO_SERVICES,
  DOBRE_MIASTO_STEPS,
} from "@shared/dobreMiastoPage";

const linkCls = `underline underline-offset-2 ${ui.focus}`;

export default function DobreMiastoPage() {
  return (
    <div className="svc-page min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{DOBRE_MIASTO_SEO.title}</title>
        <meta name="description" content={DOBRE_MIASTO_SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={DOBRE_MIASTO_SEO.canonical} />
        <meta property="og:title" content={DOBRE_MIASTO_SEO.title} />
        <meta property="og:description" content={DOBRE_MIASTO_SEO.description} />
        <meta property="og:url" content={DOBRE_MIASTO_SEO.canonical} />
      </Helmet>

      <ServiceHeader cta="Bezpłatny audyt" links={[
        { href: "/olsztyn", label: "Olsztyn" },
        { href: "/pozycjonowanie-geo", label: "Pozycjonowanie GEO" },
        { href: "/blog", label: "Blog" },
      ]} />

      <main>
        <section className="px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className={`${ui.wide} grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center lg:grid-cols-[minmax(0,1fr)_22rem]`}>
            <div>
              <p className={ui.eyebrow}>{DOBRE_MIASTO_HERO.eyebrow}</p>
              <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
                {DOBRE_MIASTO_HERO.h1}
              </h1>
              <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_HERO.lead}</p>
              <p className="mt-5 text-lg font-semibold">
                <mark className="bg-[#00c88a] px-1 text-[#14161c]">{DOBRE_MIASTO_HERO.price}</mark>
              </p>
              <div className="mt-8">
                <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>{DOBRE_MIASTO_HERO.cta}</a>
              </div>
              <p className="mt-3 text-sm text-[#555a66]">{HERO_MICROCOPY}</p>
            </div>
            <Globe />
          </div>
          <ProofStrip items={PROOF_AUDIT} />
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-answer">
          <div className={ui.container}>
            <h2 id="dm-answer" className={ui.h2}>Krótka odpowiedź</h2>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_ANSWER}</p>
          </div>
        </section>

        <PainSection id="dm-pain" pain={DOBRE_MIASTO_PAIN} tone="paper" />

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-services">
          <div className={ui.container}>
            <h2 id="dm-services" className={ui.h2}>{DOBRE_MIASTO_SERVICES.h2}</h2>
            <ol className="mt-8 space-y-6">
              {DOBRE_MIASTO_SERVICES.items.map((it, i) => (
                <li key={it.title} className="flex gap-4">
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

        <BenefitsSection id="dm-benefits" benefits={DOBRE_MIASTO_BENEFITS} tone="paper" />

        <CtaBand copy={DOBRE_MIASTO_CTA} />

        <SampleAudit id="dm-sample" onlyCity place="w Dobrym Mieście" tone="white" />

        <DataChart id="dm-chart" chart={CHART_AI} tone="paper" />

        <DataChart id="dm-chart2" chart={CHART_REVIEWS} tone="white" />

        <section className={ui.section} aria-labelledby="dm-check">
          <div className={ui.container}>
            <h2 id="dm-check" className={ui.h2}>{DOBRE_MIASTO_CHECK.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_CHECK.intro}</p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {DOBRE_MIASTO_CHECK.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <p className="mt-6">
              <Link href={DOBRE_MIASTO_CHECK.more.href} className={`font-semibold ${linkCls}`}>{DOBRE_MIASTO_CHECK.more.label}</Link>
            </p>
          </div>
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-local">
          <div className={ui.container}>
            <h2 id="dm-local" className={ui.h2}>{DOBRE_MIASTO_LOCAL_TEST.h2}</h2>
            {DOBRE_MIASTO_LOCAL_TEST.body.map((p) => <p key={p} className={`mt-5 ${ui.body}`}>{p}</p>)}
            <p className="mt-5 text-sm text-[#555a66]">{DOBRE_MIASTO_LOCAL_TEST.note}</p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="dm-market">
          <div className={ui.container}>
            <h2 id="dm-market" className={ui.h2}>{DOBRE_MIASTO_MARKET.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_MARKET.intro}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-[#d9dce3]">
                    {DOBRE_MIASTO_MARKET.table.head.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {DOBRE_MIASTO_MARKET.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-[#eceef2]">
                      {r.map((c, i) => <td key={c} className={`py-2 pr-4 ${i === 0 ? "font-semibold" : ""}`}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {DOBRE_MIASTO_MARKET.body.map((p) => <p key={p} className={`mt-5 ${ui.body}`}>{p}</p>)}
            <p className="mt-5 text-sm text-[#555a66]">{DOBRE_MIASTO_MARKET.note}</p>
          </div>
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-measure">
          <div className={ui.container}>
            <h2 id="dm-measure" className={ui.h2}>{DOBRE_MIASTO_MEASURE.h2}</h2>
            {DOBRE_MIASTO_MEASURE.body.map((p) => <p key={p} className={`mt-5 ${ui.body}`}>{p}</p>)}
          </div>
        </section>

        <section className={`${ui.section}`} aria-labelledby="dm-case">
          <div className={ui.container}>
            <h2 id="dm-case" className={ui.h2}>{DOBRE_MIASTO_CASE.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_CASE.intro}</p>
            <p className={`mt-5 font-semibold`}>{DOBRE_MIASTO_CASE.period}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[#3a3e48]">
              {DOBRE_MIASTO_CASE.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className={`mt-4 ${ui.body}`}>{DOBRE_MIASTO_CASE.note}</p>
            <p className="mt-6">
              <Link href={DOBRE_MIASTO_CASE.more.href} className={`font-semibold ${linkCls}`}>{DOBRE_MIASTO_CASE.more.label}</Link>
            </p>
          </div>
        </section>

        <CtaBand copy={DOBRE_MIASTO_CTA2} />

        <PackageCards id="dm-price" h2={DOBRE_MIASTO_PRICE.h2} featured="geo" tone="white">
          <p className={ui.body}>
            <strong>{DOBRE_MIASTO_PRICE.start}</strong>, potem {DOBRE_MIASTO_PRICE.monthly}. {DOBRE_MIASTO_PRICE.body}
          </p>
          <p className="mt-4"><Link href={DOBRE_MIASTO_PRICE.more.href} className={linkCls}>{DOBRE_MIASTO_PRICE.more.label}</Link></p>
        </PackageCards>

        <section className={`${ui.section}`} aria-labelledby="dm-area">
          <div className={ui.container}>
            <h2 id="dm-area" className={ui.h2}>{DOBRE_MIASTO_AREA.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_AREA.body}</p>
            <ul className="mt-4 space-y-2">
              {DOBRE_MIASTO_AREA.links.map((l) => (
                <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <ResultsSection />
        <TestimonialsSection />

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-steps">
          <div className={ui.container}>
            <h2 id="dm-steps" className={ui.h2}>{DOBRE_MIASTO_STEPS.h2}</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {DOBRE_MIASTO_STEPS.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>

        <FormSection id="dm-form" h2={DOBRE_MIASTO_FORM.h2} body={DOBRE_MIASTO_FORM.body} tone="paper">
          <GeoForm location="dobre-miasto" />
        </FormSection>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-faq">
          <div className={ui.container}>
            <h2 id="dm-faq" className={ui.h2}>Najczęstsze pytania</h2>
            <div className="mt-6 divide-y divide-[#dcd8cf] border-y border-[#dcd8cf]">
              {DOBRE_MIASTO_FAQ.map((item) => (
                <details key={item.q} className="group py-4">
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
        <GuideCards id="dm-guides" tone="paper" />
      </main>

      <footer className="px-4 sm:px-6 py-8">
        <div className={`${ui.wide} flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#555a66]`}>
          <span>© BoostNow · ul. Marii Konopnickiej 11, 11-040 Dobre Miasto</span>
          <Link href="/polityka-prywatnosci" className={linkCls}>Polityka prywatności</Link>
          <Link href="/regulamin" className={linkCls}>Regulamin</Link>
        </div>
      </footer>
    </div>
  );
}
