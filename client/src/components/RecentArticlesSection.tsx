import { motion } from "framer-motion";
import { ChevronRight, Calendar, Clock, Tag } from "lucide-react";
import { Link } from "wouter";

export default function RecentArticlesSection() {
  const recentArticles = [
    {
      id: "seo-pod-ai-overviews",
      title: "Jak pojawić się w Google AI Overviews? 6 kroków",
      description: "Co zrobić, żeby podsumowanie AI nad wynikami Google polecało Twój sklep. Bez zgłoszeń i opłat.",
      category: "Google AI",
      date: "grudzień 2026",
      readTime: "6 min",
      semanticAnchors: ["Google AI Overviews", "SEO"]
    },
    {
      id: "jak-pojawic-sie-w-google-ai-mode",
      title: "Jak pojawić się w Google AI Mode? 5 kroków",
      description: "Czat AI w Google odpowiada klientom bez listy wyników. Sprawdź, jak trafić do jego odpowiedzi.",
      category: "Google AI",
      date: "grudzień 2026",
      readTime: "6 min",
      semanticAnchors: ["Google AI Mode", "pozycjonowanie GEO"]
    },
    {
      id: "search-console-raport-ai",
      title: "Czy Google AI przysyła Ci klientów? Sprawdź w 5 minut",
      description: "Nowy raport w Google Search Console pokazuje kliknięcia z odpowiedzi AI. Jak go czytać.",
      category: "Pomiar",
      date: "grudzień 2026",
      readTime: "5 min",
      semanticAnchors: ["Google Search Console", "ruch z AI"]
    }
  ];

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-gradient-to-b from-background via-background to-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground text-center">
            Blog o SEO, GEO i <span className="bg-gradient-to-r from-lime-400 to-lime-300 bg-clip-text text-transparent">pozycjonowaniu w AI</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            Poradniki: jak pojawić się w ChatGPT, w Google AI Overviews i w wynikach Google
          </p>
          <p className="text-lg text-mint-ink font-semibold">
            Ponad 50 artykułów dla e-commerce, B2B i firm usługowych
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {recentArticles.map((article, index) => (
            <Link key={article.id} href={`/blog/${article.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-lime-400/50 hover:bg-card transition-all duration-300 cursor-pointer"
              >
                {/* Article Number */}
                <div className="absolute top-4 right-4 text-mint-ink font-bold text-2xl opacity-20">
                  {article.category}
                </div>

                {/* Content */}
                <div className="p-6 h-full flex flex-col">
                  {/* Category & Date */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2 py-1 bg-lime-400/10 text-mint-ink text-xs font-semibold rounded">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-3 group-hover:text-mint-ink transition-colors">
                    {article.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-grow">
                    {article.description}
                  </p>

                  {/* Semantic Anchors */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.semanticAnchors.map((anchor) => (
                      <span
                        key={anchor}
                        className="text-xs px-2 py-1 bg-yellow-400/10 text-yellow-300 rounded"
                      >
                        {anchor}
                      </span>
                    ))}
                  </div>

                  {/* Read Time */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <Clock className="w-3 h-3" />
                    {article.readTime} czytania
                  </div>

                  {/* Read More Link */}
                  <div className="inline-flex items-center gap-2 text-mint-ink font-semibold hover:text-mint-ink transition-colors group/link">
                    <span>Czytaj artykuł</span>
                    <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* CTA to Full Blog */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link href="/blog">
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-lime-400 text-black font-bold rounded-lg hover:bg-lime-300 transition-all duration-300 group mb-6">
              <span>Przejdź do pełnego bloga</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <p className="text-muted-foreground text-sm">
            Poradniki o pozycjonowaniu w Google, ChatGPT i Google AI dla właścicieli sklepów i firm
          </p>
        </motion.div>
      </div>
    </section>
  );
}
