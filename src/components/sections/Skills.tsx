"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Code,
  Terminal,
  Smartphone,
  Database,
  Atom,
  FileCode,
  Layout,
  Server,
  Flame,
  BrainCircuit,
  Link,
  Bot,
  Sparkles,
  GitBranch,
  Send,
  Binary,
  Box,
  Layers,
  HardDrive,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/data/skills";
import { useCardSpotlight } from "@/lib/hooks";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Code,
  Terminal,
  Smartphone,
  Database,
  Atom,
  FileCode,
  Layout,
  Server,
  Flame,
  BrainCircuit,
  Link,
  Bot,
  Sparkles,
  GitBranch,
  Send,
  Binary,
  Box,
  Layers,
  HardDrive,
};

interface CategoryCardProps {
  category: typeof SKILL_CATEGORIES[number];
  idx: number;
}

function CategoryCard({ category, idx }: CategoryCardProps) {
  const spotlightRef = useCardSpotlight<HTMLDivElement>();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: idx * 0.08 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div
        ref={spotlightRef}
        className="glass-panel card-spotlight shimmer-hover p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 glass-panel-hover flex flex-col justify-between h-full transition-all duration-300 shadow-md group"
      >
        <div>
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 group-hover:scale-125 transition-transform" />
              <h3 className="text-base font-bold text-white tracking-wide group-hover:text-purple-300 transition-colors">
                {category.title}
              </h3>
            </div>
            <span className="text-[10px] font-mono text-purple-400/80 uppercase tracking-widest">
              {category.skills.length} skills
            </span>
          </div>

          <div className="space-y-3">
            {category.skills.map((skill) => {
              const IconComponent =
                (skill.iconName && ICON_MAP[skill.iconName]) || Code;
              return (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.02, x: 3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-200 group/skill ${
                    skill.highlight
                      ? "bg-purple-950/30 border-purple-500/40 hover:border-purple-400/70 hover:shadow-sm hover:shadow-purple-500/20"
                      : "bg-slate-900/60 border-slate-800/90 hover:border-purple-500/30 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-purple-400 group-hover/skill:text-purple-300 group-hover/skill:border-purple-500/40 transition-colors">
                      <IconComponent className="w-4 h-4 group-hover/skill:rotate-6 transition-transform" />
                    </div>
                    <span className="text-sm font-semibold text-slate-200 group-hover/skill:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-md font-bold transition-colors ${
                      skill.level === "Expert"
                        ? "bg-purple-900/50 text-purple-300 border border-purple-500/40 shadow-sm"
                        : "bg-slate-800/90 text-slate-400 border border-slate-700/70"
                    }`}
                  >
                    {skill.level}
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

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...SKILL_CATEGORIES.map((c) => c.title)];

  const filteredCategories =
    activeCategory === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === activeCategory);

  return (
    <section id="skills" className="py-20 relative z-10 bg-slate-950/40 border-y border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Technical Arsenal"
          title="Skills & Technologies"
          description="A comprehensive interactive matrix of my technical competencies across programming languages, AI frameworks, web, mobile, and core CS fundamentals."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-950/60 border border-purple-400/50 scale-105"
                  : "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 hover:bg-slate-800/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Futuristic Interactive Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, idx) => (
            <CategoryCard key={category.title} category={category} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
