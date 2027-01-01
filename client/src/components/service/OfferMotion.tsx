/**
 * Motion and measurement for the local offer pages (LocalOfferPage).
 *
 * - HeroBuild: decorative browser frame whose page "builds itself" on load.
 * - StepsTimeline: the "how to start" steps joined by a line that fills while
 *   the reader scrolls (CSS scroll-driven animation, see index.css).
 * - CountUp: counts the number in a short value up once, when it is on screen.
 * - useOfferTracking: GTM events for CTA clicks and for reaching key sections.
 *
 * Every effect is progressive enhancement: the server render and the first
 * client render show the final state, nothing waits for JS, and nothing moves
 * with prefers-reduced-motion (the CSS opts in, CountUp checks the preference).
 */
import { useEffect, useRef, type CSSProperties } from "react";
import { GEO_FORM_ID } from "@shared/geoService";
import { trackCTAClick, trackEvent } from "@/lib/analytics";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Hero mock built from a real local client (offer.example). The frame is decorative (aria-hidden); the caption is real text. */
export function HeroBuild({ example }: { example: { url: string; name: string; line: string; caption: string } }) {
  return (
    <figure className="mx-auto w-full max-w-sm lg:max-w-none">
      <div aria-hidden="true" className="hero-build overflow-hidden rounded-xl border border-[#dcd8cf] bg-white shadow-[0_12px_32px_rgba(11,16,32,0.10)]">
        <div className="flex items-center gap-2 border-b border-[#eceef2] bg-[#f4f5f8] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9dce3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9dce3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9dce3]" />
          <span className="ml-2 flex-1 truncate rounded bg-white px-2 py-0.5 text-xs text-[#555a66]">{example.url}</span>
        </div>
        <div className="hb-load h-0.5 bg-[#c7ff4e]" />
        <div className="space-y-3 px-4 py-4 sm:py-5">
          <p className="hb-step font-heading text-base font-bold text-[#14161c]" style={{ "--i": 0 } as CSSProperties}>{example.name}</p>
          <p className="hb-step text-sm leading-snug text-[#3a3e48]" style={{ "--i": 1 } as CSSProperties}>{example.line}</p>
          <p className="hb-step flex gap-2" style={{ "--i": 2 } as CSSProperties}>
            <span className="rounded-lg bg-[#0b1020] px-4 py-2 text-sm font-semibold text-[#c7ff4e]">Zadzwoń</span>
            <span className="rounded-lg border border-[#d9dce3] px-4 py-2 text-sm font-semibold text-[#3a3e48]">Dojazd</span>
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-snug text-[#555a66]">{example.caption}</figcaption>
    </figure>
  );
}

export function StepsTimeline({ steps, endNote }: { steps: string[]; endNote?: string }) {
  return (
    <>
      <ol className="steps-tl mt-8 text-[1.0625rem] text-[#3a3e48]">
        {steps.map((s, i) => (
          <li key={s} className="steps-tl-item relative pb-7 pl-12 last:pb-0">
            <span className="steps-tl-dot absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#14161c] text-sm font-bold text-[#c7ff4e]">{i + 1}</span>
            <span className="block pt-0.5">{s}</span>
          </li>
        ))}
      </ol>
      {endNote && (
        <p className="mt-6 text-lg font-semibold">
          <mark className="bg-[#c7ff4e] px-1 text-[#14161c]">{endNote}</mark>
        </p>
      )}
    </>
  );
}

/**
 * Animates the first number in `value` from 0 when it first scrolls into view,
 * e.g. "od 1000 zł". The final text is what the server renders and what screen
 * readers get (the animated copy is aria-hidden).
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/\d+/);
    if (!el || !m || Number(m[0]) === 0 || reducedMotion() || typeof IntersectionObserver === "undefined") return;
    const target = Number(m[0]);
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 900;
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const n = Math.round(target * (1 - Math.pow(1 - k, 3)));
        el.textContent = value.replace(m[0], String(n));
        if (k < 1) raf = requestAnimationFrame(tick);
        else el.textContent = value;
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = value; };
  }, [value]);
  return (
    <>
      <span ref={ref} aria-hidden="true">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}

const TRACKED_SECTIONS = ["dm-chart", "dm-price", "dm-steps", GEO_FORM_ID, "dm-faq"];

/**
 * Measurement for the offer pages. Events go to GTM (dataLayer):
 *  - cta_click: every link to the form, with its place (hero, header, sticky, section);
 *  - offer_section_view: first time a key section is at least 40% on screen.
 * The form submit is already tracked by the form itself (lead_form_submit, form_location = page id).
 * Also gives the main CTAs one short nudge when the price block is reached.
 */
export function useOfferTracking(pageId: string) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.getAttribute("href") !== `#${GEO_FORM_ID}`) return;
      const zone = a.closest("[data-cta-zone]")?.getAttribute("data-cta-zone") ?? (a.closest("header") ? "header" : "section");
      trackCTAClick(`${pageId}_${zone}`, a.textContent?.trim() ?? "", a.getAttribute("href") ?? undefined);
    };
    document.addEventListener("click", onClick);

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const id = en.target.id;
          io?.unobserve(en.target);
          trackEvent("offer_section_view", { page_id: pageId, section: id });
          if (id === "dm-price") {
            document.querySelectorAll('[data-cta-zone="sticky"] a, header a[href^="#"]').forEach((el) => el.classList.add("cta-nudge"));
          }
        }
      }, { threshold: 0.4 });
      TRACKED_SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) io!.observe(el); });
    }
    return () => { document.removeEventListener("click", onClick); io?.disconnect(); };
  }, [pageId]);
}
