"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./section-header";

const steps = [
  {
    number: "01",
    title: "Entender",
    description: "Conocer el negocio, el problema y qué necesita realmente.",
  },
  {
    number: "02",
    title: "Diseñar",
    description: "Definir la solución antes de empezar a construir.",
  },
  {
    number: "03",
    title: "Construir",
    description: "Desarrollar y probar el software.",
  },
  {
    number: "04",
    title: "Lanzar",
    description: "Poner la solución en funcionamiento y seguir mejorándola.",
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="proceso"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-[#09090c] overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="03 · PROCESO"
          title="Del problema al software."
          description="Trabajo directo, alcance cerrado y entregado en semanas, no en meses."
          visible={isVisible}
        />

        {/* 4 etapas numeradas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {steps.map((step, index) => (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`relative text-left p-7 lg:p-8 border rounded-2xl transition-all duration-500 ${
                activeStep === index
                  ? "bg-[#141419] border-primary/60"
                  : "bg-[#141419] border-border hover:border-primary/40"
              } ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span
                  className={`w-8 h-8 rounded-full border font-mono text-xs font-bold flex items-center justify-center transition-colors duration-300 ${
                    activeStep === index
                      ? "bg-primary/10 border-primary/30 text-primary"
                      : "bg-white/5 border-white/10 text-zinc-500"
                  }`}
                >
                  {step.number}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">FASE {step.number}</span>
                <div className="flex-1 h-px bg-white/10 overflow-hidden">
                  {activeStep === index && (
                    <div className="h-full bg-primary/50 animate-progress" />
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p
                className={`text-zinc-400 text-sm leading-relaxed transition-opacity duration-300 ${
                  activeStep === index ? "opacity-100" : "opacity-60"
                }`}
              >
                {step.description}
              </p>

              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-primary transition-transform duration-500 origin-left rounded-b-2xl ${
                  activeStep === index ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* CTA central */}
        <div className={`flex justify-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-primary hover:bg-[#02c77f] text-primary-foreground font-bold text-sm sm:text-base transition-all shadow-[0_4px_20px_rgba(0,223,143,0.3)] hover:-translate-y-0.5 active:translate-y-0"
          >
            Empecemos a trabajar juntos
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress 6s linear forwards;
        }
      `}</style>
    </section>
  );
}