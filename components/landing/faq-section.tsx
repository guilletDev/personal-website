"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, FileText, MessageCircle } from "lucide-react";
import { SectionHeader } from "./section-header";
import { useLang } from "./i18n/language-context";

// Iconos de las garantías (invariantes al idioma)
const garantiaIcons = [MessageCircle, FileText, CheckCircle2];

export function FaqSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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
      id="preguntas"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-[#0a0a0d] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          description={t.faq.description}
          visible={isVisible}
        />

        {/* Acordeón — un ítem abierto a la vez */}
        <div className="max-w-3xl space-y-3">
          {t.faq.items.map((faq, index) => {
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
          {t.faq.garantias.map((garantia, index) => {
            const Icon = garantiaIcons[index];
            return (
              <div
                key={garantia.title}
                className={`p-6 rounded-2xl bg-[#141419]/60 border border-border flex items-start gap-4 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <span className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-white mb-1">{garantia.title}</div>
                  <div className="text-sm text-zinc-400 leading-relaxed">{garantia.text}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
