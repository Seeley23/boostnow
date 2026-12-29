#!/usr/bin/env node
/**
 * Badania 1 i 9: dostęp robotów AI i dane produktu w sklepach.
 * Użycie: node scripts/research/ai-bots-audit.mjs domeny.txt wynik.csv
 * (domeny.txt: jedna domena na linię). Zapytania sekwencyjne, 1 na domenę naraz,
 * przerwa 1 s, jawny User-Agent z adresem kontaktowym. Metodę opisuje
 * .seoagent/research/badania-wlasne/preregistracja-1-9-5.md.
 */
import { readFileSync, writeFileSync } from "node:fs";

const BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended"];
const CONTACT = "Badanie BoostNow, kontakt@boostnow.pl";
const BASE_UA = `Mozilla/5.0 (compatible; BoostNowResearch/1.0; +https://boostnow.pl; ${CONTACT})`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, ua) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": ua }, redirect: "follow", signal: AbortSignal.timeout(15000) });
    return { status: res.status, text: await res.text() };
  } catch (e) {
    return { status: 0, text: "", error: String(e.cause?.code || e.message) };
  }
}

/** Czy robots.txt blokuje całą witrynę (Disallow: /) dla danego bota? Prosty parser grup User-agent. */
export function robotsBlocks(robots, bot) {
  const groups = [];
  let cur = null;
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) { if (!line) cur = null; continue; }
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === "user-agent") {
      if (!cur || cur.rules.length) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(v.toLowerCase());
    } else if (cur && (k === "disallow" || k === "allow")) cur.rules.push([k, v]);
  }
  const pick = groups.find((g) => g.agents.includes(bot.toLowerCase())) || groups.find((g) => g.agents.includes("*"));
  if (!pick) return false;
  return pick.rules.some(([k, v]) => k === "disallow" && v === "/") && !pick.rules.some(([k, v]) => k === "allow" && v === "/");
}

/** Dane produktu (badanie 9): JSON-LD Product/Offer w HTML bez JavaScript. */
export function productSignals(html) {
  const blocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const flat = [];
  const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === "object") { flat.push(n); Object.values(n).forEach(walk); } };
  for (const b of blocks) { try { walk(JSON.parse(b)); } catch { /* niepoprawny JSON-LD */ } }
  const has = (t) => flat.some((n) => [].concat(n["@type"] || []).includes(t));
  const key = (k) => flat.some((n) => n[k] !== undefined && n[k] !== "");
  return {
    product: has("Product"), offer: has("Offer"), price: key("price"), availability: key("availability"),
    gtin: ["gtin", "gtin8", "gtin12", "gtin13", "gtin14"].some(key), rating: has("AggregateRating"),
  };
}

async function main() {
  const [inFile, outFile] = process.argv.slice(2);
  if (!inFile || !outFile) throw new Error("Użycie: ai-bots-audit.mjs domeny.txt wynik.csv");
  const domains = readFileSync(inFile, "utf8").split(/\r?\n/).map((d) => d.trim()).filter(Boolean);
  const head = ["domena", "robots_status", ...BOTS.map((b) => `robots_blokuje_${b}`), ...BOTS.map((b) => `http_${b}`), "http_przegladarka"];
  const rows = [head.join(",")];
  for (const d of domains) {
    const base = `https://${d}`;
    const robots = await get(`${base}/robots.txt`, BASE_UA);
    const r = [d, robots.status];
    for (const b of BOTS) r.push(robots.status === 200 ? robotsBlocks(robots.text, b) : "");
    for (const b of BOTS) {
      await sleep(1000);
      const res = await get(base + "/", `Mozilla/5.0 (compatible; ${b}/1.0; +https://boostnow.pl; ${CONTACT})`);
      r.push(res.status || res.error);
    }
    await sleep(1000);
    r.push((await get(base + "/", BASE_UA)).status);
    rows.push(r.join(","));
    console.error(`${d}: ${r.slice(1).join(" ")}`);
  }
  writeFileSync(outFile, rows.join("\n") + "\n");
}

if (import.meta.url === `file://${process.argv[1]}`) main();
