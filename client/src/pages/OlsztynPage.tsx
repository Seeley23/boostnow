/**
 * /olsztyn: local service page that owns "pozycjonowanie / agencja SEO
 * Olsztyn". Copy lives in shared/olsztynPage.ts (also used by JSON-LD).
 */
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { PAPER, ui } from "@/components/audit/auditUi";
import { GeoForm } from "./GeoServicePage";
import { GEO_FORM_ID } from "@shared/geoService";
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
    <div style={{ background: PAPER, colorScheme: "light" }} className="min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{OLSZTYN_SEO.title}</title>
        <meta name="description" content={OLSZTYN_SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={OLSZTYN_SEO.canonical} />
        <meta property="og:title" content={OLSZTYN_SEO.title} />
        <meta property="og:description" content={OLSZTYN_SEO.description} />
        <meta property="og:url" content={OLSZTYN_SEO.canonical} />
      </Helmet>

      <header className="px-4 sm:px-6 pt-5">
        <div className={`${ui.wide} flex items-center justify-between`}>
          <Link href="/" className={`inline-flex rounded ${ui.focus}`} aria-label="BoostNow, strona główna">
            <span className="font-heading text-xl font-bold tracking-tight text-[#14161c]">
              Boost<span className="bg-[#c7ff4e] px-0.5">Now</span>
            </span>
          </Link>
          <nav className="flex gap-4 text-sm font-semibold">
            <Link href="/pozycjonowanie-geo" className={linkCls}>Pozycjonowanie GEO</Link>
            <Link href="/blog" className={linkCls}>Blog</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className={ui.container}>
            <p className={ui.eyebrow}>{OLSZTYN_HERO.eyebrow}</p>
            <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
              {OLSZTYN_HERO.h1}
            </h1>
            <p className={`mt-5 ${ui.body}`}>{OLSZTYN_HERO.lead}</p>
            <p className="mt-5 text-lg font-semibold">
              <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{OLSZTYN_HERO.price}</mark>
            </p>
            <div className="mt-8">
              <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>{OLSZTYN_HERO.cta}</a>
            </div>
          </div>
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

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-measure">
          <div className={ui.container}>
            <h2 id="ol-measure" className={ui.h2}>{OLSZTYN_MEASURE.h2}</h2>
            {OLSZTYN_MEASURE.body.map((p) => <p key={p} className={`mt-5 ${ui.body}`}>{p}</p>)}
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

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-price">
          <div className={ui.container}>
            <h2 id="ol-price" className={ui.h2}>{OLSZTYN_PRICE.h2}</h2>
            <div className="mt-6 rounded-xl border-2 border-[#0b1020] bg-white p-6">
              <p className="text-lg font-semibold">{OLSZTYN_PRICE.start}</p>
              <p className="mt-1 font-heading text-3xl font-bold">
                <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{OLSZTYN_PRICE.monthly}</mark>
              </p>
              <p className={`mt-4 ${ui.body}`}>{OLSZTYN_PRICE.body}</p>
            </div>
            <p className="mt-6">
              <Link href={OLSZTYN_PRICE.more.href} className={linkCls}>{OLSZTYN_PRICE.more.label}</Link>
            </p>
          </div>
        </section>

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

        <section className={`${ui.section} bg-white`} aria-labelledby="ol-steps">
          <div className={ui.container}>
            <h2 id="ol-steps" className={ui.h2}>{OLSZTYN_STEPS.h2}</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {OLSZTYN_STEPS.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>

        <section id={GEO_FORM_ID} className={`${ui.section} scroll-mt-4`} aria-labelledby="ol-form">
          <div className="mx-auto w-full max-w-xl">
            <h2 id="ol-form" className={ui.h2}>{OLSZTYN_FORM.h2}</h2>
            <p className={`mt-4 ${ui.body}`}>{OLSZTYN_FORM.body}</p>
            <GeoForm location="olsztyn" />
          </div>
        </section>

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
