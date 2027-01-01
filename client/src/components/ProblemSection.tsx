import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

interface ProblemSectionProps {
  title?: string;
  content?: string;
}

export default function ProblemSection({ title, content }: ProblemSectionProps) {
  const displayTitle = title || "Klient pyta AI, a AI poleca konkurencję.";
  const displayContent = content || "Coraz więcej klientów pyta ChatGPT albo Google AI, co kupić. Jeśli Twojego sklepu nie ma w odpowiedzi, klient może go w ogóle nie zobaczyć.";

  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Main Heading */}
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight max-w-4xl text-foreground"
          >
            {displayTitle}
          </motion.h2>
          
          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="text-lg text-muted-foreground mb-12 leading-relaxed max-w-3xl"
          >
            {displayContent}
          </motion.p>

          {/* Three Errors */}
          <motion.div 
            variants={itemVariants}
            className="mb-12"
          >
            <h3 className="text-xl font-semibold text-mint-ink mb-8">Najczęstsze powody, dla których AI pomija sklep:</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "AI nie ma dostępu do strony", desc: "Ustawienia strony albo zapora hostingu blokują roboty ChatGPT, Perplexity czy Google." },
                { title: "Strona nie odpowiada na pytania", desc: "Opisy produktów nie mówią wprost, dla kogo jest produkt, czym się różni i ile kosztuje." },
                { title: "Niespójne dane o sklepie", desc: "Inne ceny w Google, inne na stronie, brak opinii i wzmianek w innych serwisach." },
              ].map((error, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-card border border-gray-800 rounded-lg p-6 cursor-pointer transition-all hover:border-lime-400/50"
                >
                  <h4 className="text-base font-semibold mb-3 text-foreground">{error.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{error.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Final Statement */}
          <motion.p 
            variants={itemVariants}
            className="text-xl font-bold text-mint-ink mt-12"
          >
            Dobra wiadomość? <span className="text-foreground">Każdy z tych powodów da się sprawdzić i poprawić.</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
