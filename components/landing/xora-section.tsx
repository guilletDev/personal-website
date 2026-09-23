"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const xoraTags = [
  "● Sistemas a Medida",
  "● Automatización & Agentes",
  "● Webs de Alta Conversión",
];

export function XoraSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="xora"
      ref={sectionRef}
      className="relative py-20 lg:py-28 border-t border-border bg-background overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`relative p-8 sm:p-14 rounded-3xl bg-[#141419] border border-border/80 overflow-hidden shadow-2xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
          onMouseMove={handleMouseMove}
        >
          {/* Glow ambiental esmeralda */}
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          {/* Spotlight que sigue al cursor */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(0, 223, 143, 0.25), transparent 40%)`,
            }}
          />

          <div className="relative z-10 max-w-3xl">
            <div className="font-mono text-xs text-primary tracking-wider uppercase mb-3">
              // EMPRESA & PRODUCT BUILDER
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
              También estoy construyendo Xora.
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-8">
              Xora es mi empresa de desarrollo de software, enfocada en sistemas a medida,
              desarrollo web, IA y automatización.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-10">
              {xoraTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/25"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://xora.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Conocer Xora (xora.com.ar)
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}