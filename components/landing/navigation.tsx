"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Inicio", href: "#" },
  { name: "Servicios", href: "#servicios" },
  { name: "Trabajos", href: "#proyectos" },
  { name: "Planes", href: "#planes" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Preguntas", href: "#preguntas" },
  { name: "Contacto", href: "#contacto" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<"es" | "en">("es");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled
          ? "top-4 left-4 right-4"
          : "top-0 left-0 right-0"
      }`}
    >
      {/* z-50: el nav (logo + toggle) siempre queda por encima del overlay del menú móvil (z-40) */}
      <nav
        className={`relative z-50 mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-border rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 font-mono font-bold tracking-wider group">
            <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_#00df8f] animate-pulse" />
            <span className="text-sm sm:text-base text-white group-hover:text-primary transition-colors">
              Guille Trobiani
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[13px] font-mono uppercase tracking-tight transition-colors duration-300 relative group ${
                  isScrolled ? "text-foreground/70 hover:text-foreground" : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                    isScrolled ? "bg-primary" : "bg-primary"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Desktop CTA & Language Pill */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Pill — solo visual por ahora */}
            <div className="flex items-center bg-zinc-900 border border-border rounded-full p-1 text-[11px] font-mono text-zinc-400">
              <button
                type="button"
                onClick={() => setLang("es")}
                className={
                  lang === "es"
                    ? "px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground font-bold cursor-pointer"
                    : "px-2.5 py-0.5 rounded-full hover:text-white cursor-pointer transition"
                }
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={
                  lang === "en"
                    ? "px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground font-bold cursor-pointer"
                    : "px-2.5 py-0.5 rounded-full hover:text-white cursor-pointer transition"
                }
              >
                EN
              </button>
            </div>
            <Button
              asChild
              size="sm"
              className="group rounded-full bg-primary hover:bg-[#02c77f] text-primary-foreground px-5 h-9 text-xs font-semibold shadow-[0_4px_18px_rgba(0,223,143,0.25)] hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <a href="#contacto">
                Hablemos
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors duration-500 z-[60] ${
              isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"
            }`}
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8">
          {/* Navigation Links */}
          <div className="flex-1 flex flex-col justify-center gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-5xl font-display font-bold text-foreground hover:text-primary transition-all duration-500 ${
                  isMobileMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Bottom CTAs */}
          <div
            className={`flex gap-4 pt-8 border-t border-border transition-all duration-500 ${
              isMobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? "450ms" : "0ms" }}
          >
            <Button
              asChild
              className="group flex-1 bg-primary hover:bg-[#02c77f] text-primary-foreground rounded-full h-14 text-base font-semibold"
            >
              <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)}>
                Hablemos
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="flex-1 rounded-full h-14 text-base"
            >
              <a href="#proyectos" onClick={() => setIsMobileMenuOpen(false)}>
                Ver proyectos
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}