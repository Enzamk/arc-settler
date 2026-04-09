'use client';

import { useEffect, useState } from 'react';

interface ExecutionSummaryCardProps {
  finalPayroll: number;
  usedFxRate: number;
  issuedCredit: number;
  stabilityUsed: boolean;
  isVisible: boolean;
  demoMode?: boolean;
}

export default function ExecutionSummaryCard({
  finalPayroll,
  usedFxRate,
  issuedCredit,
  stabilityUsed,
  isVisible,
  demoMode = false,
}: ExecutionSummaryCardProps) {
  const [show, setShow] = useState(false);
  const [animate, setAnimate] = useState(false);

  const [creditGlow, setCreditGlow] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    let badgeTimer: NodeJS.Timeout;
    
    if (isVisible) {
      // Small delay to ensure the component is mounted before animation
      timer = setTimeout(() => {
        setShow(true);
        setAnimate(true);
        // Show badge after a slight delay (0.3s after card appears)
        badgeTimer = setTimeout(() => setShowBadge(true), 300);
      }, 100);
    } else {
      setShow(false);
      setAnimate(false);
      setShowBadge(false);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
      if (badgeTimer) clearTimeout(badgeTimer);
    };
  }, [isVisible]);

  // Trigger glow effect when credit is issued
  useEffect(() => {
    if (issuedCredit > 0) {
      setCreditGlow(true);
      const timer = setTimeout(() => setCreditGlow(false), 1200);
      return () => clearTimeout(timer);
    }
  }, [issuedCredit]);

  // Counting animation for credit amount - triggers when card becomes visible
  const [displayCredit, setDisplayCredit] = useState(0);
  useEffect(() => {
    if (!show || issuedCredit <= 0) {
      setDisplayCredit(0);
      return;
    }
    
    const duration = 1000; // 1 second
    const startTime = Date.now();
    const startValue = 0;
    const endValue = issuedCredit;
    
    const update = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = startValue + (endValue - startValue) * progress;
      setDisplayCredit(current);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    
    requestAnimationFrame(update);
  }, [show, issuedCredit]);

  // Counting animation for total payroll - triggers when card becomes visible
  const [displayPayroll, setDisplayPayroll] = useState(0);
  useEffect(() => {
    if (!show || finalPayroll <= 0) {
      setDisplayPayroll(0);
      return;
    }
    
    const duration = 1000; // 1 second
    const startTime = Date.now();
    const startValue = 0;
    const endValue = finalPayroll;
    
    const update = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = startValue + (endValue - startValue) * progress;
      setDisplayPayroll(current);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    
    requestAnimationFrame(update);
  }, [show, finalPayroll]);

  if (!show) return null;

  // Generate a fake transaction hash
  const transactionHash = '0xA7F' + Math.random().toString(16).substring(2, 9).toUpperCase() + '92K';

  return (
    <div
      className={`
        ${demoMode ? 'mt-12' : 'mt-8'} bg-gradient-to-br from-gray-900/90 to-black/90
        backdrop-blur-xl border border-cyan-500/40
        ${demoMode ? 'rounded-3xl p-10' : 'rounded-2xl p-8'} shadow-2xl shadow-cyan-500/30
        ring-1 ring-cyan-500/30 relative overflow-hidden
        transition-all duration-500 ease-out
        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
      `}
    >
      {/* Glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-xl rounded-2xl -z-10"></div>
      
      {/* Success badge with delayed fade-in */}
      <div className={`absolute top-4 right-4 px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full transition-all duration-500 ${showBadge ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-300 text-sm font-mono">Settlement Successful</span>
        </div>
      </div>

      <h2 className="text-white text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
        Execution Summary
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <div className={`bg-black/40 rounded-xl p-5 border ${creditGlow ? 'border-green-500/70 credit-glow credit-scale' : 'border-cyan-500/20'} relative overflow-hidden`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <span className="text-cyan-400 text-xl">$</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-white/80 text-lg font-medium">Total Payroll Sent</h3>
                  {stabilityUsed && (
                    <div className="px-2 py-1 bg-purple-500/30 border border-purple-500/50 rounded-full text-xs text-purple-300 flex items-center space-x-1">
                      <span>+1% fee</span>
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="text-cyan-400 text-3xl font-bold">${Math.round(displayPayroll).toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-2">
              {stabilityUsed ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-cyan-300/70">Base payroll</span>
                    <span className="text-white">${Math.round(finalPayroll / 1.01).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-purple-300/70">Stability fee (1%)</span>
                    <span className="text-purple-300">+${Math.round(finalPayroll * 0.01).toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm font-medium">
                    <span className="text-white">Total with fee</span>
                    <span className="text-cyan-300">${Math.round(finalPayroll).toLocaleString()}</span>
                  </div>
                </div>
              ) : (
                <p className="text-cyan-300/70 text-sm">
                  No stability fee applied
                </p>
              )}
            </div>
          </div>

          <div className={`bg-black/40 rounded-xl p-5 border ${creditGlow ? 'border-green-500/70 credit-glow credit-scale' : 'border-cyan-500/20'} relative overflow-hidden`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-400 text-xl">↔</span>
              </div>
              <div>
                <h3 className="text-white/80 text-lg font-medium">FX Rate Used</h3>
                <p className="text-blue-400 text-3xl font-bold">1 USD = {usedFxRate} BDT</p>
              </div>
            </div>
            <p className="text-blue-300/70 text-sm">
              {stabilityUsed ? 'FX Rate Locked' : 'Live market rate'}
            </p>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <div className={`bg-black/40 rounded-xl p-5 border ${creditGlow ? 'border-green-500/70 credit-glow credit-scale' : 'border-cyan-500/20'}`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 text-xl">⏫</span>
              </div>
              <div>
                <h3 className="text-white/80 text-lg font-medium">Credit Issued</h3>
                <p className="text-green-400 text-3xl font-bold">${displayCredit.toFixed(2)}</p>
              </div>
            </div>
            {issuedCredit > 0 && (
              <div className="mt-2 mb-2 px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full inline-block">
                <span className="text-green-300 text-sm font-mono">RWA Credit Activated</span>
              </div>
            )}
            <p className="text-green-300/70 text-sm">
              {issuedCredit > 0 ? '30% of payroll unlocked' : 'No credit issued'}
            </p>
          </div>

          <div className="bg-black/40 rounded-xl p-5 border border-cyan-500/20">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 text-xl">🛡️</span>
              </div>
              <div>
                <h3 className="text-white/80 text-lg font-medium">Stability Mode</h3>
                <div className={`px-3 py-1 rounded-full text-lg font-bold ${stabilityUsed ? 'bg-purple-500/30 text-purple-300 border border-purple-500/50' : 'bg-gray-700/50 text-gray-400 border border-gray-600/50'}`}>
                  {stabilityUsed ? 'ON' : 'OFF'}
                </div>
              </div>
            </div>
            <p className="text-purple-300/70 text-sm">
              {stabilityUsed ? 'Protection against volatility' : 'Standard execution'}
            </p>
          </div>
        </div>
      </div>

      {/* Transaction hash */}
      <div className="mt-8 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm">Transaction Hash</p>
            <p className="text-cyan-300 font-mono text-sm mt-1">{transactionHash}</p>
          </div>
          <button
            className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-lg transition duration-300 text-sm"
            onClick={() => navigator.clipboard.writeText(transactionHash)}
          >
            Copy
          </button>
        </div>
        <p className="text-white/40 text-xs mt-3">
          This transaction is immutable and recorded on the ArcSettler ledger
        </p>
      </div>

      {/* Close button */}
      <button
        className="absolute top-4 left-4 w-8 h-8 rounded-full bg-gray-800/50 hover:bg-gray-700/70 text-white/70 hover:text-white flex items-center justify-center transition duration-300"
        onClick={() => setShow(false)}
      >
        ×
      </button>
    </div>
  );
}