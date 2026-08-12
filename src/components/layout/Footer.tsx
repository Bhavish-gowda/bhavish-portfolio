"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowUp, Code } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="space-y-3">
            <h2 className="text-xl font-black text-white tracking-tight">
              Bhavish <span className="text-gradient-purple">R</span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Computer Science Engineer · AI/ML · Full-Stack · Mobile Development
            </p>
            <p className="text-xs text-slate-500 font-mono">
              Bengaluru, India
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">Contact</h3>
            <div className="space-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-purple-300 transition-colors group"
              >
                <Mail className="w-3.5 h-3.5 text-purple-400 shrink-0 group-hover:scale-110 transition-transform" />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-purple-300 transition-colors group"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0 group-hover:scale-110 transition-transform" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">Profiles</h3>
            <div className="flex flex-wrap gap-2">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500/40 transition-all shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500/40 transition-all shadow-sm"
              >
                <LinkedinIcon className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-orange-300 border border-slate-800 hover:border-orange-500/40 transition-all shadow-sm"
              >
                <Code className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500/40 transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} Bhavish R · Built with Next.js, TypeScript & Tailwind CSS
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500/40 transition-all shadow-sm group"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
