"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Lock, Layers, CheckCircle2, Cpu, ExternalLink } from "lucide-react";
import { Project } from "@/types";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl glass-panel p-6 sm:p-8 rounded-2xl border border-purple-500/30 bg-slate-950/95 shadow-2xl z-10 my-8 max-h-[85vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500/40 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="space-y-3 mb-6 pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/30">
                {project.category}
              </span>
              {project.isPrivate ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-amber-400 bg-amber-950/50 border border-amber-500/30 px-2.5 py-1 rounded-full">
                  <Lock className="w-3 h-3" />
                  Private Project
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  Open Source
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h2>
            <p className="text-sm font-semibold text-purple-400">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-bold">
              Overview
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Key Capabilities & Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feature, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* System Architecture */}
          {project.architecture && project.architecture.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 font-bold flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                Architecture & Engineering Stack
              </h4>
              <div className="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                {project.architecture.map((arch, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300 font-mono">
                    <span className="text-indigo-400 font-bold">›</span>
                    <span>{arch}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Badges */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 font-bold">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono font-semibold px-3 py-1.5 rounded-lg bg-slate-900 text-purple-300 border border-purple-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {project.isPrivate ? (
              <span className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 bg-amber-950/40 px-3 py-2 rounded-xl border border-amber-500/30">
                <Lock className="w-4 h-4" />
                Private Commercial / Intellectual Property Repository
              </span>
            ) : project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-all shadow-lg shadow-purple-950/50"
              >
                <GithubIcon className="w-4 h-4" />
                View Source Code on GitHub
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            ) : (
              <span className="text-xs font-mono text-slate-500">Repository unavailable</span>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
