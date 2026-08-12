"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Trophy,
  Milestone,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JOURNEY } from "@/data/achievements";
import { useCardSpotlight } from "@/lib/hooks";

const TYPE_STYLES: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; bg: string; border: string }> = {
  education: {
    icon: GraduationCap,
    color: "text-purple-300",
    bg: "bg-purple-950",
    border: "border-purple-500/50",
  },
  project: {
    icon: Code2,
    color: "text-indigo-300",
    bg: "bg-indigo-950",
    border: "border-indigo-500/50",
  },
  achievement: {
    icon: Trophy,
    color: "text-amber-300",
    bg: "bg-amber-950",
    border: "border-amber-500/50",
  },
  milestone: {
    icon: Milestone,
    color: "text-cyan-300",
    bg: "bg-cyan-950",
    border: "border-cyan-500/50",
  },
};

interface JourneyCardProps {
  item: typeof JOURNEY[number];
  isRight: boolean;
  idx: number;
}

function JourneyCard({ item, isRight, idx }: JourneyCardProps) {
  const style = TYPE_STYLES[item.type] ?? TYPE_STYLES.milestone;
  const IconComp = style.icon;
  const spotlightRef = useCardSpotlight<HTMLDivElement>();

  return (
    <motion.div
      initial={{ opacity: 0, x: isRight ? -24 : 24, y: 15 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      viewport={{ once: true }}
      className={`relative flex items-start gap-6 flex-col sm:flex-row ${!isRight ? "sm:flex-row-reverse" : ""}`}
    >
      {/* Icon node on the line */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 350, damping: 22, delay: idx * 0.08 + 0.1 }}
        viewport={{ once: true }}
        className="shrink-0 order-first sm:order-none sm:absolute sm:left-1/2 sm:-translate-x-1/2 relative z-10"
      >
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 shadow-lg ${style.bg} ${style.border} hover:scale-110 transition-transform cursor-default`}
        >
          <IconComp className={`w-5 h-5 ${style.color}`} />
        </div>
      </motion.div>

      {/* Content Card — alternates left/right on desktop */}
      <div
        className={`w-full sm:w-[45%] ${
          isRight ? "sm:pr-8 sm:text-right" : "sm:pl-8 sm:ml-auto"
        } pl-4 sm:pl-0`}
      >
        <div
          ref={spotlightRef}
          className="glass-panel card-spotlight shimmer-hover p-5 rounded-2xl border border-slate-800 hover:border-purple-500/40 glass-panel-hover transition-all duration-300 shadow-md group"
        >
          <div
            className={`text-xs font-mono font-extrabold uppercase tracking-widest text-slate-400 mb-1 ${
              isRight ? "sm:text-right" : "text-left"
            }`}
          >
            {item.year}
          </div>
          <h3 className="text-base font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
            {item.title}
          </h3>
          <p className={`text-xs font-semibold mb-2 ${style.color}`}>
            {item.subtitle}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="py-20 relative z-10" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Timeline"
          title="My Journey"
          description="Key milestones in my transition from CS fundamentals to full-stack, mobile, AI/RAG engineering, and competitive problem-solving."
        />

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Background line track */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800/80 -translate-x-1/2" />

          {/* Scroll Progress line fill */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-indigo-400 to-cyan-400 origin-top -translate-x-1/2 shadow-sm shadow-purple-500/50"
          />

          <div className="space-y-12">
            {JOURNEY.map((item, idx) => {
              const isRight = idx % 2 === 0;
              return (
                <JourneyCard
                  key={idx}
                  item={item}
                  isRight={isRight}
                  idx={idx}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
