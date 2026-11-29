"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { SectionHeader } from "./section-header";

const plans = [
  {
    name: "Estándar",
    price: "US$ 349",
    period: "pago único",
    description: "Para que te encuentren y te consulten",
    items: [
      "Una página clara que explica qué hacés y por qué elegirte",
      "Consultas directas por WhatsApp y formulario",
      "Preparada para Google y para compartir en redes",
      "Dominio y hosting el primer año",
    ],
    cta: "Empezar con Estándar",
    waMessage: "Hola! Me interesa el plan Estándar para mi negocio.",
    featured: false,
  },
  {
    name: "Dinámica",
    price: "US$ 749",
    period: "pago único",
    description: "Para mostrar tu oferta y mantenerla al día",
    items: [
      "Todo lo de la Estándar",
      "Catálogo de productos o servicios",
      "Panel simple para actualizar fotos y precios desde el celular",
      "Hasta 5 secciones",
    ],
    cta: "Empezar con Dinámica",
    waMessage: "Hola! Me interesa el plan Dinámica para mi negocio.",
    featured: true,
  },
  {
    name: "Premium",
    price: "US$ 1.390",
    period: "pago único",
    description: "Para vender y cobrar online",
    items: [
      "Todo lo de la Dinámica",
      "Carrito y cobro con Mercado Pago",
      "Stock, pedidos y envíos en el mismo panel",
      "Cupones y avisos automáticos por mail",
    ],
    cta: "Empezar con Premium",
    waMessage: "Hola! Me interesa el plan Premium para vender y cobrar online.",
    featured: false,
  },
  {
    name: "A medida",
    price: "A cotizar",
    period: null,
    description: "Para ideas que no entran en un plan",
    items: [
      "Apps y plataformas con usuarios propios",
      "Inteligencia artificial aplicada a tu negocio",
      "Integraciones con tus sistemas",
      "Acompañamiento mensual opcional",
    ],
    cta: "Contame tu idea",
    waMessage: "Hola! Tengo una idea que no entra en un plan y quiero contarte qué necesito.",
    featured: false,
  },
];

const impulsoWaMessage =
  "Hola! Estoy lanzando un emprendimiento y quiero consultar por las condiciones especiales para negocios nuevos.";

const waLink = (message: string) =>
  `https://wa.me/543875274476?text=${encodeURIComponent(message)}`;

export function PlansSection() {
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

  return (
    <section
      id="planes"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-background overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="PLANES"
          title="Elegí cómo querés empezar"
          description="Todos los planes incluyen diseño propio, versión para celular, dominio y hosting el primer año. Si tu negocio crece, ampliamos sobre lo que ya tenés."
          visible={isVisible}
        />

        {/* Cards de planes */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`relative flex h-full flex-col p-6 sm:p-8 rounded-2xl bg-[#141419] border transition-all duration-300 glow-mint-hover ${
                  plan.featured
                    ? "border-primary/40"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {plan.featured && (
                  <span className="self-center mb-5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono font-bold tracking-wide">
                    LA MÁS ELEGIDA
                  </span>
                )}

                <h3 className="text-lg font-bold text-white">{plan.name}</h3>

                <div className="flex items-baseline gap-2 mt-3">
                  <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                  {plan.period && (
                    <span className="text-xs text-zinc-500 font-mono">{plan.period}</span>
                  )}
                </div>

                <p className="text-sm text-zinc-400 mt-2">{plan.description}</p>

                <div className="border-t border-zinc-800/80 my-6" />

                <ul className="space-y-3">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-zinc-300 leading-relaxed">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href={waLink(plan.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center w-full h-11 rounded-full font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 ${
                      plan.featured
                        ? "bg-primary hover:bg-[#02c77f] text-primary-foreground shadow-[0_4px_18px_rgba(0,223,143,0.25)]"
                        : "bg-card hover:bg-[#18181f] text-zinc-300 hover:text-white border border-border"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impulso inicial — callout compacto */}
        <div
          className={`mt-12 rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] text-primary tracking-wider mb-2">
              // IMPULSO INICIAL
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              Un impulso para negocios que recién empiezan
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Si estás lanzando tu emprendimiento y el presupuesto todavía no acompaña, escribime.
              Tengo condiciones especiales para negocios nuevos, para que arranques con una web
              profesional desde el primer día.
            </p>
          </div>
          <a
            href={waLink(impulsoWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center shrink-0 px-6 h-11 rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground font-bold text-sm transition-all hover:-translate-y-0.5"
          >
            Consultar condiciones
          </a>
        </div>
      </div>
    </section>
  );
}
