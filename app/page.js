'use client';

import React from 'react';
import Link from 'next/link';
import { 
  GitPullRequest, 
  ShieldAlert, 
  Sparkles, 
  Cpu, 
  ArrowRight,
  Terminal,
  Layers,
  ArrowUpRight,
  Code
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-white overflow-hidden flex flex-col justify-between">
      
      {/* Background glowing decorations */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-ai/10 to-transparent rounded-full blur-[120px] pointer-events-none animate-bg-glow"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-purple-900/10 to-transparent rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-white/5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-ai to-purple-800 flex items-center justify-center shadow-glow-ai">
            <GitPullRequest className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5">
            MergeSense <span className="text-[9px] uppercase bg-ai/20 text-ai px-1.5 py-0.5 rounded font-mono border border-ai/30">AI</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs text-gray-400 font-semibold">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#preview" className="hover:text-white transition-colors">Platform</a>
          <a href="#bento" className="hover:text-white transition-colors">Security AST</a>
        </nav>

        <div>
          <Link href="/dashboard">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 hover:border-white/10 text-xs font-bold transition-all text-gray-200 hover:text-white active:scale-95">
              <span>Launch Console</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-20 flex flex-col items-center justify-center text-center relative z-10">
        
        {/* Sparkle badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ai/10 border border-ai/20 shadow-glow-ai mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-ai animate-pulse" />
          <span className="text-[10px] font-bold text-ai uppercase tracking-wider">Hackathon v1.0 Launch</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-[1.1] mb-6 bg-gradient-to-b from-white via-gray-100 to-gray-400 bg-clip-text text-transparent"
        >
          Pull Request Intelligence <br />
          <span className="bg-gradient-to-r from-ai via-purple-400 to-emerald-400 bg-clip-text text-transparent text-glow-purple">
            on Autopilot
          </span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm sm:text-base text-gray-400 max-w-xl leading-7 mb-10"
        >
          Audit security vulnerabilities, generate side-by-side refactoring diffs, and score performance metrics instantly inside your codebase using Gemini AST parsing.
        </motion.p>

        {/* Launch App Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20"
        >
          <Link href="/dashboard">
            <button className="group flex items-center gap-3 bg-gradient-to-r from-ai to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-extrabold px-8 py-4 rounded-2xl shadow-glow-ai hover:shadow-purple-500/35 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
              <span className="text-sm">Enter Dashboard</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </motion.div>

        {/* Feature Bento Grid */}
        <div id="features" className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mb-24 text-left">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-2xl glass hover:bg-white/[0.02] hover:border-white/10 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-critical/5 rounded-full blur-xl -mr-6 -mt-6"></div>
            <div className="w-10 h-10 rounded-xl bg-critical/10 border border-critical/20 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <ShieldAlert className="w-5 h-5 text-critical" />
            </div>
            <h3 className="text-sm font-extrabold text-white mb-2">Vulnerability Diagnostics</h3>
            <p className="text-xs text-gray-400 leading-5">
              Deep scans for database injection attacks, key leakages, and server configurations before merging.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-6 rounded-2xl glass hover:bg-white/[0.02] hover:border-white/10 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-ai/5 rounded-full blur-xl -mr-6 -mt-6"></div>
            <div className="w-10 h-10 rounded-xl bg-ai/10 border border-ai/20 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-ai" />
            </div>
            <h3 className="text-sm font-extrabold text-white mb-2">Automated Code Patches</h3>
            <p className="text-xs text-gray-400 leading-5">
              One-click dynamic refactoring suggestions directly comparing legacy bugs against secure code blocks.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-2xl glass hover:bg-white/[0.02] hover:border-white/10 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl -mr-6 -mt-6"></div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-sm font-extrabold text-white mb-2">Resource Benchmarks</h3>
            <p className="text-xs text-gray-400 leading-5">
              Instant feedback metrics tracking execution complexity, nesting limits, and memory leaks.
            </p>
          </motion.div>

        </div>

        {/* Dashboard Preview Section */}
        <motion.div 
          id="preview"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-5xl rounded-2xl glass border border-white/5 bg-black/40 overflow-hidden shadow-2xl relative"
        >
          {/* Mock UI Banner Window Controls */}
          <div className="px-6 py-4 bg-black/60 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
            </div>
            <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1.5">
              <Terminal className="w-3 h-3" /> mergesense.ai/dashboard
            </span>
            <div className="w-12"></div>
          </div>

          {/* Dummy Dashboard Graphic */}
          <div className="p-8 grid grid-cols-3 gap-6 opacity-85 select-none bg-black/25">
            {/* Left panels */}
            <div className="col-span-2 space-y-6">
              <div className="h-44 rounded-xl border border-white/5 bg-white/[0.01] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-32 bg-white/10 rounded"></div>
                  <div className="h-5 w-16 bg-white/10 rounded-full"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-white/[0.04] rounded"></div>
                  <div className="h-3 w-4/5 bg-white/[0.04] rounded"></div>
                  <div className="h-3 w-5/6 bg-white/[0.04] rounded"></div>
                </div>
              </div>
              
              <div className="h-48 rounded-xl border border-white/5 bg-white/[0.01] p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="h-4.5 w-40 bg-white/10 rounded"></div>
                  <div className="h-5 w-24 bg-purple-950/40 border border-purple-800/30 rounded"></div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="h-28 rounded bg-[#ef4444]/5 border-l-2 border-critical"></div>
                  <div className="h-28 rounded bg-[#10b981]/5 border-l-2 border-safe"></div>
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="col-span-1 border border-white/5 bg-white/[0.01] rounded-xl p-5 space-y-4">
              <div className="h-4.5 w-24 bg-white/10 rounded"></div>
              <div className="space-y-3 pt-2">
                {[1, 2, 3].map((val) => (
                  <div key={val} className="h-16 rounded border border-white/5 bg-white/[0.02] flex items-center p-3 gap-3">
                    <div className="w-8 h-8 rounded bg-white/10"></div>
                    <div className="space-y-1.5 flex-1">
                      <div className="h-3 w-20 bg-white/10 rounded"></div>
                      <div className="h-2.5 w-12 bg-white/5 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-white/5 text-center text-[11px] text-gray-500 z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          &copy; 2026 MergeSense AI Inc. Built with Next.js, Framer Motion and Google Gemini.
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">GitHub Repository</a>
        </div>
      </footer>

    </div>
  );
}
