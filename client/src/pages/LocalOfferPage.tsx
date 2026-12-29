/** Generic local offer page for the Olsztyn pages (copy in shared/localOfferPages.ts). */
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { PAPER, ui } from "@/components/audit/auditUi";
import { GeoForm } from "./GeoServicePage";
import { GEO_FORM_ID } from "@shared/geoService";
import type { LocalOffer } from "@shared/localOfferPages";

const linkCls = `underline underline-offset-2 ${ui.focus}`;

export default function LocalOfferPage({ page: p }: { page: LocalOffer }) {
  return (
    <div style={{ background: PAPER, colorScheme: "light" }} className="min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{p.seo.title}</title>
        <meta name="description" content={p.seo.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={p.seo.canonical} />
        <meta property="og:title" content={p.seo.title} />
        <meta property="og:description" content={p.seo.description} />
        <meta property="og:url" content={p.seo.canonical} />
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
            <p className={ui.eyebrow}>{p.hero.eyebrow}</p>
            <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
              {p.hero.h1}
            </h1>
            <p className={`mt-5 ${ui.body}`}>{p.hero.lead}</p>
            <p className="mt-5 text-lg font-semibold">
              <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{p.hero.price}</mark>
            </p>
            <div className="mt-8">
              <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>{p.hero.cta}</a>
            </div>
          </div>
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-answer">
          <div className={ui.container}>
            <h2 id="dm-answer" className={ui.h2}>Krótka odpowiedź</h2>
            <p className={`mt-5 ${ui.body}`}>{p.answer}</p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="dm-services">
          <div className={ui.container}>
            <h2 id="dm-services" className={ui.h2}>{p.services.h2}</h2>
            <ol className="mt-8 space-y-6">
              {p.services.items.map((it, i) => (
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

        <section className={`${ui.section} bg-white`} aria-labelledby="dm-market">
          <div className={ui.container}>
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
            {p.market.body.map((p) => <p key={p} className={`mt-5 ${ui.body}`}>{p}</p>)}
            <p className="mt-5 text-sm text-[#555a66]">{p.market.note}</p>
          </div>
        </section>

        <section className={`${ui.section}`} aria-labelledby="dm-price">
          <div className={ui.container}>
            <h2 id="dm-price" className={ui.h2}>{p.price.h2}</h2>
            <div className="mt-6 rounded-xl border-2 border-[#0b1020] bg-white p-6">
              <p className="text-lg font-semibold">{p.price.start}</p>
              <p className="mt-1 font-heading text-3xl font-bold">
                <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{p.price.monthly}</mark>
              </p>
              <p className={`mt-4 ${ui.body}`}>{p.price.body}</p>
            </div>
            <p className="mt-6">
              <Link href={p.price.more.href} className={linkCls}>{p.price.more.label}</Link>
            </p>
          </div>
        </section>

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

        <section className={`${ui.section}`} aria-labelledby="dm-steps">
          <div className={ui.container}>
            <h2 id="dm-steps" className={ui.h2}>{p.steps.h2}</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {p.steps.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>

        <section id={GEO_FORM_ID} className={`${ui.section} bg-white scroll-mt-4`} aria-labelledby="dm-form">
          <div className="mx-auto w-full max-w-xl">
            <h2 id="dm-form" className={ui.h2}>{p.form.h2}</h2>
            <p className={`mt-4 ${ui.body}`}>{p.form.body}</p>
            <GeoForm location={p.id} />
          </div>
        </section>

        <section className={`${ui.section}`} aria-labelledby="dm-faq">
          <div className={ui.container}>
            <h2 id="dm-faq" className={ui.h2}>Najczęstsze pytania</h2>
            <div className="mt-6 divide-y divide-[#dcd8cf] border-y border-[#dcd8cf]">
              {p.faq.map((item) => (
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
