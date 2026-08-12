"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code,
  Award,
  Terminal,
  ExternalLink,
  Play,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LEETCODE_STATS } from "@/data/achievements";
import { useCountUp, useTilt, useCardSpotlight } from "@/lib/hooks";

const TERMINAL_LINES = [
  "// Solving: Minimum Path Sum  [Medium]",
  "class Solution {",
  "public:",
  "    int minPathSum(vector<vector<int>>& grid) {",
  "        int m = grid.size(), n = grid[0].size();",
  "        vector<int> dp(n, 0);",
  "        dp[0] = grid[0][0];",
  "        for (int j = 1; j < n; ++j)",
  "            dp[j] = dp[j-1] + grid[0][j];",
  "        for (int i = 1; i < m; ++i) {",
  "            dp[0] += grid[i][0];",
  "            for (int j = 1; j < n; ++j)",
  "                dp[j] = min(dp[j], dp[j-1]) + grid[i][j];",
  "        }",
  "        return dp[n-1];",
  "    }",
  "};",
  "// ✓ Accepted — Beat 100% of C++ submissions",
];

export default function LeetCode() {
  const [activeLine, setActiveLine] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  // Smooth number count up: 0 -> 300
  const count = useCountUp(300, isInView, 1600);

  const tiltRef = useTilt<HTMLDivElement>({ maxTilt: 6, scale: 1.01 });
  const spotlightRef = useCardSpotlight<HTMLDivElement>();

  const setRefs = (node: HTMLDivElement | null) => {
    (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    (spotlightRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLine((prev) => (prev + 1) % TERMINAL_LINES.length);
    }, 420);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="leetcode" className="py-20 relative z-10" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Data Structures & Algorithms"
          title="Problem Solver."
          description="Consistent problem-solving discipline, algorithm optimization, and systematic execution across 300+ LeetCode problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Stat + CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 h-full"
          >
            <div
              ref={setRefs}
              className="glass-panel card-spotlight shimmer-hover p-8 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/35 via-slate-900/70 to-indigo-950/35 flex flex-col justify-between h-full shadow-xl shadow-purple-950/20 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-950/80 text-purple-300 border border-purple-500/40 mb-6 shadow-sm">
                  <Code className="w-3.5 h-3.5" />
                  @{LEETCODE_STATS.handle}
                </div>

                <div className="mb-6">
                  <div className="text-6xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-200 to-cyan-400 tracking-tight leading-none">
                    {count}+
                  </div>
                  <div className="text-sm font-semibold uppercase tracking-widest text-slate-300 font-mono mt-2">
                    LeetCode Problems Solved
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 mb-8 group-hover:border-purple-500/30 transition-colors">
                  <div className="p-2.5 rounded-lg bg-amber-950/80 border border-amber-500/40 group-hover:scale-110 transition-transform">
                    <Award className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">2 Badges</div>
                    <div className="text-xs text-slate-400">Official LeetCode Achievement Badges</div>
                  </div>
                </div>
              </div>

              <motion.a
                href={LEETCODE_STATS.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-purple-950/50 border border-purple-400/30 group/btn"
              >
                <span>View My LeetCode</span>
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </motion.a>
            </div>
          </motion.div>

          {/* Animated Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl flex flex-col hover:border-purple-500/30 transition-colors"
          >
            {/* Terminal title bar */}
            <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" />
                  solution.cpp — C++20
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <Zap className="w-3 h-3 ml-1" />
                Live
              </span>
            </div>

            {/* Code body */}
            <div className="p-5 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto space-y-1 bg-[#030712]/90 flex-1 min-h-[300px]">
              {TERMINAL_LINES.map((line, idx) => (
                <div
                  key={idx}
                  className={`transition-colors duration-200 flex gap-3 ${
                    idx <= activeLine
                      ? line.includes("✓")
                        ? "text-emerald-400 font-bold bg-emerald-950/40 px-2 py-1 rounded border border-emerald-500/20"
                        : line.startsWith("//")
                        ? "text-purple-400"
                        : "text-slate-200"
                      : "opacity-20 text-slate-500"
                  }`}
                >
                  <span className="select-none text-slate-700 w-5 text-right shrink-0">
                    {idx + 1}
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400 shrink-0">
              <span className="flex items-center gap-1 text-purple-300">
                <Play className="w-3 h-3 fill-purple-400 text-purple-400" />
                Dynamic Programming · C++
              </span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                All Tests Passing
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
