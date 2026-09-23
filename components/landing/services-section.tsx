"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./section-header";
import { ParticleVisualization } from "./viz";

const services = [
  {
    number: "01",
    title: "Sistemas a medida",
    description: "Software diseñado alrededor de cómo trabaja cada negocio.",
    tags: ["Gestión", "Dashboards", "Integraciones"],
  },
  {
    number: "02",
    title: "Desarrollo web",
    description: "Sitios y experiencias web para negocios, empresas y productos.",
    tags: ["Landing pages", "Catálogos", "SEO"],
  },
  {
    number: "03",
    title: "IA y automatización",
    description: "Automatización de tareas e integración de herramientas para mejorar procesos.",
    tags: ["Agentes IA", "Workflows", "APIs"],
  },
];

export function ServicesSection() {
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
      id="servicios"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-background overflow-hidden"
    >
      {/* Fondo reactivo sutil */}
      <div className="absolute inset-0 opacity-50" aria-hidden="true">
        <ParticleVisualization />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="01 · SERVICIOS"
          title="Software pensado para problemas reales."
          description="Soluciones a medida para empresas que quieren moverse más rápido y sin fricciones."
          visible={isVisible}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group flex flex-col justify-between p-8 rounded-2xl bg-[#141419] border border-border hover:border-primary/50 transition-all duration-300 glow-mint-hover ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-base font-bold text-primary">{service.number}</span>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary group-hover:underline"
                >
                  <span>Quiero este servicio</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}