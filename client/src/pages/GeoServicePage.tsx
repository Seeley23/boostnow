/**
 * /pozycjonowanie-geo: service page for GEO positioning (visibility in
 * ChatGPT, Gemini, Perplexity and Google AI). Free audit first, then a
 * monthly plan from 800 PLN. Every blog article ends with a CTA to the form
 * on this page (shared/geoService.ts).
 */
import { useRef, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { submitForm } from "@/lib/submitForm";
import { FormSuccess } from "@/components/FormSuccess";
import { trackFormSubmit } from "@/lib/analytics";
import { ui } from "@/components/audit/auditUi";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { BorderTrail } from "@/components/core/border-trail";
import { Globe } from "@/components/ui/globe";
import {
  GEO_AGENCY,
  GEO_ANSWER,
  GEO_CHECK,
  GEO_FAQ,
  GEO_FORM,
  GEO_FORM_ID,
  GEO_HERO,
  GEO_FIT,
  GEO_INCLUDED,
  GEO_NAMES,
  GEO_PRICE,
  GEO_PROOF,
  GEO_SEO,
  GEO_STEPS,
} from "@shared/geoService";
import { CHART_AI, CHART_AIO_CTR, CHART_MENTIONS, CHART_REVIEWS, CHART_TOP10, PROOF_AUDIT } from "@shared/serviceBlocks";
import { DataChart, FormSection, GuideCards, PackageCards, ProofStrip, SampleAudit, ServiceHeader } from "@/components/service/ServiceBlocks";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const inputClass =
  "mt-2 block w-full min-h-12 rounded-lg border border-[#bdb8ad] bg-white px-4 py-3 text-base text-[#14161c] placeholder:text-[#7a7f8a] " +
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-1 focus-visible:outline-[#0b1020]";

type Fields = { name: string; email: string; siteUrl: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Wpisz imię.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Sprawdź adres e-mail.";
  if (!/\.[a-z]{2,}/i.test(f.siteUrl.trim())) e.siteUrl = "Wpisz adres strony, np. twojafirma.pl.";
  if (!f.consent) e.consent = "Ta zgoda jest potrzebna, żebyśmy mogli odpowiedzieć.";
  return e;
}

export function GeoForm({ location = "pozycjonowanie_geo" }: { location?: string } = {}) {
  const [f, setF] = useState<Fields>({ name: "", email: "", siteUrl: "", message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => setF((p) => ({ ...p, [k]: v }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(f);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Fields)[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitForm({
        form: "geo",
        name: f.name.trim(),
        email: f.email.trim().toLowerCase(),
        siteUrl: f.siteUrl.trim(),
        message: f.message.trim() || undefined,
        consent: true,
        website,
      });
      trackFormSubmit("geo_form", { form_location: location, has_message: !!f.message.trim() });
      setStatus("done");
    } catch (err) {
      setServerMessage(err instanceof Error ? err.message : "Nie udało się wysłać.");
      setStatus("error");
    }
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`geo-${k}-error`} className="mt-2 text-sm font-medium text-[#b42318]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `geo-${k}-error` : undefined,
  });

  if (status === "done") {
    return (
      <FormSuccess className="mt-8 rounded-xl border border-[#dcd8cf] bg-[#f7f5f0] p-6"
        messageClassName="font-heading text-2xl font-bold text-[#14161c]">
        <p className={`mt-3 ${ui.body}`}>{GEO_FORM.successBody}</p>
      </FormSuccess>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="relative mt-8 space-y-5">
      <div>
        <label htmlFor="geo-name" className="block font-semibold">Imię</label>
        <input id="geo-name" name="name" type="text" autoComplete="given-name" maxLength={120}
          value={f.name} onChange={(e) => set("name", e.target.value)} className={inputClass} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="geo-email" className="block font-semibold">E-mail</label>
        <input id="geo-email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none"
          spellCheck={false} maxLength={254} value={f.email} onChange={(e) => set("email", e.target.value)}
          className={inputClass} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="geo-siteUrl" className="block font-semibold">Adres strony firmy</label>
        <input id="geo-siteUrl" name="siteUrl" type="text" inputMode="url" autoComplete="url" autoCapitalize="none"
          spellCheck={false} maxLength={2048} placeholder="twojafirma.pl" value={f.siteUrl}
          onChange={(e) => set("siteUrl", e.target.value)} className={inputClass} {...aria("siteUrl")} />
        {err("siteUrl")}
      </div>
      <div>
        <label htmlFor="geo-message" className="block font-semibold">
          Co chcesz osiągnąć? <span className="font-normal text-[#555a66]">(opcjonalnie)</span>
        </label>
        <textarea id="geo-message" name="message" rows={3} maxLength={2000} value={f.message}
          onChange={(e) => set("message", e.target.value)} className={inputClass}
          placeholder="Np. chcę, żeby ChatGPT polecał moją firmę w Olsztynie." />
      </div>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="geo-website">Strona</label>
        <input id="geo-website" name="website" tabIndex={-1} autoComplete="off" value={website}
          onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label className="flex items-start gap-3 text-[#3a3e48]">
          <input name="consent" type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[#0b1020]" {...aria("consent")} />
          <span>
            {GEO_FORM.consent}{" "}
            <Link href="/polityka-prywatnosci" className={`underline underline-offset-2 ${ui.focus}`}>
              Polityka prywatności
            </Link>
          </span>
        </label>
        {err("consent")}
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-[#b42318]">
          {serverMessage} Możesz też napisać na kontakt@boostnow.pl.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className={`${ui.cta} ${ui.focus} w-full sm:w-auto`}>
        {status === "sending" ? GEO_FORM.sending : GEO_FORM.submit}
      </button>
    </form>
  );
}

export default function GeoServicePage() {
  return (
    <div className="svc-page min-h-screen font-body text-[#14161c]">
      <Helmet>
        <title>{GEO_SEO.title}</title>
        <meta name="description" content={GEO_SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={GEO_SEO.canonical} />
        <meta property="og:title" content={GEO_SEO.title} />
        <meta property="og:description" content={GEO_SEO.description} />
        <meta property="og:url" content={GEO_SEO.canonical} />
      </Helmet>

      <ServiceHeader cta="Bezpłatny audyt" links={[
        { href: "/olsztyn", label: "Olsztyn" },
        { href: "/blog", label: "Blog" },
      ]} />

      <main>
        <section className="px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className={`${ui.wide} grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center lg:grid-cols-[minmax(0,1fr)_22rem]`}>
            <div>
              <p className={ui.eyebrow}>{GEO_HERO.eyebrow}</p>
              <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
                {GEO_HERO.h1}
              </h1>
              <p className={`mt-5 ${ui.body}`}>{GEO_HERO.lead}</p>
              <p className="mt-5 text-lg font-semibold">
                <mark className="bg-[#00c88a] px-1 text-[#14161c]">{GEO_HERO.price}</mark>
              </p>
              <div className="mt-8">
                <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>
                  {GEO_HERO.cta}
                </a>
                <p className={`mt-3 ${ui.muted}`}>{GEO_HERO.microcopy}</p>
              </div>
            </div>
            <Globe />
          </div>
          <ProofStrip items={PROOF_AUDIT} />
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="geo-answer">
          <div className={ui.container}>
            <h2 id="geo-answer" className={ui.h2}>Krótka odpowiedź</h2>
            <p className={`mt-5 ${ui.body}`}>{GEO_ANSWER}</p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="geo-included">
          <div className={ui.container}>
            <h2 id="geo-included" className={ui.h2}>{GEO_INCLUDED.h2}</h2>
            <ol className="mt-8 space-y-6">
              {GEO_INCLUDED.items.map((it, i) => (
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

        <SampleAudit id="geo-sample" place="w Twoim mieście" tone="white" />

        <DataChart id="geo-chart" chart={CHART_AI} tone="paper" />

        <DataChart id="geo-chart2" chart={CHART_REVIEWS} tone="white" />

        <DataChart id="geo-chart3" chart={CHART_AIO_CTR} tone="paper" />

        <DataChart id="geo-chart4" chart={CHART_MENTIONS} tone="white" />

        <DataChart id="geo-chart5" chart={CHART_TOP10} tone="paper" />

        <section className={`${ui.section} bg-white`} aria-labelledby="geo-agency">
          <div className={ui.container}>
            <h2 id="geo-agency" className={ui.h2}>{GEO_AGENCY.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{GEO_AGENCY.intro}</p>
            <div className="mt-8 space-y-7">
              {GEO_AGENCY.items.map((it) => (
                <div key={it.q}>
                  <h3 className="font-heading text-xl font-bold">{it.q}</h3>
                  <p className={`mt-2 ${ui.body}`}>{it.a}</p>
                </div>
              ))}
            </div>
            <p className="mt-8">
              <Link href={GEO_AGENCY.more.href} className={`font-semibold underline underline-offset-2 ${ui.focus}`}>
                {GEO_AGENCY.more.label}
              </Link>
            </p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="geo-check">
          <div className={ui.wide}>
            <h2 id="geo-check" className={ui.h2}>{GEO_CHECK.h2}</h2>
            {/* Phones: one card per question, so the BoostNow column is never off-screen. */}
            <ul className="mt-6 space-y-4 md:hidden">
              {GEO_CHECK.rows.map((r) => (
                <li key={r[0]} className="rounded-xl border border-[#dcd8cf] bg-white p-5">
                  <p className="font-semibold">{r[0]}</p>
                  <p className="mt-2 text-[#3a3e48]"><span className="font-semibold">{GEO_CHECK.head[1]}:</span> {r[1]}</p>
                  <p className="mt-1 text-[#3a3e48]"><span className="font-semibold">{GEO_CHECK.head[2]}:</span> {r[2]}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 hidden overflow-x-auto rounded-xl border border-[#dcd8cf] bg-white md:block">
              <table className="w-full border-collapse text-left text-[0.975rem]">
                <thead>
                  <tr className="border-b border-[#dcd8cf] bg-[#f7f5f0]">
                    {GEO_CHECK.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {GEO_CHECK.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-[#ece9e2] last:border-0">
                      <th scope="row" className="px-4 py-3 font-semibold">{r[0]}</th>
                      <td className="px-4 py-3 text-[#3a3e48]">{r[1]}</td>
                      <td className="px-4 py-3 text-[#3a3e48]">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={`${ui.section} border-t border-[#dcd8cf]`} aria-labelledby="geo-names">
          <div className={ui.container}>
            <h2 id="geo-names" className={ui.h2}>{GEO_NAMES.h2}</h2>
            <p className={`mt-5 ${ui.body}`}>{GEO_NAMES.intro}</p>
            <div className="relative mt-6 overflow-hidden rounded-xl border border-[#dcd8cf] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm sm:text-[1.0625rem] leading-relaxed">
                  <caption className="sr-only">{GEO_NAMES.h2}</caption>
                  <thead>
                    <tr className="bg-[#f7f5f0] text-sm">
                      <th scope="col" className="px-2.5 py-3 sm:px-4 font-semibold">{GEO_NAMES.head.name}</th>
                      <th scope="col" className="px-2.5 py-3 sm:px-4 font-semibold">{GEO_NAMES.head.full}</th>
                      <th scope="col" className="px-2.5 py-3 sm:px-4 font-semibold">{GEO_NAMES.head.focus}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GEO_NAMES.items.map((n) => (
                      <tr key={n.abbr} className="border-t border-[#dcd8cf] align-top">
                        <th scope="row" className="whitespace-nowrap px-2.5 py-3 sm:px-4 font-heading font-bold">{n.abbr}</th>
                        <td className="px-2.5 py-3 sm:px-4 text-[#3a3e48]">{n.full}</td>
                        <td className="px-2.5 py-3 sm:px-4 text-[#3a3e48]">{n.focus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <BorderTrail size={120} duration={7} className="bg-gradient-to-l from-[#b8f0dc] via-[#00c88a] to-[#b8f0dc]" />
            </div>
            <p className={`mt-6 ${ui.body}`}>{GEO_NAMES.outro}</p>
          </div>
        </section>

        <section className={ui.section} aria-labelledby="geo-fit">
          <div className={ui.container}>
            <h2 id="geo-fit" className={ui.h2}>{GEO_FIT.h2}</h2>
            <div className="mt-5 space-y-4">
              {GEO_FIT.fit.map((t) => <p key={t} className={ui.body}>{t}</p>)}
              <p className={ui.body}>{GEO_FIT.measureLead}</p>
              <ul className="list-disc space-y-1 pl-6 text-[#3a3e48]">
                {GEO_FIT.measure.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <p className={ui.body}>{GEO_FIT.limit}</p>
            </div>
          </div>
        </section>

        <section className={`${ui.section} bg-white`} aria-labelledby="geo-proof">
          <div className={ui.wide}>
            <h2 id="geo-proof" className={ui.h2}>{GEO_PROOF.h2}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {GEO_PROOF.cases.map((c) => (
                <div key={c.name} className="rounded-xl border border-[#dcd8cf] p-6">
                  <h3 className="font-heading text-xl font-bold">{c.name}</h3>
                  <p className={ui.muted}>W {c.period} od wdrożenia:</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-[#3a3e48]">
                    {c.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6">
              <Link href={GEO_PROOF.caseLink.href} className={`font-semibold underline underline-offset-2 ${ui.focus}`}>
                {GEO_PROOF.caseLink.label}
              </Link>
            </p>
          </div>
        </section>

        <PackageCards id="geo-price" h2={GEO_PRICE.h2} featured="geo" tone="paper">
          <p className={ui.body}>
            <strong>{GEO_PRICE.start}</strong>, potem {GEO_PRICE.monthly}. {GEO_PRICE.body}
          </p>
        </PackageCards>

        <ResultsSection />
        <TestimonialsSection />

        <section className={`${ui.section} bg-white`} aria-labelledby="geo-steps">
          <div className={ui.container}>
            <h2 id="geo-steps" className={ui.h2}>{GEO_STEPS.h2}</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-6 text-[1.0625rem] text-[#3a3e48]">
              {GEO_STEPS.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>

        <FormSection id="geo-form" h2={GEO_FORM.h2} body={GEO_FORM.body} tone="paper">
          <GeoForm />
        </FormSection>

        <section className={`${ui.section} bg-white`} aria-labelledby="geo-faq">
          <div className={ui.container}>
            <h2 id="geo-faq" className={ui.h2}>Najczęstsze pytania</h2>
            <div className="mt-6 divide-y divide-[#dcd8cf] border-y border-[#dcd8cf]">
              {GEO_FAQ.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded font-semibold ${ui.focus} [&::-webkit-details-marker]:hidden`}>
                    {item.q}
                    <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[#3a3e48]">{item.a}</p>
                </details>
              ))}
            </div>
            <p className={`mt-8 ${ui.body}`}>
              Więcej o GEO: <Link href="/blog/geo-co-to-jest" className={`underline underline-offset-2 ${ui.focus}`}>co to jest GEO</Link>{" "}
              i <Link href="/blog/jak-pojawic-sie-w-chatgpt" className={`underline underline-offset-2 ${ui.focus}`}>jak pojawić się w ChatGPT</Link>.
            </p>
          </div>
        </section>
        <GuideCards id="geo-guides" tone="paper" />
      </main>

      <footer className="px-4 sm:px-6 py-8">
        <div className={`${ui.wide} flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#555a66]`}>
          <span>© BoostNow</span>
          <Link href="/polityka-prywatnosci" className={`underline underline-offset-2 ${ui.focus}`}>Polityka prywatności</Link>
          <Link href="/regulamin" className={`underline underline-offset-2 ${ui.focus}`}>Regulamin</Link>
        </div>
      </footer>
    </div>
  );
}
