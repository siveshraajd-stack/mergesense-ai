'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, Flame, Cpu, ShieldAlert, Sparkles } from 'lucide-react';

function CircularProgress({ value, colorClass, shadowClass, gradientId, label }) {
  const [offset, setOffset] = useState(251.2); // circumference for r=40 is 2*pi*40 = 251.2
  
  useEffect(() => {
    // Animate the circle on mount
    const progress = value / 100;
    const strokeDashoffset = 251.2 - (progress * 251.2);
    const timer = setTimeout(() => {
      setOffset(strokeDashoffset);
    }, 300);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="relative flex items-center justify-center w-24 h-24">
      <svg className="w-full h-full transform -rotate-90">
        {/* Background track */}
        <circle
          cx="48"
          cy="48"
          r="40"
          className="stroke-white/[0.04]"
          strokeWidth="6.5"
          fill="transparent"
        />
        {/* Animated track */}
        <circle
          cx="48"
          cy="48"
          r="40"
          stroke={`url(#${gradientId})`}
          strokeWidth="7"
          fill="transparent"
          strokeDasharray="251.2"
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        {/* Gradients */}
        <defs>
          <linearGradient id="gradient-critical" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <linearGradient id="gradient-warning" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="gradient-safe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
        </defs>
      </svg>
      {/* Percentage Text inside Circle */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className={`text-xl font-extrabold font-mono tracking-tighter ${colorClass}`}>
          {value}
        </span>
        <span className="text-[9px] text-gray-500 font-semibold uppercase tracking-wider">{label}</span>
      </div>
    </div>
  );
}

export default function RiskScoreCards({ 
  securityScore = 42, 
  maintainabilityScore = 88, 
  performanceScore = 71 
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Security Card - Critical */}
      <div className="p-6 rounded-2xl glass glass-glow-critical relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:bg-black/35 group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-critical/5 rounded-full blur-2xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-critical" />
              <h3 className="text-sm font-bold text-gray-200">Security Health</h3>
            </div>
            <p className="text-xs text-gray-400 max-w-[200px]">
              Critical vulnerabilities detected in token parsing and SQL sanitization.
            </p>
            <div className="pt-2">
              <span className="text-[10px] bg-critical/10 text-critical border border-critical/20 px-2 py-0.5 rounded-full font-bold">
                Action Required
              </span>
            </div>
          </div>
          <CircularProgress 
            value={securityScore} 
            colorClass="text-critical text-glow-critical"
            gradientId="gradient-critical"
            label="Security"
          />
        </div>
      </div>

      {/* Maintainability Card - Safe */}
      <div className="p-6 rounded-2xl glass glass-glow-safe relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:bg-black/35 group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-safe/5 rounded-full blur-2xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-safe" />
              <h3 className="text-sm font-bold text-gray-200">Maintainability</h3>
            </div>
            <p className="text-xs text-gray-400 max-w-[200px]">
              Excellent modularity and docstring coverage. Minimal code complexity.
            </p>
            <div className="pt-2">
              <span className="text-[10px] bg-safe/10 text-safe border border-safe/20 px-2 py-0.5 rounded-full font-bold">
                Optimal
              </span>
            </div>
          </div>
          <CircularProgress 
            value={maintainabilityScore} 
            colorClass="text-safe text-glow-emerald"
            gradientId="gradient-safe"
            label="Quality"
          />
        </div>
      </div>

      {/* Performance Card - Warning */}
      <div className="p-6 rounded-2xl glass glass-glow-warning relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:bg-black/35 group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-warning/5 rounded-full blur-2xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-warning" />
              <h3 className="text-sm font-bold text-gray-200">Performance</h3>
            </div>
            <p className="text-xs text-gray-400 max-w-[200px]">
              Minor latency hotspots found in double-nested mapping iterations.
            </p>
            <div className="pt-2">
              <span className="text-[10px] bg-warning/10 text-warning border border-warning/20 px-2 py-0.5 rounded-full font-bold">
                Needs Review
              </span>
            </div>
          </div>
          <CircularProgress 
            value={performanceScore} 
            colorClass="text-warning"
            gradientId="gradient-warning"
            label="Speed"
          />
        </div>
      </div>
    </div>
  );
}
