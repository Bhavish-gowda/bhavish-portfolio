"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Code, CheckCircle2, Sparkles, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";
import { useTilt, useCardSpotlight } from "@/lib/hooks";

interface HighlightCardProps {
  card: {
    title: string;
    subtitle: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
    color: string;
    borderColor: string;
  };
  idx: number;
}

function HighlightCard({ card, idx }: HighlightCardProps) {
  const tiltRef = useTilt<HTMLDivElement>({ maxTilt: 8, scale: 1.03 });
  const spotlightRef = useCardSpotlight<HTMLDivElement>();
  const Icon = card.icon;

  const setRefs = (node: HTMLDivElement | null) => {
    (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    (spotlightRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.12 }}
      viewport={{ once: true }}
    >
      <div
        ref={setRefs}
        className={`glass-panel card-spotlight shimmer-hover p-6 rounded-2xl border ${card.borderColor} bg-gradient-to-br ${card.color} relative overflow-hidden group transition-all duration-300 shadow-lg hover:shadow-purple-950/40`}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700/60 flex items-center justify-center text-purple-400 group-hover:text-white group-hover:border-purple-500/60 group-hover:scale-110 transition-all shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
          <span className="text-[11px] uppercase tracking-wider font-semibold font-mono px-2.5 py-1 rounded-full bg-slate-900/90 text-purple-300 border border-purple-500/30 shadow-sm">
            {card.badge}
          </span>
        </div>
        <h3 className="text-3xl font-extrabold text-white mb-1 tracking-tight group-hover:text-purple-200 transition-colors">
          {card.title}
        </h3>
        <p className="text-sm font-semibold text-purple-300 mb-2">
          {card.subtitle}
        </p>
        <p className="text-xs text-slate-400 leading-relaxed">
          {card.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const HIGHLIGHT_CARDS = [
    {
      title: "9.80 CGPA",
      subtitle: "Academic Excellence",
      description: "BMS Institute of Technology & Management",
      icon: GraduationCap,
      badge: "Top Rank",
      color: "from-purple-500/20 to-indigo-500/10",
      borderColor: "border-purple-500/30",
    },
    {
      title: "300+ LeetCode",
      subtitle: "Problems Solved · 2 Badges",
      description: "Strong Algorithms & Data Structures foundation",
      icon: Code,
      badge: "2 Badges",
      color: "from-blue-500/20 to-cyan-500/10",
      borderColor: "border-blue-500/30",
    },
    {
      title: "2 Hackathon Podiums",
      subtitle: "State & Institutional",
      description: "AI & Mobile App Innovation winner",
      icon: Award,
      badge: "Podium Winner",
      color: "from-emerald-500/20 to-teal-500/10",
      borderColor: "border-emerald-500/30",
    },
  ];

  const INTERESTS = [
    "Software Engineering Architecture",
    "AI/ML Systems & RAG Pipelines",
    "Full-Stack Web Development",
    "Mobile Application Development",
    "DSA & Competitive Problem Solving",
  ];

  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="About Me"
          title="Computer Science Undergraduate & Problem Solver"
          description="Passionate about building scalable software solutions, intelligent AI systems, and elegant cross-platform applications."
        />

        {/* 3 Highlight Cards with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {HIGHLIGHT_CARDS.map((card, idx) => (
            <HighlightCard key={card.title} card={card} idx={idx} />
          ))}
        </div>

        {/* Bio & Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-purple-500/20 flex flex-col justify-between hover:border-purple-500/40 transition-colors shadow-lg"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                Academic Background
              </div>
              <h3 className="text-2xl font-bold text-white">
                Pursuing B.E. in Computer Science & Engineering
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Currently in my undergraduate studies at{" "}
                <strong className="text-white">{PROFILE.institution}</strong>.
                Combining rigorous academic excellence (CGPA {PROFILE.cgpa}) with hands-on software engineering projects, deep learning research, and algorithm optimization.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400 font-mono">Location</p>
                <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">Degree</p>
                <p className="text-sm font-semibold text-white">{PROFILE.degree}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">Status</p>
                <p className="text-sm font-semibold text-emerald-400">Pursuing B.E.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-indigo-500/20 hover:border-indigo-500/40 transition-colors shadow-lg"
          >
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4" />
              Core Interests & Focus
            </div>
            <ul className="space-y-3">
              {INTERESTS.map((interest, idx) => (
                <motion.li
                  key={interest}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + idx * 0.06 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 group"
                >
                  <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm text-slate-200 font-medium leading-snug group-hover:text-white transition-colors">
                    {interest}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
