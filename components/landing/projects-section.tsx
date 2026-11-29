"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./section-header";
import { CatalixMockup, CostoReposteroMockup, MaryMasaMockup } from "./project-visuals";
import { useLang } from "./i18n/language-context";

// Visual y enlace directo de cada proyecto (invariantes al idioma)
const projectVisuals = [
  { Visual: CatalixMockup, ctaHref: "https://catalix.app" },
  { Visual: CostoReposteroMockup, ctaHref: "https://www.costorepostero.com/" },
  { Visual: MaryMasaMockup, ctaHref: "https://maryalamasa.com/" },
];

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLang();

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
          eyebrow={t.trabajos.eyebrow}
          title={t.trabajos.title}
          description={t.trabajos.description}
          visible={isVisible}
        />

        <div className="space-y-12">
          {t.trabajos.items.map((project, index) => {
            const { Visual, ctaHref } = projectVisuals[index];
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
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="font-mono text-xs text-primary tracking-wider uppercase">
                          {project.category}
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wide ${
                            project.plan.premium
                              ? "bg-primary/10 border border-primary/25 text-primary"
                              : "bg-zinc-900 border border-zinc-800 text-zinc-300"
                          }`}
                        >
                          {project.plan.label}
                        </span>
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
                        href={ctaHref}
                        target={ctaHref.startsWith("http") ? "_blank" : undefined}
                        rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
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
                      href={ctaHref}
                      target={ctaHref.startsWith("http") ? "_blank" : undefined}
                      rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={project.cta}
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