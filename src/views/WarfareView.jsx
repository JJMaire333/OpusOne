import React from 'react';
import { Swords, Target, ShieldAlert, Zap, Activity, BrainCircuit } from 'lucide-react';

export default function WarfareView({ setSystemAlert = () => {}, tier, acquisitionTargets = [], setAcquisitionTargets }) {
  const scenarios = [
    { name: 'Market Takeover', risk: 'High', probability: 74, status: 'Simulating...', target: acquisitionTargets[0]?.name || 'N/A' },
    { name: 'Competitor Neutralization', risk: 'Critical', probability: 42, status: 'Active Thread', target: acquisitionTargets[1]?.name || 'N/A' },
    { name: 'Brand Dominance', risk: 'Medium', probability: 91, status: 'Optimal', target: acquisitionTargets[2]?.name || 'N/A' }
  ];

  return (
    <div className="space-y-16 ive-reveal">
      <div className="space-y-4">
        <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Warfare.</h2>
        <p className="text-[10px] mono text-red-500/60 font-bold uppercase tracking-[0.8em]">Strategic Conflict & Dominance Engine</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="col-span-8 hud-panel p-12 bg-black/40 border-red-500/10 rounded-[40px] space-y-12">
          <div className="flex items-center justify-between border-b border-white/5 pb-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 flex items-center gap-3">
              <Swords size={16} strokeWidth={1} /> Theater of Operations
            </h3>
            <div className="flex items-center gap-2 px-4 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[8px] font-black text-red-500 uppercase tracking-widest">High Alert</span>
            </div>
          </div>

          <div className="space-y-8">
            {scenarios.map((s, i) => (
              <div key={i} className="group p-8 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-red-500/30 transition-all duration-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-center relative z-10">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-white italic tracking-tighter uppercase">{s.name}</h4>
                    <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Active Node: {s.target}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] font-black text-red-500 uppercase tracking-widest mb-1">Success Probability</div>
                    <div className="text-4xl font-black text-white italic tracking-tighter">{s.probability}%</div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5 flex gap-8 items-center relative z-10">
                   <div className="flex-1 h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 shadow-[0_0_10px_#ef4444]" style={{ width: `${s.probability}%` }} />
                   </div>
                   <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">{s.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4 space-y-8">
          <div className="hud-panel p-10 bg-white/[0.02] border-white/5 rounded-[40px] space-y-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-red-500">
                <ShieldAlert size={140} strokeWidth={1} />
             </div>
             <div className="space-y-6 relative z-10">
                <h3 className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-3">
                  <Target size={16} strokeWidth={1} /> Tactical HUD
                </h3>
                <div className="space-y-8">
                   {[
                     { label: 'Neural Friction', val: '0.12', color: 'text-emerald-500' },
                     { label: 'Cognitive Load', val: '42%', color: 'text-amber-500' },
                     { label: 'Market Volatility', val: '1.42', color: 'text-red-500' }
                   ].map((stat, i) => (
                     <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                        <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">{stat.label}</span>
                        <span className={`text-sm font-black italic tracking-tighter ${stat.color}`}>{stat.val}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="pt-10 space-y-8 relative z-10">
                <div className="p-6 bg-red-500/5 border border-red-500/10 rounded-2xl">
                   <p className="text-[10px] text-zinc-400 leading-relaxed font-medium italic">"Victory is the byproduct of superior information architecture and asymmetric resource allocation."</p>
                </div>
                 <button 
                   onClick={() => {
                     const newTargets = [...acquisitionTargets];
                     if (newTargets.length > 0) {
                       newTargets[0].status = 'DOMINATED';
                       setAcquisitionTargets(newTargets);
                       setSystemAlert("TACTICAL DOMINANCE ACHIEVED: " + newTargets[0].name + " neutralized.");
                     }
                   }}
                   className="w-full py-5 bg-red-500 text-white font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl shadow-2xl shadow-red-500/20 hover:scale-105 active:scale-95 transition-all"
                 >
                    Execute Dominance Protocol
                 </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
