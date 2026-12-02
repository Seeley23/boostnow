import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Samo SEO czy <span className="bg-gradient-to-r from-lime-400 to-lime-300 bg-clip-text text-transparent">SEO + GEO?</span>
          </h2>
          <p className="text-xl text-gray-300">
            Klient coraz częściej pyta AI, zanim wejdzie na stronę sklepu.
          </p>
          <p className="text-lg text-lime-400 font-semibold mt-4">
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
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-white font-bold">Co obejmuje</th>
                <th className="text-center py-4 px-4 text-lime-400 font-bold">SEO + GEO (BoostNow)</th>
                <th className="text-center py-4 px-4 text-gray-400 font-bold">Samo SEO</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4 text-gray-300">{item.feature}</td>
                  <td className="py-4 px-4 text-center">
                    {item.boostnow ? (
                      <Check className="w-5 h-5 text-lime-400 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-500 mx-auto" />
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.competitors ? (
                      <Check className="w-5 h-5 text-gray-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-500 mx-auto" />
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
          <div className="bg-white/5 border border-lime-400/20 rounded-lg p-6">
            <h3 className="text-xl font-bold text-lime-400 mb-3">
              🔎 Google + AI
            </h3>
            <p className="text-gray-300 text-sm">
              Jedna usługa: zwykłe wyniki Google, podsumowania AI Google, ChatGPT, Gemini i Perplexity.
            </p>
          </div>

          <div className="bg-white/5 border border-lime-400/20 rounded-lg p-6">
            <h3 className="text-xl font-bold text-lime-400 mb-3">
              📊 Dowody
            </h3>
            <p className="text-gray-300 text-sm">
              Caruma: 151 795 wyświetleń w Google w 90 dni. SU-2 Kiteboards: 4 pojawienia w jednej odpowiedzi AI Google.
            </p>
          </div>

          <div className="bg-white/5 border border-lime-400/20 rounded-lg p-6">
            <h3 className="text-xl font-bold text-lime-400 mb-3">
              🤝 Bez długich umów
            </h3>
            <p className="text-gray-300 text-sm">
              Bezpłatny audyt, potem od 800 zł netto miesięcznie. Nie obiecujemy miejsc, pokazujemy liczby.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
