"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  FileCode,
  Layout,
  GitBranch,
  Send,
  Cpu,
  Sparkles,
  Link,
  Server,
  Zap,
  Database,
  Flame,
  Code2,
  Smartphone,
  Terminal,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TOOLKIT_DATA } from "@/data/achievements";
import { GithubIcon } from "@/components/ui/Icons";
import { useTilt, useCardSpotlight } from "@/lib/hooks";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  FileCode,
  Layout,
  GitBranch,
  Github: GithubIcon,
  Send,
  Cpu,
  Sparkles,
  Link,
  Server,
  Zap,
  Database,
  Flame,
  Code2,
  Smartphone,
};

interface ToolkitCardProps {
  cat: typeof TOOLKIT_DATA[number];
  idx: number;
}

function ToolkitCard({ cat, idx }: ToolkitCardProps) {
  const tiltRef = useTilt<HTMLDivElement>({ maxTilt: 6, scale: 1.01 });
  const spotlightRef = useCardSpotlight<HTMLDivElement>();

  const setRefs = (node: HTMLDivElement | null) => {
    (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    (spotlightRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: idx * 0.08 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div
        ref={setRefs}
        className="glass-panel card-spotlight shimmer-hover p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 glass-panel-hover flex flex-col justify-between h-full transition-all duration-300 shadow-md group"
      >
        <div>
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-purple-950/70 border border-purple-500/30 text-purple-400 group-hover:text-purple-300 group-hover:scale-110 transition-all">
                <Terminal className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-purple-300 transition-colors">
                {cat.category}
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              {cat.tools.length} Tools
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {cat.tools.map((tool) => {
              const IconComponent = ICON_MAP[tool.icon] || Code;

              return (
                <motion.div
                  key={tool.name}
                  whileHover={{ scale: 1.04, y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/90 hover:border-purple-500/40 hover:bg-slate-900 transition-all flex items-center gap-3 group/tool shadow-sm cursor-default"
                >
                  <div className="p-2 rounded-lg bg-slate-950 text-purple-400 group-hover/tool:text-purple-300 group-hover/tool:scale-110 group-hover/tool:border-purple-500/40 transition-all border border-slate-800/60">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200 group-hover/tool:text-white transition-colors">
                    {tool.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Toolkit() {
  return (
    <section id="toolkit" className="py-20 relative z-10 bg-slate-950/40 border-y border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Tech Ecosystem"
          title="My Developer Toolkit"
          description="A futuristic overview of core development tools, AI frameworks, backend engines, databases, and client technology stack."
        />

        {/* 5 Specific Toolkit Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOLKIT_DATA.map((cat, idx) => (
            <ToolkitCard key={cat.category} cat={cat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
