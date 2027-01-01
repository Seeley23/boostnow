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

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export default function VideoAnimationSection() {
  const services = [
    {
      number: "1",
      title: "Bezpłatny audyt widoczności w AI",
      desc: "Wpisujemy pytania Twoich klientów w Google, ChatGPT, Gemini i Perplexity. Pokazujemy, kiedy AI poleca konkurencję i co poprawić najpierw.",
      href: "/audyt-ai-dla-sklepu",
    },
    {
      number: "2",
      title: "Pozycjonowanie w Google (SEO)",
      desc: "Strony produktów, kategorii i usług, które Google zna i pokazuje wysoko na pytania zakupowe. Efekty widać w Google Search Console.",
      href: "/blog/seo-dla-sklepu-internetowego",
    },
    {
      number: "3",
      title: "Widoczność w ChatGPT (pozycjonowanie GEO)",
      desc: "Treści, które ChatGPT, Gemini i Perplexity cytują i polecają. Sprawdzamy, co AI mówi o Twojej firmie, i poprawiamy to.",
      href: "/pozycjonowanie-geo",
    },
    {
      number: "4",
      title: "Google AI Overviews",
      desc: "Podsumowanie AI nad wynikami Google pokazuje kilka linków. Pracujemy nad tym, żeby był wśród nich Twój sklep.",
      href: "/blog/seo-pod-ai-overviews",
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
          className="max-w-4xl mx-auto text-center"
        >
          {/* Main Heading */}
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-12 leading-tight max-w-4xl text-foreground text-center"
          >
            Pozycjonowanie w Google, ChatGPT i <span className="bg-gradient-to-r from-lime-400 to-lime-300 bg-clip-text text-transparent">Google AI</span>
          </motion.h2>

          {/* Services Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-8"
          >
            {services.map((service, idx) => (
              <motion.a
                key={idx}
                href={service.href}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-card border border-gray-800 rounded-lg p-8 group cursor-pointer block text-left transition-all hover:border-lime-400/50"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-lime-400/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-mint-ink">{service.number}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-mint-ink group-hover:text-mint-ink transition-colors">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground group-hover:text-muted-foreground transition-colors leading-relaxed">
                  {service.desc}
                </p>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
