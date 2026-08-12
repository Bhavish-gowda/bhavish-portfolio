import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  className?: string;
  center?: boolean;
}

export function SectionHeading({
  subtitle,
  title,
  description,
  className,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", center && "text-center", className)}>
      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-purple-400 bg-purple-950/40 border border-purple-800/40 mb-4">
        <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
