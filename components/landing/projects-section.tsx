"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./section-header";
import { XoraPedidosMockup, CostoReposteroMockup, MaryMasaMockup } from "./project-visuals";

const projects = [
  {
    category: "SISTEMA SAAS & E-COMMERCE",
    name: "Xora Pedidos",
    description:
      "Catálogo interactivo y sistema centralizado de pedidos para negocios gastronómicos. Reduce drásticamente los tiempos de toma de pedidos por WhatsApp y sincroniza cocina con caja en tiempo real.",
    tags: ["Next.js", "TypeScript", "Supabase", "WhatsApp API"],
    cta: "Ver caso de estudio",
    Visual: XoraPedidosMockup,
  },
  {
    category: "HERRAMIENTA DE GESTIÓN & ESCALABILIDAD",
    name: "Costo Repostero",
    description:
      "Herramienta especializada para calcular costos exactos de ingredientes, mermas de producción y márgenes de ganancia reales en gastronomía dulce y panadería.",
    tags: ["TypeScript", "React", "Calculadoras dinámicas", "Export PDF/Excel"],
    cta: "Ver demo en vivo",
    Visual: CostoReposteroMockup,
  },
  {
    category: "DESARROLLO WEB & CATÁLOGO DIGITAL",
    name: "Mary a la Masa",
    description:
      "Catálogo digital de alta conversión y experiencia visual fluida para panadería artesanal. Optimizado para smartphones con ruteo directo a pedidos de WhatsApp.",
    tags: ["Web Design", "Mobile First", "SEO Local", "Fast CDN"],
    cta: "Visitar sitio web",
    Visual: MaryMasaMockup,
  },
];

export function ProjectsSection() {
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
      id="proyectos"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-[#0a0a0d] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="02 · PROYECTOS"
          title="Algunas cosas que estoy construyendo."
          description="Productos y casos reales donde el diseño de producto, el código y la visión de negocio se encuentran."
          visible={isVisible}
        />

        <div className="space-y-12">
          {projects.map((project, index) => {
            const { Visual } = project;
            return (
              <article
                key={project.name}
                className={`p-6 sm:p-10 rounded-3xl bg-[#141419] border border-border hover:border-primary/40 transition-all duration-300 group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Información */}
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-xs text-primary tracking-wider uppercase mb-3">
                        {project.category}
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-2 text-sm font-bold font-mono text-primary group-hover:translate-x-1 transition-transform"
                      >
                        <span>{project.cta}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>

                  {/* Mockup visual */}
                  <div className="lg:col-span-6">
                    <Visual />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}