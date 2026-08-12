"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Smartphone,
  Trophy,
  ShieldAlert,
  Network,
  Sparkles,
  Lock,
  ArrowRight,
  Eye,
  CreditCard,
  ShieldCheck,
  Tractor,
  Cpu,
  Search,
  Activity,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";
import { Project } from "@/types";
import ProjectModal from "@/components/ui/ProjectModal";
import { GithubIcon } from "@/components/ui/Icons";
import { useTilt, useCardSpotlight } from "@/lib/hooks";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  BrainCircuit,
  Smartphone,
  Trophy,
  ShieldAlert,
  Network,
  Sparkles,
  CreditCard,
  ShieldCheck,
  Tractor,
};

// ─── Custom Visual for Nexora AI (AI Learning Graph / Neural Net) ──────────────
function NexoraVisual() {
  return (
    <div className="relative w-full h-32 rounded-xl bg-gradient-to-br from-purple-950/80 via-slate-950 to-indigo-950/90 border border-purple-500/30 overflow-hidden mb-5 group-hover:border-purple-400/60 transition-colors flex items-center justify-center">
      {/* Background glow & mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />
      
      {/* Animated nodes and connecting lines */}
      <svg className="absolute inset-0 w-full h-full stroke-purple-500/30" strokeWidth="1">
        <line x1="20%" y1="30%" x2="50%" y2="50%" className="animate-pulse" />
        <line x1="50%" y1="50%" x2="80%" y2="30%" className="animate-pulse" style={{ animationDelay: "0.5s" }} />
        <line x1="50%" y1="50%" x2="35%" y2="75%" className="animate-pulse" style={{ animationDelay: "1s" }} />
        <line x1="50%" y1="50%" x2="65%" y2="75%" className="animate-pulse" style={{ animationDelay: "1.5s" }} />
        <line x1="20%" y1="30%" x2="35%" y2="75%" />
        <line x1="80%" y1="30%" x2="65%" y2="75%" />
      </svg>

      {/* Nodes */}
      <div className="absolute left-[20%] top-[30%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-400 border border-purple-200 shadow-sm shadow-purple-500/80 group-hover:scale-125 transition-transform" />
      <div className="absolute left-[80%] top-[30%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-indigo-400 border border-indigo-200 shadow-sm shadow-indigo-500/80 group-hover:scale-125 transition-transform" />
      <div className="absolute left-[35%] top-[75%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 border border-cyan-200 shadow-sm shadow-cyan-500/80 group-hover:scale-125 transition-transform" />
      <div className="absolute left-[65%] top-[75%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-400 border border-purple-200 shadow-sm shadow-purple-500/80 group-hover:scale-125 transition-transform" />
      
      {/* Central AI Node */}
      <div className="relative z-10 p-3 rounded-2xl bg-purple-950/90 border border-purple-400/50 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform">
        <Sparkles className="w-6 h-6 text-purple-300 animate-spin" style={{ animationDuration: "12s" }} />
      </div>

      {/* Floating telemetry pills */}
      <span className="absolute top-2 left-3 text-[9px] font-mono text-purple-300/80 bg-purple-950/70 px-2 py-0.5 rounded border border-purple-500/20">
        RAG Pipeline • Gemini API
      </span>
      <span className="absolute bottom-2 right-3 text-[9px] font-mono text-cyan-300/80 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
        Adaptive Learning System
      </span>
    </div>
  );
}

// ─── Custom Visual for EchoVault (Vector Search & Graph Traversal) ────────────
function EchoVaultVisual() {
  return (
    <div className="relative w-full h-32 rounded-xl bg-gradient-to-br from-blue-950/80 via-slate-950 to-cyan-950/90 border border-blue-500/30 overflow-hidden mb-5 group-hover:border-cyan-400/60 transition-colors flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_70%)]" />

      {/* Vector Points Cloud */}
      <div className="absolute inset-0 p-4">
        {[
          { x: "15%", y: "25%", delay: "0s" },
          { x: "35%", y: "60%", delay: "0.4s" },
          { x: "50%", y: "30%", delay: "0.8s" },
          { x: "70%", y: "75%", delay: "1.2s" },
          { x: "85%", y: "40%", delay: "1.6s" },
          { x: "60%", y: "85%", delay: "0.2s" },
          { x: "25%", y: "80%", delay: "0.6s" },
        ].map((pt, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-cyan-400/70 border border-cyan-200 group-hover:bg-cyan-300 group-hover:scale-125 transition-all"
            style={{ left: pt.x, top: pt.y, animationDelay: pt.delay }}
          />
        ))}
      </div>

      {/* HNSW Traversal Path Simulation on Hover */}
      <svg className="absolute inset-0 w-full h-full stroke-cyan-400/40 group-hover:stroke-cyan-300/70 transition-colors" strokeWidth="1.5" strokeDasharray="4 2">
        <path d="M 50 40 L 110 80 L 160 40 L 270 95 L 320 50" className="animate-pulse" />
      </svg>

      {/* Central Engine Badge */}
      <div className="relative z-10 p-3 rounded-2xl bg-cyan-950/90 border border-cyan-400/50 shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform flex items-center gap-2">
        <BrainCircuit className="w-5 h-5 text-cyan-300" />
        <span className="text-xs font-mono font-bold text-cyan-200">HNSW + KD-Tree Engine</span>
      </div>

      {/* Telemetry labels */}
      <span className="absolute top-2 left-3 text-[9px] font-mono text-cyan-300/80 bg-cyan-950/70 px-2 py-0.5 rounded border border-cyan-500/20">
        Local C++ Vector Index
      </span>
      <span className="absolute bottom-2 right-3 text-[9px] font-mono text-emerald-300/80 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700 flex items-center gap-1">
        <Zap className="w-2.5 h-2.5 text-emerald-400" /> &lt;1ms Search
      </span>
    </div>
  );
}

// ─── Individual Project Card Component with 3D Tilt & Spotlight ───────────────
interface CardProps {
  project: Project;
  idx: number;
  onSelect: (p: Project) => void;
}

function ProjectCard({ project, idx, onSelect }: CardProps) {
  const tiltRef = useTilt<HTMLDivElement>({ maxTilt: 6, scale: 1.01 });
  const spotlightRef = useCardSpotlight<HTMLDivElement>();

  // Combine refs
  const setRefs = (node: HTMLDivElement | null) => {
    (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    (spotlightRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  const IconComponent = ICON_MAP[project.icon] || BrainCircuit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      viewport={{ once: true }}
    >
      <div
        ref={setRefs}
        className={`glass-panel card-spotlight shimmer-hover rounded-2xl p-6 sm:p-8 border glass-panel-hover flex flex-col justify-between relative group transition-all duration-300 ${
          project.prominent
            ? "border-purple-500/40 bg-gradient-to-br from-purple-950/35 via-slate-900/70 to-indigo-950/30 shadow-xl shadow-purple-950/30"
            : "border-slate-800 bg-slate-900/40 hover:border-purple-500/30"
        }`}
      >
        <div>
          {/* Header row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div
                className={`p-2.5 rounded-xl border transition-colors ${
                  project.prominent
                    ? "bg-purple-950 border-purple-500/40 text-purple-300 group-hover:border-purple-400/60"
                    : "bg-slate-900 border-slate-800 text-purple-400 group-hover:border-slate-700"
                }`}
              >
                <IconComponent className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">
                {project.category}
              </span>
            </div>

            {project.isPrivate ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold font-mono text-amber-400 bg-amber-950/70 border border-amber-500/40 px-2.5 py-1 rounded-full shadow-sm">
                <Lock className="w-3 h-3" />
                Private Project
              </span>
            ) : project.featured ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/40 px-2.5 py-1 rounded-full shadow-sm">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            ) : null}
          </div>

          {/* Special Visual Previews for Flagship Projects */}
          {project.id === "nexora-ai" && <NexoraVisual />}
          {project.id === "echovault" && <EchoVaultVisual />}

          {/* Title & Subtitle */}
          <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs font-semibold text-purple-400/90 mb-3">
            {project.subtitle}
          </p>

          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Feature Highlights snippet */}
          <div className="space-y-2 mb-6 bg-slate-950/70 p-4 rounded-xl border border-slate-800/90 group-hover:border-purple-500/20 transition-colors">
            <p className="text-[11px] uppercase font-mono tracking-widest text-slate-400 font-semibold mb-2">
              Key Highlights & Capabilities
            </p>
            {project.features.slice(0, 3).map((f, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="text-purple-400 font-bold">•</span>
                <span>{f}</span>
              </div>
            ))}
            {project.features.length > 3 && (
              <p className="text-[11px] text-purple-400 font-mono pt-1">
                + {project.features.length - 3} more capabilities in details
              </p>
            )}
          </div>
        </div>

        {/* Tech Badges & Action Buttons */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 max-w-[65%]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-purple-500/40 hover:text-purple-300 transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/90 text-slate-300 hover:text-white hover:bg-purple-950/70 border border-slate-800 hover:border-purple-500/40 transition-all flex items-center gap-1.5 text-xs font-semibold group/btn"
                title="View Source on GitHub"
              >
                <GithubIcon className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                <span className="hidden sm:inline">Code</span>
              </a>
            ) : (
              <span
                className="px-3 py-2 rounded-xl bg-slate-950 text-slate-500 border border-slate-800 text-xs font-mono flex items-center gap-1 cursor-default"
                title="Private Project Repository"
              >
                <Lock className="w-3 h-3 text-amber-500/70" />
                Private
              </span>
            )}

            <button
              onClick={() => onSelect(project)}
              className="px-3.5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-all shadow-md shadow-purple-950/50 flex items-center gap-1.5 group/details border border-purple-400/30 hover:shadow-purple-900/80"
            >
              <Eye className="w-4 h-4 group-hover/details:scale-110 transition-transform" />
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/details:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "AI/ML", "Mobile", "Full-Stack", "Systems/DSA"];

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Featured Software"
          title="Things I've Built"
          description="A curated showcase of production applications, AI platforms, vector engines, and full-stack systems built with precision."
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              idx={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
