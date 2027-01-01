import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useOptionalTheme } from "@/contexts/ThemeContext";
import { visibleServiceGroups as serviceGroups } from "@/data/services-menu";

const navItems = [
  { label: "O nas", href: "/o-nas" },
  { label: "AIO dla e-commerce", href: "/aio", highlight: true },
  { label: "Oblicz straty", href: "/calculator" },
  { label: "Blog", href: "/blog" },
  { label: "Słownik", href: "/glossary" },
  { label: "Kontakt", href: "#contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useOptionalTheme();
  const themeLabel = theme === "dark" ? "Włącz jasny motyw" : "Włącz ciemny motyw";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onFocusOut = (e: FocusEvent) => {
      const next = e.relatedTarget as Node | null;
      if (next && !servicesRef.current?.contains(next)) setServicesOpen(false);
    };
    const el = servicesRef.current;
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    el?.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      el?.removeEventListener("focusout", onFocusOut);
    };
  }, [servicesOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (href.startsWith('/')) {
      window.location.href = href;
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    dialogRef.current?.close();
  };

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border/50"
            : "bg-background/95 border-b border-border/30"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 lg:gap-8 py-3 lg:py-4">
            <a
              href="/"
              className="flex-shrink-0 flex items-center justify-center gap-0 group bg-transparent p-0 py-0"
            >
              <img
                src="/images/logo-dark.svg"
                alt="BoostNow Logo"
                width="288"
                height="72"
                fetchPriority="high"
                decoding="async"
                
                className="block dark:hidden h-12 sm:h-14 lg:h-[72px] w-auto hover:opacity-80 transition-opacity bg-transparent object-contain"
              />
              <img
                loading="lazy"
                src="/images/logo.svg"
                alt=""
                width="288"
                height="72"
                
                decoding="async"
                
                className="hidden dark:block h-12 sm:h-14 lg:h-[72px] w-auto hover:opacity-80 transition-opacity bg-transparent object-contain"
              />
            </a>

            <div className="hidden lg:flex items-center gap-3 lg:gap-4 flex-1 justify-center">
              <div ref={servicesRef}>
                <button
                  ref={servicesButtonRef}
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  className="inline-flex items-center gap-1 text-xs lg:text-sm font-medium whitespace-nowrap text-foreground/70 hover:text-foreground transition-colors"
                >
                  Usługi
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {servicesOpen && (
                  <div
                    id="services-menu"
                    className="absolute left-0 right-0 top-full bg-background border-b border-border/50 shadow-lg"
                  >
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-4 gap-8">
                      {serviceGroups.map((group) => (
                        <section key={group.title} aria-labelledby={`svc-${group.title}`}>
                          <h3
                            id={`svc-${group.title}`}
                            className="font-heading font-bold text-base text-foreground pb-2 border-b border-border/50"
                          >
                            {group.title}
                          </h3>
                          <p className="text-xs text-foreground/60 mt-2 mb-2">{group.description}</p>
                          <ul>
                            {group.items.map((item) => (
                              <li key={item.label} className="border-b border-border/20">
                                {item.href ? (
                                  <a
                                    href={item.href}
                                    onClick={() => setServicesOpen(false)}
                                    className="block py-2.5 text-sm text-foreground/80 hover:text-mint-ink transition-colors"
                                  >
                                    {item.label}
                                  </a>
                                ) : (
                                  <span className="flex items-center justify-between gap-2 py-2.5 text-sm text-foreground/40">
                                    {item.label}
                                    <span className="text-[10px] uppercase tracking-wide">wkrótce</span>
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`text-xs lg:text-sm font-medium transition-colors whitespace-nowrap ${
                    (item as any).highlight
                      ? "text-mint-ink hover:text-mint-ink font-semibold"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {(item as any).highlight && (
                    <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse align-middle" />
                  )}
                </button>
              ))}
            </div>

            {toggleTheme && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={themeLabel}
                title={themeLabel}
                className="hidden lg:inline-flex flex-shrink-0 h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              >
                {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </button>
            )}
            <button
              onClick={() => scrollToSection("#contact")}
              className="hidden lg:inline-flex flex-shrink-0 px-6 py-2 bg-gradient-to-r from-lime-400 to-lime-300 text-black rounded-lg font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Zboostuj wyniki
            </button>

            <button
              onClick={openMenu}
              className="lg:hidden flex-shrink-0 text-foreground p-2"
              aria-label="Otwórz menu nawigacji"
              aria-expanded={dialogRef.current?.open ?? false}
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu as native dialog */}
      <dialog
        ref={dialogRef}
        className="lg:hidden fixed inset-0 z-50 m-0 max-w-none max-h-none w-full h-full bg-background/95 backdrop-blur p-0 border-0"
        aria-labelledby="mobile-menu-title"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-border/30">
            <h2 id="mobile-menu-title" className="font-heading font-bold text-lg">Menu</h2>
            <button
              onClick={closeMenu}
              className="p-2 text-foreground"
              aria-label="Zamknij menu"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-4 space-y-2 px-4">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((o) => !o)}
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services"
              className="flex w-full items-center justify-between px-4 py-3 rounded-lg text-foreground/70 hover:text-foreground hover:bg-background/50"
            >
              Usługi
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileServicesOpen && (
              <div id="mobile-services" className="pl-4 space-y-4 pb-2">
                {serviceGroups.map((group) => (
                  <section key={group.title}>
                    <h3 className="px-4 text-sm font-bold text-foreground">{group.title}</h3>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item.label}>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="block px-4 py-2.5 text-foreground/70 hover:text-foreground"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <span className="flex items-center justify-between px-4 py-2.5 text-foreground/40">
                              {item.label}
                              <span className="text-[10px] uppercase tracking-wide">wkrótce</span>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  (item as any).highlight
                    ? "text-mint-ink hover:text-mint-ink font-semibold hover:bg-lime-400/10"
                    : "text-foreground/70 hover:text-foreground hover:bg-background/50"
                }`}
              >
                {item.label}
                {(item as any).highlight && (
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse align-middle" />
                )}
              </button>
            ))}
            {toggleTheme && (
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center gap-2 px-4 py-3 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted"
              >
                {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                {theme === "dark" ? "Jasny motyw" : "Ciemny motyw"}
              </button>
            )}
            <button
              onClick={() => scrollToSection("#contact")}
              className="block w-full px-4 py-3 bg-gradient-to-r from-lime-400 to-lime-300 text-black rounded-lg font-medium hover:opacity-90 transition-opacity mt-4"
            >
              Zboostuj wyniki
            </button>
          </div>
        </div>
      </dialog>

      <div className="h-16 sm:h-20 lg:h-24" aria-hidden="true" />
    </>
  );
}