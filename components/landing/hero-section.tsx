"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AsciiScene } from "./ascii-scene";

function BlurWord({ word, trigger }: { word: string; trigger: number }) {
  const letters = word.split("");
  const STAGGER = 45;      // ms between each letter
  const DURATION = 500;    // blur+opacity fade duration per letter
  const GRADIENT_HOLD = STAGGER * letters.length + DURATION + 200;

  const [letterStates, setLetterStates] = useState<{ opacity: number; blur: number }[]>(
    letters.map(() => ({ opacity: 0, blur: 20 }))
  );
  const [showGradient, setShowGradient] = useState(true);
  const framesRef = useRef<number[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // reset
    framesRef.current.forEach(cancelAnimationFrame);
    timersRef.current.forEach(clearTimeout);
    framesRef.current = [];
    timersRef.current = [];

    setLetterStates(letters.map(() => ({ opacity: 0, blur: 20 })));
    setShowGradient(true);

    // stagger each letter
    letters.forEach((_, i) => {
      const t = setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setLetterStates(prev => {
            const next = [...prev];
            next[i] = { opacity: eased, blur: 20 * (1 - eased) };
            return next;
          });
          if (progress < 1) {
            const id = requestAnimationFrame(tick);
            framesRef.current.push(id);
          }
        };
        const id = requestAnimationFrame(tick);
        framesRef.current.push(id);
      }, i * STAGGER);
      timersRef.current.push(t);
    });

    // remove gradient once all letters are settled
    const gt = setTimeout(() => setShowGradient(false), GRADIENT_HOLD);
    timersRef.current.push(gt);

    return () => {
      framesRef.current.forEach(cancelAnimationFrame);
      timersRef.current.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  // gradient colours cycling across letter positions — rampa esmeralda
  const gradientColors = ["#00df8f", "#34d399", "#6ee7b7", "#02c77f", "#00df8f"];

  return (
    <>
      {letters.map((char, i) => {
        const colorIndex = (i / Math.max(letters.length - 1, 1)) * (gradientColors.length - 1);
        const lower = Math.floor(colorIndex);
        const upper = Math.min(lower + 1, gradientColors.length - 1);
        const t = colorIndex - lower;

        // lerp hex colours
        const hex2rgb = (hex: string) => {
          const r = parseInt(hex.slice(1, 3), 16);
          const g = parseInt(hex.slice(3, 5), 16);
          const b = parseInt(hex.slice(5, 7), 16);
          return [r, g, b];
        };
        const [r1, g1, b1] = hex2rgb(gradientColors[lower]);
        const [r2, g2, b2] = hex2rgb(gradientColors[upper]);
        const r = Math.round(r1 + (r2 - r1) * t);
        const g = Math.round(g1 + (g2 - g1) * t);
        const b = Math.round(b1 + (b2 - b1) * t);

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: letterStates[i]?.opacity ?? 0,
              filter: `blur(${letterStates[i]?.blur ?? 20}px)`,
              color: showGradient ? `rgb(${r},${g},${b})` : "#00df8f",
              transition: "color 0.4s ease",
            }}
          >
            {char}
          </span>
        );
      })}
    </>
  );
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden bg-background bg-grid-tech">
      {/* Ambient glow esmeralda */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-primary/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Composición técnica: torus knot ASCII animado, lado derecho */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 w-[48%]">
          <AsciiScene />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
        {/* Eyebrow */}
        <div
          className={`mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
            <span className="tracking-wider">// SOFTWARE DEVELOPER · FOUNDER @XORA</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              DISPONIBLE PARA PROYECTOS
            </span>
          </div>
        </div>

        {/* Main headline */}
        <div className="mb-10">
          <h1
            className={`text-left text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Construyo sistemas <br className="hidden sm:inline" />
            <span className="inline-block">
              <BlurWord word="a medida" trigger={0} />
            </span>{" "}
            y webs <br className="hidden sm:inline" />
            para negocios<span className="typing-cursor" />
          </h1>
        </div>

        {/* Subtítulo */}
        <p
          className={`text-base sm:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Desarrollo software para resolver necesidades concretas de cada negocio.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-wrap items-center gap-4 sm:gap-6 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="#contacto"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-primary hover:bg-[#02c77f] text-primary-foreground font-bold text-sm sm:text-base transition-all shadow-[0_4px_22px_rgba(0,223,143,0.3)] hover:-translate-y-0.5 active:translate-y-0"
          >
            Hablemos de tu proyecto
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-card hover:bg-[#18181f] text-zinc-300 hover:text-white border border-border font-semibold text-sm sm:text-base transition-all"
          >
            Ver proyectos
          </a>
        </div>
      </div>
    </section>
  );
}