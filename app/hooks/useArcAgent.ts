'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

export const useArcAgent = () => {
  // State
  const [logs, setLogs] = useState<string[]>([]);
  const [status, setStatus] = useState<string>('idle');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [fxRate, setFxRate] = useState<number>(117);
  const [totalPayroll, setTotalPayroll] = useState<number>(1200);
  const [advance, setAdvance] = useState<number>(0);
  const [stabilityMode, setStabilityMode] = useState<boolean>(false);
  
  // Execution summary tracking
  const [finalPayroll, setFinalPayroll] = useState<number>(0);
  const [usedFxRate, setUsedFxRate] = useState<number>(0);
  const [issuedCredit, setIssuedCredit] = useState<number>(0);
  const [stabilityUsed, setStabilityUsed] = useState<boolean>(false);

  // New state for full execution lifecycle
  const [creditUnlocked, setCreditUnlocked] = useState<number>(0);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [showVault, setShowVault] = useState<boolean>(false);

  // Helper function
  const delay = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
  };

  // Main function
  const runAgent = useCallback(async () => {
    setStatus('running');
    setIsRunning(true);
    setIsCompleted(false);
    setLogs([]);
    setAdvance(0);
    
    // Reset execution summary
    setFinalPayroll(0);
    setUsedFxRate(0);
    setIssuedCredit(0);
    setStabilityUsed(false);

    // Reset new state
    setCreditUnlocked(0);
    setShowSummary(false);
    setShowVault(false);

    // Stability Mode log if enabled
    if (stabilityMode) {
      setLogs(prev => [...prev, '[AGENT] Stability Mode enabled — FX locked for execution window']);
    }

    // 1. Initial log
    setLogs(prev => [...prev, '[AGENT] Initializing ArcSettler Engine...']);
    await delay(800);

    // 2. Scanning liquidity pools
    setLogs(prev => [...prev, '[AGENT] Scanning global liquidity pools...']);
    await delay(1000);

    // 3. Optimizing FX route
    setLogs(prev => [...prev, '[AGENT] Optimizing FX route...']);
    await delay(1000);

    // 4. Route found
    setLogs(prev => [...prev, '[AGENT] Route found: USD → USDC → Local']);
    await delay(1000);

    // 5. Calculating payroll obligations
    setLogs(prev => [...prev, '[AGENT] Calculating payroll obligations...']);
    await delay(1000);

    // 6. Tokenizing payroll
    setLogs(prev => [...prev, '[AGENT] Tokenizing payroll as RWA...']);
    await delay(1200);

    // 7. Credit line check
    let calculatedAdvance = 0;
    if (totalPayroll > 1000) {
      calculatedAdvance = totalPayroll * 0.3;
      setAdvance(calculatedAdvance);
      setCreditUnlocked(calculatedAdvance);
      setLogs(prev => [...prev, `[AGENT] Credit line unlocked: $${calculatedAdvance.toFixed(2)}`]);
    }

    // 8. Slippage optimized
    setLogs(prev => [...prev, '[AGENT] Slippage optimized (<0.1%)']);
    await delay(800);

    // 9. Final log
    setLogs(prev => [...prev, '[AGENT] Ready for settlement execution']);
    
    // Set execution summary values
    const payrollWithFee = stabilityMode ? totalPayroll * 1.01 : totalPayroll;
    setFinalPayroll(payrollWithFee);
    setUsedFxRate(fxRate);
    setIssuedCredit(calculatedAdvance);
    setStabilityUsed(stabilityMode);
    
    // Execution completed
    setStatus('completed');
    setIsRunning(false);
    setIsCompleted(true);
    setShowSummary(true);

    // After 1.2s delay (1-2s range), show vault
    await delay(1200);
    setShowVault(true);
  }, [totalPayroll, stabilityMode]);

  return {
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
    // Optional setters if needed
    setFxRate,
    setTotalPayroll,
    setStabilityMode,
  };
};