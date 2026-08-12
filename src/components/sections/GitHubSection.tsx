"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GITHUB_REPOS } from "@/data/achievements";
import { GithubIcon } from "@/components/ui/Icons";
import { useTilt, useCardSpotlight } from "@/lib/hooks";

const PROFILE_URL = "https://github.com/Bhavish-gowda/";

interface RepoCardProps {
  repo: typeof GITHUB_REPOS[number];
  idx: number;
}

function RepoCard({ repo, idx }: RepoCardProps) {
  const tiltRef = useTilt<HTMLAnchorElement>({ maxTilt: 7, scale: 1.02 });
  const spotlightRef = useCardSpotlight<HTMLAnchorElement>();

  const setRefs = (node: HTMLAnchorElement | null) => {
    (tiltRef as React.MutableRefObject<HTMLAnchorElement | null>).current = node;
    (spotlightRef as React.MutableRefObject<HTMLAnchorElement | null>).current = node;
  };

  return (
    <motion.a
      ref={setRefs}
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: idx * 0.08 }}
      viewport={{ once: true }}
      className="glass-panel card-spotlight shimmer-hover p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 glass-panel-hover flex flex-col justify-between group cursor-pointer transition-all duration-300 shadow-md"
    >
      {/* Repo Header */}
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-purple-400 group-hover:text-purple-300 group-hover:border-purple-500/40 group-hover:scale-110 transition-all">
            <GithubIcon className="w-5 h-5" />
          </div>
          <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
          {repo.name}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed mb-4">
          {repo.description}
        </p>
      </div>

      {/* Technology Badge */}
      <div className="pt-3 border-t border-slate-800/80">
        <span className="text-[11px] font-mono font-semibold text-purple-300 bg-purple-950/60 border border-purple-500/20 px-2.5 py-1 rounded-md group-hover:border-purple-500/40 transition-colors">
          {repo.technology}
        </span>
      </div>
    </motion.a>
  );
}

export default function GitHubSection() {
  return (
    <section id="github" className="py-20 relative z-10 bg-slate-950/40 border-y border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Open Source"
          title="Code in the Open"
          description="Public repositories showcasing systems engineering, AI integration, mobile applications, and full-stack problem solving."
        />

        {/* Repository Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {GITHUB_REPOS.map((repo, idx) => (
            <RepoCard key={repo.name} repo={repo} idx={idx} />
          ))}
        </div>

        {/* Main Profile CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/35 via-slate-900/70 to-indigo-950/25 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-purple-500/50 transition-all shadow-xl shadow-purple-950/20"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-purple-950 border border-purple-500/40 shadow-md">
              <GithubIcon className="w-7 h-7 text-purple-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">@Bhavish-gowda</h3>
              <p className="text-sm text-slate-400 mt-0.5 font-mono">
                Systems, Mobile, AI, Full-Stack · github.com/Bhavish-gowda
              </p>
            </div>
          </div>

          <motion.a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-purple-950/60 border border-purple-400/30 whitespace-nowrap group"
          >
            <GithubIcon className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>View GitHub Profile</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
