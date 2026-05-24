'use client';

import React, { useState } from 'react';
import { Columns, Eye, Copy, Check, Sparkles, Terminal, ArrowRight } from 'lucide-react';

export default function DiffViewer({ beforeCode = [], afterCode = [], onApplyFix }) {
  const [viewMode, setViewMode] = useState('split'); // 'split' or 'unified'
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = afterCode.map(line => line.text).join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl glass border border-white/5 overflow-hidden flex flex-col shadow-2xl">
      {/* Diff Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-black/40 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-ai/10 border border-ai/20 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-ai" />
          </div>
          <span className="text-xs font-bold text-gray-200">AI Fix suggestion</span>
          <span className="text-[10px] text-gray-500 font-mono">10 lines modified</span>
        </div>

        {/* Action controllers */}
        <div className="flex items-center gap-3">
          {/* Toggle buttons */}
          <div className="flex items-center bg-white/[0.03] border border-white/5 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('split')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                viewMode === 'split' 
                  ? 'bg-ai/10 text-white border border-ai/25' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Split</span>
            </button>
            <button
              onClick={() => setViewMode('unified')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                viewMode === 'unified' 
                  ? 'bg-ai/10 text-white border border-ai/25' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Unified</span>
            </button>
          </div>

          <div className="h-5 w-px bg-white/10"></div>

          {/* Copy suggestion */}
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 text-gray-400 hover:text-white transition-colors"
            title="Copy Sanitized Code"
          >
            {copied ? <Check className="w-4 h-4 text-safe" /> : <Copy className="w-4 h-4" />}
          </button>

          {/* Apply button */}
          <button
            onClick={onApplyFix}
            className="flex items-center gap-2 bg-gradient-to-r from-ai to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-glow-ai hover:shadow-purple-500/25 transition-all duration-200 active:scale-95"
          >
            <span>Apply Fix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="bg-black/35 font-mono text-[12px] leading-6 overflow-x-auto text-gray-300">
        {viewMode === 'split' ? (
          /* SIDE-BY-SIDE SPLIT VIEW */
          <div className="grid grid-cols-2 divide-x divide-white/5 min-w-[700px]">
            {/* Before / Vulnerable Code */}
            <div className="flex flex-col bg-[#050204]/40">
              <div className="px-4 py-2 border-b border-white/5 bg-[#0e0307]/70 text-[#ff4d4d] text-[10px] uppercase font-extrabold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-critical animate-pulse"></span>
                <span>Vulnerable Code</span>
              </div>
              <div className="py-3 flex-1">
                {beforeCode.map((line, i) => (
                  <div 
                    key={`b-${i}`} 
                    className={`flex items-start px-4 w-full ${line.status === 'removed' ? 'code-diff-removed' : line.status === 'highlight' ? 'code-diff-highlight' : ''}`}
                  >
                    <span className="w-8 select-none text-right pr-4 text-gray-600 font-mono text-[10px] leading-6">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre flex-1 text-gray-400 font-mono leading-6">
                      {line.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* After / AI Sanitized Code */}
            <div className="flex flex-col bg-[#020503]/40">
              <div className="px-4 py-2 border-b border-white/5 bg-[#030c05]/70 text-[#10b981] text-[10px] uppercase font-extrabold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-safe animate-pulse"></span>
                <span>AI Optimized Code</span>
              </div>
              <div className="py-3 flex-1">
                {afterCode.map((line, i) => (
                  <div 
                    key={`a-${i}`} 
                    className={`flex items-start px-4 w-full ${line.status === 'added' ? 'code-diff-added' : ''}`}
                  >
                    <span className="w-8 select-none text-right pr-4 text-gray-600 font-mono text-[10px] leading-6">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre flex-1 text-gray-100 font-mono leading-6">
                      {line.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* UNIFIED VERTICAL VIEW */
          <div className="flex flex-col min-w-[500px]">
            <div className="px-4 py-2 border-b border-white/5 bg-black/50 text-gray-400 text-[10px] uppercase font-extrabold">
              Unified Code Diff
            </div>
            <div className="py-4">
              {/* Combine lines elegantly */}
              {beforeCode.map((line, i) => {
                if (line.status === 'removed') {
                  return (
                    <div key={`u-rem-${i}`} className="flex items-start px-6 w-full code-diff-removed">
                      <span className="w-8 select-none text-right pr-4 text-[#ef4444]/60 font-mono text-[10px]">-</span>
                      <span className="whitespace-pre flex-1 text-[#ff4d4d] font-mono leading-6">{line.text}</span>
                    </div>
                  );
                }
                
                // Find matching line in afterCode that was added, if any
                const addedLine = afterCode[i];
                const showAdded = addedLine && addedLine.status === 'added';

                return (
                  <React.Fragment key={`u-${i}`}>
                    {showAdded && (
                      <div className="flex items-start px-6 w-full code-diff-added">
                        <span className="w-8 select-none text-right pr-4 text-[#10b981]/60 font-mono text-[10px]">+</span>
                        <span className="whitespace-pre flex-1 text-[#10b981] font-mono leading-6">{addedLine.text}</span>
                      </div>
                    )}
                    {!showAdded && (
                      <div className={`flex items-start px-6 w-full ${line.status === 'highlight' ? 'code-diff-highlight' : ''}`}>
                        <span className="w-8 select-none text-right pr-4 text-gray-600 font-mono text-[10px]">{i + 1}</span>
                        <span className="whitespace-pre flex-1 text-gray-400 font-mono leading-6">{line.text}</span>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
