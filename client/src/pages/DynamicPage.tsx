import React, { useEffect, useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useRoute } from 'wouter';
import { motion, useInView } from "framer-motion";
import SectionRenderer from '../components/SectionRenderer';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import NotFound from './NotFound';
import LeadFirst from '../components/LeadFirst';
import websiteData from '../data/blog/website-cms.json';

const LIME = "#00c88a";
const NAVY = "#0b1020";
const MINT_INK = "var(--mint-ink)";

const LOCAL_SEO: Record<string, { title: string; description: string; city: string }> = {
  olsztyn: {
    title: "Agencja Marketingowa Olsztyn — SEO, GEO i Tworzenie Stron | BoostNow",
    description: "BoostNow w Olsztynie: SEO, GEO (AI Search), AEO i strony internetowe dla firm z Warmii. Widoczność w Google i ChatGPT. Darmowy audyt.",
    city: "Olsztyn"
  },
  barczewo: {
    title: "SEO i Marketing Internetowy Barczewo | BoostNow",
    description: "Pozycjonowanie i marketing dla firm z Barczewa. Lokalne SEO, strony www i widoczność w AI. BoostNow — agencja z regionu Olsztyna.",
    city: "Barczewo"
  },
  stawiguda: {
    title: "Agencja SEO Stawiguda — Pozycjonowanie Lokalne | BoostNow",
    description: "SEO i GEO dla firm ze Stawigudy. Budujemy widoczność w Google i AI Search. Strony, audyty i strategia marketingowa od BoostNow.",
    city: "Stawiguda"
  },
  dywity: {
    title: "SEO Dywity — Pozycjonowanie dla Firm Satelitarnych Olsztyna | BoostNow",
    description: "Marketing internetowy i SEO dla firm z Dywit. Lokalna widoczność, strony www i optymalizacja pod AI. BoostNow.",
    city: "Dywity"
  },
  olsztynek: {
    title: "Marketing Internetowy Olsztynek | SEO i GEO | BoostNow",
    description: "Strategia SEO i marketingu dla firm z Olsztynka. Widoczność w Google, ChatGPT i lokalnych wynikach. BoostNow.",
    city: "Olsztynek"
  }
};

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b cursor-pointer"
      style={{ borderColor: "color-mix(in srgb, var(--foreground) 10%, transparent)" }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-center py-5 gap-4">
        <span className="font-semibold text-foreground text-base md:text-lg">{q}</span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-lg font-bold transition-transform duration-300"
          style={{
            background: "rgba(0,200,138,0.12)",
            color: MINT_INK,
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </div>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-sm leading-relaxed" style={{ color: "color-mix(in srgb, var(--foreground) 60%, transparent)" }}>
          {a}
        </p>
      </motion.div>
    </div>
  );
}

const DynamicPage: React.FC = () => {
  const [page, setPage] = useState<any>(null);
  const [match, params] = useRoute('/:slug');
  const slug = params?.slug as string;

  useEffect(() => {
    if (slug && websiteData && websiteData.pages) {
      const foundPage = websiteData.pages.find((p: any) => p.slug === slug);
      setPage(foundPage || null);
    } else if (!slug && websiteData && websiteData.pages) {
      const homePage = websiteData.pages.find((p: any) => p.slug === 'home');
      setPage(homePage || null);
    }
  }, [slug]);

  if (!page && !LOCAL_SEO[slug]) {
    return <NotFound />;
  }

  const local = LOCAL_SEO[slug] || { title: '', description: '', city: '' };
  const seoTitle = page?.seo?.title || page?.SEO_Title || local.title || page?.name || page?.PageName || 'BoostNow';
  const seoDesc = page?.seo?.description || page?.SEO_Desc || local.description || '';
  const seoKeywords = page?.seo?.primaryKeyword || page?.Focus_Keyphrase || '';
  const pageName = page?.name || page?.pageName || page?.PageName || slug || '';
  const canonical = `https://boostnow.pl/${slug || ''}`;

  const localBusinessSchema = local.city ? {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `BoostNow — ${local.city}`,
    url: canonical,
    description: local.description,
    areaServed: {
      '@type': 'City',
      name: local.city,
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Warmia i Mazury' }
    },
    provider: {
      '@type': 'Organization',
      name: 'BoostNow',
      url: 'https://boostnow.pl'
    }
  } : null;

  const faqSections = page?.sections?.filter((s: any) => s.type === 'FAQ') || [];
  const legacyFaqs = page?.FAQ_Data ? (() => { try { return JSON.parse(page.FAQ_Data); } catch { return []; } })() : [];
  const faqs = faqSections.length > 0
    ? faqSections.map((s: any) => ({ question: s.title, answer: s.content }))
    : legacyFaqs;

  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq: any) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  } : null;

  const isHome = page?.slug === 'home';

  return (
    <div style={{ background: "var(--background)", color: "var(--foreground)" }} className="min-h-screen">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="robots" content="index, follow" />
        <meta name="description" content={seoDesc} />
        {seoKeywords && <meta name="keywords" content={seoKeywords} />}
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDesc} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        {page?.jsonLd && (
          <script type="application/ld+json">{JSON.stringify(page.jsonLd)}</script>
        )}
        {!page?.jsonLd && page?.Schema_Markup && (
          <script type="application/ld+json">{page.Schema_Markup}</script>
        )}
        {localBusinessSchema && (
          <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        )}
        {faqSchema && (
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
      </Helmet>

      <Navigation />

      {isHome ? (
        <main>
          {page.sections?.map((section: any, idx: number) => (
            <SectionRenderer key={idx} section={section} />
          ))}
        </main>
      ) : (
        <main>
          <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[120px] pointer-events-none"
              style={{ background: "rgba(0,200,138,0.07)" }}
            />
            <div className="container max-w-5xl mx-auto px-6 relative z-10">
              <FadeIn>
                <div className="flex justify-center mb-8">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase"
                    style={{
                      background: "rgba(0,200,138,0.1)",
                      border: "1px solid rgba(0,200,138,0.3)",
                      color: MINT_INK,
                    }}
                  >
                    {pageName}
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-center leading-[0.95] tracking-tight mb-8">
                  {page?.sections?.find((s: any) => s.type === 'Hero')?.title || pageName}
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <LeadFirst className="text-center max-w-2xl mx-auto">
                  {page?.sections?.find((s: any) => s.type === 'Hero')?.content || seoDesc || 'BoostNow pozycjonuje sklepy i firmy w Google, ChatGPT, Gemini i Perplexity.'}
                </LeadFirst>
              </FadeIn>
            </div>
          </section>

          {page?.sections?.filter((s: any) => s.type !== 'Hero' && s.type !== 'FAQ' && s.type !== 'Contact').map((section: any, idx: number) => (
            <section key={idx} className="py-24 border-t" style={{ borderColor: "color-mix(in srgb, var(--foreground) 5%, transparent)" }}>
              <div className="container max-w-4xl mx-auto px-6">
                <FadeIn>
                  <h2 className="text-3xl md:text-5xl font-black mb-6 text-foreground leading-tight">
                    {section.title}
                  </h2>
                  <LeadFirst>
                    {section.content || 'To kluczowy element strategii GEO i SEO, który zwiększa cytowalność Twojej marki w ChatGPT, Perplexity i Google AI Overviews.'}
                  </LeadFirst>
                  {section.stats && (
                    <div className="mt-10 p-8 rounded-2xl border" style={{ background: "rgba(0,200,138,0.04)", borderColor: "rgba(0,200,138,0.18)" }}>
                      <span className="text-4xl font-black block mb-2" style={{ color: MINT_INK }}>{section.stats}</span>
                    </div>
                  )}
                  {(slug === 'olsztyn' || slug?.includes('seo') || slug === 'aio') && idx === 0 && (
                    <div className="mt-8 overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="py-3 pr-4 font-semibold text-foreground">Element</th>
                            <th className="py-3 pr-4 font-semibold text-foreground">Co dostajesz</th>
                            <th className="py-3 font-semibold text-foreground">Czas</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border">
                            <td className="py-3 pr-4">Audyt cytowalności AI</td>
                            <td className="py-3 pr-4">Raport z lukami i rekomendacjami</td>
                            <td className="py-3">7 dni</td>
                          </tr>
                          <tr className="border-b border-border">
                            <td className="py-3 pr-4">Lead-First + schema</td>
                            <td className="py-3 pr-4">Treści zoptymalizowane pod RAG</td>
                            <td className="py-3">14–21 dni</td>
                          </tr>
                          <tr>
                            <td className="py-3 pr-4">llms.txt + monitoring</td>
                            <td className="py-3 pr-4">Plik kontekstowy + śledzenie cytowań</td>
                            <td className="py-3">3 dni</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </FadeIn>
              </div>
            </section>
          ))}

          {faqs.length > 0 && (
            <section className="py-24 border-t" style={{ borderColor: "color-mix(in srgb, var(--foreground) 5%, transparent)" }}>
              <div className="container max-w-3xl mx-auto px-6">
                <FadeIn>
                  <h2 className="text-3xl md:text-5xl font-black mb-12 text-foreground text-center">FAQ</h2>
                  <div className="flex flex-col">
                    {faqs.map((faq: any, i: number) => (
                      <FAQItem key={i} q={faq.question} a={faq.answer} />
                    ))}
                  </div>
                </FadeIn>
              </div>
            </section>
          )}

          <section className="py-24 border-t" style={{ borderColor: "color-mix(in srgb, var(--foreground) 5%, transparent)" }}>
            <div className="container max-w-4xl mx-auto px-6">
              <div className="bg-card p-8 md:p-12 rounded-3xl border border-border">
                <FadeIn>
                  <h2 className="text-3xl md:text-5xl font-black mb-6 text-foreground">
                    {page?.sections?.find((s: any) => s.type === 'Contact')?.title || 'Zacznijmy współpracę'}
                  </h2>
                  <LeadFirst>
                    {page?.sections?.find((s: any) => s.type === 'Contact')?.content || 'Skontaktuj się z nami, aby otrzymać darmowy audyt GEO swojej strony i plan cytowań w AI.'}
                  </LeadFirst>
                  <button
                    className="py-4 px-8 rounded-xl font-black text-base tracking-wide transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: LIME, color: NAVY }}
                    data-mcp-action="request-quote"
                  >
                    {page?.sections?.find((s: any) => s.type === 'Contact')?.ctaLabel || 'Darmowy Audyt →'}
                  </button>
                </FadeIn>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer />
    </div>
  );
};

export default DynamicPage;