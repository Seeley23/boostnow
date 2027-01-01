import { Bot, BookOpen, MapPin, Search, ShoppingBag, TrendingUp, type LucideIcon } from 'lucide-react';

/**
 * Okładka wpisu: miętowa ramka z cienką ikoną liniową. Czysto dekoracyjna
 * (aria-hidden), bez tekstu, żeby nie dublować H1 i nie wymagać obrazków w CMS.
 * Ikona zależy od słów w adresie wpisu.
 */
const ICON_RULES: Array<[RegExp, LucideIcon]> = [
  [/sklep|produkt|merchant|checkout|zakup|commerce|idosell|shoper|prestashop|woocommerce/, ShoppingBag],
  [/chatgpt|gemini|perplexity|agent|ai-|-ai|llms|geo/, Bot],
  [/pozycjonowanie|seo|ile-kosztuje|agencja/, TrendingUp],
  [/jonkowo|biskupiec|olsztyn|dobre-miasto|lokaln|wizytowk|warszawa|krakow|wroclaw|poznan|katowice/, MapPin],
  [/audyt|search-console|analytics|badanie|czy-/, Search],
];

export function coverIcon(slug: string): LucideIcon {
  const s = slug.toLowerCase();
  return ICON_RULES.find(([re]) => re.test(s))?.[1] ?? BookOpen;
}

interface Props {
  slug: string;
  /** "hero" = duża okładka na stronie wpisu, "card" = okładka na liście. */
  size?: 'hero' | 'card';
  className?: string;
}

const BlogCover: React.FC<Props> = ({ slug, size = 'card', className = '' }) => {
  const Icon = coverIcon(slug);
  const hero = size === 'hero';
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-xl border border-border ${
        hero ? 'aspect-[2/1] sm:aspect-[21/9]' : 'aspect-[16/9]'
      } bg-gradient-to-br from-[#00c88a]/25 via-[#00c88a]/10 to-transparent dark:from-[#00c88a]/30 dark:via-[#00c88a]/10 ${className}`}
    >
      <div
        className="absolute inset-0 opacity-60 dark:opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: hero ? '40px 40px' : '28px 28px',
          maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`flex items-center justify-center rounded-2xl border border-mint/40 bg-card/80 text-mint-ink shadow-sm backdrop-blur ${
            hero ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-14 w-14'
          }`}
        >
          <Icon className={hero ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-7 w-7'} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
};

export default BlogCover;
