'use client';

import React from 'react';
import { 
  GitBranch, 
  GitPullRequest, 
  Sparkles, 
  RefreshCw 
} from 'lucide-react';

export default function Navbar({ onResetDemo }) {
  return (
    <header className="h-16 border-b border-white/5 glass flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10">
      {/* Left side - PR Metadata */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <GitPullRequest className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-mono text-gray-400 font-semibold">PR #249</span>
        </div>
        <div className="h-4 w-px bg-white/10"></div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-white">feature/auth-sec-update</span>
          <GitBranch className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-[10px] text-gray-500 font-mono">into</span>
          <span className="text-xs font-semibold text-gray-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/5 font-mono">main</span>
        </div>
      </div>

      {/* Right side - AI Core status & Reset CTA */}
      <div className="flex items-center gap-4">
        {/* Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-ai/10 border border-ai/20 shadow-glow-ai">
          <Sparkles className="w-3.5 h-3.5 text-ai animate-pulse" />
          <span className="text-[10px] font-bold text-ai uppercase tracking-wider">AI Engine Online</span>
        </div>

        {/* Demo reset */}
        <button
          onClick={onResetDemo}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 hover:border-white/10 text-xs text-gray-300 hover:text-white transition-all duration-200 active:scale-95"
          title="Reset Dashboard for Demo"
        >
          <RefreshCw className="w-3.5 h-3.5 text-gray-400" />
          <span>Reset Demo</span>
        </button>
      </div>
    </header>
  );
}
