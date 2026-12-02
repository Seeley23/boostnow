# Projekt: boostnow.pl

- **Domena:** https://boostnow.pl (wersja kanoniczna bez www; www i stare adresy przekierowują 301)
- **Typ strony:** agencja usługowa (SEO + GEO), blog ekspercki, strony ofertowe
- **Rynek i język:** Polska, polski
- **Stos:** React + Vite (SPA) z prerenderem statycznym, hosting Smarthost (Apache, `.htaccess`)
- **Treść bloga:** Airtable (baza appB0MrrpweuNvlQd, tabela tblVmE09QT6aSY0YN) → synchronizacja przy wdrożeniu (`scripts/sync-airtable.cjs`)
- **Wdrożenie:** scalenie PR do `main` → GitHub Actions (`sync-cms.yml`): synchronizacja, mapa strony, build, prerender, FTP
- **Drafty artykułów:** `drafts/*.md`, lint: `npm run lint:articles` (standard: skill artykul-ux)
- **Przekierowania:** `client/public/.htaccess` + `shared/blog-redirects.json` (pilnuje `server/blog-links.test.ts`)

## Strony, które sprzedają

| Strona | Rola |
|---|---|
| /pozycjonowanie-geo | oferta główna, formularz `#formularz` |
| /olsztyn | oferta lokalna (Olsztyn i okolice) |
| /audyt-ai-dla-sklepu | oferta dla sklepów |
| /blog/case-study-caruma | dowód (B2B) |

## Źródła danych

| Źródło | Dostęp | Do czego |
|---|---|---|
| Google Search Console | Composio, `sc-domain:boostnow.pl` | zapytania, strony, pozycje, inspekcja indeksu |
| Google (top 10) | Composio → Serply (`SERPLY_SEARCH_WEB`, country `pl`), klucz klienta, ~1 kredyt/zapytanie | nakładanie wyników, konkurenci |
| Strona na żywo | `curl` / Playwright | audyt techniczny, prerender, nagłówki, schema |
| Ahrefs | plan niewystarczający | nie używać |
| skillsmp.com, backend.composio.dev | zablokowane w sandboxie | nie obchodzić |
| developers.google.com | dostępne (od 2.12.2026) | weryfikacja źródeł Google |

## Punkt startowy pomiaru

- Plan grup fraz: `seo-cluster/cluster-plan.md` (85 fraz, 13 grup, 1.12.2026)
- Wyniki Google na żywo 1.12.2026: BoostNow w top 10 na 1 z 85 fraz (dane w Composio `/mnt/files/serp.json`)
