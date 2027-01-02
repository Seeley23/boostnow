/**
 * SSR entry used only at build time by scripts/prerender-site.ts to put the
 * text of React-only pages (no CMS data) into static HTML for crawlers.
 * Built with: vite build --ssr src/prerender-entry.tsx --outDir ../dist/ssr
 */
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Router } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import { trpc } from "@/lib/trpc";
import AIOPage from "./pages/AIOPage";
import Glossary from "./pages/Glossary";
import AuthorPage from "./pages/AuthorPage";
import CalculatorPage from "./pages/CalculatorPage";
import Regulamin from "./pages/Regulamin";
import PolitykaPrywatnosci from "./pages/PolitykaPrywatnosci";
import PolitykaCookies from "./pages/PolitykaCookies";
import AiCommerceAuditPage from "./pages/AiCommerceAuditPage";
import GeoServicePage from "./pages/GeoServicePage";
import OlsztynPage from "./pages/OlsztynPage";
import DobreMiastoPage from "./pages/DobreMiastoPage";
import StronyOlsztynPage from "./pages/StronyOlsztynPage";
import StronyDobreMiastoPage from "./pages/StronyDobreMiastoPage";
import PozycjonowanieAiOlsztynPage from "./pages/PozycjonowanieAiOlsztynPage";
import WizytowkaGooglePage from "./pages/WizytowkaGooglePage";
import PozycjonowanieSklepowPage from "./pages/PozycjonowanieSklepowPage";
import AudytSeoPage from "./pages/AudytSeoPage";
import TworzenieStronPage from "./pages/TworzenieStronPage";
import PozycjonowanieStronPage from "./pages/PozycjonowanieStronPage";
import AgencjaSeoBarczewoPage from "./pages/AgencjaSeoBarczewoPage";
import Home from "./pages/Home";

const PAGES: Record<string, ComponentType> = {
  "/": Home,
  "/aio": AIOPage,
  "/glossary": Glossary,
  "/mateusz-nowotka": AuthorPage,
  "/calculator": CalculatorPage,
  "/regulamin": Regulamin,
  "/polityka-prywatnosci": PolitykaPrywatnosci,
  "/polityka-cookies": PolitykaCookies,
  "/audyt-ai-dla-sklepu": AiCommerceAuditPage,
  "/pozycjonowanie-geo": GeoServicePage,
  "/olsztyn": OlsztynPage,
  "/dobre-miasto": DobreMiastoPage,
  "/strony-internetowe-olsztyn": StronyOlsztynPage,
  "/strony-internetowe-dobre-miasto": StronyDobreMiastoPage,
  "/pozycjonowanie-w-ai-olsztyn": PozycjonowanieAiOlsztynPage,
  "/wizytowka-google": WizytowkaGooglePage,
  "/pozycjonowanie-sklepow-internetowych": PozycjonowanieSklepowPage,
  "/audyt-seo": AudytSeoPage,
  "/tworzenie-stron-internetowych": TworzenieStronPage,
  "/pozycjonowanie-stron": PozycjonowanieStronPage,
  "/agencja-seo-barczewo": AgencjaSeoBarczewoPage,
};

// Pages that render their own Navigation and Footer. Their static HTML is the
// real page, so the prerender wrapper must not add the simplified header/footer
// (otherwise visitors see a text-only page that React then swaps out).
export const FULL_PAGES = new Set([
  "/", "/aio", "/mateusz-nowotka", "/calculator",
  "/audyt-ai-dla-sklepu", "/pozycjonowanie-geo", "/olsztyn", "/dobre-miasto", "/strony-internetowe-olsztyn", "/strony-internetowe-dobre-miasto", "/pozycjonowanie-w-ai-olsztyn", "/wizytowka-google", "/pozycjonowanie-sklepow-internetowych", "/audyt-seo", "/tworzenie-stron-internetowych", "/pozycjonowanie-stron", "/agencja-seo-barczewo",
]);

export function render(route: string): string | null {
  const Page = PAGES[route];
  if (!Page) return null;
  // Forms on these pages need the tRPC context; static rendering never sends
  // a request, so the client is only there to satisfy the hooks.
  const queryClient = new QueryClient();
  const trpcClient = trpc.createClient({
    links: [httpBatchLink({ url: "/api/trpc", transformer: superjson })],
  });
  return renderToStaticMarkup(
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <HelmetProvider context={{}}>
          <Router ssrPath={route}>
            <Page />
          </Router>
        </HelmetProvider>
      </QueryClientProvider>
    </trpc.Provider>
  );
}
