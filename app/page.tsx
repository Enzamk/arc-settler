'use client';

import { useArcAgent } from './hooks/useArcAgent';
import { useRef, useEffect, useState } from 'react';
import ExecutionSummaryCard from './ExecutionSummaryCard';
import NetworkHealth from './NetworkHealth';
import RWANFTReceiptModal from './RWANFTReceiptModal';
import PriceImpactWarning from './PriceImpactWarning';

export default function Home() {
  const {
    logs,
    status,
    isRunning,
    isCompleted,
    fxRate,
    totalPayroll,
    advance,
    stabilityMode,
    finalPayroll,
    usedFxRate,
    issuedCredit,
    stabilityUsed,
    creditUnlocked,
    showSummary,
    showVault,
    runAgent,
    setTotalPayroll,
    setFxRate,
    setStabilityMode,
  } = useArcAgent();

  // Demo mode state
  const [demoMode, setDemoMode] = useState(false);
  const [activeSpotlight, setActiveSpotlight] = useState<'logs' | 'summary' | 'vault' | null>(null);
  
  // RWA NFT Receipt Modal state
  const [showNFTReceiptModal, setShowNFTReceiptModal] = useState(false);

  // Calculate payroll with fee if stability mode is enabled
  const payrollWithFee = stabilityMode ? totalPayroll * 1.01 : totalPayroll;
  const equivalentBDT = payrollWithFee * fxRate;
  const terminalRef = useRef<HTMLDivElement>(null);
  
  // Refs for demo mode auto-scroll
  const logsSectionRef = useRef<HTMLDivElement>(null);
  const summarySectionRef = useRef<HTMLDivElement>(null);
  const vaultSectionRef = useRef<HTMLDivElement>(null);

  const handleRunAgent = async () => {
    await runAgent();
  };

  // Auto-scroll to bottom when logs update
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Demo mode auto-scroll behavior
  useEffect(() => {
    if (!demoMode) return;

    // Scroll to logs when agent starts running
    if (isRunning && logsSectionRef.current) {
      setActiveSpotlight('logs');
      setTimeout(() => {
        logsSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 300);
      
      // Clear spotlight after animation
      setTimeout(() => setActiveSpotlight(null), 2500);
    }
  }, [isRunning, demoMode]);

  useEffect(() => {
    if (!demoMode) return;

    // Scroll to summary when execution completes
    if (showSummary && summarySectionRef.current) {
      setActiveSpotlight('summary');
      setTimeout(() => {
        summarySectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 500);
      
      // Clear spotlight after animation
      setTimeout(() => setActiveSpotlight(null), 2500);
    }
  }, [showSummary, demoMode]);

  useEffect(() => {
    if (!demoMode) return;

    // Scroll to vault when it appears
    if (showVault && vaultSectionRef.current) {
      setActiveSpotlight('vault');
      setTimeout(() => {
        vaultSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 800);
      
      // Clear spotlight after animation
      setTimeout(() => setActiveSpotlight(null), 2500);
    }
  }, [showVault, demoMode]);

  // Glow effect for vault when credit is unlocked and vault appears
  const [vaultGlow, setVaultGlow] = useState(false);
  
  // Counting animation for vault credit amount
  const [displayAdvance, setDisplayAdvance] = useState(0);
  
  useEffect(() => {
    if (showVault && advance > 0) {
      setVaultGlow(true);
      const timer = setTimeout(() => setVaultGlow(false), 1200);
      
      // Start counting animation
      const duration = 1000; // 1 second
      const startTime = Date.now();
      const startValue = 0;
      const endValue = advance;
      
      const update = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = startValue + (endValue - startValue) * progress;
        setDisplayAdvance(current);
        
        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };
      
      requestAnimationFrame(update);
      return () => clearTimeout(timer);
    } else {
      setDisplayAdvance(0);
    }
  }, [showVault, advance]);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-950 p-6 relative overflow-hidden flex flex-col ${demoMode ? 'no-select recording-optimized' : ''}`}>
      {/* Background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>
      {/* Subtle glow in corners */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 flex-1 flex flex-col">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">ArcSettler — Autonomous Payroll Settlement Agent</h1>
              <p className="text-cyan-300/80 font-mono">v1.0.0 • Real-time Settlement Engine • Status: <span className={status === 'running' ? 'text-yellow-400' : status === 'completed' ? 'text-green-400' : 'text-cyan-400'}>{status.toUpperCase()}</span></p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="text-amber-300 text-sm font-mono">DEMO MODE</div>
                <div
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${demoMode ? 'bg-amber-500 justify-end' : 'bg-gray-700 justify-start'}`}
                  onClick={() => setDemoMode(!demoMode)}
                >
                  <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-mono ${demoMode ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-gray-700 text-gray-400'}`}>
                {demoMode ? 'ON' : 'OFF'}
              </div>
            </div>
          </div>
          {demoMode && (
            <div className="mt-4 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-amber-300 text-sm font-mono">
                🎥 Demo Mode Active • UI optimized for presentation • Auto-scroll enabled
              </p>
            </div>
          )}
        </header>

        <div className={`grid grid-cols-1 ${demoMode ? 'lg:grid-cols-3 gap-16' : 'lg:grid-cols-3 gap-8'} flex-1`}>
          {/* Left Panel: Agent Execution Log */}
          <div
            ref={logsSectionRef}
            className={`bg-black/60 backdrop-blur-xl border border-cyan-500/40 rounded-2xl p-6 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-500/20 scanline flex flex-col card-hover ${demoMode && activeSpotlight === 'logs' ? 'demo-spotlight' : ''}`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-cyan-400 text-2xl font-bold">Agent Execution Log</h2>
              {!demoMode && (
                <div className="flex space-x-2">
                  <div className={`w-3 h-3 rounded-full ${status === 'running' ? 'bg-yellow-500 animate-pulse' : 'bg-red-500'}`}></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className={`w-3 h-3 rounded-full ${status === 'completed' ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                </div>
              )}
            </div>
            <div
              ref={terminalRef}
              className={`bg-black/90 rounded-xl p-4 min-h-[400px] lg:h-[500px] overflow-y-auto font-mono ${demoMode ? 'text-cyan-200 border-cyan-400/40' : 'text-cyan-300 border-cyan-500/20'} text-sm border relative flex-1 ${demoMode ? 'recording-optimized' : ''}`}
            >
              {!demoMode && (
                <>
                  <div className="text-cyan-400">[SYSTEM] ArcSettler Terminal v1.0.0</div>
                  <div className="text-green-400">[BOOT] Initializing autonomous payroll settlement engine...</div>
                  <div className="text-cyan-300">[AGENT] Core modules loaded: FX, Liquidity, Compliance</div>
                  <div className="text-yellow-400">[WARNING] RWA vault connection pending...</div>
                </>
              )}
              <div className="text-cyan-300">[AGENT] Awaiting settlement command...</div>
              
              {/* Dynamic logs from hook */}
              {logs.map((log, index) => (
                <div
                  key={index}
                  className={`mt-1 log-entry ${demoMode ?
                    (log.includes('[AGENT]') ? 'text-cyan-200' :
                     log.includes('[WARNING]') ? 'text-yellow-300' :
                     log.includes('[ERROR]') ? 'text-red-300' : 'text-green-300') :
                    (log.includes('[AGENT]') ? 'text-cyan-300' :
                     log.includes('[WARNING]') ? 'text-yellow-400' :
                     log.includes('[ERROR]') ? 'text-red-400' : 'text-green-400')}`}
                >
                  {log}
                </div>
              ))}
              
              <div className="text-white mt-4">$ <span className="text-cyan-400">run_settlement --payroll {totalPayroll}USD --currency BDT</span></div>
              <div className="text-white">$ <span className="text-cyan-400">status: {status.toUpperCase()}</span></div>
              <div className="text-white mt-6">
                <span className="text-cyan-400">user@arcsettler</span>:<span className="text-green-400">~</span>$ <span className="terminal-cursor">█</span>
              </div>
            </div>
            {!demoMode && (
              <div className="mt-4 text-xs text-cyan-400/70 font-mono flex justify-between">
                <span>Log entries: {logs.length}</span>
                <span>STATUS: {status.toUpperCase()}</span>
              </div>
            )}
          </div>

          {/* Center Panel: Settlement Control */}
          <div className={`bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border ${stabilityMode ? 'border-blue-400/50 shadow-2xl shadow-blue-500/40 ring-2 ring-blue-400/30' : 'border-white/30 shadow-2xl shadow-cyan-500/30 ring-1 ring-cyan-500/30'} rounded-2xl p-8 flex flex-col justify-center items-center relative card-hover`}>
            {/* Blue/purple glow when stability mode is ON */}
            {stabilityMode && (
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl rounded-2xl -z-10"></div>
            )}
            <h2 className="text-white text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Settlement Control</h2>
            
            {/* Status Indicator */}
            <div className="mb-4 px-4 py-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-yellow-400 animate-pulse' : status === 'completed' ? 'bg-green-400' : 'bg-cyan-400'}`}></div>
                <span className="text-cyan-300 font-mono text-sm">
                  Status: {isRunning ? 'Running' : status === 'completed' ? 'Completed' : 'Idle'}
                </span>
              </div>
            </div>

            {/* Stability Mode Toggle */}
            <div className="mb-6 w-full max-w-xs">
              <div className="flex items-center justify-between p-4 rounded-2xl border border-cyan-500/30 bg-black/40">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${stabilityMode ? 'bg-green-500 justify-end' : 'bg-gray-700 justify-start'}`}
                       onClick={() => setStabilityMode(!stabilityMode)}>
                    <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium">Stability Mode</span>
                      <div className="relative group">
                        <div className="w-4 h-4 rounded-full border border-cyan-400/50 text-cyan-300 text-xs flex items-center justify-center cursor-help">?</div>
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 border border-cyan-500/40 rounded-lg text-xs text-cyan-100 w-64 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                          Protects against FX volatility
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                        </div>
                      </div>
                    </div>
                    <p className="text-cyan-300/70 text-sm mt-1">
                      {stabilityMode ? 'FX Rate Locked • 1% fee applied' : 'Default mode • No fee'}
                    </p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-mono ${stabilityMode ? 'bg-green-500/20 text-green-300' : 'bg-gray-700 text-gray-400'}`}>
                  {stabilityMode ? 'ON' : 'OFF'}
                </div>
              </div>
            </div>

            <div className="text-center mb-10 space-y-6">
              <div className="bg-black/40 rounded-2xl p-6 border border-cyan-500/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white/80 text-lg">
                    {stabilityMode ? 'Adjusted Payroll (USD)' : 'Total Payroll (USD)'}
                  </p>
                  {stabilityMode && (
                    <div className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded-full border border-green-500/40">
                      +1% fee
                    </div>
                  )}
                </div>
                <p className="text-cyan-400 text-5xl font-bold mt-2">{payrollWithFee.toLocaleString()}</p>
                <div className="text-sm text-cyan-300/70 mt-2">
                  {stabilityMode ? (
                    <span>
                      Base: ${totalPayroll.toLocaleString()} + Fee: ${(totalPayroll * 0.01).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                  ) : (
                    <span>Equivalent to {equivalentBDT.toLocaleString()} BDT</span>
                  )}
                </div>
                {!demoMode && (
                  <div className="mt-4 flex space-x-2">
                    <button
                      onClick={() => setTotalPayroll(prev => Math.max(100, prev - 100))}
                      className="px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-lg transition"
                    >
                      -100
                    </button>
                    <button
                      onClick={() => setTotalPayroll(prev => prev + 100)}
                      className="px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-lg transition"
                    >
                      +100
                    </button>
                  </div>
                )}
                
                {/* Price Impact Warning */}
                <PriceImpactWarning
                  payrollAmount={totalPayroll}
                  stabilityMode={stabilityMode}
                />
              </div>
              <div className="bg-black/40 rounded-2xl p-6 border border-cyan-500/30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white/80 text-lg">FX Rate</p>
                  {stabilityMode && (
                    <div className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded-full border border-green-500/40">
                      FX Locked
                    </div>
                  )}
                </div>
                <p className="text-cyan-400 text-4xl font-bold mt-2">1 USD = {fxRate} BDT</p>
                <div className="text-sm text-cyan-300/70 mt-2">
                  {stabilityMode ? 'FX Rate Locked • Protected from volatility' : 'Live rate from Central Bank'}
                </div>
                {!demoMode && (
                  <div className="mt-4 flex space-x-2">
                    <button
                      onClick={() => setFxRate(prev => Math.max(1, prev - 1))}
                      disabled={stabilityMode}
                      className={`px-3 py-1 ${stabilityMode ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed border-gray-600/40' : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/40'} border rounded-lg transition`}
                    >
                      -1
                    </button>
                    <button
                      onClick={() => setFxRate(prev => prev + 1)}
                      disabled={stabilityMode}
                      className={`px-3 py-1 ${stabilityMode ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed border-gray-600/40' : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/40'} border rounded-lg transition`}
                    >
                      +1
                    </button>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={handleRunAgent}
              disabled={isRunning}
              className={`group relative bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold ${demoMode ? 'py-10 px-24 text-5xl glow-button' : 'py-5 px-12 text-2xl'} rounded-2xl shadow-2xl shadow-cyan-500/50 hover:shadow-3xl hover:shadow-cyan-500/70 transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_30px_rgba(6,182,212,0.9)] active:scale-95 ${isRunning ? 'opacity-90 cursor-not-allowed' : ''} ${!demoMode && !isRunning ? 'pulse-glow' : ''}`}
            >
              <span className="relative z-10">
                {isRunning ? 'Running Agent...' : 'Run Settlement Agent'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-70 transition duration-300"></div>
            </button>
            <div className="mt-8 text-center text-white/60 text-sm">
              <p>Click to initiate autonomous payroll settlement</p>
              <p className="text-xs mt-2">Estimated processing time: 2-3 minutes • Status: <span className={isRunning ? 'text-yellow-400' : status === 'completed' ? 'text-green-400' : 'text-cyan-400'}>{status}</span></p>
            </div>
          </div>

          {/* Execution Summary Card */}
          <div ref={summarySectionRef} className={`${demoMode && activeSpotlight === 'summary' ? 'demo-spotlight' : ''}`}>
            <ExecutionSummaryCard
              finalPayroll={finalPayroll}
              usedFxRate={usedFxRate}
              issuedCredit={issuedCredit}
              stabilityUsed={stabilityUsed}
              isVisible={showSummary}
              demoMode={demoMode}
            />
          </div>

          {/* Right Panel: RWA Liquidity Vault */}
          <div
            ref={vaultSectionRef}
            className={`
              bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/30 ${demoMode ? 'rounded-3xl p-12' : 'rounded-2xl p-8'} shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-500/20
              transition-all duration-700 ease-out card-hover
              ${showVault ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
              ${demoMode && activeSpotlight === 'vault' ? 'demo-spotlight' : ''}
            `}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-2xl font-bold">RWA Liquidity Vault</h2>
              <div className={`px-3 py-1 ${advance > 0 ? 'bg-green-500/20 border-green-500/40 text-green-400 shadow-md shadow-green-500/30' : 'bg-red-500/20 border-red-500/40 text-red-400'} border rounded-full text-sm font-mono relative`}>
                {advance > 0 ? 'CREDIT ACTIVE' : 'OFFLINE'}
                {advance > 0 && (
                  <div className="absolute -inset-1 bg-green-500/20 blur-sm rounded-full -z-10"></div>
                )}
              </div>
            </div>
            <div className="space-y-6">
              <div className={`rounded-2xl p-6 border ${advance > 0 ? 'border-green-500/60 bg-green-500/15 shadow-xl shadow-green-500/30' : 'border-cyan-500/30 bg-black/40'} relative overflow-hidden ${vaultGlow ? 'credit-glow credit-scale' : ''} ${advance > 0 ? 'pulse-subtle' : ''}`}>
                {advance > 0 && (
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-transparent"></div>
                )}
                <p className="text-white/80 text-lg">Available Credit</p>
                <p className={`text-4xl font-bold mt-2 ${advance > 0 ? 'text-green-300' : 'text-cyan-400'}`}>${displayAdvance.toFixed(2)}</p>
                <div className={`text-sm mt-2 ${advance > 0 ? 'text-green-200 font-medium' : 'text-cyan-300/70'}`}>
                  {advance > 0 ? (
                    <span className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                      <span>30% of payroll unlocked • <span className="font-bold text-green-300">Ready for drawdown</span></span>
                    </span>
                  ) : 'Credit line not activated'}
                </div>
                {advance > 0 && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl"></div>
                )}
              </div>
              <div className="bg-black/40 rounded-2xl p-6 border border-cyan-500/30">
                <p className="text-white/80 text-lg">Status</p>
                <p className={`text-2xl font-bold mt-2 ${advance > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {advance > 0 ? 'Ready for drawdown' : 'Not evaluated'}
                </p>
                <div className={`text-sm mt-2 ${advance > 0 ? 'text-green-300/70' : 'text-red-300/70'}`}>
                  {advance > 0 ? 'KYC verified • Credit approved' : 'Requires KYC verification'}
                </div>
              </div>
              <div className="bg-black/40 rounded-2xl p-6 border border-cyan-500/30">
                <p className="text-white/80 text-lg">Next Action</p>
                <p className="text-yellow-400 text-lg font-bold mt-2">
                  {advance > 0 ? 'Draw Funds' : 'Connect Treasury'}
                </p>
                <button
                  className={`mt-4 w-full group relative overflow-hidden ${advance > 0 ? 'bg-green-500/20 hover:bg-green-500/30 text-green-300 border-green-500/40' : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/40'} border ${demoMode ? 'rounded-2xl py-4 text-lg' : 'rounded-xl py-3'} transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/20`}
                  disabled={advance === 0}
                  onClick={() => advance > 0 && setShowNFTReceiptModal(true)}
                >
                  <span className="relative z-10">{advance > 0 ? 'Withdraw Credit' : 'Initialize Vault'}</span>
                  {advance > 0 && (
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/10 to-green-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  )}
                </button>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/60 text-sm">Real-World Asset liquidity pool for instant settlements</p>
              {advance > 0 && (
                <p className="text-green-400/70 text-sm mt-2">✓ Credit line activated based on payroll size</p>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center text-white/40 text-sm font-mono">
          <p>ArcSettler Autonomous Agent • Secure Payroll Settlement • All transactions are immutable and cryptographically verified</p>
        </footer>
        
        {/* RWA NFT Receipt Modal */}
        <RWANFTReceiptModal
          isOpen={showNFTReceiptModal}
          onClose={() => setShowNFTReceiptModal(false)}
          advanceAmount={advance}
        />
        
        {/* Network Health Component */}
        <NetworkHealth />
      </div>
    </div>
  );
}