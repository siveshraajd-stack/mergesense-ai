'use client';

import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Zap, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function IssueFeed({ issues = [], onTriggerFix }) {
  const [expandedIssue, setExpandedIssue] = useState(null);

  const toggleIssue = (id) => {
    if (expandedIssue === id) {
      setExpandedIssue(null);
    } else {
      setExpandedIssue(id);
    }
  };

  const getSeverityStyles = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return {
          bg: 'bg-critical/10 border-critical/20 text-critical',
          glow: 'glass-glow-critical',
          icon: ShieldAlert,
          label: 'Critical Vulnerability'
        };
      case 'warning':
        return {
          bg: 'bg-warning/10 border-warning/20 text-warning',
          glow: 'glass-glow-warning',
          icon: AlertTriangle,
          label: 'Security Warning'
        };
      case 'optimization':
      default:
        return {
          bg: 'bg-ai/10 border-ai/20 text-ai',
          glow: 'glass-glow-ai',
          icon: Zap,
          label: 'Performance'
        };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider">Analysis Log ({issues.length} items)</h3>
        <span className="text-[10px] font-mono text-gray-500">Auto-prioritized by risk vector</span>
      </div>

      <div className="space-y-3">
        {issues.map((issue) => {
          const styles = getSeverityStyles(issue.severity);
          const Icon = styles.icon;
          const isExpanded = expandedIssue === issue.id;

          return (
            <div
              key={issue.id}
              className={`rounded-xl glass transition-all duration-300 overflow-hidden ${
                isExpanded ? `${styles.glow} bg-black/45` : 'hover:bg-white/[0.02]'
              }`}
            >
              {/* Header block click-to-expand */}
              <div
                onClick={() => toggleIssue(issue.id)}
                className="flex items-center justify-between p-4 cursor-pointer select-none"
              >
                <div className="flex items-center gap-4 flex-1 mr-4 overflow-hidden">
                  {/* Status icon badge */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${styles.bg} flex-shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[9px] uppercase font-extrabold px-2 py-0.5 rounded-full border ${styles.bg}`}>
                        {styles.label}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">Lines {issue.lines}</span>
                    </div>
                    <h4 className="text-xs font-bold text-white truncate">{issue.title}</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  )}
                </div>
              </div>

              {/* Expansion block */}
              {isExpanded && (
                <div className="px-4 pb-5 pt-1 border-t border-white/5 bg-black/20 text-xs text-gray-300 space-y-4">
                  {/* Description */}
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500">Threat Assessment:</span>
                    <p className="leading-5 text-gray-300">{issue.description}</p>
                  </div>

                  {/* Impact Detail */}
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gray-400">Impact Vector:</span>
                    <p className="text-gray-400 leading-5">{issue.impact}</p>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500">Remediation Path:</span>
                    <p className="leading-5 text-gray-400">{issue.fix}</p>
                  </div>

                  {/* Quick Code Snippet Box */}
                  <div className="rounded-lg border border-white/5 bg-black/50 overflow-hidden">
                    <div className="px-3 py-1.5 bg-black/60 border-b border-white/5 flex items-center justify-between text-[10px] text-gray-400 font-mono">
                      <span>Vulnerable snippet:</span>
                      <span className="text-critical">{issue.severity}</span>
                    </div>
                    <pre className="p-3 text-[11px] font-mono text-gray-400 overflow-x-auto">
                      <code>{issue.snippet}</code>
                    </pre>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[10px] text-gray-500 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gray-600" /> Auto-patch with zero dependencies
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTriggerFix(issue);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ai/10 hover:bg-ai/20 border border-ai/20 text-ai text-[11px] font-bold tracking-tight transition-all hover:scale-[1.02] active:scale-95 shadow-glow-ai"
                    >
                      <Sparkles className="w-3 h-3 text-ai" />
                      <span>Refactor Instantly</span>
                      <ArrowRight className="w-3 h-3 text-ai" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
