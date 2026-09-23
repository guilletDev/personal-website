"use client";

import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  visible?: boolean;
}

export function SectionHeader({ eyebrow, title, description, visible = true }: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-zinc-800/60 gap-6 transition-all duration-1000 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div>
        <div className="font-mono text-xs text-primary uppercase tracking-wider mb-3">
          // {eyebrow}
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-xl">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-sm sm:text-base text-zinc-400 max-w-sm font-normal">
          {description}
        </p>
      )}
    </div>
  );
}