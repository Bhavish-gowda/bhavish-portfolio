"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Code,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [formState, setFormState] = useState<FormState>("idle");

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    else if (form.message.trim().length < 20) e.message = "Message must be at least 20 characters.";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) { setErrors(v); return; }
    setErrors({});
    setFormState("loading");
    // Simulated submit — replace with email integration in production
    setTimeout(() => setFormState("success"), 1600);
  };

  const reset = () => { setForm({ name: "", email: "", message: "" }); setFormState("idle"); };

  const CONTACT_INFO = [
    {
      icon: <Mail className="w-5 h-5 text-purple-400" />,
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    {
      icon: <Phone className="w-5 h-5 text-indigo-400" />,
      label: "Phone",
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone}`,
    },
    {
      icon: <MapPin className="w-5 h-5 text-cyan-400" />,
      label: "Location",
      value: PROFILE.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Get in Touch"
          title="Let's Build Something."
          description="Have an opportunity, project, or idea? Let's connect."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Glowing orb visual */}
            <div className="relative rounded-2xl h-48 bg-gradient-to-br from-purple-950/60 via-indigo-950/40 to-slate-900/80 border border-purple-500/30 flex items-center justify-center overflow-hidden shadow-xl shadow-purple-950/20 group">
              <div className="absolute w-44 h-44 rounded-full bg-purple-600/20 blur-3xl orb-pulse" />
              <div className="absolute w-28 h-28 rounded-full bg-indigo-500/20 blur-2xl left-8 top-6 orb-pulse" style={{ animationDelay: "1.5s" }} />
              <div className="absolute w-24 h-24 rounded-full bg-cyan-500/15 blur-2xl right-6 bottom-4 orb-pulse" style={{ animationDelay: "3s" }} />
              {/* Network dots */}
              {[
                { x: "20%", y: "30%" }, { x: "50%", y: "20%" }, { x: "75%", y: "40%" },
                { x: "30%", y: "65%" }, { x: "60%", y: "70%" },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-purple-400/80 animate-ping"
                  style={{ left: pos.x, top: pos.y, animationDuration: `${3 + i}s` }}
                />
              ))}
              <p className="relative text-sm font-semibold text-purple-300 z-10 font-mono bg-slate-950/70 px-4 py-2 rounded-full border border-purple-500/30 shadow-md">
                &lt; open to opportunities /&gt;
              </p>
            </div>

            {/* Contact detail rows */}
            <div className="glass-panel rounded-2xl border border-slate-800 divide-y divide-slate-800 overflow-hidden shadow-md">
              {CONTACT_INFO.map((item) => (
                <div key={item.label} className="flex items-center gap-4 p-4 hover:bg-purple-950/20 transition-colors group">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-purple-500/40 group-hover:scale-110 transition-all shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-semibold text-white hover:text-purple-300 transition-colors truncate block"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-white truncate">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social quick links */}
            <div className="flex flex-wrap gap-2">
              <motion.a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 hover:border-purple-500/40 text-xs font-semibold transition-all shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </motion.a>
              <motion.a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 hover:border-purple-500/40 text-xs font-semibold transition-all shadow-sm"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </motion.a>
              <motion.a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 hover:border-purple-500/40 text-xs font-semibold transition-all shadow-sm"
              >
                <Code className="w-4 h-4 text-orange-400" />
                LeetCode
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-purple-500/20 bg-slate-900/40 shadow-xl"
          >
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-16 gap-4 text-center"
                >
                  <div className="p-4 rounded-2xl bg-emerald-950 border border-emerald-500/40 shadow-lg shadow-emerald-950/50">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Received!</h3>
                  <p className="text-sm text-slate-300 max-w-xs">
                    Thanks for reaching out — I'll get back to you as soon as possible.
                  </p>
                  <p className="text-xs text-slate-500 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 font-mono">
                    Note: Email integration will be connected in production.
                  </p>
                  <button
                    onClick={reset}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all shadow-md"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="text-xl font-bold text-white mb-1">Send a Message</h3>
                  <p className="text-xs text-slate-400 mb-4">
                    All fields are required. Form submissions will be connected to email on deployment.
                  </p>

                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Arjun Sharma"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-sm text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 ${
                        errors.name
                          ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                          : "border-slate-800 focus:border-purple-500/80 focus:shadow-[0_0_20px_-3px_rgba(168,85,247,0.35)]"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />{errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-sm text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 ${
                        errors.email
                          ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                          : "border-slate-800 focus:border-purple-500/80 focus:shadow-[0_0_20px_-3px_rgba(168,85,247,0.35)]"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />{errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about your project, opportunity, or idea..."
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-sm text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 resize-none ${
                        errors.message
                          ? "border-red-500/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/40"
                          : "border-slate-800 focus:border-purple-500/80 focus:shadow-[0_0_20px_-3px_rgba(168,85,247,0.35)]"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />{errors.message}
                      </p>
                    )}
                  </div>

                  {formState === "error" && (
                    <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Something went wrong. Please email directly at{" "}
                      <a href={`mailto:${PROFILE.email}`} className="underline hover:text-red-200">
                        {PROFILE.email}
                      </a>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={formState === "loading"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-sm transition-all shadow-lg shadow-purple-950/60 border border-purple-400/30 flex items-center justify-center gap-2 group/btn"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
