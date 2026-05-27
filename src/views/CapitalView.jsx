import React from 'react';
import { BarChart3, Settings } from 'lucide-react';
import { AreaChart, Area, Tooltip, ResponsiveContainer, CartesianGrid, XAxis, YAxis } from 'recharts';

export default function CapitalView({ 
  setSystemAlert = () => {}, totalBudget, setTotalBudget, 
  mediaSpend, setMediaSpend, 
  influencerSpend, setInfluencerSpend, 
  rdSpend, setRdSpend, 
  fridayAllocation, setFridayAllocation,
  credits, setCredits,
  autoPay, setAutoPay,
  sessionUser
}) {
  return (
    <div className="space-y-16 animate-in fade-in duration-1000">
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Capital.</h2>
          <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Treasury & Autonomous Spend Gating</p>
        </div>
        <div className="text-right min-w-0">
          <div className="text-[9px] font-black text-zinc-800 uppercase tracking-widest mb-1">Master Client Budget</div>
          <div className="text-5xl font-black text-white italic tracking-tighter truncate">${totalBudget.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/10 rounded-[40px] space-y-12">
          <div className="flex items-center justify-between border-b border-white/5 pb-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 flex items-center gap-3">
              <BarChart3 size={16} strokeWidth={1} /> Financial Vector Pulse
            </h3>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white/20" />
                <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Spend</span>
              </div>
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
              <AreaChart data={[
                { name: 'JAN', mrr: 4000, spend: 2400 },
                { name: 'FEB', mrr: 3000, spend: 1398 },
                { name: 'MAR', mrr: 2000, spend: 9800 },
                { name: 'APR', mrr: 2780, spend: 3908 },
                { name: 'MAY', mrr: 1890, spend: 4800 },
                { name: 'JUN', mrr: 2390, spend: 3800 },
                { name: 'JUL', mrr: 3490, spend: 4300 },
              ]}>
                <defs>
                  <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                  itemStyle={{ color: '#d4af37', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="mrr" stroke="#d4af37" strokeWidth={3} fillOpacity={1} fill="url(#colorMrr)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-4 space-y-8">
          <div className="hud-panel p-10 bg-white/[0.02] border-white/5 rounded-[40px] space-y-10">
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-white flex items-center gap-3">
                <Settings size={16} strokeWidth={1} /> Allocation Gating
              </h3>
              <p className="text-[10px] text-zinc-600 uppercase tracking-widest leading-relaxed">Define tactical limits for autonomous and manual spend vectors.</p>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-4 p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-zinc-500">
                  <span>Set Total Budget</span>
                  <span className="text-white">${totalBudget.toLocaleString()}</span>
                </div>
                <input type="range" min="1000" max="1000000" step="1000" value={totalBudget} onChange={(e) => setTotalBudget(Number(e.target.value))} className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              </div>

              <div className="space-y-6">
                {[
                  { label: 'Media Spend (Ads)', val: mediaSpend, set: setMediaSpend, max: totalBudget * 0.6 },
                  { label: 'Influencer Outreach', val: influencerSpend, set: setInfluencerSpend, max: totalBudget * 0.3 },
                  { label: 'R&D / Creative', val: rdSpend, set: setRdSpend, max: totalBudget * 0.2 },
                  { label: 'F.R.I.D.A.Y. Autonomous', val: fridayAllocation, set: setFridayAllocation, max: totalBudget * 0.5 },
                ].map((cat, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-zinc-700">
                      <span>{cat.label}</span>
                      <span className="text-amber-500">${cat.val.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max={cat.max} 
                      step="1000" 
                      value={cat.val} 
                      onChange={(e) => cat.set(Number(e.target.value))} 
                      className="w-full h-0.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-amber-500" 
                    />
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[9px] font-black uppercase text-zinc-800 tracking-widest">Auto-Refill Status</span>
                  <button 
                    onClick={() => setAutoPay(!autoPay)}
                    className={`px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${autoPay ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}
                  >
                    {autoPay ? 'NOMINAL' : 'OFFLINE'}
                  </button>
                </div>
                <button 
                  onClick={() => {
                    const STRIPE_LINK = "https://buy.stripe.com/28E3cxb6yahv0mv2Gq2Fa00"; 
                    const clientId = sessionUser?.id || "unauthenticated";
                    window.open(`${STRIPE_LINK}?client_reference_id=${clientId}`, '_blank');
                    // We removed the optimistic update here because the real Edge Function webhook handles it now!
                    setSystemAlert(`Redirecting to secure Stripe checkout. (Client Reference: ${clientId}). Your credits will automatically update upon successful payment.`);
                  }}
                  className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-[24px] shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                   Refuel Neural Credits via Stripe ($100)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
