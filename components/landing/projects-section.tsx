"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./section-header";
import { CatalixMockup, CostoReposteroMockup, MaryMasaMockup } from "./project-visuals";

const projects = [
  {
    category: "SAAS MULTI-TENANT & CATÁLOGOS DIGITALES",
    name: "Catalix",
    description:
      "SaaS multi-tenant de catálogos digitales con panel de administración, compresión de imágenes WebP del lado del cliente, precios por variantes y cierre de pedidos por WhatsApp.",
    tags: ["Next.js", "TypeScript", "Supabase", "WhatsApp API"],
    cta: "Visitar catalix.app",
    ctaHref: "https://catalix.app",
    Visual: CatalixMockup,
  },
  {
    category: "HERRAMIENTA DE GESTIÓN & ESCALABILIDAD",
    name: "Costo Repostero",
    description:
      "Herramienta especializada para calcular costos exactos de ingredientes, mermas de producción y márgenes de ganancia reales en gastronomía dulce y panadería.",
    tags: ["TypeScript", "React", "Calculadoras dinámicas", "Export PDF/Excel"],
    cta: "Visitar costorepostero.com",
    ctaHref: "https://www.costorepostero.com/",
    Visual: CostoReposteroMockup,
  },
  {
    category: "DESARROLLO WEB & CATÁLOGO DIGITAL",
    name: "Mary a la Masa",
    description:
      "Catálogo digital de alta conversión y experiencia visual fluida para panadería artesanal. Optimizado para smartphones con ruteo directo a pedidos de WhatsApp.",
    tags: ["Web Design", "Mobile First", "SEO Local", "Fast CDN"],
    cta: "Visitar maryalamasa.com",
    ctaHref: "https://maryalamasa.com/",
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
          eyebrow="02 · TRABAJOS"
          title="Trabajos reales, corriendo en producción."
          description="Sistemas y webs desarrollados para resolver desafíos concretos de negocios distintos, funcionando hoy en producción y generando valor real."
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
                        href={project.ctaHref}
                        target={project.ctaHref.startsWith("http") ? "_blank" : undefined}
                        rel={project.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 text-sm font-bold font-mono text-primary group-hover:translate-x-1 transition-transform"
                      >
                        <span>{project.cta}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>

                  {/* Mockup visual — clickeable, redirige al sitio del proyecto */}
                  <div className="lg:col-span-6">
                    <a
                      href={project.ctaHref}
                      target={project.ctaHref.startsWith("http") ? "_blank" : undefined}
                      rel={project.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={`Visitar ${project.name}`}
                      className="block cursor-pointer"
                    >
                      <Visual />
                    </a>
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