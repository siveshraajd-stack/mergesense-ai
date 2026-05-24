'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import RiskScoreCards from '@/components/RiskScoreCards';
import DiffViewer from '@/components/DiffViewer';
import IssueFeed from '@/components/IssueFeed';
import { 
  Terminal, 
  Sparkles, 
  Code, 
  ShieldAlert, 
  ArrowRight, 
  Layers, 
  FileCode,
  AlertCircle,
  CheckCircle,
  Send,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Quick preset scripts for the hackathon demo
const CODE_PRESETS = {
  secopsNode: `// AWS Credentials & SQL query concatenation
const AWS = require('aws-sdk');
const sqlite3 = require('sqlite3').verbose();

// AWS Access Key Leak
const s3 = new AWS.S3({
  accessKeyId: "AKIAIOSFODNN7EXAMPLE",
  secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
});

function getUserRecords(userId, callback) {
  let db = new sqlite3.Database('./production.db');
  
  // CRITICAL SQL Injection Vulnerability
  let sqlQuery = "SELECT * FROM users WHERE id = '" + userId + "'";
  
  db.all(sqlQuery, [], (err, rows) => {
    if (err) {
      console.error(err.message);
    }
    callback(rows);
  });
  
  db.close();
}`,
  perfPython: `import time

def process_matrix_data(matrix):
    # Poor performance algorithm: exponential nested mapping
    processed_items = []
    
    # Avoidable double loop causing latency bottlenecks
    for i in range(len(matrix)):
        for j in range(len(matrix[i])):
            # High computational strain
            element = matrix[i][j]
            multipliers = [x * 2.5 for x in range(1000)] # Redundant array allocation
            element_sum = sum(multipliers)
            processed_items.append(element * element_sum)
            
    return processed_items`,
  clear: ''
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [code, setCode] = useState(CODE_PRESETS.secopsNode);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisPhase, setAnalysisPhase] = useState('');
  const [progress, setProgress] = useState(0);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [showFixedResult, setShowFixedResult] = useState(false);
  
  // Custom interactive scores
  const [scores, setScores] = useState({ security: 42, maintainability: 88, performance: 71 });

  // Issue data
  const [issues, setIssues] = useState([
    {
      id: 'issue-1',
      severity: 'critical',
      lines: '5-9',
      title: 'Hardcoded Cloud Infrastructure Credentials',
      description: 'Found explicit AWS Client configurations with plain-text access key ID and secret access key variables. If merged, this key pair is leaked to public logs and source history.',
      impact: 'Allows unauthorized attackers to access AWS S3 backups and control API pipelines.',
      fix: 'Load AWS credentials securely from the environment using process.env or secret managers.',
      snippet: 'accessKeyId: "AKIAIOSFODNN7EXAMPLE",\nsecretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"'
    },
    {
      id: 'issue-2',
      severity: 'critical',
      lines: '16-17',
      title: 'SQL Injection via String Concatenation',
      description: 'Raw SQL query statement built by directly concatenating external user-provided parameters. An attacker can hijack the inputs to perform unauthorized schema deletions.',
      impact: 'Risk of complete database data leak or deletion of all user records.',
      fix: 'Use parameterized binding queries with placeholders (?) to sanitize all input variables.',
      snippet: 'let sqlQuery = "SELECT * FROM users WHERE id = \'" + userId + "\'"'
    },
    {
      id: 'issue-3',
      severity: 'warning',
      lines: '12-13',
      title: 'Database connection instance created per request',
      description: 'Opening and closing the SQLite database connection dynamically on every function invocation creates an avoidable processing bottleneck.',
      impact: 'Elevated application latency and memory consumption under high load.',
      fix: 'Instantiate a singleton database client pool once and reuse it across executions.',
      snippet: 'let db = new sqlite3.Database(\'./production.db\')'
    }
  ]);

  // IDE view lines
  const [beforeCode, setBeforeCode] = useState([
    { text: "const AWS = require('aws-sdk');", status: 'normal' },
    { text: "const sqlite3 = require('sqlite3').verbose();", status: 'normal' },
    { text: "", status: 'normal' },
    { text: "// AWS Credentials Key Leak", status: 'removed' },
    { text: "const s3 = new AWS.S3({", status: 'removed' },
    { text: "  accessKeyId: \"AKIAIOSFODNN7EXAMPLE\",", status: 'removed' },
    { text: "  secretAccessKey: \"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY\"", status: 'removed' },
    { text: "});", status: 'removed' },
    { text: "", status: 'normal' },
    { text: "function getUserRecords(userId, callback) {", status: 'normal' },
    { text: "  let db = new sqlite3.Database('./production.db');", status: 'highlight' },
    { text: "  ", status: 'normal' },
    { text: "  // CRITICAL SQL Injection Vulnerability", status: 'removed' },
    { text: "  let sqlQuery = \"SELECT * FROM users WHERE id = '\" + userId + \"'\";", status: 'removed' },
    { text: "  ", status: 'normal' },
    { text: "  db.all(sqlQuery, [], (err, rows) => {", status: 'normal' },
    { text: "    if (err) { console.error(err.message); }", status: 'normal' },
    { text: "    callback(rows);", status: 'normal' },
    { text: "  });", status: 'normal' },
    { text: "  db.close();", status: 'normal' },
    { text: "}", status: 'normal' }
  ]);

  const [afterCode, setAfterCode] = useState([
    { text: "const AWS = require('aws-sdk');", status: 'normal' },
    { text: "const sqlite3 = require('sqlite3').verbose();", status: 'normal' },
    { text: "", status: 'normal' },
    { text: "// Load credentials securely from environment", status: 'added' },
    { text: "const s3 = new AWS.S3(); // Auto-configured via AWS_SDK environment", status: 'added' },
    { text: "", status: 'normal' },
    { text: "// Reuse static database client connection pool", status: 'added' },
    { text: "const db = new sqlite3.Database('./production.db');", status: 'added' },
    { text: "", status: 'normal' },
    { text: "function getUserRecords(userId, callback) {", status: 'normal' },
    { text: "  // Sanitized parameterized query binder", status: 'added' },
    { text: "  const sqlQuery = 'SELECT * FROM users WHERE id = ?';", status: 'added' },
    { text: "  ", status: 'normal' },
    { text: "  db.all(sqlQuery, [userId], (err, rows) => {", status: 'added' },
    { text: "    if (err) { console.error(err.message); }", status: 'normal' },
    { text: "    callback(rows);", status: 'normal' },
    { text: "  });", status: 'normal' },
    { text: "}", status: 'normal' }
  ]);

  // Preset loaders
  const loadPreset = (presetName) => {
    setCode(CODE_PRESETS[presetName]);
    // Reset if loaded new preset
    setHasAnalyzed(false);
    setShowFixedResult(false);
    setScores({ security: 42, maintainability: 88, performance: 71 });
  };

  // Analyze simulation
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setProgress(10);
    setAnalysisPhase('Initializing AST AST (Abstract Syntax Tree) Parser...');

    // Phase 1 timer
    setTimeout(() => {
      setProgress(40);
      setAnalysisPhase('Scanning SecOps Vulnerability Vectors...');
    }, 800);

    // Phase 2 timer
    setTimeout(() => {
      setProgress(75);
      setAnalysisPhase('Analyzing static performance bottlenecks...');
    }, 1600);

    // Phase 3 timer
    setTimeout(() => {
      setProgress(95);
      setAnalysisPhase('Synthesizing AI Refactoring Diffs & scoring...');
    }, 2400);

    // Phase 4 complete
    setTimeout(() => {
      setProgress(100);
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 3000);
  };

  // WOW Feature: Instant Refactoring
  const handleApplyFix = () => {
    setIsAnalyzing(true);
    setProgress(20);
    setAnalysisPhase('Injecting refactored tokens into branch...');

    setTimeout(() => {
      setProgress(70);
      setAnalysisPhase('Validating compilation and security tests...');
    }, 800);

    setTimeout(() => {
      setProgress(100);
      setIsAnalyzing(false);
      setShowFixedResult(true);
      // Improve scores to green/perfect metrics!
      setScores({ security: 98, maintainability: 96, performance: 92 });
    }, 1500);
  };

  const handleResetDemo = () => {
    setCode(CODE_PRESETS.secopsNode);
    setHasAnalyzed(false);
    setShowFixedResult(false);
    setScores({ security: 42, maintainability: 88, performance: 71 });
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white flex">
      {/* Sidebar navigation */}
      <Sidebar activeItem={activeTab} onItemClick={setActiveTab} />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col pl-64 pt-16">
        
        {/* Navbar */}
        <Navbar onResetDemo={handleResetDemo} />

        {/* Workspace Content */}
        <main className="flex-1 p-8 overflow-y-auto relative">
          
          {/* Background Ambient Mesh Glow */}
          <div className="absolute top-10 right-20 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none"></div>

          {activeTab !== 'Dashboard' ? (
            /* Mocking tabs other than main dashboard */
            <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-ai/10 border border-ai/20 flex items-center justify-center shadow-glow-ai">
                <Sparkles className="w-6 h-6 text-ai" />
              </div>
              <h2 className="text-lg font-bold text-white">{activeTab} section</h2>
              <p className="text-xs text-gray-500 max-w-[300px]">
                This tab is fully mapped in standard routing. You can test out the live Pull Request core engine on the primary dashboard.
              </p>
              <button 
                onClick={() => setActiveTab('Dashboard')}
                className="px-4 py-2 bg-ai/10 text-ai border border-ai/20 rounded-lg text-xs font-semibold hover:bg-ai/20 transition-colors"
              >
                Go to Main Dashboard
              </button>
            </div>
          ) : (
            /* PRIMARY DASHBOARD PANELS */
            <div className="space-y-8 max-w-6xl mx-auto">
              
              {/* Header banner */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                    Security & Refactoring Intelligence <span className="text-[10px] bg-amber-500/15 text-warning border border-amber-500/20 px-2 py-0.5 rounded font-mono font-bold tracking-normal uppercase">Dev Sandbox</span>
                  </h2>
                  <p className="text-xs text-gray-400">
                    Paste raw script payloads below to compile secure, optimized refactored pull requests.
                  </p>
                </div>
                
                {/* Branch Info Tag */}
                <div className="flex items-center gap-2 text-xs bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-lg text-gray-300 font-semibold select-none">
                  <FileCode className="w-4 h-4 text-purple-400" />
                  <span>Scanning: api_authenticator.js</span>
                </div>
              </div>

              {/* Phase 1: Inputs Pasteboard Panel */}
              {!hasAnalyzed && !isAnalyzing && (
                <div className="grid grid-cols-3 gap-8">
                  {/* Paste Zone */}
                  <div className="col-span-2 space-y-4">
                    <div className="rounded-2xl glass border border-white/5 focus-within:border-ai/30 transition-all p-1 shadow-2xl relative overflow-hidden group">
                      {/* Editor Header controls */}
                      <div className="px-5 py-3 border-b border-white/5 bg-black/40 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/40"></div>
                          <span className="text-[10px] text-gray-500 font-mono ml-2">code_submission.js</span>
                        </div>
                        <div className="text-[9px] uppercase font-bold text-gray-500 tracking-wider font-mono">
                          JavaScript / Python
                        </div>
                      </div>

                      {/* Raw text area input */}
                      <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full h-80 bg-[#06080e]/60 p-6 font-mono text-xs leading-6 text-gray-300 focus:outline-none resize-none"
                        placeholder="// Paste your pull request code lines here..."
                      ></textarea>

                      {/* Footer analysis triggers */}
                      <div className="px-5 py-3.5 bg-black/40 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[10px] text-gray-500 font-mono">
                          {code.split('\n').length} lines pasted
                        </span>
                        
                        <button
                          onClick={handleAnalyze}
                          disabled={!code.trim()}
                          className="flex items-center gap-2 bg-gradient-to-r from-ai to-purple-600 hover:from-purple-500 hover:to-purple-700 disabled:opacity-50 text-white text-xs font-black px-6 py-2.5 rounded-xl shadow-glow-ai hover:shadow-purple-500/25 transition-all duration-200 active:scale-95"
                        >
                          <span>Analyze PR</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar preset selectors */}
                  <div className="col-span-1 space-y-6">
                    <div className="p-6 rounded-2xl glass border border-white/5 space-y-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4.5 h-4.5 text-ai" />
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Demo Presets</h3>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-5">
                        Select a vulnerability mockup preset below to instantly load and test the AST visualizer flow.
                      </p>

                      <div className="space-y-3 pt-2">
                        <button
                          onClick={() => loadPreset('secopsNode')}
                          className="w-full text-left p-3 rounded-xl border border-critical/20 bg-critical/5 hover:bg-critical/10 transition-all text-xs font-semibold text-gray-300 hover:text-white flex items-center justify-between group"
                        >
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase font-mono text-critical font-extrabold">Preset 1</span>
                            <div>AWS Key Leak & SQL Injection</div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                          onClick={() => loadPreset('perfPython')}
                          className="w-full text-left p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 transition-all text-xs font-semibold text-gray-300 hover:text-white flex items-center justify-between group"
                        >
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase font-mono text-warning font-extrabold">Preset 2</span>
                            <div>Python Matrix Loop latency</div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                          onClick={() => loadPreset('clear')}
                          className="w-full text-left p-3.5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all text-xs text-gray-400 hover:text-white font-semibold"
                        >
                          Clear Pasteboard Sandbox
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Phase 2: Anchor Scanning Loader Overlay */}
              {isAnalyzing && (
                <div className="min-h-[50vh] rounded-2xl glass border border-white/5 flex flex-col items-center justify-center p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ai via-purple-500 to-emerald-400 animate-pulse"></div>
                  
                  {/* Rotating AI loader core */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-2 border-white/5 border-t-ai border-r-ai animate-spin"></div>
                    <Sparkles className="w-7 h-7 text-ai absolute animate-pulse-slow" />
                  </div>

                  <div className="space-y-2 max-w-md">
                    <span className="text-[9px] uppercase tracking-wider font-extrabold bg-ai/10 text-ai px-2.5 py-1 rounded-full border border-ai/20">
                      AST Vector Scan In Progress
                    </span>
                    <h3 className="text-sm font-bold text-white pt-2">{analysisPhase}</h3>
                    <p className="text-[10px] text-gray-500 font-mono">Please wait, synthesizing pull request metrics...</p>
                  </div>

                  {/* Progress Tracker Bar */}
                  <div className="w-full max-w-xs bg-white/[0.04] border border-white/5 rounded-full h-2 relative overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-ai to-purple-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Phase 3: Annotated Analysis Insights Results (Revealed after compile) */}
              {hasAnalyzed && !isAnalyzing && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  
                  {/* Gauge metrics row */}
                  <RiskScoreCards 
                    securityScore={scores.security} 
                    maintainabilityScore={scores.maintainability} 
                    performanceScore={scores.performance} 
                  />

                  {/* WOW Demonstration: Dynamic success indicators */}
                  {showFixedResult && (
                    <div className="p-4 rounded-xl border border-safe/25 bg-safe/5 text-safe text-xs flex items-center justify-between shadow-glow-safe">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5" />
                        <div>
                          <span className="font-bold">Pull Request Restructured Successfully!</span> All cloud secrets compiled safely to Environment blocks, SQL injections patched.
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-bold bg-safe/10 border border-safe/20 px-2 py-0.5 rounded">
                        SecOps Clean
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-8 items-start">
                    {/* Left Column: Interactive split diff code visualizer */}
                    <div className="col-span-2 space-y-6">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Restructured Code Workspace</h3>
                        <span className="text-[10px] text-gray-500 font-mono">Lines 1-21 compiled</span>
                      </div>

                      {/* Display Before vs After refactored code blocks dynamically */}
                      <DiffViewer 
                        beforeCode={beforeCode} 
                        afterCode={afterCode} 
                        onApplyFix={handleApplyFix}
                      />
                    </div>

                    {/* Right Column: Expandable logs checklist feed */}
                    <div className="col-span-1 space-y-6">
                      <IssueFeed 
                        issues={showFixedResult ? [] : issues} 
                        onTriggerFix={handleApplyFix}
                      />

                      {showFixedResult && (
                        <div className="p-6 rounded-xl glass border border-white/5 bg-black/30 text-center space-y-3">
                          <div className="w-10 h-10 rounded-full bg-safe/15 flex items-center justify-center mx-auto text-safe">
                            <CheckCircle className="w-5 h-5" />
                          </div>
                          <h4 className="text-xs font-bold text-white">All Security Vulnerabilities Resolved</h4>
                          <p className="text-[11px] text-gray-400 leading-relaxed">
                            No remaining critical items. This file compiles optimally with high maintainability standards.
                          </p>
                          <button
                            onClick={handleResetDemo}
                            className="px-4 py-2 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] rounded-lg text-xs font-semibold transition-colors"
                          >
                            Scan Another Script
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}
        </main>
      </div>
    </div>
  );
}
