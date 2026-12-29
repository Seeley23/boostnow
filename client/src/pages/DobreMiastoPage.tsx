/**
 * /dobre-miasto: local service page that owns "seo / pozycjonowanie Dobre
 * Miasto". Copy lives in shared/dobreMiastoPage.ts (also used by JSON-LD).
 */
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { PAPER, ui } from "@/components/audit/auditUi";
import { GeoForm } from "./GeoServicePage";
import { GEO_FORM_ID } from "@shared/geoService";
import {
  DOBRE_MIASTO_ANSWER,
  DOBRE_MIASTO_AREA,
  DOBRE_MIASTO_CASE,
  DOBRE_MIASTO_CHECK,
  DOBRE_MIASTO_FAQ,
  DOBRE_MIASTO_FORM,
  DOBRE_MIASTO_HERO,
  DOBRE_MIASTO_LOCAL_TEST,
  DOBRE_MIASTO_MARKET,
  DOBRE_MIASTO_MEASURE,
  DOBRE_MIASTO_PRICE,
  DOBRE_MIASTO_SEO,
  DOBRE_MIASTO_SERVICES,
  DOBRE_MIASTO_STEPS,
} from "@shared/dobreMiastoPage";

const linkCls = `underline underline-offset-2 ${ui.focus}`;

export default function DobreMiastoPage() {
  return (
    <div style={{ background: PAPER, colorScheme: "light" }} className="min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{DOBRE_MIASTO_SEO.title}</title>
        <meta name="description" content={DOBRE_MIASTO_SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={DOBRE_MIASTO_SEO.canonical} />
        <meta property="og:title" content={DOBRE_MIASTO_SEO.title} />
        <meta property="og:description" content={DOBRE_MIASTO_SEO.description} />
        <meta property="og:url" content={DOBRE_MIASTO_SEO.canonical} />
      </Helmet>

      <header className="px-4 sm:px-6 pt-5">
        <div className={`${ui.wide} flex items-center justify-between`}>
          <Link href="/" className={`inline-flex rounded ${ui.focus}`} aria-label="BoostNow, strona główna">
            <span className="font-heading text-xl font-bold tracking-tight text-[#14161c]">
              Boost<span className="bg-[#c7ff4e] px-0.5">Now</span>
            </span>
          </Link>
          <nav className="flex gap-4 text-sm font-semibold">
            <Link href="/olsztyn" className={linkCls}>Olsztyn</Link>
            <Link href="/pozycjonowanie-geo" className={linkCls}>Pozycjonowanie GEO</Link>
            <Link href="/blog" className={linkCls}>Blog</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className={ui.container}>
            <p className={ui.eyebrow}>{DOBRE_MIASTO_HERO.eyebrow}</p>
            <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
              {DOBRE_MIASTO_HERO.h1}
            </h1>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_HERO.lead}</p>
            <p className="mt-5 text-lg font-semibold">
              <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{DOBRE_MIASTO_HERO.price}</mark>
            </p>
            <div className="mt-8">
              <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>{DOBRE_MIASTO_HERO.cta}</a>
            </div>
          </div>
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-answer">
          <div className={ui.container}>
            <h2 id="dm-answer" className={ui.h2}>Krótka odpowiedź</h2>
            <p className={`mt-5 ${ui.body}`}>{DOBRE_MIASTO_ANSWER}</p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="dm-services">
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

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-price">
          <div className={ui.container}>
            <h2 id="dm-price" className={ui.h2}>{DOBRE_MIASTO_PRICE.h2}</h2>
            <div className="mt-6 rounded-xl border-2 border-[#0b1020] bg-white p-6">
              <p className="text-lg font-semibold">{DOBRE_MIASTO_PRICE.start}</p>
              <p className="mt-1 font-heading text-3xl font-bold">
                <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{DOBRE_MIASTO_PRICE.monthly}</mark>
              </p>
              <p className={`mt-4 ${ui.body}`}>{DOBRE_MIASTO_PRICE.body}</p>
            </div>
            <p className="mt-6">
              <Link href={DOBRE_MIASTO_PRICE.more.href} className={linkCls}>{DOBRE_MIASTO_PRICE.more.label}</Link>
            </p>
          </div>
        </section>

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

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-steps">
          <div className={ui.container}>
            <h2 id="dm-steps" className={ui.h2}>{DOBRE_MIASTO_STEPS.h2}</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {DOBRE_MIASTO_STEPS.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>

        <section id={GEO_FORM_ID} className={`${ui.section} scroll-mt-4`} aria-labelledby="dm-form">
          <div className="mx-auto w-full max-w-xl">
            <h2 id="dm-form" className={ui.h2}>{DOBRE_MIASTO_FORM.h2}</h2>
            <p className={`mt-4 ${ui.body}`}>{DOBRE_MIASTO_FORM.body}</p>
            <GeoForm location="dobre-miasto" />
          </div>
        </section>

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
