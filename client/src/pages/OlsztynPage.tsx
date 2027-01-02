/**
 * /olsztyn: local service page that owns "pozycjonowanie / agencja SEO
 * Olsztyn". Copy lives in shared/olsztynPage.ts (also used by JSON-LD).
 */
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { ui } from "@/components/audit/auditUi";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { OrbitCheck } from "@/components/service/OrbitCheck";
import { Globe } from "@/components/ui/globe";
import { GeoForm } from "./GeoServicePage";
import { GEO_FORM_ID } from "@shared/geoService";
import { CHART_AI, CHART_AIO_CTR, CHART_REVIEWS, PROOF_AUDIT } from "@shared/serviceBlocks";
import { DataChart, FormSection, GuideCards, PackageCards, ProofStrip, SampleAudit, ServiceHeader } from "@/components/service/ServiceBlocks";

import {
  OLSZTYN_ANSWER,
  OLSZTYN_AREA,
  OLSZTYN_CASE,
  OLSZTYN_FAQ,
  OLSZTYN_FORM,
  OLSZTYN_HERO,
  OLSZTYN_MEASURE,
  OLSZTYN_PRICE,
  OLSZTYN_RESEARCH,
  OLSZTYN_SEO,
  OLSZTYN_SERVICES,
  OLSZTYN_STEPS,
} from "@shared/olsztynPage";

const linkCls = `underline underline-offset-2 ${ui.focus}`;

export default function OlsztynPage() {
  return (
    <div className="svc-page min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{OLSZTYN_SEO.title}</title>
        <meta name="description" content={OLSZTYN_SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={OLSZTYN_SEO.canonical} />
        <meta property="og:title" content={OLSZTYN_SEO.title} />
        <meta property="og:description" content={OLSZTYN_SEO.description} />
        <meta property="og:url" content={OLSZTYN_SEO.canonical} />
      </Helmet>

      <ServiceHeader cta="Bezpłatny audyt" links={[
        { href: "/pozycjonowanie-geo", label: "Pozycjonowanie GEO" },
        { href: "/blog", label: "Blog" },
      ]} />

      <main>
        <section className="px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className={`${ui.wide} grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center lg:grid-cols-[minmax(0,1fr)_22rem]`}>
            <div>
              <p className={ui.eyebrow}>{OLSZTYN_HERO.eyebrow}</p>
              <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
                {OLSZTYN_HERO.h1}
              </h1>
              <p className={`mt-5 ${ui.body}`}>{OLSZTYN_HERO.lead}</p>
              <p className="mt-5 text-lg font-semibold">
                <mark className="bg-[#00c88a] px-1 text-[#14161c]">{OLSZTYN_HERO.price}</mark>
              </p>
              <div className="mt-8">
                <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>{OLSZTYN_HERO.cta}</a>
              </div>
            </div>
            <Globe />
          </div>
          <ProofStrip items={PROOF_AUDIT} />
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-answer">
          <div className={ui.container}>
            <h2 id="ol-answer" className={ui.h2}>Krótka odpowiedź</h2>
            <p className={`mt-5 ${ui.body}`}>{OLSZTYN_ANSWER}</p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="ol-services">
          <div className={ui.container}>
            <h2 id="ol-services" className={ui.h2}>{OLSZTYN_SERVICES.h2}</h2>
            <ol className="mt-8 space-y-6">
              {OLSZTYN_SERVICES.items.map((it, i) => (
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

        <SampleAudit id="ol-sample" onlyCity tone="white" />

        <DataChart id="ol-chart" chart={CHART_AI} tone="paper" />

        <DataChart id="ol-chart2" chart={CHART_REVIEWS} tone="white" />

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-measure">
          <div className={`${ui.wide} grid gap-10 md:grid-cols-[minmax(0,1fr)_24rem] md:items-center`}>
            <div>
              <h2 id="ol-measure" className={ui.h2}>{OLSZTYN_MEASURE.h2}</h2>
              {OLSZTYN_MEASURE.body.map((p) => <p key={p} className={`mt-5 ${ui.body}`}>{p}</p>)}
            </div>
            <OrbitCheck />
          </div>
        </section>

        <section className={ui.section} aria-labelledby="ol-research">
          <div className={ui.container}>
            <h2 id="ol-research" className={ui.h2}>{OLSZTYN_RESEARCH.h2}</h2>
            <p className={`mt-5 font-semibold text-[#14161c]`}>{OLSZTYN_RESEARCH.answer}</p>
            <p className={`mt-5 ${ui.body}`}>{OLSZTYN_RESEARCH.intro}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-[#3a3e48]">
                <thead>
                  <tr className="border-b border-[#dcd8cf]">
                    {OLSZTYN_RESEARCH.columns.map((c) => <th key={c} className="py-2 pr-4 font-semibold">{c}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {OLSZTYN_RESEARCH.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-[#dcd8cf]">
                      {r.map((cell) => <td key={cell} className="py-2 pr-4">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-3 ${ui.muted}`}>{OLSZTYN_RESEARCH.note}</p>
            <h3 className="mt-8 font-heading text-xl font-bold text-[#14161c]">{OLSZTYN_RESEARCH.limitsH3}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[#3a3e48]">
              {OLSZTYN_RESEARCH.limits.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="ol-case">
          <div className={ui.container}>
            <h2 id="ol-case" className={ui.h2}>{OLSZTYN_CASE.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{OLSZTYN_CASE.intro}</p>
            <p className={`mt-5 font-semibold`}>{OLSZTYN_CASE.period}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[#3a3e48]">
              {OLSZTYN_CASE.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-6">
              <Link href={OLSZTYN_CASE.more.href} className={`font-semibold ${linkCls}`}>{OLSZTYN_CASE.more.label}</Link>
            </p>
          </div>
        </section>

        <PackageCards id="ol-price" h2={OLSZTYN_PRICE.h2} featured="geo" tone="white">
          <p className={ui.body}>
            <strong>{OLSZTYN_PRICE.start}</strong>, potem {OLSZTYN_PRICE.monthly}. {OLSZTYN_PRICE.body}
          </p>
          <p className="mt-4"><Link href={OLSZTYN_PRICE.more.href} className={linkCls}>{OLSZTYN_PRICE.more.label}</Link></p>
        </PackageCards>

        <section className={ui.section} aria-labelledby="ol-area">
          <div className={ui.container}>
            <h2 id="ol-area" className={ui.h2}>{OLSZTYN_AREA.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{OLSZTYN_AREA.body}</p>
            <ul className="mt-4 space-y-2">
              {OLSZTYN_AREA.links.map((l) => (
                <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <ResultsSection />
        <TestimonialsSection />

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-steps">
          <div className={ui.container}>
            <h2 id="ol-steps" className={ui.h2}>{OLSZTYN_STEPS.h2}</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {OLSZTYN_STEPS.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>

        <FormSection id="ol-form" h2={OLSZTYN_FORM.h2} body={OLSZTYN_FORM.body} tone="paper">
          <GeoForm location="olsztyn" />
        </FormSection>

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-faq">
          <div className={ui.container}>
            <h2 id="ol-faq" className={ui.h2}>Najczęstsze pytania</h2>
            <div className="mt-6 divide-y divide-[#dcd8cf] border-y border-[#dcd8cf]">
              {OLSZTYN_FAQ.map((item) => (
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
        <GuideCards id="ol-guides" tone="paper" />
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
