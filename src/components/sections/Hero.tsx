"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import HeroScene from "@/components/three/HeroScene";
import { PROFILE } from "@/data/profile";
import { heroEntrance, heroEntranceStagger } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background ambient lighting glow elements with smooth pulse */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-600/12 rounded-full blur-[140px] pointer-events-none orb-pulse" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-blue-600/12 rounded-full blur-[130px] pointer-events-none orb-pulse" style={{ animationDelay: "2.5s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Hero Text */}
          <motion.div
            variants={heroEntranceStagger}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left space-y-6"
          >
            {/* Status Tag */}
            <motion.div variants={heroEntrance}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-950/70 border border-purple-500/40 text-purple-300 shadow-sm shadow-purple-900/30 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
                Available for Software Engineering & AI Roles
              </div>
            </motion.div>

            {/* Main Name & Title */}
            <motion.div variants={heroEntrance} className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm{" "}
                <span className="text-gradient-purple drop-shadow-sm">
                  {PROFILE.name}
                </span>
              </h1>
              <p className="text-2xl sm:text-3xl font-semibold text-slate-300 tracking-tight">
                Computer Science Engineer
              </p>
              <p className="text-xl sm:text-2xl font-medium text-purple-400/90">
                Building Intelligent Digital Experiences.
              </p>
            </motion.div>

            {/* Supporting Message */}
            <motion.p variants={heroEntrance} className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              {PROFILE.bio}
            </motion.p>

            {/* Tech Highlight Badges */}
            <motion.div variants={heroEntrance} className="pt-2">
              <p className="text-xs uppercase font-mono tracking-widest text-slate-500 mb-3">
                Core Stack & Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.highlights.map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.06, translateY: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="px-3 py-1 text-xs font-medium rounded-md bg-slate-900/90 border border-slate-800 text-slate-300 hover:border-purple-500/50 hover:text-purple-300 hover:shadow-sm hover:shadow-purple-500/20 transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={heroEntrance} className="pt-4 flex flex-wrap gap-4 items-center">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 text-white text-sm font-semibold transition-all shadow-lg shadow-purple-950/60 hover:shadow-purple-900/80 border border-purple-400/30 overflow-hidden"
              >
                {/* Subtle shimmer sweep on hover */}
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Sparkles className="w-4 h-4 text-purple-200 group-hover:rotate-12 transition-transform duration-300" />
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 text-slate-200 text-sm font-semibold hover:bg-slate-800 border border-slate-800 hover:border-purple-500/40 hover:text-white transition-all shadow-md"
              >
                Contact Me
              </motion.a>

              <motion.a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-flex items-center gap-2 px-4.5 py-3.5 rounded-xl bg-slate-950/60 text-slate-400 hover:text-white border border-slate-800 hover:border-purple-500/30 text-sm transition-all shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Interactive Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[500px]">
              <HeroScene />
              
              {/* Subtle overlay hint */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center pointer-events-none">
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500/80 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-800/60 shadow-sm">
                  Interactive 3D Ecosystem • Move Cursor to Explore
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
        <a
          href="#about"
          className="flex flex-col items-center gap-1 text-slate-500 hover:text-purple-400 transition-colors group"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest group-hover:text-purple-300">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce group-hover:text-purple-400" />
        </a>
      </div>
    </section>
  );
}
