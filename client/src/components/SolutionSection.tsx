import { BackgroundGradient } from "@/components/ui/background-gradient";
import { motion } from "framer-motion";
import { Scissors, Eye, TrendingUp } from "lucide-react";

interface SolutionProps {
  title?: string;
  content?: string;
}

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

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export default function SolutionSection({ title, content }: SolutionProps) {
  const displayTitle = title || "Sprawiamy, że Google i AI polecają Twój sklep.";
  const displayContent = content || "Pozycjonujemy sklepy i firmy w zwykłych wynikach Google oraz w odpowiedziach ChatGPT, Gemini, Perplexity i Google AI.";

  const solutions = [
    {
      title: "Pozycjonowanie w Google",
      desc: "Strony produktów, kategorii i usług wysoko w wynikach Google na pytania zakupowe.",
      Icon: Scissors,
    },
    {
      title: "Widoczność w ChatGPT i Gemini",
      desc: "Treści, które AI cytuje i poleca, gdy klient pyta, co kupić i gdzie.",
      Icon: Eye,
    },
    {
      title: "Google AI Overviews",
      desc: "Twój sklep wśród linków w podsumowaniu AI nad wynikami Google.",
      Icon: TrendingUp,
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-5xl mx-auto text-center"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight max-w-4xl mx-auto text-foreground text-center"
          >
            {displayTitle}
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            {displayContent}
          </motion.p>

          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-8"
          >
            {solutions.map((solution, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group cursor-pointer"
              >
                <BackgroundGradient className="bg-card rounded-[22px] p-8 h-full" containerClassName="p-[3px] h-full">
                <div className="w-12 h-12 mx-auto mb-5 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <solution.Icon className="w-6 h-6 text-mint-ink" />
                </div>
                <h3 className="text-lg font-semibold text-mint-ink mb-3 group-hover:text-mint-ink transition-colors">
                  {solution.title}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-muted-foreground transition-colors leading-relaxed">
                  {solution.desc}
                </p>
                </BackgroundGradient>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
