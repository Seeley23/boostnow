import { useState, useEffect, useMemo, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, useLocation, Link } from 'wouter';
import { motion } from 'framer-motion';
import { CalendarDays, FileText, Clock } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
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

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-2">
            <nav className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
              <button onClick={() => navigate('/')} className="hover:text-mint-ink transition-colors">Strona główna</button>
              <span>/</span>
              <button onClick={() => navigate('/blog')} className="hover:text-mint-ink transition-colors">Blog</button>
              <span>/</span>
              <span className="text-mint-ink">{article.title.substring(0, 40)}...</span>
            </nav>

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-mint-ink text-xs font-semibold px-2 py-1 bg-mint/10 rounded">{article.target_industry}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-playfair leading-tight">{article.title}</h1>

              <div className="mb-6 p-5 rounded-xl bg-mint/10 border border-mint/30">
                <p className="text-mint-ink font-bold text-sm mb-2 uppercase tracking-wide">Szybka odpowiedź</p>
                <p className="text-foreground text-lg leading-relaxed">{leadAnswer}</p>
                <p className="text-muted-foreground text-xs mt-3">{dates ? (<>Opublikowano: <time dateTime={dates.publishedIso}>{dates.publishedLabel}</time>{!dates.sameDay && (<> · Zaktualizowano: <time dateTime={dates.modifiedIso}>{dates.modifiedLabel}</time></>)}</>) : <>Ostatnia aktualizacja: {lastUpdated}</>}</p>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-t border-b border-border py-4">
                <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#00c88a]" strokeWidth={1.75} aria-hidden="true" /><span>{dates ? (dates.sameDay ? dates.publishedLabel : `${dates.publishedLabel} (akt. ${dates.modifiedLabel})`) : lastUpdated}</span></div>
                <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-[#00c88a]" strokeWidth={1.75} aria-hidden="true" /><span>{article.word_count} słów</span></div>
                <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#00c88a]" strokeWidth={1.75} aria-hidden="true" /><span>~{Math.ceil(article.word_count / 200)} min czytania</span></div>
              </div>
            </div>

            <div className="mb-8 flex flex-wrap gap-2">
              {article.semantic_anchors.split(',').map((anchor, i) => (
                <span key={i} className="text-xs bg-mint/10 text-mint-ink px-3 py-1 rounded-full font-medium">{anchor.trim()}</span>
              ))}
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-none mb-12">
              <div className="bg-card border border-border rounded-lg p-8 text-muted-foreground">
                <div className="article-body" dangerouslySetInnerHTML={{ __html: articleHtml }} />
              </div>
            </motion.div>


            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="bg-card border border-border rounded-lg p-6 mb-8">
              <div className="flex items-start gap-4">
                <img src={AUTHOR.photoSmall} alt={`${AUTHOR.name}, ${AUTHOR.role}`} width={80} height={80} loading="lazy" decoding="async" className="w-20 h-20 rounded-full object-cover flex-shrink-0 border-2 border-mint/40" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Autor</p>
                  <h4 className="text-lg font-bold text-foreground font-playfair">
                    <Link href={AUTHOR.path} className="hover:text-mint-ink transition-colors">{AUTHOR.name}</Link>
                  </h4>
                  <p className="text-foreground/80 text-sm font-medium">{AUTHOR.role}</p>
                  <p className="text-muted-foreground text-sm mt-2">{AUTHOR.bio}</p>
                  <p className="text-muted-foreground text-sm mt-2"><span className="text-foreground/80">Certyfikaty:</span> {AUTHOR.credentials.map(credentialLabel).join(' · ')}</p>
                  <div className="mt-3 flex gap-4 text-sm">
                    <Link href={AUTHOR.path} className="text-mint-ink hover:text-foreground transition-colors">O autorze →</Link>
                    <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" className="text-mint-ink hover:text-foreground transition-colors">LinkedIn →</a>
                  </div>
                </div>
              </div>
            </motion.div>

            {id && localArticleLink(id) && (
              <div className="bg-card border border-mint/40 rounded-lg p-6 mb-8">
                <p className="text-foreground font-bold mb-2">{localArticleLink(id)!.text}</p>
                <Link href={localArticleLink(id)!.href} className="text-mint-ink hover:text-foreground transition-colors font-semibold">{localArticleLink(id)!.cta}</Link>
              </div>
            )}

            {id && AUDIT_ARTICLE_LINKS[id] && (
              <div className="bg-card border border-mint/40 rounded-lg p-8 mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-3 font-playfair">{AUDIT_CTA_HEADING}</h3>
                <p className="text-foreground/80 mb-6">{AUDIT_CTA_TEXT}</p>
                <Link href={AUDIT_URL_PATH} className="inline-block px-8 py-3 bg-mint text-[#0b1020] rounded-lg font-bold hover:bg-white transition-colors">
                  {AUDIT_ARTICLE_LINKS[id]} →
                </Link>
              </div>
            )}

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-gradient-to-r from-[#5ccf86]/10 to-[#00c88a]/10 border border-mint/20 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-3 font-playfair">{GEO_ARTICLE_CTA.heading}</h3>
              <p className="text-foreground/80 mb-6">{GEO_ARTICLE_CTA.text}</p>
              <Link href={GEO_ARTICLE_CTA.href} className="inline-block px-8 py-3 bg-mint text-[#0b1020] rounded-lg font-bold hover:bg-white transition-colors">{GEO_ARTICLE_CTA.cta} →</Link>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 font-playfair">Powiązane artykuły</h3>
                <div className="space-y-4" style={{ contentVisibility: 'auto' }}>
                  {relatedArticles.length > 0 ? relatedArticles.map((relArticle, index) => (
                    <motion.button
                      key={relArticle.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      onClick={() => navigate(`/blog/${relArticle.slug || relArticle.id}`)}
                      className="w-full text-left p-3 rounded-lg bg-card hover:bg-muted transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-mint-ink text-xs font-bold flex-shrink-0 mt-1">#{relArticle.id.toString().padStart(2, '0')}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground group-hover:text-mint-ink transition-colors line-clamp-2">{relArticle.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{Math.ceil(relArticle.word_count / 200)} min czytania</p>
                        </div>
                      </div>
                    </motion.button>
                  )) : <p className="text-muted-foreground text-sm">Brak powiązanych artykułów</p>}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogArticle;