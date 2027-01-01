/**
 * GEO content pattern components based on ai-seo skill (Corey Haines).
 * Used to inject citable blocks into articles.
 */

import React from 'react';

interface StatBlockProps {
  value: string;
  label: string;
  source?: string;
  date?: string;
}

export const StatBlock: React.FC<StatBlockProps> = ({ value, label, source, date }) => (
  <div className="my-6 p-4 rounded-lg bg-[#00c88a]/5 border border-[#00c88a]/20">
    <div className="text-3xl font-black text-mint-ink">{value}</div>
    <div className="text-foreground text-sm mt-1">{label}</div>
    {source && (
      <div className="text-muted-foreground text-xs mt-2">
        Źródło: {source}{date ? ` (${date})` : ''}
      </div>
    )}
  </div>
);

interface QuoteBlockProps {
  quote: string;
  author: string;
  title?: string;
  organization?: string;
}

export const QuoteBlock: React.FC<QuoteBlockProps> = ({ quote, author, title, organization }) => (
  <blockquote className="my-6 border-l-4 border-[#00c88a] pl-4 py-2">
    <p className="text-foreground italic text-lg leading-relaxed">„{quote}”</p>
    <footer className="mt-2 text-muted-foreground text-sm">
      — {author}{title ? `, ${title}` : ''}{organization ? ` (${organization})` : ''}
    </footer>
  </blockquote>
);

interface DefinitionBlockProps {
  term: string;
  definition: string;
}

export const DefinitionBlock: React.FC<DefinitionBlockProps> = ({ term, definition }) => (
  <div className="my-6 p-4 rounded-lg bg-card border border-border">
    <dt className="font-bold text-foreground text-lg">{term}</dt>
    <dd className="text-muted-foreground mt-1 leading-relaxed">{definition}</dd>
  </div>
);

interface ComparisonRow {
  feature: string;
  seo: string;
  geo: string;
}

interface ComparisonTableProps {
  title: string;
  rows: ComparisonRow[];
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ title, rows }) => (
  <div className="my-6 overflow-x-auto">
    <h4 className="text-lg font-bold text-foreground mb-3">{title}</h4>
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="border-b border-border">
          <th className="text-left py-2 text-muted-foreground font-medium">Cecha</th>
          <th className="text-left py-2 text-muted-foreground font-medium">SEO</th>
          <th className="text-left py-2 text-mint-ink font-medium">GEO</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-border">
            <td className="py-2 text-foreground">{row.feature}</td>
            <td className="py-2 text-muted-foreground">{row.seo}</td>
            <td className="py-2 text-foreground">{row.geo}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

interface FAQItemProps {
  question: string;
  answer: string;
}

export const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => (
  <div className="border-b border-border py-4">
    <h4 className="font-semibold text-foreground text-base">{question}</h4>
    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{answer}</p>
  </div>
);

export const FAQSection: React.FC<{ items: FAQItemProps[] }> = ({ items }) => (
  <section className="my-8">
    <h3 className="text-2xl font-bold text-foreground mb-4">Najczęściej zadawane pytania</h3>
    <div>
      {items.map((item, i) => (
        <FAQItem key={i} question={item.question} answer={item.answer} />
      ))}
    </div>
  </section>
);
