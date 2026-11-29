"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, FileText, MessageCircle } from "lucide-react";
import { SectionHeader } from "./section-header";

const faqs = [
  {
    q: "¿Cómo arrancamos un proyecto?",
    a: "Me escribís por WhatsApp o desde el formulario y coordinamos una charla inicial sin cargo. De ahí sale una propuesta con alcance, precio y tiempos por escrito, antes de escribir una sola línea de código.",
  },
  {
    q: "¿Cuánto tarda una web o un sistema?",
    a: "Orientativo: una web Estándar se entrega en 2 a 3 semanas y una Dinámica en 4 a 6. Los proyectos a medida se dividen en hitos para que veas avance real desde la primera semana.",
  },
  {
    q: "¿El dominio y el hosting son míos?",
    a: "Sí. El primer año va incluido en todos los planes y lo gestiono por vos, pero todo queda registrado a tu nombre. Después lo renovás a costo real, sin ataduras.",
  },
  {
    q: "¿Puedo actualizar el contenido yo mismo?",
    a: "En los planes Dinámica y Premium sí: tenés un panel simple para cambiar fotos, precios y textos desde el celular, sin tocar código ni depender de nadie.",
  },
  {
    q: "¿Y si quiero vender o recibir pedidos?",
    a: "Se puede empezar con una web y evolucionar hacia un catálogo digital con pedidos por WhatsApp, panel de administración y precios por variantes. El sistema crece con tu negocio, sin rehacer desde cero.",
  },
  {
    q: "¿Cómo son los pagos?",
    a: "Los planes se abonan 50% al arrancar y 50% al publicar. En proyectos a medida se define un plan por hitos, siempre por escrito y antes de cada etapa.",
  },
  {
    q: "¿Con quién trabajo durante el proyecto?",
    a: "Conmigo, directo. No hay intermediarios ni capas de gestión: hablás con la misma persona que diseña, programa y publica tu proyecto.",
  },
];

const garantias = [
  {
    Icon: MessageCircle,
    title: "Charla inicial sin cargo",
    text: "Me contás tu idea y te digo con honestidad si es para mí, sin compromiso.",
  },
  {
    Icon: FileText,
    title: "Alcance claro desde el inicio",
    text: "Sabés qué incluye, qué no y cuánto cuesta antes de arrancar. Sin sorpresas.",
  },
  {
    Icon: CheckCircle2,
    title: "Validación antes de publicar",
    text: "Nada sale a producción sin que lo pruebes y lo apruebes primero.",
  },
];

export function FaqSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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
      id="preguntas"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-[#0a0a0d] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="PREGUNTAS FRECUENTES"
          title="Preguntas frecuentes"
          description="Lo que conviene saber antes de empezar."
          visible={isVisible}
        />

        {/* Acordeón — un ítem abierto a la vez */}
        <div className="max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div
                  className={`rounded-2xl bg-[#141419] border transition-colors duration-300 ${
                    isOpen ? "border-primary/30" : "border-border hover:border-primary/20"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-primary shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-6 text-sm text-zinc-400 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Garantías */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {garantias.map(({ Icon, title, text }, index) => (
            <div
              key={title}
              className={`p-6 rounded-2xl bg-[#141419]/60 border border-border flex items-start gap-4 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${600 + index * 100}ms` }}
            >
              <span className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                <Icon className="w-4 h-4" />
              </span>
              <div>
                <div className="text-sm font-bold text-white mb-1">{title}</div>
                <div className="text-sm text-zinc-400 leading-relaxed">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
