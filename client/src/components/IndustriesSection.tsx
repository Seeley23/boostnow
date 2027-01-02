import { useState } from 'react';
import { PulsatingButton } from "@/components/ui/pulsating-button";
import { ChevronRight, ShoppingBag, Sparkles, Building2, MapPin, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import industries from '@/data/industries.json';

const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  'shopping-bag': ShoppingBag,
  sparkles: Sparkles,
  'building-2': Building2,
  'map-pin': MapPin,
};

export default function IndustriesSection() {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);

  return (
    <section className="py-20 bg-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground text-center">
            Pozycjonowanie w Google i w AI dla <span className="text-mint-ink">Twojej branży</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            SEO, ChatGPT, Google AI Overviews i pozycjonowanie GEO
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
            Klienci w każdej branży pytają AI o coś innego. Dlatego najpierw sprawdzamy pytania Twoich klientów, a potem poprawiamy stronę.
          </p>
        </motion.div>

        {/* Industry Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {industries.map((industry) => (
            <button
              key={industry.id}
              onClick={() => setSelectedIndustry(industry)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                selectedIndustry.id === industry.id
                  ? 'bg-lime-400 text-black'
                  : 'bg-card text-foreground hover:bg-card/80 border border-border'
              }`}
            >
              {(() => {
                const Icon = INDUSTRY_ICONS[industry.icon];
                return Icon ? <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" /> : null;
              })()}
              {industry.name}
            </button>
          ))}
        </div>

        {/* Selected Industry Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Problem & Solutions */}
          <div>
            <div className="bg-card rounded-xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                {selectedIndustry.name}
              </h3>
              <p className="text-muted-foreground mb-6">
                {selectedIndustry.description}
              </p>

              {/* Problem */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-3 text-foreground">
                  Problem
                </h4>
                <p className="text-muted-foreground">
                  {selectedIndustry.problem}
                </p>
              </div>

              {/* Solutions */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-foreground">
                  Co robimy
                </h4>
                <div className="space-y-4">
                  {selectedIndustry.solutions.map((solution, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-lime-400 mt-2 flex-shrink-0" />
                      <div>
                        <h5 className="font-semibold text-foreground">
                          {solution.title}
                        </h5>
                        <p className="text-sm text-muted-foreground">
                          {solution.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right: questions + proof */}
          <div>
            <div className="bg-card rounded-xl p-8 border border-border h-full">
              <h4 className="text-2xl font-bold mb-2 text-foreground">
                Pytania, które sprawdzamy w AI
              </h4>
              <p className="text-muted-foreground mb-6">
                Wpisujemy je w Google, ChatGPT, Gemini i Perplexity. Patrzymy, czy odpowiedź poleca Ciebie, czy konkurencję.
              </p>
              <ul className="space-y-3 mb-8">
                {selectedIndustry.questions.map((q, idx) => (
                  <li key={idx} className="p-3 rounded-lg bg-background border border-border text-sm text-foreground">
                    „{q}”
                  </li>
                ))}
              </ul>
              {selectedIndustry.proof && (
                <div className="p-4 bg-lime-400/10 rounded-lg border border-lime-400/20">
                  <p className="text-sm text-muted-foreground mb-1">Przykład: {selectedIndustry.proof.client}</p>
                  <p className="text-base font-semibold text-mint-ink">
                    {selectedIndustry.proof.text}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <PulsatingButton asChild className="px-8 py-4 font-semibold rounded-lg">
            <a href="/audyt-ai-dla-sklepu">
              Bezpłatny audyt widoczności w AI
              <ChevronRight className="w-5 h-5" />
            </a>
          </PulsatingButton>
          <p className="text-sm text-muted-foreground mt-4">
            Nie widzisz swojej branży? Napisz na kontakt@boostnow.pl. Sprawdzimy, czy AI poleca Twoją firmę.
          </p>
        </div>
      </div>
    </section>
  );
}
