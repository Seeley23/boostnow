#!/usr/bin/env node
/**
 * Zgłasza nowe i zmienione adresy do IndexNow (Bing, Yandex, Seznam, Naver i inne).
 * Google nie obsługuje IndexNow, dla Google zostaje Search Console i sitemap.xml.
 *
 * Użycie:
 *   node scripts/indexnow.mjs --dry-run            # tylko pokaż, co zostałoby wysłane
 *   node scripts/indexnow.mjs                      # wyślij tylko zmienione i nowe adresy
 *   node scripts/indexnow.mjs --all                # wyślij całą sitemapę
 *   node scripts/indexnow.mjs --base <ref-git>     # porównaj z tym commitem (domyślnie HEAD)
 *
 * Co uznajemy za zmianę:
 *   1. wpis w client/src/data/blog/articles.json różni się od wersji z --base (nowy lub zmieniony),
 *   2. adres jest w sitemap.xml, a nie było go w sitemap.xml z --base.
 * Strony statyczne (np. /o-nas) zmienione tylko w kodzie wymagają --all albo --urls.
 * Gdy nie da się odczytać wersji z git, skrypt wysyła całą sitemapę.
 */
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'boostnow.pl';
const KEY = 'a8b2d656acd022ca51be9cb3c40330f8';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow';
const BATCH = 10000; // limit IndexNow na jedno żądanie
const SITEMAP = 'client/public/sitemap.xml';
const ARTICLES = 'client/src/data/blog/articles.json';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
const dryRun = flag('--dry-run');

function gitShow(ref, file) {
  try {
    return execFileSync('git', ['show', `${ref}:${file}`], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 });
  } catch {
    return null;
  }
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

function main() {
  const keyFile = path.join(ROOT, 'client/public', `${KEY}.txt`);
  if (!existsSync(keyFile) || readFileSync(keyFile, 'utf8').trim() !== KEY) {
    throw new Error(`Brak pliku klucza ${keyFile} albo jego treść różni się od klucza.`);
  }

  const sitemapNow = readFileSync(path.join(ROOT, SITEMAP), 'utf8');
  const all = locs(sitemapNow);
  let urls;
  let mode;

  const explicit = opt('--urls');
  if (explicit) {
    urls = explicit.split(',').map((u) => u.trim()).filter(Boolean);
    mode = 'lista z --urls';
  } else if (flag('--all')) {
    urls = all;
    mode = 'cała sitemapa (--all)';
  } else {
    const base = opt('--base') || 'HEAD';
    const oldSitemap = gitShow(base, SITEMAP);
    const oldArticles = gitShow(base, ARTICLES);
    if (oldSitemap === null || oldArticles === null) {
      urls = all;
      mode = `cała sitemapa (nie da się odczytać wersji z ${base})`;
    } else {
      const before = new Set(locs(oldSitemap));
      const oldBySlug = new Map(JSON.parse(oldArticles).map((a) => [a.slug, JSON.stringify(a)]));
      const changed = new Set(all.filter((u) => !before.has(u)));
      for (const a of JSON.parse(readFileSync(path.join(ROOT, ARTICLES), 'utf8'))) {
        if (oldBySlug.get(a.slug) !== JSON.stringify(a)) changed.add(`https://${HOST}/blog/${a.slug}`);
      }
      // tylko adresy, które są w sitemapie
      const inSitemap = new Set(all);
      urls = [...changed].filter((u) => inSitemap.has(u));
      mode = `tylko zmienione i nowe, względem ${base}`;
    }
  }

  urls = [...new Set(urls)];
  const bad = urls.filter((u) => new URL(u).host !== HOST);
  if (bad.length) throw new Error(`Adresy spoza ${HOST}: ${bad.join(', ')}`);

  console.log(`IndexNow: tryb = ${mode}; adresów = ${urls.length}; host = ${HOST}`);
  urls.slice(0, 200).forEach((u) => console.log(`  ${u}`));
  if (urls.length > 200) console.log(`  ... i ${urls.length - 200} kolejnych`);
  if (urls.length === 0) return console.log('Nic do wysłania.');

  if (dryRun) return console.log(`--dry-run: nic nie wysłano. Wysłałbym POST na ${ENDPOINT} z keyLocation ${KEY_LOCATION}`);
  return send(urls);
}

async function send(urls) {
  let failed = false;
  for (let i = 0; i < urls.length; i += BATCH) {
    const chunk = urls.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: chunk }),
    });
    // 200 i 202 = przyjęte. 422/403 = zły klucz lub adresy, 429 = za dużo żądań.
    console.log(`Paczka ${i / BATCH + 1}: HTTP ${res.status} (${chunk.length} adresów)`);
    if (res.status !== 200 && res.status !== 202) {
      failed = true;
      console.error(await res.text().catch(() => ''));
    }
  }
  if (failed) process.exitCode = 1;
}

Promise.resolve()
  .then(main)
  .catch((e) => {
    console.error(`IndexNow: ${e.message}`);
    process.exit(1);
  });
