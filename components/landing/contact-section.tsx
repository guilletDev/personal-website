"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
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
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") || "").trim();
    const empresa = String(data.get("empresa") || "").trim();
    const plan = String(data.get("plan") || "").trim();
    const detalle = String(data.get("mensaje") || "").trim();

    const lines = [
      `Hola Guille! Soy ${nombre}.`,
      empresa ? `Mi negocio: ${empresa}.` : "",
      `Plan/Servicio de interés: ${plan}.`,
      detalle,
    ].filter(Boolean);

    window.open(
      `https://wa.me/543875274476?text=${encodeURIComponent(lines.join(" "))}`,
      "_blank",
      "noopener,noreferrer"
    );

    toast.success("¡Gracias! Te llevo a WhatsApp para enviar tu mensaje.", {
      description: "Te voy a responder a la brevedad.",
    });
    form.reset();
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
          description="Si tenés un proyecto en mente, querés contratar algún servicio o simplemente querés ver si hay algo para hacer juntos, escribime."
          visible={isVisible}
        />

        {/* Email directo + WhatsApp */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 mb-12 transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <a
                href="mailto:guilletdev@gmail.com"
                className="text-lg font-semibold text-white hover:text-primary transition-colors"
              >
                hola@guillet.dev
              </a>
              <p className="text-xs text-zinc-500 font-mono">Respondo habitualmente en menos de 24 hs.</p>
            </div>
          </div>
          <a
            href="https://wa.me/543875274476"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-[#02c77f] text-primary-foreground font-bold text-sm transition-all shadow-[0_4px_18px_rgba(0,223,143,0.25)] hover:-translate-y-0.5 active:translate-y-0"
          >
            Hablemos por WhatsApp
            <ArrowRight className="w-4 h-4" />
          </a>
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
            <label className={labelClass} htmlFor="plan">
              Plan / servicio de interés
            </label>
            <div className="relative">
              <select
                id="plan"
                name="plan"
                defaultValue="Otra consulta"
                className={`${inputClass} appearance-none cursor-pointer pr-10`}
              >
                <option value="Estándar" className="bg-zinc-900">Estándar</option>
                <option value="Dinámica" className="bg-zinc-900">Dinámica</option>
                <option value="Premium" className="bg-zinc-900">Premium</option>
                <option value="A medida" className="bg-zinc-900">A medida</option>
                <option value="Otra consulta" className="bg-zinc-900">Otra consulta</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="mensaje">
              Contame sobre tu negocio
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              required
              rows={4}
              placeholder="Ej: tengo un emprendimiento o local y quiero mostrar mis productos y recibir consultas..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-primary hover:bg-[#02c77f] text-primary-foreground font-mono font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Enviar por WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}