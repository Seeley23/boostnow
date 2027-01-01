import { useState, useEffect, useMemo, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, useLocation, Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, Clock, CalendarDays } from 'lucide-react';
import articlesMetadata from '../data/blog/articles-metadata.json';
import articleFilesMap from '../data/blog/article-files.json';
import { renderMarkdown } from '@shared/markdown';
import { resolveArticleDates } from '@shared/articleDates';
import { AUDIT_ARTICLE_LINKS, AUDIT_CTA_HEADING, AUDIT_CTA_TEXT, AUDIT_URL_PATH } from '@shared/auditLinks';
import { GEO_ARTICLE_CTA } from '@shared/geoService';
import { AUTHOR, credentialLabel } from '@shared/author';
import { localArticleLink } from '@shared/olsztynPage';
import { DEFAULT_OG_IMAGE } from '@shared/ogImage';
import Navigation from './Navigation';
import Footer from './Footer';
import BlogCover from './BlogCover';

interface Article {
  id: number;
  title: string;
  meta_description: string;
  semantic_anchors: string;
  target_industry: string;
  word_count: number;
  slug: string;
  date: string;
  datePublished?: string;
}

interface ArticleContent {
  title: string;
  meta_description: string;
  semantic_anchors: string;
  target_industry: string;
  word_count: number;
  content: string;
  seoTitle?: string | null;
  schemaJson?: any;
  date?: string;
  datePublished?: string;
}

const ARTICLES: Article[] = articlesMetadata as Article[];

function extractSteps(content: string): string[] {
  const lines = content.split('\n');
  const steps: string[] = [];
  for (const line of lines) {
    const match = line.match(/^\d+\.\s+(.+)/) || line.match(/^[-*]\s+(Krok|Step)\s*\d*[:.]?\s*(.+)/i);
    if (match) steps.push(match[1] || match[2]);
  }
  return steps.slice(0, 8);
}

/** Wyciąga tekst z cytatu "> **Krótka odpowiedź**" (bez linii "Aktualizacja"). */
function extractShortAnswer(markdown: string): string {
  const lines = markdown.split('\n');
  const start = lines.findIndex((l) => /^>\s*\*\*Krótka odpowiedź\*\*\s*$/.test(l));
  if (start === -1) return '';
  const body: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (!line.startsWith('>')) break;
    const text = line.replace(/^>\s?/, '').trim();
    if (/^\*Aktualizacja[^*]*\*$/.test(text)) continue;
    if (text) body.push(text);
  }
  return body.join(' ').replace(/\*\*|\*|\[([^\]]+)\]\([^)]*\)/g, (m, t) => t ?? '').trim();
}

const BlogArticle: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [article, setArticle] = useState<ArticleContent | null>(null);
  const [loading, setLoading] = useState(true);

  const navigate = useCallback((path: string) => setLocation(path), [setLocation]);

  const relatedArticles = useMemo(() => {
    if (!id) return [];
    const current = ARTICLES.find(a => a.slug === id || String(a.id) === id);
    if (!current) return [];
    const currentAnchors = new Set((current.semantic_anchors || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean));
    return ARTICLES
      .filter(a => a.id !== current.id)
      .map(a => {
        const anchors = (a.semantic_anchors || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
        return { a, overlap: anchors.filter(x => currentAnchors.has(x)).length };
      })
      .sort((x, y) => y.overlap - x.overlap || x.a.id - y.a.id)
      .slice(0, 3)
      .map(x => x.a);
  }, [id]);

  useEffect(() => {
    if (article) {
      const articleUrl = `https://boostnow.pl/blog/${id}`;
      const articleData = (/^\d+$/.test(id || '')
        ? ARTICLES[parseInt(id!) - 1]
        : ARTICLES.find((a: any) => a.slug === id)) as any;

      const dates = resolveArticleDates({ date: articleData?.date, datePublished: articleData?.datePublished, schemaJson: articleData?.schemaJson });
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': articleUrl,
        mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
        headline: article.title,
        description: article.meta_description,
        image: { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE, width: 1200, height: 630 },
        // Te same daty co pod tytułem, w JSON-LD i w meta article:* (shared/articleDates.ts).
        // Bez fikcyjnego '2026-01-01' i bez "dzisiaj" jako daty modyfikacji.
        ...(dates ? { datePublished: dates.publishedIso, dateModified: dates.modifiedIso } : {}),
        author: {
          '@type': 'Person',
          name: 'Mateusz Nowotka',
          url: 'https://boostnow.pl/mateusz-nowotka',
          jobTitle: 'Founder & CEO',
          worksFor: { '@type': 'Organization', name: 'BoostNow', url: 'https://boostnow.pl' }
        },
        publisher: {
          '@type': 'Organization',
          name: 'BoostNow',
          url: 'https://boostnow.pl',
          logo: { '@type': 'ImageObject', url: 'https://boostnow.pl/images/boostnow-logo.svg', width: 600, height: 60 }
        },
        articleSection: article.target_industry,
        wordCount: article.word_count,
        keywords: [article.semantic_anchors, article.target_industry].join(', '),
        inLanguage: 'pl-PL'
      };

      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Strona główna', item: 'https://boostnow.pl' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://boostnow.pl/blog' },
          { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl }
        ]
      };

      // Only the article's own FAQ (from Airtable). No generic fallback: a
      // FAQPage must match questions that are visible on the page.
      let faqSchema = null;
      if (article.schemaJson?.['@graph']) {
        faqSchema = article.schemaJson['@graph'].find((s: any) => s['@type'] === 'FAQPage');
      }

      const steps = extractSteps(article.content);
      let howToSchema = null;
      if (steps.length >= 3) {
        howToSchema = {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: article.title,
          description: article.meta_description,
          step: steps.map((text, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            text
          }))
        };
      }

      document.querySelectorAll('script[data-article-schema]').forEach(el => el.remove());
      [articleSchema, breadcrumbSchema, faqSchema, howToSchema].filter(Boolean).forEach((s, i) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-article-schema', String(i));
        script.textContent = JSON.stringify(s);
        document.head.appendChild(script);
      });
    }
  }, [article, id]);

  useEffect(() => {
    const loadArticle = async () => {
      const articleIndex = /^\d+$/.test(id || '')
        ? parseInt(id!) - 1
        : ARTICLES.findIndex(a => a.slug === id);

      if (articleIndex >= 0 && articleIndex < ARTICLES.length) {
        const articleId = articleIndex + 1;
        const fileMap = articleFilesMap as Record<string, any>;
        const fileInfo = fileMap[articleId.toString()];
        const articleMeta = ARTICLES[articleIndex];
        const fallbackContent = `# ${articleMeta.title}\n\n${articleMeta.meta_description}`;

        const buildArticleState = (content: string): ArticleContent => ({
          title: articleMeta.title,
          meta_description: articleMeta.meta_description,
          semantic_anchors: articleMeta.semantic_anchors,
          target_industry: articleMeta.target_industry,
          word_count: articleMeta.word_count,
          content,
          seoTitle: (articleMeta as any).seoTitle || null,
          schemaJson: (articleMeta as any).schemaJson || null,
          date: articleMeta.date,
          datePublished: (articleMeta as any).datePublished,
        });

        const filename = fileInfo?.filename || `${articleMeta.slug}.md`;
        try {
          const response = await fetch(`/blog-articles/${filename}`);
          let content = response.ok ? await response.text() : '';
          content = content.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
          setArticle(buildArticleState(content || fallbackContent));
        } catch {
          setArticle(buildArticleState(fallbackContent));
        }
      }
      setLoading(false);
    };

    loadArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-card flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-mint animate-pulse" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-card flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Artykuł nie znaleziony</h1>
          <button onClick={() => navigate('/')} className="px-6 py-2 bg-mint text-[#0b1020] rounded-lg font-semibold hover:bg-white transition-colors">
            Wróć do strony głównej
          </button>
        </div>
      </div>
    );
  }

  // "Szybka odpowiedź" = treść akapitu "Krótka odpowiedź" z artykułu; meta description tylko awaryjnie.
  const leadAnswer = extractShortAnswer(article.content) || article.meta_description;
  // Same renderer as the static prerender; CMS HTML is escaped (shared/markdown.ts).
  const articleHtml = renderMarkdown(article.content);
  const dates = resolveArticleDates({ date: article.date, datePublished: article.datePublished, schemaJson: article.schemaJson });
  const lastUpdated = article.date || new Date().toISOString().split('T')[0];

  const readingMinutes = Math.max(1, Math.ceil(article.word_count / 200));
  const topics = article.semantic_anchors.split(',').map((t) => t.trim()).filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Helmet>
        <title>{article.seoTitle || article.title} | BoostNow</title>
        <meta name="robots" content="index, follow" />
        <meta name="description" content={article.meta_description} />
        <meta name="keywords" content={`${article.semantic_anchors}, ${article.target_industry}, GEO, SEO, AI Overviews`} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://boostnow.pl/blog/${id}`} />
        <meta property="og:title" content={article.seoTitle || article.title} />
        <meta property="og:description" content={article.meta_description} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:title" content={article.seoTitle || article.title} />
        <meta name="twitter:description" content={article.meta_description} />
        <link rel="canonical" href={`https://boostnow.pl/blog/${id}`} />
        {dates && <meta property="article:published_time" content={dates.publishedIso} />}
        <meta property="article:modified_time" content={dates ? dates.modifiedIso : lastUpdated} />
      </Helmet>
      <main className="px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="max-w-[800px] mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground min-w-0">
            <Link href="/" className="hover:text-mint-ink transition-colors shrink-0">Strona główna</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-mint-ink transition-colors shrink-0">Blog</Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground truncate">{article.title}</span>
          </nav>

          <header className="pt-8 sm:pt-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.15] mb-6">{article.title}</h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-8">
              <Link href={AUTHOR.path} className="flex items-center gap-3 group">
                <img src={AUTHOR.photoSmall} alt="" width={40} height={40} decoding="async" className="h-10 w-10 rounded-full object-cover border border-border" />
                <span className="leading-tight">
                  <span className="block text-sm font-medium text-foreground group-hover:text-mint-ink transition-colors">{AUTHOR.name}</span>
                  <span className="block text-xs text-muted-foreground">{AUTHOR.role}</span>
                </span>
              </Link>
              <span className="hidden sm:block h-8 w-px bg-border" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-mint-ink" strokeWidth={1.75} aria-hidden="true" />
                  {dates ? (
                    <span>
                      <time dateTime={dates.publishedIso}>{dates.publishedLabel}</time>
                      {!dates.sameDay && (<>, zaktualizowano <time dateTime={dates.modifiedIso}>{dates.modifiedLabel}</time></>)}
                    </span>
                  ) : <span>{lastUpdated}</span>}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-mint-ink" strokeWidth={1.75} aria-hidden="true" />
                  {readingMinutes} min czytania
                </span>
              </div>
            </div>
          </header>

          <div className="flex flex-col gap-4 mb-10">
            <BlogCover slug={id || ''} size="hero" />
            <div className="flex w-full flex-col gap-2 sm:flex-row">
              <Link href={GEO_ARTICLE_CTA.href} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-mint px-5 text-sm font-semibold text-[#0b1020] transition-opacity hover:opacity-90">
                {GEO_ARTICLE_CTA.cta}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/blog" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-mint/60">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Wszystkie wpisy
              </Link>
            </div>
          </div>

          <div className="mb-10 rounded-xl border border-mint/30 bg-mint/10 p-5">
            <p className="text-mint-ink font-semibold text-xs mb-2 uppercase tracking-wide">Szybka odpowiedź</p>
            <p className="text-foreground text-lg leading-relaxed">{leadAnswer}</p>
          </div>

          <div className="article-body article-body--page mb-12" dangerouslySetInnerHTML={{ __html: articleHtml }} />

          {topics.length > 0 && (
            <section aria-labelledby="blog-topics" className="mb-12 border-t border-border pt-8">
              <h2 id="blog-topics" className="text-sm font-semibold text-foreground mb-3">Tematy wpisu</h2>
              <ul className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <li key={t} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">{t}</li>
                ))}
              </ul>
            </section>
          )}

          <aside className="rounded-xl border border-border bg-card p-6 mb-8">
            <div className="flex items-start gap-4">
              <img src={AUTHOR.photoSmall} alt={`${AUTHOR.name}, ${AUTHOR.role}`} width={80} height={80} loading="lazy" decoding="async" className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover flex-shrink-0 border border-mint/40" />
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Autor</p>
                <h2 className="text-lg font-bold text-foreground">
                  <Link href={AUTHOR.path} className="hover:text-mint-ink transition-colors">{AUTHOR.name}</Link>
                </h2>
                <p className="text-foreground/80 text-sm font-medium">{AUTHOR.role}</p>
                <p className="text-muted-foreground text-sm mt-2">{AUTHOR.bio}</p>
                <p className="text-muted-foreground text-sm mt-2"><span className="text-foreground/80">Certyfikaty:</span> {AUTHOR.credentials.map(credentialLabel).join(' · ')}</p>
                <div className="mt-3 flex gap-4 text-sm">
                  <Link href={AUTHOR.path} className="text-mint-ink hover:text-foreground transition-colors">O autorze →</Link>
                  <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" className="text-mint-ink hover:text-foreground transition-colors">LinkedIn →</a>
                </div>
              </div>
            </div>
          </aside>

          {id && localArticleLink(id) && (
            <aside className="rounded-xl border border-mint/40 bg-card p-6 mb-8">
              <p className="text-foreground font-bold mb-2">{localArticleLink(id)!.text}</p>
              <Link href={localArticleLink(id)!.href} className="text-mint-ink hover:text-foreground transition-colors font-semibold">{localArticleLink(id)!.cta}</Link>
            </aside>
          )}

          {id && AUDIT_ARTICLE_LINKS[id] && (
            <aside className="rounded-xl border border-mint/40 bg-card p-6 sm:p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-3">{AUDIT_CTA_HEADING}</h2>
              <p className="text-foreground/80 mb-6">{AUDIT_CTA_TEXT}</p>
              <Link href={AUDIT_URL_PATH} className="inline-flex h-11 items-center gap-2 rounded-lg bg-mint px-5 text-sm font-semibold text-[#0b1020] transition-opacity hover:opacity-90">
                {AUDIT_ARTICLE_LINKS[id]}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </aside>
          )}

          <aside className="rounded-xl border border-mint/30 bg-gradient-to-br from-mint/15 to-transparent p-6 sm:p-8 mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-3">{GEO_ARTICLE_CTA.heading}</h2>
            <p className="text-foreground/80 mb-6">{GEO_ARTICLE_CTA.text}</p>
            <Link href={GEO_ARTICLE_CTA.href} className="inline-flex h-11 items-center gap-2 rounded-lg bg-mint px-5 text-sm font-semibold text-[#0b1020] transition-opacity hover:opacity-90">
              {GEO_ARTICLE_CTA.cta}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </aside>

          {relatedArticles.length > 0 && (
            <section aria-labelledby="blog-related">
              <h2 id="blog-related" className="text-xl font-bold text-foreground mb-6">Powiązane artykuły</h2>
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <li key={rel.id}>
                    <Link href={`/blog/${rel.slug || rel.id}`} className="group flex h-full flex-col gap-3">
                      <BlogCover slug={rel.slug || String(rel.id)} />
                      <span className="text-sm font-semibold text-foreground leading-snug group-hover:text-mint-ink transition-colors line-clamp-3">{rel.title}</span>
                      <span className="text-xs text-muted-foreground">{Math.max(1, Math.ceil(rel.word_count / 200))} min czytania</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </motion.article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogArticle;
