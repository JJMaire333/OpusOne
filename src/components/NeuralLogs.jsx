import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

export default function NeuralLogs({ logs }) {
  return (
    <div className="hud-panel h-full p-12 bg-black/30 border-white/5 relative overflow-hidden flex flex-col rounded-[40px]">
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-amber-500">
        <TerminalIcon size={200} strokeWidth={1} />
      </div>
      <div className="flex justify-between items-center border-b border-white/5 pb-8 mb-8 shrink-0">
        <div className="flex items-center gap-4">
          <TerminalIcon size={18} strokeWidth={1} className="text-zinc-700" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-500">Neural Log Pulse</h3>
        </div>
        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_#fbbf24]" />
      </div>
      <div className="flex-1 overflow-y-auto space-y-5 font-mono text-[11px] scrollbar-hide pr-4">
        {logs.map((log, i) => (
          <div 
            key={i} 
            className={`flex gap-6 border-l pl-6 py-2 transition-all ${
              log.includes('[OK]') ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/5' : 
              log.includes('[ERR]') ? 'border-red-500/50 text-red-400 bg-red-500/5' : 
              log.includes('[SYS]') || log.includes('[NET]') || log.includes('[DISCOVERY]') ? 'border-amber-500/50 text-amber-400 bg-amber-500/5' :
              'border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className="opacity-30 shrink-0 w-6 text-[9px]">{String(logs.length - i).padStart(2, '0')}</span>
            <span className="leading-relaxed tracking-wide">{log}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
