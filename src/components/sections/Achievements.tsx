"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Award,
  Users,
  Code2,
  Brain,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useTilt, useCardSpotlight } from "@/lib/hooks";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy,
  Award,
  Users,
  Code2,
  Brain,
};

interface HackathonCardProps {
  item: typeof ACHIEVEMENTS[number];
  idx: number;
}

function HackathonCard({ item, idx }: HackathonCardProps) {
  const tiltRef = useTilt<HTMLDivElement>({ maxTilt: 7, scale: 1.02 });
  const spotlightRef = useCardSpotlight<HTMLDivElement>();
  const IconComp = ICON_MAP[item.icon] || Trophy;

  const setRefs = (node: HTMLDivElement | null) => {
    (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    (spotlightRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.12 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div
        ref={setRefs}
        className="glass-panel card-spotlight shimmer-hover p-6 sm:p-8 rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-950/45 via-slate-900/80 to-indigo-950/35 glass-panel-hover flex flex-col justify-between relative overflow-hidden group shadow-xl shadow-purple-950/30 transition-all duration-300 h-full"
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3.5 rounded-2xl bg-purple-950/90 border border-purple-500/40 text-purple-300 shadow-md group-hover:scale-110 group-hover:border-purple-400/60 transition-all">
              <IconComp className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase font-mono font-extrabold px-3.5 py-1.5 rounded-full bg-purple-900/70 text-purple-200 border border-purple-400/40 flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-pulse" />
              {item.badge}
            </span>
          </div>

          <h3 className="text-2xl font-extrabold text-white mb-1 group-hover:text-purple-300 transition-colors">
            {item.title}
          </h3>
          <p className="text-xs font-semibold text-purple-400/90 mb-3 font-mono">
            {item.organization}
          </p>
          <p className="text-sm text-slate-300 mb-6 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-800/80 bg-slate-950/60 p-4 rounded-xl border border-purple-500/10">
          {item.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span className="font-medium">{h}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative z-10 bg-slate-950/40 border-y border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Recognition & Involvement"
          title="Proof of Work"
          description="Verified competitive hackathon podiums, leadership experience, open-source technical involvement, and algorithmic problem solving."
        />

        {/* Hackathon Winners Prominent Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {ACHIEVEMENTS.filter((a) => a.isHackathon).map((item, idx) => (
            <HackathonCard key={item.id} item={item} idx={idx} />
          ))}
        </div>

        {/* Leadership, Community & DSA Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.filter((a) => !a.isHackathon).map((item, idx) => {
            const IconComp = ICON_MAP[item.icon] || Award;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 glass-panel-hover flex flex-col justify-between group transition-all duration-300 shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-purple-400 group-hover:border-purple-500/40 group-hover:scale-110 transition-all">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono uppercase font-bold px-2.5 py-1 rounded-md bg-slate-900 text-purple-300 border border-slate-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-purple-400/80 mb-3 font-mono">
                    {item.organization}
                  </p>
                  <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-[11px] text-slate-300">
                      <span className="text-purple-400 font-bold">•</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
