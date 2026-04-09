'use client';

import { useState, useEffect } from 'react';

interface NetworkStat {
  label: string;
  value: string;
  status: 'connected' | 'warning' | 'error' | 'normal';
  description?: string;
}

export default function NetworkHealth() {
  const [stats, setStats] = useState<NetworkStat[]>([
    { label: 'Arc RPC', value: 'Connected', status: 'connected', description: 'Mainnet endpoint' },
    { label: 'Block Height', value: '482,910', status: 'normal', description: 'Latest block' },
    { label: 'Agent Latency', value: '14ms', status: 'connected', description: 'Ping to node' },
    { label: 'Peers', value: '42', status: 'normal', description: 'Active connections' },
    { label: 'Sync Status', value: '100%', status: 'connected', description: 'Chain sync' },
    { label: 'Gas Price', value: '12 Gwei', status: 'warning', description: 'Current gas' },
  ]);

  // Simulate occasional updates to make it feel alive
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        const newStats = [...prev];
        // Randomly update block height (increment by 1-3)
        const blockHeightIndex = newStats.findIndex(s => s.label === 'Block Height');
        if (blockHeightIndex !== -1) {
          const current = newStats[blockHeightIndex].value.replace(/,/g, '');
          const newBlock = (parseInt(current) + Math.floor(Math.random() * 3) + 1).toLocaleString();
          newStats[blockHeightIndex] = {
            ...newStats[blockHeightIndex],
            value: newBlock,
          };
        }
        // Randomly update latency (between 8-22ms)
        const latencyIndex = newStats.findIndex(s => s.label === 'Agent Latency');
        if (latencyIndex !== -1) {
          const newLatency = `${Math.floor(Math.random() * 15) + 8}ms`;
          const newStatus = newLatency === '14ms' ? 'connected' : 
                           parseInt(newLatency) > 20 ? 'warning' : 'connected';
          newStats[latencyIndex] = {
            ...newStats[latencyIndex],
            value: newLatency,
            status: newStatus,
          };
        }
        // Randomly update peers count
        const peersIndex = newStats.findIndex(s => s.label === 'Peers');
        if (peersIndex !== -1) {
          const currentPeers = parseInt(newStats[peersIndex].value);
          const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
          const newPeers = Math.max(35, Math.min(50, currentPeers + change)).toString();
          newStats[peersIndex] = {
            ...newStats[peersIndex],
            value: newPeers,
          };
        }
        return newStats;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: NetworkStat['status']) => {
    switch (status) {
      case 'connected': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-cyan-300';
    }
  };

  const getStatusBg = (status: NetworkStat['status']) => {
    switch (status) {
      case 'connected': return 'bg-green-500/10 border-green-500/30';
      case 'warning': return 'bg-yellow-500/10 border-yellow-500/30';
      case 'error': return 'bg-red-500/10 border-red-500/30';
      default: return 'bg-cyan-500/10 border-cyan-500/30';
    }
  };

  const getStatusDot = (status: NetworkStat['status']) => {
    switch (status) {
      case 'connected': return 'bg-green-400 animate-pulse';
      case 'warning': return 'bg-yellow-400';
      case 'error': return 'bg-red-400';
      default: return 'bg-cyan-400';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-black/80 backdrop-blur-xl border border-cyan-500/40 rounded-2xl p-4 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-500/20 w-80">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse network-pulse"></div>
            <h3 className="text-cyan-300 font-bold text-lg">Network Health</h3>
          </div>
          <div className="text-xs text-cyan-400/70 font-mono status-blink">LIVE</div>
        </div>
        
        <div className="space-y-3">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`flex items-center justify-between p-3 rounded-xl ${getStatusBg(stat.status)} border transition-all duration-300 hover:scale-[1.02]`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${getStatusDot(stat.status)}`}></div>
                <div>
                  <div className="text-white/90 text-sm font-medium">{stat.label}</div>
                  <div className="text-cyan-300/60 text-xs">{stat.description}</div>
                </div>
              </div>
              <div className={`text-right font-mono font-bold ${getStatusColor(stat.status)}`}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-cyan-500/20">
          <div className="flex items-center justify-between text-xs">
            <div className="text-cyan-300/70">Arc Network • Mainnet</div>
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
              <div className="text-green-400 font-mono">Operational</div>
            </div>
          </div>
          <div className="mt-2 text-xs text-cyan-300/50">
            Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
}