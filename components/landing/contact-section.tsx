"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "./section-header";

const inputClass =
  "w-full px-4 py-3.5 rounded-xl bg-zinc-900 text-white placeholder-zinc-500 border border-border focus:border-primary/50 focus:ring-2 focus:ring-primary/20 outline-none text-sm font-sans transition-all";

const labelClass =
  "block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1.5";

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("¡Gracias! Tu mensaje fue enviado con éxito.", {
      description: "Te voy a responder a la brevedad.",
    });
    e.currentTarget.reset();
  };

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-background overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="05 · CONTACTO"
          title="Hablemos."
          description="Si tenés un problema que puede resolverse con software, contame qué necesitás."
          visible={isVisible}
        />

        {/* Email directo */}
        <div
          className={`flex items-center gap-4 mb-12 transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
            <Mail className="w-4 h-4" />
          </span>
          <div>
            <a
              href="mailto:hola@guillet.dev"
              className="text-lg font-semibold text-white hover:text-primary transition-colors"
            >
              hola@guillet.dev
            </a>
            <p className="text-xs text-zinc-500 font-mono">Respondo habitualmente en menos de 24 hs.</p>
          </div>
        </div>

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          className={`space-y-4 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="nombre">
                Nombre
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                placeholder="Tu nombre"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="empresa">
                Empresa / negocio
              </label>
              <input
                id="empresa"
                name="empresa"
                type="text"
                placeholder="Tu empresa o emprendimiento"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="hola@tuempresa.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="mensaje">
              ¿Qué necesitás?
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              required
              rows={4}
              placeholder="Contame brevemente sobre tu negocio y el desafío que tenés..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-primary hover:bg-[#02c77f] text-primary-foreground font-mono font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Enviar mensaje</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}