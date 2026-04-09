'use client';

import { useEffect, useState } from 'react';

interface PriceImpactWarningProps {
  payrollAmount: number;
  stabilityMode: boolean;
}

type ImpactLevel = 'low' | 'medium' | 'high' | 'critical';

interface ImpactInfo {
  level: ImpactLevel;
  message: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
  impactPercentage: number;
  suggestedAction?: string;
}

export default function PriceImpactWarning({ payrollAmount, stabilityMode }: PriceImpactWarningProps) {
  const [impactInfo, setImpactInfo] = useState<ImpactInfo | null>(null);
  const [showWarning, setShowWarning] = useState(false);

  // Calculate price impact based on payroll amount
  useEffect(() => {
    // Simulate price impact calculation
    // In real DeFi, this would be based on pool liquidity, slippage curves, etc.
    let impactPercentage = 0;
    let level: ImpactLevel = 'low';
    
    if (payrollAmount <= 1000) {
      impactPercentage = 0.1;
      level = 'low';
    } else if (payrollAmount <= 10000) {
      impactPercentage = 0.5;
      level = 'medium';
    } else if (payrollAmount <= 30000) {
      impactPercentage = 1.2;
      level = 'high';
    } else if (payrollAmount <= 50000) {
      impactPercentage = 2.5;
      level = 'high';
    } else {
      impactPercentage = 4.8;
      level = 'critical';
    }

    // Adjust for stability mode (reduces impact)
    const adjustedImpact = stabilityMode ? impactPercentage * 0.7 : impactPercentage;
    
    const impactMap: Record<ImpactLevel, Omit<ImpactInfo, 'level' | 'impactPercentage'>> = {
      low: {
        message: 'Minimal Price Impact',
        description: 'Transaction will have negligible effect on market price',
        color: 'text-green-400',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500/30',
        suggestedAction: 'Proceed normally',
      },
      medium: {
        message: 'Moderate Price Impact',
        description: 'Small slippage expected, within acceptable range',
        color: 'text-yellow-400',
        bgColor: 'bg-yellow-500/10',
        borderColor: 'border-yellow-500/30',
        suggestedAction: 'Consider splitting into smaller transactions',
      },
      high: {
        message: 'High Liquidity Demand',
        description: 'Large transaction may move the market price significantly',
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500/30',
        suggestedAction: 'Split transaction or use limit orders',
      },
      critical: {
        message: 'Extreme Liquidity Demand',
        description: 'Transaction size exceeds available pool depth',
        color: 'text-red-400',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500/30',
        suggestedAction: 'Reduce amount or wait for liquidity',
      },
    };

    const baseInfo = impactMap[level];
    setImpactInfo({
      level,
      impactPercentage: adjustedImpact,
      ...baseInfo,
    });

    // Only show warning for medium+ impact
    setShowWarning(level !== 'low');
  }, [payrollAmount, stabilityMode]);

  if (!showWarning || !impactInfo) return null;

  return (
    <div className={`mt-4 p-4 rounded-xl border ${impactInfo.borderColor} ${impactInfo.bgColor} pulse-subtle`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className={`mt-1 w-3 h-3 rounded-full ${impactInfo.color.replace('text-', 'bg-')}`}></div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h4 className={`font-bold ${impactInfo.color}`}>{impactInfo.message}</h4>
              <div className={`px-2 py-0.5 ${impactInfo.bgColor} border ${impactInfo.borderColor} rounded-full text-xs font-mono`}>
                {impactInfo.impactPercentage.toFixed(2)}% impact
              </div>
            </div>
            <p className="text-white/80 text-sm mt-1">{impactInfo.description}</p>
            
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="bg-black/30 p-3 rounded-lg">
                <div className="text-white/70 text-xs">Pool Depth</div>
                <div className="text-white font-mono text-sm">
                  ${(payrollAmount / (impactInfo.impactPercentage / 100)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
              </div>
              <div className="bg-black/30 p-3 rounded-lg">
                <div className="text-white/70 text-xs">Effective Rate</div>
                <div className="text-white font-mono text-sm">
                  1 USD = {stabilityMode ? 'Locked' : `${(100 - impactInfo.impactPercentage).toFixed(2)}%`}
                </div>
              </div>
            </div>

            {impactInfo.suggestedAction && (
              <div className="mt-3 flex items-center justify-between">
                <div className="text-white/60 text-sm">
                  💡 <span className="ml-1">{impactInfo.suggestedAction}</span>
                </div>
                <div className="text-xs text-white/50 font-mono">
                  {stabilityMode ? 'Stability Mode Active' : 'Standard Mode'}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress bar showing impact severity */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-white/70 mb-1">
          <span>Low Impact</span>
          <span>Market Depth: {payrollAmount >= 50000 ? 'Critical' : payrollAmount >= 10000 ? 'Low' : 'Adequate'}</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className={`h-full ${impactInfo.level === 'critical' ? 'bg-gradient-to-r from-red-500 to-red-600' : 
                         impactInfo.level === 'high' ? 'bg-gradient-to-r from-orange-500 to-orange-600' : 
                         impactInfo.level === 'medium' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' : 
                         'bg-gradient-to-r from-green-500 to-green-600'}`}
            style={{ 
              width: `${Math.min(100, (payrollAmount / 50000) * 100)}%` 
            }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-white/50 mt-1">
          <span>$0</span>
          <span>$10k</span>
          <span>$25k</span>
          <span>$50k+</span>
        </div>
      </div>

      {payrollAmount >= 50000 && (
        <div className="mt-3 p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
          <div className="flex items-center">
            <div className="text-red-400 mr-2">⚠️</div>
            <div className="text-red-300 text-sm">
              <span className="font-semibold">High Liquidity Demand Detected:</span> Settling ${payrollAmount.toLocaleString()} may require multiple pools or cause ~{impactInfo.impactPercentage.toFixed(1)}% slippage.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}