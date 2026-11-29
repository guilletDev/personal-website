"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./i18n/language-context";

export function AboutSection() {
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
      id="sobre-mi"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-border bg-[#09090c] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Card perfil.config.ts */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative rounded-3xl bg-[#141419] border border-border p-6 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between mb-6 font-mono text-xs text-zinc-400">
                <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-primary">
                  {t.about.location}
                </span>
                <span className="text-zinc-500">{t.about.role1}</span>
              </div>

              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-b from-zinc-800/60 to-zinc-950 border border-border p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="space-y-3 font-mono text-xs text-zinc-400">
                  <div className="text-primary font-bold">// perfil.config.ts</div>
                  <div className="text-zinc-300 leading-relaxed">
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-400">builder</span> = {"{"}
                    <br />
                    &nbsp;&nbsp;name: <span className="text-primary">'Guille'</span>,
                    <br />
                    &nbsp;&nbsp;handle: <span className="text-primary">'@guilletdev'</span>,
                    <br />
                    &nbsp;&nbsp;role: <span className="text-primary">'Founder @ Xora'</span>,
                    <br />
                    &nbsp;&nbsp;focus: [
                    {t.about.codeFocus.map((f, i) => (
                      <span key={f} className="text-primary">'{f}'{i < t.about.codeFocus.length - 1 ? ", " : ""}</span>
                    ))}
                    ],
                    <br />
                    &nbsp;&nbsp;available: <span className="text-orange-400">true</span>
                    <br />
                    {"};"}
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-800/80">
                  <div className="text-white font-bold text-lg">Guille</div>
                  <div className="text-xs text-zinc-400 font-mono">
                    {t.about.role2}
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-[11px] font-mono text-primary">
                      {t.about.tagline}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Historia y filosofía */}
          <div className="lg:col-span-7">
            <div
              className={`transition-all duration-1000 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="font-mono text-xs text-primary uppercase tracking-wider mb-3">
                {t.about.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
                {t.about.title}
              </h2>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-8 leading-snug">
                {t.about.subtitle}
              </h3>
            </div>

            <div
              className={`space-y-5 text-sm sm:text-base text-zinc-400 mb-10 leading-relaxed transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {t.about.bullets.map((segments, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-sm bg-primary mt-2 flex-shrink-0" />
                  <p>
                    {segments.map((segment, j) =>
                      segment.hl ? (
                        <span key={j} className="text-white font-medium">
                          {segment.text}
                        </span>
                      ) : (
                        <span key={j}>{segment.text}</span>
                      )
                    )}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="https://www.linkedin.com/in/guillermo-trobiani-b93641305/"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 font-mono text-sm font-bold text-primary hover:underline transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span>{t.about.linkedin}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}