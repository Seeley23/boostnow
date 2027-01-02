/**
 * Shared blocks for the BoostNow service pages: header with CTA, hero proof
 * strip, data chart with source, sample audit with industry picker, package
 * cards, guide cards and a form section with a side panel. Copy lives in
 * shared/serviceBlocks.ts. All blocks render the same HTML on the server and in
 * the browser (no window access), so the static prerender stays valid.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Link } from "wouter";
import { ui } from "@/components/audit/auditUi";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GEO_FORM_ID } from "@shared/geoService";
import { CountUp } from "./OfferMotion";
import {
  CONTACT_EMAIL,
  FORM_ASIDE,
  GUIDES,
  GUIDES_H2,
  PACKS,
  PACKS_H2,
  PACKS_LEAD,
  SAMPLES,
  SAMPLE_INTRO,
  type BenefitsBlock,
  type ChartData,
  type CtaBandCopy,
  type Guide,
  type PainBlock,
  type Pack,
  type ProofItem,
} from "@shared/serviceBlocks";

const linkCls = `underline underline-offset-2 ${ui.focus}`;
const fmt = (n: number, unit = "%") => String(n).replace(".", ",") + unit;

export function ServiceHeader({ links, cta }: { links: { href: string; label: string }[]; cta: string }) {
  return (
    <header className="px-4 sm:px-6 pt-5">
      <div className={`${ui.wide} flex flex-wrap items-center justify-between gap-x-4 gap-y-3`}>
        <Link href="/" className={`inline-flex rounded ${ui.focus}`} aria-label="BoostNow, strona główna">
          <img
            src="/images/logo-dark.svg"
            alt="BoostNow"
            width="288"
            height="72"
            className="h-12 w-auto sm:h-14 lg:h-16 dark:hidden"
          />
          <img
            src="/images/logo.svg"
            alt="BoostNow"
            width="288"
            height="72"
            className="hidden h-12 w-auto sm:h-14 lg:h-16 dark:block"
          />
        </Link>
        {links.length > 0 && (
          <nav aria-label="Nawigacja" className="order-3 flex w-full gap-4 overflow-x-auto text-sm font-semibold sm:order-none sm:w-auto">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`shrink-0 ${linkCls}`}>{l.label}</Link>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href={`#${GEO_FORM_ID}`} className={`inline-flex min-h-10 items-center rounded-lg bg-[#0b1020] px-4 py-2 text-sm font-semibold text-[#00c88a] hover:bg-[#1c2340] ${ui.focus}`}>
            {cta}
          </a>
        </div>
      </div>
    </header>
  );
}

export function ProofStrip({ items, countUp = false }: { items: ProofItem[]; countUp?: boolean }) {
  return (
    <div className={`${ui.wide} mt-10`}>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#dcd8cf] bg-[#dcd8cf] md:grid-cols-4">
        {items.map((it) => (
          <div key={it.value + it.label} className="bg-white px-4 py-4 sm:px-5">
            <dt className="font-heading text-xl font-bold leading-tight sm:text-2xl">{countUp ? <CountUp value={it.value} /> : it.value}</dt>
            <dd className="mt-1 text-sm leading-snug text-[#555a66]">{it.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function PainSection({ id, pain, tone = "paper" }: { id: string; pain: PainBlock; tone?: "white" | "paper" }) {
  return (
    <section className={`${ui.section} ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={ui.container}>
        <h2 id={id} className={ui.h2}>{pain.h2}</h2>
        <p className={`mt-5 ${ui.body}`}>{pain.intro}</p>
        <ul className="mt-8 space-y-6">
          {pain.items.map((it) => (
            <li key={it.title} className="border-l-4 border-[#14161c] pl-4">
              <h3 className="font-heading text-xl font-bold">{it.title}</h3>
              <p className={`mt-1 ${ui.body}`}>{it.body}</p>
            </li>
          ))}
        </ul>
        {pain.note && <p className="mt-6 text-sm text-[#555a66]">{pain.note}</p>}
        {pain.more && (
          <p className="mt-4"><Link href={pain.more.href} className={`font-semibold ${linkCls}`}>{pain.more.label}</Link></p>
        )}
        <p className="mt-8 text-lg font-semibold">{pain.bridge}</p>
      </div>
    </section>
  );
}

export function BenefitsSection({ id, benefits, tone = "white" }: { id: string; benefits: BenefitsBlock; tone?: "white" | "paper" }) {
  return (
    <section className={`${ui.section} ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={ui.wide}>
        <h2 id={id} className={ui.h2}>{benefits.h2}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {benefits.items.map((it) => (
            <li key={it.title} className="rounded-xl border border-[#dcd8cf] bg-[#f7f5f0] p-5">
              <h3 className="font-heading text-lg font-bold"><span aria-hidden="true" className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#00c88a] align-[-2px] text-black"><Check className="h-3 w-3" strokeWidth={3} /></span>{it.title}</h3>
              <p className={`mt-2 ${ui.body}`}>{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CtaBand({ copy }: { copy: CtaBandCopy }) {
  return (
    <section className="px-4 sm:px-6 py-12 sm:py-14" aria-label={copy.h2}>
      <div className={`${ui.wide} rounded-2xl bg-[#0b1020] px-6 py-8 text-[#f7f5f0] sm:px-10 sm:py-10`}>
        <p className="font-heading text-2xl font-bold leading-tight sm:text-3xl">{copy.h2}</p>
        <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-[#d9dce3]">{copy.body}</p>
        <a href={`#${GEO_FORM_ID}`} className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#00c88a] px-7 py-3.5 text-base font-semibold text-[#0b1020] hover:bg-[#d8ff7d] ${ui.focus}`}>
          {copy.cta}
        </a>
      </div>
    </section>
  );
}

/**
 * Bar that grows from 0 to its value when scrolled into view. The server and
 * the first client render show the final width (prerender and no-JS stay
 * correct); the animation only arms after mount, and never with
 * prefers-reduced-motion.
 */
function GrowBar({ pct, className }: { pct: number; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(pct);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: keep static
    setW(0);
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setW(pct);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [pct]);
  return <div ref={ref} className={`${className} transition-[width] duration-1000 ease-out`} style={{ width: `${w}%` }} />;
}

export function DataChart({ chart, id, tone = "white" }: { chart: ChartData; id: string; tone?: "white" | "paper" }) {
  const max = chart.max ?? 100;
  return (
    <section className={`${ui.section} ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={ui.container}>
        <h2 id={id} className={ui.h2}>{chart.h2}</h2>
        <p className={`mt-5 ${ui.body}`}>{chart.intro}</p>
        <figure className="mt-8 rounded-xl border border-[#dcd8cf] bg-[#f7f5f0] p-5 sm:p-6">
          {chart.beforeLabel && (
            <p className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#555a66]">
              <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded-sm bg-[#b7b9c2]" />{chart.beforeLabel}</span>
              <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded-sm bg-[#0b1020]" />{chart.nowLabel}</span>
            </p>
          )}
          <ul className="space-y-6">
            {chart.rows.map((r) => (
              <li key={r.label}>
                <p className="font-semibold">{r.label}</p>
                {r.before !== undefined && (
                  <div className="mt-2 flex items-center gap-3">
                    <div aria-hidden="true" className="h-4 flex-1 rounded-sm bg-[#e8e5dd]">
                      <GrowBar className="h-4 rounded-sm bg-[#b7b9c2]" pct={(r.before / max) * 100} />
                    </div>
                    <span className="w-36 shrink-0 whitespace-nowrap text-right text-sm tabular-nums text-[#555a66]">{chart.beforeLabel}: {fmt(r.before, chart.unit)}</span>
                  </div>
                )}
                <div className="mt-2 flex items-center gap-3">
                  <div aria-hidden="true" className="h-4 flex-1 rounded-sm bg-[#e8e5dd]">
                    <GrowBar className="h-4 rounded-sm bg-[#0b1020]" pct={(r.now / max) * 100} />
                  </div>
                  <span className="w-36 shrink-0 whitespace-nowrap text-right font-semibold tabular-nums">{r.before !== undefined ? `${chart.nowLabel}: ` : ""}{fmt(r.now, chart.unit)}</span>
                </div>
              </li>
            ))}
          </ul>
          <figcaption className="mt-6 space-y-2 text-sm leading-relaxed text-[#555a66]">
            <p>{chart.source}</p>
            <p>{chart.caveat}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function SampleAudit({ id, onlyCity, place = "w Olsztynie", tone = "paper" }: { id: string; onlyCity?: boolean; place?: string; tone?: "white" | "paper" }) {
  const list = onlyCity ? SAMPLES.filter((s) => s.city) : SAMPLES;
  const [active, setActive] = useState(list[0].id);
  const sample = list.find((s) => s.id === active) ?? list[0];
  return (
    <section className={`${ui.section} ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={ui.container}>
        <h2 id={id} className={ui.h2}>{SAMPLE_INTRO.h2}</h2>
        <p className={`mt-5 ${ui.body}`}>{SAMPLE_INTRO.lead}</p>
        <div role="group" aria-label="Wybierz branżę" className="mt-6 flex flex-wrap gap-2">
          {list.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === sample.id}
              onClick={() => setActive(s.id)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${ui.focus} ${
                s.id === sample.id ? "border-[#0b1020] bg-[#0b1020] text-[#00c88a]" : "border-[#bdb8ad] bg-white text-[#14161c] hover:border-[#0b1020]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="mt-6 overflow-hidden rounded-xl border border-[#dcd8cf] bg-white">
          <p className="border-b border-[#dcd8cf] bg-[#f7f5f0] px-5 py-3 text-sm font-semibold text-[#555a66]">
            Przykładowe pytania, nie dane klienta · {sample.label}
          </p>
          <div className="grid gap-0 md:grid-cols-2">
            <div className="p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#555a66]">{SAMPLE_INTRO.columns[0]}</p>
              <ol aria-live="polite" className="mt-3 list-decimal space-y-2 pl-5">
                {sample.questions.map((q) => <li key={q}>„{q.replace("w Olsztynie", place)}”</li>)}
              </ol>
            </div>
            <div className="border-t border-[#dcd8cf] p-5 md:border-l md:border-t-0">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#555a66]">{SAMPLE_INTRO.columns[1]}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#3a3e48]">
                {SAMPLE_INTRO.check.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <p className={`mt-5 ${ui.body}`}>{SAMPLE_INTRO.outcome}</p>
        <p className={`mt-2 ${ui.muted}`}>{SAMPLE_INTRO.note}</p>
        <div className="mt-6">
          <a href={`#${GEO_FORM_ID}`} className={`${ui.cta} ${ui.focus}`}>Zamów bezpłatny audyt</a>
        </div>
      </div>
    </section>
  );
}

function PackCard({ p, featured }: { p: Pack; featured: boolean }) {
  return (
    <li className={`flex flex-col rounded-xl p-6 ${featured ? "border-2 border-[#0b1020] bg-white shadow-sm" : "border border-[#dcd8cf] bg-white"}`}>
      <h3 className="font-heading text-xl font-bold">{p.name}</h3>
      <p className="mt-3 font-heading text-3xl font-bold">
        <mark className="bg-[#00c88a] px-1 text-[#14161c]">{p.price}</mark>
      </p>
      <p className={`mt-1 ${ui.muted}`}>{p.priceNote}</p>
      <p className="mt-4 text-[#3a3e48]">{p.body}</p>
      <ul className="mt-4 flex-1 list-disc space-y-1 pl-5 text-[#3a3e48]">
        {p.bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
      <a href={`#${GEO_FORM_ID}`} className={`mt-6 ${featured ? ui.cta : ui.ctaSecondary} ${ui.focus}`}>{p.cta}</a>
    </li>
  );
}

export function PackageCards({ id, featured, h2 = PACKS_H2, children, tone = "white", lead, only }: { id: string; featured: Pack["id"]; h2?: string; children?: ReactNode; tone?: "white" | "paper"; lead?: string; only?: Pack["id"][] }) {
  const packs = only ? PACKS.filter((p) => only.includes(p.id)) : PACKS;
  return (
    <section className={`${ui.section} ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={ui.wide}>
        <h2 id={id} className={ui.h2}>{h2}</h2>
        <p className={`mt-5 max-w-3xl ${ui.body}`}>{lead ?? PACKS_LEAD}</p>
        <ul className={packs.length === 1 ? "mt-8 max-w-md" : "mt-8 grid gap-5 lg:grid-cols-3"}>
          {packs.map((p) => <PackCard key={p.id} p={p} featured={p.id === featured} />)}
        </ul>
        {children && <div className="mt-8 max-w-3xl">{children}</div>}
      </div>
    </section>
  );
}

const MONTHS = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const dateFmt = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export function GuideCards({ id, guides = GUIDES, tone = "paper" }: { id: string; guides?: Guide[]; tone?: "white" | "paper" }) {
  return (
    <section className={`${ui.section} ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={ui.wide}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id={id} className={ui.h2}>{GUIDES_H2}</h2>
          <Link href="/blog" className={`font-semibold ${linkCls}`}>Wszystkie artykuły →</Link>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {guides.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className={`group flex h-full flex-col rounded-xl border border-[#dcd8cf] bg-white p-5 transition-colors hover:border-[#0b1020] ${ui.focus}`}>
                <time dateTime={g.date} className="text-sm text-[#555a66]">{dateFmt(g.date)}</time>
                <span className="mt-2 flex-1 font-heading text-lg font-bold leading-snug group-hover:underline">{g.title}</span>
                <span aria-hidden="true" className="mt-4 text-sm font-semibold">Czytaj →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FormSection({
  id,
  h2,
  body,
  tone = "paper",
  children,
  aside = FORM_ASIDE,
}: {
  id: string;
  h2: string;
  body: string;
  tone?: "white" | "paper";
  children: ReactNode;
  aside?: { heading: string; points: string[] };
}) {
  return (
    <section id={GEO_FORM_ID} className={`${ui.section} scroll-mt-4 ${tone === "white" ? "bg-white" : ""}`} aria-labelledby={id}>
      <div className={`${ui.wide} grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14`}>
        <div>
          <h2 id={id} className={ui.h2}>{h2}</h2>
          <p className={`mt-4 ${ui.body}`}>{body}</p>
          <div className="mt-8 rounded-xl border border-[#dcd8cf] bg-white p-5">
            <p className="font-heading text-lg font-bold">{aside.heading}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-[#3a3e48]">
              {aside.points.map((p) => <li key={p}>{p}</li>)}
            </ol>
          </div>
          <p className={`mt-6 ${ui.body}`}>
            {FORM_ASIDE.contactLabel}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={`font-semibold ${linkCls}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div className="w-full max-w-xl">{children}</div>
      </div>
    </section>
  );
}
