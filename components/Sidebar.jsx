'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  GitPullRequest, 
  BarChart3, 
  Sliders, 
  Boxes,
  ChevronDown,
  Terminal,
  CircleDot
} from 'lucide-react';

export default function Sidebar({ activeItem = 'Dashboard', onItemClick }) {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'PR Analytics', icon: BarChart3 },
    { name: 'Security Alerts', icon: ShieldAlert, badge: '3' },
    { name: 'Integrations', icon: Boxes },
    { name: 'Settings', icon: Sliders },
  ];

  return (
    <aside className="w-64 border-r border-white/5 glass h-screen flex flex-col fixed left-0 top-0 z-20">
      {/* Brand Header */}
      <div className="p-6 border-b border-white/5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-ai to-purple-800 flex items-center justify-center shadow-glow-ai">
          <GitPullRequest className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5">
            MergeSense <span className="text-[10px] uppercase bg-ai/20 text-ai px-1.5 py-0.5 rounded font-mono border border-ai/30">AI</span>
          </h1>
          <p className="text-[10px] text-gray-500">v1.2.0 (Beta)</p>
        </div>
      </div>

      {/* Repo Dropdown Selector */}
      <div className="px-4 py-4 border-b border-white/5">
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-6 h-6 rounded bg-purple-950/40 border border-purple-800/30 flex items-center justify-center flex-shrink-0">
              <Terminal className="w-3.5 h-3.5 text-ai" />
            </div>
            <span className="text-xs font-semibold text-gray-200 truncate group-hover:text-white transition-colors">
              acme-corp/nextjs-portal
            </span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onItemClick && onItemClick(item.name)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 group relative ${
                isActive 
                  ? 'bg-ai/10 text-white font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border-l-2 border-ai' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-ai' : 'text-gray-400 group-hover:text-gray-300'}`} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-critical/10 text-critical border border-critical/20 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Section / Status Card */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.01] border border-white/5">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center text-xs font-bold text-white uppercase">
              AD
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-safe border-2 border-[#030712] animate-pulse"></span>
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-semibold text-white truncate">Alex Developer</div>
            <div className="text-[10px] text-gray-500 flex items-center gap-1">
              <CircleDot className="w-2.5 h-2.5 text-safe" /> Connected
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
