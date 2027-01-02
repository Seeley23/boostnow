import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ScrollDepthTracker from "./components/ScrollDepthTracker";
import OrganizationSchema from "./components/OrganizationSchema";
import { lazy, Suspense } from "react";
// Baner cookies (pokazuje się po 1 s) i powiadomienia ciągną bibliotekę animacji: osobny plik.
const CookieBanner = lazy(() => import("./components/CookieBanner"));
const Toaster = lazy(() => import("@/components/ui/sonner").then(m => ({ default: m.Toaster })));
// Każda podstrona to osobny plik JS: przeglądarka pobiera tylko kod otwartej strony.
// Do czasu załadowania widać prerender (main.tsx), więc fallback może być pusty.
const Home = lazy(() => import("./pages/Home"));
const CalculatorPage = lazy(() => import("./pages/CalculatorPage"));
const BlogArticle = lazy(() => import("./components/BlogArticle"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const Regulamin = lazy(() => import("./pages/Regulamin"));
const PolitykaPrywatnosci = lazy(() => import("./pages/PolitykaPrywatnosci"));
const PolitykaCookies = lazy(() => import("./pages/PolitykaCookies"));
const AdminCRM = lazy(() => import("./pages/AdminCRM"));
const Glossary = lazy(() => import("./pages/Glossary"));
const BlogArticleKonwersja = lazy(() => import("./pages/BlogArticleKonwersja"));
const AIOPage = lazy(() => import("./pages/AIOPage"));
const DynamicPage = lazy(() => import("./pages/DynamicPage"));
const AuthorPage = lazy(() => import("./pages/AuthorPage"));
const AiCommerceAuditPage = lazy(() => import("./pages/AiCommerceAuditPage"));
const GeoServicePage = lazy(() => import("./pages/GeoServicePage"));
const OlsztynPage = lazy(() => import("./pages/OlsztynPage"));
const DobreMiastoPage = lazy(() => import("./pages/DobreMiastoPage"));
const StronyOlsztynPage = lazy(() => import("./pages/StronyOlsztynPage"));
const StronyDobreMiastoPage = lazy(() => import("./pages/StronyDobreMiastoPage"));
const PozycjonowanieAiOlsztynPage = lazy(() => import("./pages/PozycjonowanieAiOlsztynPage"));
const WizytowkaGooglePage = lazy(() => import("./pages/WizytowkaGooglePage"));
const PozycjonowanieSklepowPage = lazy(() => import("./pages/PozycjonowanieSklepowPage"));
const AudytSeoPage = lazy(() => import("./pages/AudytSeoPage"));
const TworzenieStronPage = lazy(() => import("./pages/TworzenieStronPage"));
const PozycjonowanieStronPage = lazy(() => import("./pages/PozycjonowanieStronPage"));
const AgencjaSeoBarczewoPage = lazy(() => import("./pages/AgencjaSeoBarczewoPage"));

function Router() {
  return (
    <Suspense fallback={null}>
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/calculator"} component={CalculatorPage} />
      <Route path={"/blog"} component={BlogPage} />
      <Route path={"/blog/:id"} component={BlogArticle} />
      <Route path={"/regulamin"} component={Regulamin} />
      <Route path={"/polityka-prywatnosci"} component={PolitykaPrywatnosci} />
      <Route path={"/polityka-cookies"} component={PolitykaCookies} />
      <Route path={"/admin/crm"} component={AdminCRM} />
      <Route path={"/glossary"} component={Glossary} />

      <Route path={"/blog/jak-zwiekszac-konwersje-ecommerce"} component={BlogArticleKonwersja} />
      <Route path={"/aio"} component={AIOPage} />
      <Route path={"/mateusz-nowotka"} component={AuthorPage} />
      {/* Must stay above /:slug, which would otherwise catch it. */}
      <Route path={"/audyt-ai-dla-sklepu"} component={AiCommerceAuditPage} />
      <Route path={"/pozycjonowanie-geo"} component={GeoServicePage} />
      <Route path={"/olsztyn"} component={OlsztynPage} />
      <Route path={"/dobre-miasto"} component={DobreMiastoPage} />
      <Route path={"/strony-internetowe-olsztyn"} component={StronyOlsztynPage} />
      <Route path={"/strony-internetowe-dobre-miasto"} component={StronyDobreMiastoPage} />
      <Route path={"/pozycjonowanie-w-ai-olsztyn"} component={PozycjonowanieAiOlsztynPage} />
      <Route path={"/wizytowka-google"} component={WizytowkaGooglePage} />
      <Route path={"/pozycjonowanie-sklepow-internetowych"} component={PozycjonowanieSklepowPage} />
      <Route path={"/audyt-seo"} component={AudytSeoPage} />
      <Route path={"/tworzenie-stron-internetowych"} component={TworzenieStronPage} />
      <Route path={"/pozycjonowanie-stron"} component={PozycjonowanieStronPage} />
      <Route path={"/agencja-seo-barczewo"} component={AgencjaSeoBarczewoPage} />

      <Route path={"/:slug"} component={DynamicPage} />
      
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider defaultTheme="light" switchable>
          <TooltipProvider>
            <OrganizationSchema />
            <Suspense fallback={null}>
              <Toaster />
              <CookieBanner />
            </Suspense>
            <Router />
            <ScrollDepthTracker />
          </TooltipProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
