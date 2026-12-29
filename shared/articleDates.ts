/**
 * Daty wpisu blogowego: jedno źródło dla widocznej daty, JSON-LD i meta article:*.
 *
 * - datePublished: prawdziwy moment utworzenia wpisu (Airtable createdTime, zapisany przez
 *   scripts/sync-airtable.cjs w polu `datePublished`). Gdy go brak, dzień z Article.datePublished
 *   w Schema JSON.
 * - dateModified: dzień ostatniej aktualizacji (`date` w articles.json).
 *
 * Airtable nie podaje godziny ostatniej edycji, więc dla samego dnia godzina to 00:00:00
 * w strefie Europe/Warsaw. Nie zgadujemy godziny, której nie znamy.
 */

const TZ = "Europe/Warsaw";
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const MONTHS_GEN = [
  "stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca",
  "lipca", "sierpnia", "września", "października", "listopada", "grudnia",
];

/** Offset strefy Europe/Warsaw (+01:00 / +02:00) dla podanej chwili. */
function warsawOffset(at: Date): string {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "longOffset" })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName")?.value; // "GMT+2" lub "GMT+01:00"
  const m = /GMT([+-])(\d{1,2})(?::?(\d{2}))?/.exec(part || "");
  if (!m) return "+01:00";
  return `${m[1]}${m[2].padStart(2, "0")}:${m[3] || "00"}`;
}

/** Dowolny ISO (z strefą lub bez) albo sam dzień → "YYYY-MM-DDTHH:MM:SS+01:00|+02:00" w czasie polskim. */
export function toWarsawIso(value: string): string {
  if (DAY_RE.test(value)) {
    // północ polskiego czasu w tym dniu; offset liczymy dla południa, by ominąć przełączenie czasu
    const off = warsawOffset(new Date(`${value}T12:00:00Z`));
    return `${value}T00:00:00${off}`;
  }
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  const f = new Intl.DateTimeFormat("sv-SE", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(d); // "2026-06-02 21:26:06"
  return `${f.replace(" ", "T")}${warsawOffset(d)}`;
}

/** "2026-06-02" lub pełny ISO → "2 czerwca 2026". */
export function formatPolishDate(value: string): string {
  const day = toWarsawIso(value).slice(0, 10);
  const [y, m, d] = day.split("-").map(Number);
  return `${d} ${MONTHS_GEN[m - 1]} ${y}`;
}

export interface ArticleDates {
  publishedIso: string;
  modifiedIso: string;
  publishedLabel: string;
  modifiedLabel: string;
  /** Czy obie daty wypadają tego samego dnia (wtedy pokazujemy jedną). */
  sameDay: boolean;
}

function schemaDay(schemaJson: any, key: string): string | undefined {
  const nodes: any[] = !schemaJson ? [] : Array.isArray(schemaJson)
    ? schemaJson.flatMap((s: any) => (s && s["@graph"]) || [s])
    : schemaJson["@graph"] || [schemaJson];
  const hit = nodes.find((s) => s && typeof s[key] === "string" && /^\d{4}-\d{2}-\d{2}/.test(s[key]));
  return hit ? hit[key] : undefined;
}

export function resolveArticleDates(a: { date?: string; datePublished?: string; schemaJson?: any }): ArticleDates | null {
  const modifiedRaw = a.date || schemaDay(a.schemaJson, "dateModified");
  const publishedRaw = a.datePublished || schemaDay(a.schemaJson, "datePublished") || modifiedRaw;
  if (!modifiedRaw || !publishedRaw) return null;
  let publishedIso = toWarsawIso(publishedRaw);
  let modifiedIso = toWarsawIso(modifiedRaw);
  // Data modyfikacji nie może być wcześniejsza niż publikacji.
  if (modifiedIso < publishedIso) modifiedIso = publishedIso;
  return {
    publishedIso,
    modifiedIso,
    publishedLabel: formatPolishDate(publishedIso),
    modifiedLabel: formatPolishDate(modifiedIso),
    sameDay: publishedIso.slice(0, 10) === modifiedIso.slice(0, 10),
  };
}

/** Tekst pod tytułem: "Opublikowano: 2 czerwca 2026 · Zaktualizowano: 28 grudnia 2026". */
export function dateLine(d: ArticleDates): string {
  return d.sameDay
    ? `Opublikowano: ${d.publishedLabel}`
    : `Opublikowano: ${d.publishedLabel} · Zaktualizowano: ${d.modifiedLabel}`;
}
