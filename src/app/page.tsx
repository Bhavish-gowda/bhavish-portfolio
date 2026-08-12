import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import LeetCode from "@/components/sections/LeetCode";
import Toolkit from "@/components/sections/Toolkit";
import Journey from "@/components/sections/Journey";
import GitHubSection from "@/components/sections/GitHubSection";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import StarfieldBackground from "@/components/three/StarfieldBackground";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-purple-500 selection:text-white overflow-hidden">
      {/* Custom ring cursor — desktop only, auto-disabled on touch */}
      <CustomCursor />

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* 3D Star particles canvas */}
      <StarfieldBackground />

      {/* Sticky Glass Navbar */}
      <Navbar />

      {/* Portfolio Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <LeetCode />
      <Toolkit />
      <Journey />
      <GitHubSection />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
