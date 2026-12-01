import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CookieBanner from "./components/CookieBanner";
import ScrollDepthTracker from "./components/ScrollDepthTracker";
import OrganizationSchema from "./components/OrganizationSchema";
import Home from "./pages/Home";
import CalculatorPage from "./pages/CalculatorPage";
import BlogArticle from "./components/BlogArticle";
import BlogPage from "./pages/BlogPage";
import Regulamin from "./pages/Regulamin";
import PolitykaPrywatnosci from "./pages/PolitykaPrywatnosci";
import PolitykaCookies from "./pages/PolitykaCookies";
import AdminCRM from "./pages/AdminCRM";
import Glossary from "./pages/Glossary";
import BlogArticleKonwersja from "./pages/BlogArticleKonwersja";
import AIOPage from "./pages/AIOPage";
import DynamicPage from "./pages/DynamicPage";
import AuthorPage from "./pages/AuthorPage";
import AiCommerceAuditPage from "./pages/AiCommerceAuditPage";
import GeoServicePage from "./pages/GeoServicePage";
import OlsztynPage from "./pages/OlsztynPage";

function Router() {
  return (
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

      <Route path={"/:slug"} component={DynamicPage} />
      
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider defaultTheme="dark">
          <TooltipProvider>
            <OrganizationSchema />
            <Toaster />
            <Router />
            <CookieBanner />
            <ScrollDepthTracker />
          </TooltipProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
