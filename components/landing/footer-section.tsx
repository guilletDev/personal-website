"use client";

import { ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import { useEffect, useRef } from "react";

const footerLinks = {
  Navegación: [
    { name: "Inicio", href: "#" },
    { name: "Servicios", href: "#servicios" },
    { name: "Proyectos", href: "#proyectos" },
    { name: "Sobre mí", href: "#sobre-mi" },
    { name: "Xora", href: "#xora" },
  ],
  Servicios: [
    { name: "Sistemas a medida", href: "#servicios" },
    { name: "Desarrollo web", href: "#servicios" },
    { name: "IA y automatización", href: "#servicios" },
    { name: "Contacto", href: "#contacto" },
  ],
};

const socialLinks = [
  { name: "GitHub", href: "https://github.com", Icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { name: "X", href: "https://x.com", Icon: Twitter },
];

function AnimatedWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(0, 223, 143, 0.3)";
      ctx.lineWidth = 1;

      for (let wave = 0; wave < 3; wave++) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 5) {
          const y =
            height * 0.5 +
            Math.sin(x * 0.01 + time + wave * 0.5) * 30 +
            Math.sin(x * 0.02 + time * 1.5 + wave) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      time += 0.02;
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

export function FooterSection() {
  return (
    <footer className="relative bg-[#070709]">
      {/* Onda esmeralda sutil */}
      <div className="relative h-20 opacity-40" aria-hidden="true">
        <AnimatedWaveCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#070709]" />
      </div>

      {/* Footer content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <a href="#" className="inline-flex items-center gap-2.5 font-mono font-bold tracking-wider mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_#00df8f] animate-pulse" />
                <span className="text-sm sm:text-base text-white">Guille Trobiani</span>
              </a>

              <p className="text-white/50 leading-relaxed mb-8 max-w-xs text-sm">
                Software a medida, desarrollo web y automatizaciones con IA para negocios que buscan escalar de verdad.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={name}
                    className="w-10 h-10 rounded-full bg-zinc-900 border border-border flex items-center justify-center text-zinc-400 hover:text-white hover:border-primary transition"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="md:col-span-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-6">
                  {title}
                </h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-zinc-300 hover:text-primary transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Conectemos */}
            <div className="md:col-span-2 flex flex-col md:items-end justify-between">
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 md:text-right">
                  Conectemos
                </h3>
                <a
                  href="mailto:guilletdev@gmail.com"
                  className="inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-primary transition-colors"
                >
                  hola@guillet.dev
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href="#contacto"
                  className="inline-flex w-fit items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-[#02c77f] text-primary-foreground font-bold text-xs transition-all shadow-[0_4px_18px_rgba(0,223,143,0.25)] hover:-translate-y-0.5"
                >
                  Hablemos
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; 2026 Guille · Founder @ Xora
          </p>

          <div className="flex items-center gap-4 text-sm text-white/30">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Disponible para proyectos
            </span>
            <span className="font-mono text-white/20">guillet.dev</span>
          </div>
        </div>
      </div>
    </footer>
  );
}