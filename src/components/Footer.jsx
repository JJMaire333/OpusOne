import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Footer({ telemetry, tier }) {
  return (
    <footer className="h-16 border-t border-white/5 px-12 flex items-center justify-between text-[9px] font-black uppercase tracking-[0.5em] text-zinc-700 relative z-50 bg-black/80 backdrop-blur-xl">
      <div className="flex gap-12 items-center">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
          <span>Kernel: Optimal</span>
        </div>
        <div>Health: <span className="text-zinc-300">{telemetry.health}%</span></div>
        <div>Mode: <span className="text-amber-500">BSM {tier.toUpperCase()}</span></div>
      </div>
      <div className="flex gap-12 items-center">
        <div>Handshake: <span className="text-white/40">ZKP AUTH</span></div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={12} strokeWidth={1.5} className="text-amber-500" />
          <span className="text-white/60">Secure Link Established</span>
        </div>
      </div>
    </footer>
  );
}
