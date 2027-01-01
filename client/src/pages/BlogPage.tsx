import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import websiteCms from '../data/blog/website-cms.json';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import articlesMetadata from '../data/blog/articles-metadata.json';
import BlogCover from '@/components/BlogCover';
import { resolveArticleDates } from '@shared/articleDates';

interface Article {
  id: number | string;
  title: string;
  content?: string;
  meta_description?: string;
  semantic_anchors?: string;
  target_industry?: string;
  word_count?: number;
  slug?: string;
  date: string;
  datePublished?: string;
  schemaJson?: any;
}

const ARTICLES_PER_PAGE = 6;

const BlogPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const blogPage = (websiteCms as any).pages?.find((p: any) => p.slug === 'blog');
  const seo = blogPage?.seo || {};

  const JUNK_SLUGS = new Set(['przuykad-2','hehe','po-wgraniu-test','kolejny-test','test-automat','przykadowy-artyku']);
  const articles: Article[] = (articlesMetadata as Article[]).filter(
    a => a.slug && !JUNK_SLUGS.has(a.slug as string)
  );
  const getArticleUrlPart = (article: Article) => article.slug || String(article.id);

  useEffect(() => {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: 'https://boostnow.pl' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://boostnow.pl/blog' }
      ]
    };

    const collectionSchema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Blog o GEO, AEO i SEO | BoostNow',
      description: 'Artykuły o Generative Engine Optimization, Answer Engine Optimization i SEO.',
      url: 'https://boostnow.pl/blog',
      isPartOf: { '@type': 'WebSite', name: 'BoostNow', url: 'https://boostnow.pl' },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: articles.length,
        itemListElement: articles.slice(0, 10).map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `https://boostnow.pl/blog/${a.slug || a.id}`,
          name: a.title
        }))
      }
    };

    document.querySelectorAll('script[data-blog-schema]').forEach(el => el.remove());
    [breadcrumbSchema, collectionSchema].forEach((s, i) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-blog-schema', String(i));
      script.textContent = JSON.stringify(s);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-blog-schema]').forEach(el => el.remove());
    };
  }, [articles]);

  const filteredArticles = articles;
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const paginatedArticles = filteredArticles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);

  const pageTitle = seo.title || 'Blog o GEO, AEO i SEO | BoostNow';
  const pageDescription = seo.description || 'Poradniki dla właścicieli sklepów i firm: jak pojawić się w ChatGPT, Google AI Overviews i wysoko w Google. SEO i pozycjonowanie GEO.';
  const pageCanonical = currentPage > 1 
    ? `https://boostnow.pl/blog?page=${currentPage}` 
    : 'https://boostnow.pl/blog';

  const readingMinutes = (a: Article) => Math.max(1, Math.ceil((a.word_count || 0) / 200));
  const dateLabel = (a: Article) => {
    const d = resolveArticleDates({ date: a.date, datePublished: a.datePublished, schemaJson: a.schemaJson });
    return d ? { iso: d.publishedIso, label: d.publishedLabel } : null;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <Helmet>
        <title>{currentPage > 1 ? `${pageTitle} — strona ${currentPage}` : pageTitle}</title>
        <meta name="robots" content="index, follow" />
        <meta name="description" content={pageDescription} />
        {seo.primaryKeyword && <meta name="keywords" content={seo.primaryKeyword} />}
        <link rel="canonical" href={pageCanonical} />
        {currentPage > 1 && <link rel="prev" href={currentPage === 2 ? 'https://boostnow.pl/blog' : `https://boostnow.pl/blog?page=${currentPage - 1}`} />}
        {currentPage < totalPages && <link rel="next" href={`https://boostnow.pl/blog?page=${currentPage + 1}`} />}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageCanonical} />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <div className="max-w-[800px] mx-auto">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-mint-ink transition-colors">
              Strona główna
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">Blog</span>
          </nav>

          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="pt-10 pb-10 sm:pt-14 sm:pb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Blog o GEO, AEO i SEO
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Poradniki dla właścicieli sklepów i firm: jak pojawić się w ChatGPT, w Google AI Overviews i wysoko w wynikach Google.
            </p>
          </motion.header>

          <ul className="flex flex-col gap-12 sm:gap-14">
            {paginatedArticles.map((article, index) => {
              const href = `/blog/${getArticleUrlPart(article)}`;
              const d = dateLabel(article);
              return (
                <motion.li
                  key={article.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <article className="group relative grid gap-4 sm:grid-cols-[240px_1fr] sm:gap-6 sm:items-start">
                    <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
                      <BlogCover
                        slug={getArticleUrlPart(article)}
                        className="transition-colors group-hover:border-mint/60"
                      />
                    </Link>
                    <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                      {d && <time dateTime={d.iso}>{d.label}</time>}
                      {d && article.word_count ? <span aria-hidden="true">·</span> : null}
                      {article.word_count ? <span>{readingMinutes(article)} min czytania</span> : null}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
                      <Link href={href} className="transition-colors group-hover:text-mint-ink after:absolute after:inset-0">
                        {article.title}
                      </Link>
                    </h2>
                    {article.meta_description && (
                      <p className="text-muted-foreground leading-relaxed line-clamp-3">{article.meta_description}</p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-mint-ink">
                      Czytaj wpis
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </ul>

          {totalPages > 1 && (
            <nav className="flex flex-wrap items-center justify-center gap-2 mt-16" aria-label="Paginacja">
              <button
                onClick={() => { setCurrentPage(Math.max(1, currentPage - 1)); window.scrollTo({ top: 0 }); }}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg border border-border bg-card text-foreground text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-mint/60 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> Poprzednia
              </button>

              <div className="flex flex-wrap justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0 }); }}
                    aria-current={currentPage === page ? 'page' : undefined}
                    className={`shrink-0 min-w-10 h-10 rounded-lg text-sm font-medium border transition-colors ${
                      currentPage === page
                        ? 'bg-mint border-mint text-[#0b1020]'
                        : 'bg-card border-border text-muted-foreground hover:border-mint/60 hover:text-foreground'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => { setCurrentPage(Math.min(totalPages, currentPage + 1)); window.scrollTo({ top: 0 }); }}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-lg border border-border bg-card text-foreground text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-mint/60 transition-colors"
              >
                Następna <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
