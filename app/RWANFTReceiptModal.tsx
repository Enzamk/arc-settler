'use client';

import { useState, useEffect } from 'react';

interface RWANFTReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  advanceAmount: number;
}

interface NFTMetadata {
  collateral: number;
  credit_issued: number;
  tenure: string;
  token_id: string;
  token_standard: string;
  issuer: string;
  creation_timestamp: string;
  maturity_date: string;
  interest_rate: string;
  collateral_type: string;
}

export default function RWANFTReceiptModal({ isOpen, onClose, advanceAmount }: RWANFTReceiptModalProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [metadata, setMetadata] = useState<NFTMetadata | null>(null);

  // Generate mock NFT metadata
  const generateMetadata = (): NFTMetadata => {
    const now = new Date();
    const maturity = new Date();
    maturity.setDate(maturity.getDate() + 30);
    
    return {
      collateral: 1200, // Fixed demo value as requested
      credit_issued: 360, // Fixed demo value as requested
      tenure: '30 days', // Fixed demo value as requested
      token_id: `RWA-NFT-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      token_standard: 'ERC-3525',
      issuer: 'ArcSettler RWA Vault v1.0',
      creation_timestamp: now.toISOString(),
      maturity_date: maturity.toISOString(),
      interest_rate: '8.5% APY',
      collateral_type: 'Corporate Receivables',
    };
  };

  // Simulate loading and generation process
  useEffect(() => {
    if (!isOpen) {
      setIsLoading(true);
      setProgress(0);
      setMetadata(null);
      return;
    }

    let interval: NodeJS.Timeout;
    let timeout: NodeJS.Timeout;

    // Simulate progress bar
    interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Simulate completion after 2.5 seconds
    timeout = setTimeout(() => {
      setIsLoading(false);
      setMetadata(generateMetadata());
      clearInterval(interval);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isOpen, advanceAmount]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative bg-gradient-to-br from-gray-900 to-black border border-cyan-500/40 rounded-2xl p-8 max-w-2xl w-full shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-500/20 modal-entrance">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cyan-300/70 hover:text-cyan-400 text-2xl"
        >
          ×
        </button>

        <div className="text-center mb-6">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <h2 className="text-2xl font-bold text-white">RWA NFT Receipt Generation</h2>
          </div>
          <p className="text-cyan-300/80">Tokenizing real-world assets as on-chain NFTs</p>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center p-4 bg-cyan-500/10 rounded-full mb-4">
                <div className="text-4xl">🔄</div>
              </div>
              <h3 className="text-xl font-semibold text-cyan-300 mb-2">Generating RWA NFT Receipt...</h3>
              <p className="text-cyan-300/70">Minting NFT representation of collateralized credit</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-cyan-300">Progress</span>
                <span className="text-cyan-300 font-mono">{Math.min(100, Math.round(progress))}%</span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-green-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, progress)}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/20">
                <div className="text-cyan-300/70">Step 1</div>
                <div className="text-white font-medium">Collateral Verification</div>
                <div className={`text-xs mt-1 ${progress > 25 ? 'text-green-400' : 'text-cyan-300/50'}`}>
                  {progress > 25 ? '✓ Complete' : 'Pending...'}
                </div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/20">
                <div className="text-cyan-300/70">Step 2</div>
                <div className="text-white font-medium">Smart Contract Deployment</div>
                <div className={`text-xs mt-1 ${progress > 50 ? 'text-green-400' : 'text-cyan-300/50'}`}>
                  {progress > 50 ? '✓ Complete' : 'Pending...'}
                </div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/20">
                <div className="text-cyan-300/70">Step 3</div>
                <div className="text-white font-medium">NFT Minting</div>
                <div className={`text-xs mt-1 ${progress > 75 ? 'text-green-400' : 'text-cyan-300/50'}`}>
                  {progress > 75 ? '✓ Complete' : 'Pending...'}
                </div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/20">
                <div className="text-cyan-300/70">Step 4</div>
                <div className="text-white font-medium">On-chain Registration</div>
                <div className={`text-xs mt-1 ${progress >= 100 ? 'text-green-400' : 'text-cyan-300/50'}`}>
                  {progress >= 100 ? '✓ Complete' : 'Pending...'}
                </div>
              </div>
            </div>

            <div className="text-center text-cyan-300/60 text-sm">
              <p>This process demonstrates real RWA tokenization workflow</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center p-4 bg-green-500/10 rounded-full mb-4">
                <div className="text-4xl">✅</div>
              </div>
              <h3 className="text-xl font-semibold text-green-300 mb-2">RWA NFT Receipt Generated!</h3>
              <p className="text-green-300/70">Your credit has been tokenized as an on-chain NFT</p>
            </div>

            <div className="bg-black/60 rounded-xl p-6 border border-green-500/30">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-white">NFT Metadata</h4>
                <div className="px-3 py-1 bg-green-500/20 text-green-300 text-sm rounded-full border border-green-500/40">
                  ERC-3525
                </div>
              </div>
              
              <div className="font-mono text-sm bg-gray-900/80 p-4 rounded-lg overflow-x-auto">
                <pre className="text-cyan-100">
{metadata ? JSON.stringify(metadata, null, 2) : '{}'}
                </pre>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-black/40 p-3 rounded-lg border border-cyan-500/20">
                  <div className="text-cyan-300/70 text-xs">Collateral Ratio</div>
                  <div className="text-white font-bold">3.33:1</div>
                </div>
                <div className="bg-black/40 p-3 rounded-lg border border-cyan-500/20">
                  <div className="text-cyan-300/70 text-xs">Token Standard</div>
                  <div className="text-white font-bold">ERC-3525 (SFT)</div>
                </div>
                <div className="bg-black/40 p-3 rounded-lg border border-cyan-500/20">
                  <div className="text-cyan-300/70 text-xs">Network</div>
                  <div className="text-white font-bold">Arc Mainnet</div>
                </div>
                <div className="bg-black/40 p-3 rounded-lg border border-cyan-500/20">
                  <div className="text-cyan-300/70 text-xs">Transaction Hash</div>
                  <div className="text-white font-bold text-xs truncate">0x{Math.random().toString(36).substring(2, 20)}...</div>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={onClose}
                className="flex-1 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-xl transition-all duration-300 hover:scale-[1.02]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  // In a real app, this would download the NFT metadata
                  alert('NFT metadata downloaded!');
                }}
                className="flex-1 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/40 rounded-xl transition-all duration-300 hover:scale-[1.02]"
              >
                Download Receipt
              </button>
              <button
                onClick={() => {
                  // In a real app, this would view on explorer
                  alert('Opening blockchain explorer...');
                }}
                className="flex-1 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 rounded-xl transition-all duration-300 hover:scale-[1.02]"
              >
                View on Explorer
              </button>
            </div>

            <div className="text-center text-cyan-300/60 text-sm">
              <p>This NFT represents a legally binding claim on real-world assets</p>
              <p className="text-xs mt-1">Collateral value: ${metadata?.collateral.toLocaleString()} • Credit issued: ${metadata?.credit_issued.toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}