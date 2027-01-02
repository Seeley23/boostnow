import { motion } from "framer-motion";
import { Check, X, Search, ChartColumn, Handshake } from "lucide-react";

export default function ComparisonSection() {
  const comparison = [
    { feature: "Pozycje w zwykłych wynikach Google", boostnow: true, competitors: true },
    { feature: "Sprawdzamy, czy ChatGPT, Gemini i Perplexity polecają Twój sklep", boostnow: true, competitors: false },
    { feature: "Praca nad obecnością w podsumowaniach AI nad wynikami Google (AI Overviews)", boostnow: true, competitors: false },
    { feature: "Treści pisane jako odpowiedzi na pytania klientów", boostnow: true, competitors: false },
    { feature: "Spójne dane firmy i produktów w Google i w internecie", boostnow: true, competitors: false },
    { feature: "Efekty mierzone w Google Search Console i Google Analytics", boostnow: true, competitors: true },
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Samo SEO czy <span className="text-mint-ink">SEO + GEO?</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Klient coraz częściej pyta AI, zanim wejdzie na stronę sklepu.
          </p>
          <p className="text-lg text-mint-ink font-semibold mt-4">
            Łączymy pozycjonowanie w Google z widocznością w ChatGPT i Google AI.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto overflow-x-auto"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-foreground font-bold">Co obejmuje</th>
                <th className="text-center py-4 px-4 text-mint-ink font-bold">SEO + GEO (BoostNow)</th>
                <th className="text-center py-4 px-4 text-muted-foreground font-bold">Samo SEO</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-border hover:bg-card transition-colors"
                >
                  <td className="py-4 px-4 text-muted-foreground">{item.feature}</td>
                  <td className="py-4 px-4 text-center">
                    {item.boostnow ? (
                      <Check className="w-5 h-5 text-mint-ink mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.competitors ? (
                      <Check className="w-5 h-5 text-muted-foreground mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Key Differences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-card border border-lime-400/20 rounded-lg p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#00c88a]/15 text-[#00c88a]">
              <Search className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-mint-ink mb-3">
              Google + AI
            </h3>
            <p className="text-muted-foreground text-sm">
              Jedna usługa: zwykłe wyniki Google, podsumowania AI Google, ChatGPT, Gemini i Perplexity.
            </p>
          </div>

          <div className="bg-card border border-lime-400/20 rounded-lg p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#00c88a]/15 text-[#00c88a]">
              <ChartColumn className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-mint-ink mb-3">
              Dowody
            </h3>
            <p className="text-muted-foreground text-sm">
              Caruma: 151 795 wyświetleń w Google w 90 dni. SU-2 Kiteboards: 4 pojawienia w jednej odpowiedzi AI Google.
            </p>
          </div>

          <div className="bg-card border border-lime-400/20 rounded-lg p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#00c88a]/15 text-[#00c88a]">
              <Handshake className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-mint-ink mb-3">
              Bez długich umów
            </h3>
            <p className="text-muted-foreground text-sm">
              Bezpłatny audyt, potem od 800 zł netto miesięcznie. Co miesiąc poprawiamy strony tak, żeby odpowiadały na pytania klientów, sprawdzamy, czy ChatGPT, Gemini i Perplexity polecają Twoją firmę, i mierzymy wyniki w Google. Nie obiecujemy miejsc, pokazujemy liczby.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
