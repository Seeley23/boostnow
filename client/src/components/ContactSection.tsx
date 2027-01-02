import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BorderBeam } from "@/components/ui/border-beam";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, ArrowRight, CheckCircle, Zap, Clock, Shield, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { submitForm } from "@/lib/submitForm";
import { FormSuccess } from "@/components/FormSuccess";
import { trackFormSubmit } from "@/lib/analytics";
import { useFieldErrorSync } from "@/hooks/useFieldErrorSync";

/* ContactSection Component
   Design: "Precision Strike" - Military-Grade Minimalism
   - Lead magnet approach
   - Simple contact form
   - Trust signals
*/

const benefits = [
  {
    icon: Zap,
    text: "Natychmiastowa odpowiedź w ciągu 24h",
  },
  {
    icon: Clock,
    text: "Bezpłatna konsultacja strategiczna",
  },
  {
    icon: Shield,
    text: "Bez zobowiązań - decydujesz po rozmowie",
  },
];

interface ContactSectionProps {
  title?: string;
  description?: string;
}

export default function ContactSection({ title, description }: ContactSectionProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useFieldErrorSync(formRef);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const company = field("company");
    const message = field("message");
    try {
      // Sent as plain text e-mail; PHP validates and never renders it as HTML.
      await submitForm({
        form: "contact",
        name: field("name"),
        email: field("email"),
        company: company || undefined,
        message,
        website: field("website"),
      });
      setIsSubmitted(true);
      trackFormSubmit("contact_form", {
        form_location: "contact_section",
        has_company: !!company,
        message_length: message.length,
      });
    } catch (error) {
      toast.error(
        `${(error as Error).message} Możesz też napisać na kontakt@boostnow.pl.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Left column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-medium text-mint-ink tracking-wider uppercase mb-4">
              Kontakt
            </span>
            <h2 id="contact-form-heading" className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              Chcesz{" "}
              <span className="text-mint-ink">BOOST</span>{" "}
              dla swoich wyników?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Bezpłatnie sprawdzimy, czy Twoja firma pojawia się w Google i w odpowiedziach
              ChatGPT, i pokażemy, co poprawić w <strong className="text-foreground">SEO i GEO</strong>.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-4 h-4 text-mint-ink" />
                  </div>
                  <span className="text-muted-foreground">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Direct email */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-mint-ink" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Napisz bezpośrednio</p>
                <a 
                  href="mailto:kontakt@boostnow.pl" 
                  className="font-heading font-semibold text-foreground hover:text-mint-ink transition-colors"
                >
                  kontakt@boostnow.pl
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-2xl bg-card border border-border p-4 sm:p-6 lg:p-8">
              {/* Always in the page so the change of text is announced */}
              {isSubmitted ? (
                <FormSuccess className="text-center py-12" as="h3" messageClassName="font-heading font-bold text-2xl text-foreground mb-2">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-mint-ink" />
                  </div>
                  <p className="text-muted-foreground">
                    Skontaktujemy się w ciągu 24 godzin.
                  </p>
                </FormSuccess>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} aria-labelledby="contact-form-heading" className="space-y-4 sm:space-y-6" data-mcp-action="request-quote" data-mcp-service="geo-audit">
                  <p className="text-xs text-muted-foreground mb-4">Pola oznaczone <span aria-hidden="true">*</span> są wymagane.</p>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Imię i nazwisko<span aria-hidden="true" className="text-mint-ink"> *</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      data-error="name-error"
                      data-mcp-input="name"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 min-h-12 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary focus:ring-offset-2 user-invalid:border-destructive transition-all text-base peer"
                      placeholder="Jan Kowalski"
                    />
                    <p id="name-error" className="hidden peer-user-invalid:flex items-center gap-1.5 text-sm text-destructive mt-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span><span className="sr-only">Błąd: </span>Podaj imię i nazwisko.</span>
                    </p>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email<span aria-hidden="true" className="text-mint-ink"> *</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      data-error="email-error"
                      data-mcp-input="email"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 min-h-12 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary focus:ring-offset-2 user-invalid:border-destructive transition-all text-base peer"
                      placeholder="jan@firma.pl"
                    />
                    <p id="email-error" className="hidden peer-user-invalid:flex items-center gap-1.5 text-sm text-destructive mt-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span><span className="sr-only">Błąd: </span>Podaj poprawny adres email, np. jan@firma.pl.</span>
                    </p>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                      Firma
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      autoComplete="organization"
                      enterKeyHint="next"
                      aria-describedby="company-help"
                      data-mcp-input="company"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 min-h-12 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary focus:ring-offset-2 user-invalid:border-destructive transition-all text-base peer"
                      placeholder="Nazwa firmy"
                    />
                    <p id="company-help" className="text-xs text-muted-foreground mt-1">Opcjonalnie</p>
                  </div>

                  {/* Honeypot: hidden from people, bots fill it and get dropped. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                    <label htmlFor="website">Strona www</label>
                    <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Jak możemy Ci pomóc?<span aria-hidden="true" className="text-mint-ink"> *</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      minLength={10}
                      aria-describedby="message-help"
                      data-error="message-error"
                      data-mcp-input="message"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 min-h-12 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary focus:ring-offset-2 user-invalid:border-destructive transition-all resize-y text-base peer"
                      placeholder="Opisz swoje wyzwanie lub cel..."
                    />
                    <p id="message-help" className="text-xs text-muted-foreground mt-1">Minimum 10 znaków</p>
                    <p id="message-error" className="hidden peer-user-invalid:flex items-center gap-1.5 text-sm text-destructive mt-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span><span className="sr-only">Błąd: </span>Opisz swoją sprawę w co najmniej 10 znakach.</span>
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    data-mcp-action="request-quote"
                    data-mcp-input="contact-form"
                    data-mcp-service="geo-audit"
                    variant="outline"
                    size="lg"
                    className="relative overflow-hidden w-full group h-auto px-6 py-3 sm:px-8 sm:py-4 bg-transparent border-primary/40 hover:bg-primary/10 text-foreground font-heading font-semibold text-base sm:text-lg rounded-lg transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 min-h-12"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" aria-hidden="true" />
                        <span>Wysyłanie...</span>
                      </>
                    ) : (
                      <>
                        <span>Zboostuj wyniki TERAZ</span>
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </>
                    )}
                    <BorderBeam
                      size={40}
                      initialOffset={20}
                      borderWidth={2}
                      className="from-transparent via-primary to-transparent"
                      transition={{ type: "spring", stiffness: 60, damping: 20 }}
                    />
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Wysyłając formularz, zgadzasz się na przetwarzanie danych w celu kontaktu.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
