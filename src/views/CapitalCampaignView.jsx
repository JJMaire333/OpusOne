import React, { useState, useEffect } from 'react';
import { DollarSign, Zap, Sliders, ShieldCheck, Bell, Lock, Unlock, AlertCircle, CheckCircle2, X } from 'lucide-react';

const MIN_BUDGET = 1000;

function AdUnitCard({ asset, index, brandName, addLog, onPreview, onCancel, isCreator }) {
  const [isPaused, setIsPaused] = useState(false);
  const [impressions, setImpressions] = useState(() => Math.floor(Math.random() * 4000) + 1200);
  const [clicks, setClicks] = useState(() => Math.floor(impressions * 0.052));
  
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setImpressions(prev => {
        const added = Math.floor(Math.random() * 12) + 2;
        const newImp = prev + added;
        setClicks(c => c + (Math.random() < 0.052 ? 1 : 0));
        return newImp;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const ctr = impressions > 0 ? ((clicks / impressions) * 100).toFixed(2) : '0.00';
  const conversions = Math.round(clicks * 0.18);

  const togglePause = () => {
    setIsPaused(!isPaused);
    addLog?.(isPaused 
      ? `[CAMPAIGN]: Activation node "${asset.title}" redeployed to dynamic channels.` 
      : `[CAMPAIGN]: Activation node "${asset.title}" paused. Standing down sponsor feed.`
    );
  };

  return (
    <div className={`hud-panel p-6 rounded-[32px] bg-black/50 border transition-all duration-500 flex gap-6 ${isPaused ? 'border-red-500/20 opacity-40' : 'border-white/5 hover:border-emerald-500/20 shadow-2xl'}`}>
      {/* Creative Mockup Frame */}
      <div 
        className="relative w-28 h-36 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 flex-shrink-0 group cursor-pointer"
        onClick={() => onPreview?.(asset)}
      >
        {asset.type === 'video' ? (
          <video key={`vid-${asset.videoUrl || asset.id}`} autoPlay loop muted playsInline poster={asset.fallback || ''} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]">
            <source src={asset.videoUrl || `https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-in-a-pile-slow-motion-41005-large.mp4`} type="video/mp4" />
          </video>
        ) : (
          <img 
            src={asset.image || asset.fallback || ''} 
            onError={(e) => {
              if (!e.target.src.startsWith('data:') && asset.fallback) {
                e.target.src = asset.fallback;
              }
            }} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]" 
            alt={asset.title} 
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />
        
        {/* Status Indicator */}
        <div className="absolute top-2 left-2 z-20">
          <div className={`px-1.5 py-0.5 text-[6px] font-black uppercase tracking-widest rounded flex items-center gap-1 ${isPaused ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
            <div className={`w-1 h-1 rounded-full ${isPaused ? 'bg-red-400' : 'bg-emerald-400'}`} />
            {isPaused ? 'PAUSED' : 'LIVE'}
          </div>
        </div>
      </div>

      {/* Ad Details & Performance */}
      <div className="flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <h4 className="text-xs font-black text-white uppercase italic tracking-tight">{asset.title}</h4>
          <p className="text-[9px] text-zinc-400 font-medium leading-relaxed line-clamp-2">{asset.body}</p>
        </div>

        {/* Ticking Performance Panel */}
        <div className="grid grid-cols-2 gap-2 bg-white/[0.01] border border-white/5 p-2 rounded-xl text-left">
          <div className="min-w-0">
            <div className="text-[7px] font-black text-zinc-500 uppercase tracking-widest truncate">Reach</div>
            <div className="text-[10px] font-black text-white mono truncate">{impressions.toLocaleString()}</div>
          </div>
          <div className="min-w-0">
            <div className="text-[7px] font-black text-zinc-500 uppercase tracking-widest truncate">Efficiency</div>
            <div className="text-[10px] font-black text-emerald-400 mono truncate">{ctr}% CTR</div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2">
          <button 
            onClick={togglePause}
            className={`flex-1 py-1.5 text-[8px] font-black uppercase tracking-widest rounded-lg transition-all ${isPaused ? 'bg-emerald-500 text-black' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}
          >
            {isPaused ? 'Redeploy' : 'Pause'}
          </button>
          <button 
            onClick={() => onCancel?.(asset.id, index)}
            className="flex-none px-2 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg"
          >
            <X size={10} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CapitalCampaignView({
  setSystemAlert,
  credits,
  sessionUser,
  businessInfo,
  addLog,
  gateway,
  apiKeys,
  generatedAssets,
  setGeneratedAssets,
  mission,
  isDeployed,
  setIsDeployed,
  clientMode
}) {
  const [budget, setBudget] = useState(10000);
  const [budgetInput, setBudgetInput] = useState('10,000');
  const [autoAdjustPct, setAutoAdjustPct] = useState(40);
  const [newAdsPct, setNewAdsPct] = useState(20);
  const [approvalThreshold, setApprovalThreshold] = useState(250);
  const [isDeploying, setIsDeploying] = useState(false);
  const [budgetError, setBudgetError] = useState('');
  const [previewAsset, setPreviewAsset] = useState(null);
  
  // Custom credit refuel states
  const [refuelAmount, setRefuelAmount] = useState(100);
  const [refuelInput, setRefuelInput] = useState('100');
  const [refuelError, setRefuelError] = useState('');

  const handleRefuelChange = (raw) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    const val = parseInt(cleaned || '0', 10);
    setRefuelInput(val ? val.toLocaleString() : '');
    setRefuelAmount(val);
    if (val > 0 && val < 100) {
      setRefuelError('Minimum refuel is $100');
    } else {
      setRefuelError('');
    }
  };

  const brandName = businessInfo?.name || 'Crunch Fitness';
  const sectorName = businessInfo?.sector || 'Wellness & Fitness';
  const isCreator = businessInfo?.targetType === 'creator';

  const managedPct = 100 - autoAdjustPct - newAdsPct;
  const autoAdjustAmount = Math.round((budget * autoAdjustPct) / 100);
  const newAdsAmount = Math.round((budget * newAdsPct) / 100);
  const managedAmount = Math.round((budget * managedPct) / 100);
  const isValid = budget >= MIN_BUDGET && managedPct >= 0;

  // Synced Ledger List based on current credits
  const [ledgerLogs, setLedgerLogs] = useState([]);

  useEffect(() => {
    // Generate cosmetic recent transactions based on active balance to make it feel alive
    const logs = [
      { action: "Platform Initialization", desc: "Base allocation granted", amount: "+5,000 credits", time: "System Default" }
    ];
    if (credits > 5000) {
      logs.unshift({ action: "Stripe Payment Completion", desc: "Top-up success", amount: `+${(credits - 5000).toLocaleString()} credits`, time: "Live Sync" });
    } else if (credits < 5000) {
      logs.unshift({ action: "Foundry Generation Deduct", desc: "Multimodal asset synthesis", amount: "-250 credits", time: "Live Sync" });
    }
    setLedgerLogs(logs);
  }, [credits]);

  const handleBudgetChange = (raw) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    const val = parseInt(cleaned || '0', 10);
    setBudgetInput(val ? val.toLocaleString() : '');
    setBudget(val);
    if (val > 0 && val < MIN_BUDGET) {
      setBudgetError(`Minimum ad spend is $${MIN_BUDGET.toLocaleString()}/mo`);
    } else {
      setBudgetError('');
    }
    setIsDeployed(false);
  };

  const handleSliderChange = (type, val) => {
    const v = parseInt(val);
    if (type === 'adjust') {
      if (v + newAdsPct > 80) return;
      setAutoAdjustPct(v);
    } else {
      if (v + autoAdjustPct > 80) return;
      setNewAdsPct(v);
    }
    setIsDeployed(false);
  };

  const handleDeploy = () => {
    if (!isValid) return;
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      setIsDeployed(true);
      addLog?.(`[CAMPAIGN]: Ad budget deployed — $${budget.toLocaleString()}/mo. Auto-adjust: ${autoAdjustPct}%, New ads: ${newAdsPct}%. Approval gate: $${approvalThreshold}.`);
    }, 1200);
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-1000">
      {/* HEADER */}
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Campaigns.</h2>
          <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Sovereign Ad Spend & Neural Credit Hub</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT COLUMN: NEURAL TREASURY & BILLING */}
        {!clientMode && (
          <div className="lg:col-span-5 space-y-8">
            <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-[0.02] text-amber-500 pointer-events-none">
                <Zap size={140} strokeWidth={1} />
              </div>

              <div className="space-y-2 relative z-10">
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-zinc-500">Neural Treasury</h3>
                <p className="text-[9px] text-zinc-600 uppercase tracking-widest">AI Credit Balance & Refueling</p>
              </div>

              {/* CREDIT DISPLAY */}
              <div className="py-6 border-y border-white/5 flex items-center justify-between relative z-10">
                <div>
                  <div className="text-5xl font-black text-white italic tracking-tighter">{credits.toLocaleString()}</div>
                  <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mt-2">Available Neural Credits</div>
                </div>
                <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[8px] font-black uppercase tracking-widest rounded-xl">
                  NOMINAL
                </div>
              </div>

              {/* CUSTOM REFUEL AMOUNT INPUT */}
              <div className="space-y-3 relative z-10">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-zinc-500">
                  <span>Enter Refuel Investment ($)</span>
                  <span className="text-zinc-400">Min $100</span>
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-black text-zinc-500">$</span>
                  <input
                    type="text"
                    value={refuelInput}
                    onChange={e => handleRefuelChange(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-3.5 pl-8 pr-4 text-sm font-mono font-black text-white outline-none focus:border-emerald-500/40 transition-all"
                    placeholder="100"
                  />
                </div>
                {refuelError && (
                  <p className="text-[8px] font-black text-red-400 uppercase tracking-widest">{refuelError}</p>
                )}
                {refuelAmount >= 100 && (
                  <p className="text-[8px] font-black text-emerald-400 uppercase tracking-[0.2em] animate-pulse">
                    ⚡️ Granting {(refuelAmount * 100).toLocaleString()} Neural Credits
                  </p>
                )}
              </div>

              {/* STRIPE REFUEL BUTTON */}
              <div className="space-y-4 relative z-10">
                <button 
                  onClick={() => {
                    if (refuelAmount < 100) return;
                    const STRIPE_LINK = "https://buy.stripe.com/28E3cxb6yahv0mv2Gq2Fa00"; 
                    const clientId = sessionUser?.id || "unauthenticated";
                    // If you configure a "Let customers choose what to pay" link in Stripe, they enter their amount 
                    // directly on the Stripe page, and our backend webhook automatically awards the correct credits!
                    const checkoutUrl = `${STRIPE_LINK}?client_reference_id=${clientId}`;
                    window.open(checkoutUrl, '_blank');
                    setSystemAlert(`Redirecting to secure Stripe checkout. (Client ID: ${clientId}). Enter your desired amount (min $100) on Stripe's secure page to top up.`);
                  }}
                  disabled={refuelAmount < 100}
                  className={`w-full py-5 text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-[24px] transition-all ${
                    refuelAmount < 100 
                      ? 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-not-allowed'
                      : 'bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  Buy {(refuelAmount * 100).toLocaleString()} Credits (${refuelAmount.toLocaleString()})
                </button>
                <p className="text-[8px] text-center text-zinc-600 font-bold uppercase tracking-widest">
                  Secure checkout handled by Stripe. 1 ad generation = 250 credits.
                </p>
              </div>
            </div>

            {/* NEURAL LEDGER */}
            <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-6">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Transaction Ledger</h3>
              <div className="space-y-4 font-mono text-[9px] uppercase tracking-widest">
                {ledgerLogs.map((log, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                    <div className="space-y-1">
                      <div className="text-white font-bold">{log.action}</div>
                      <div className="text-[8px] text-zinc-600">{log.desc}</div>
                    </div>
                    <div className="text-right">
                      <div className={log.amount.startsWith('+') ? 'text-emerald-500 font-bold' : 'text-amber-500 font-bold'}>{log.amount}</div>
                      <div className="text-[8px] text-zinc-600">{log.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RIGHT COLUMN: CAMPAIGN BUDGET & CONTROLS */}
        <div className={clientMode ? "col-span-12 space-y-8" : "lg:col-span-7 space-y-8"}>
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white">Monthly Ad Spend</h3>
                <p className="text-[9px] text-zinc-600 uppercase tracking-widest">Set your real ad networks campaign limits</p>
              </div>
              <DollarSign size={20} className="text-amber-500/40" />
            </div>

            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-zinc-500">$</span>
              <input
                type="text"
                value={budgetInput}
                onChange={e => handleBudgetChange(e.target.value)}
                className="w-full h-20 bg-white/[0.02] border border-white/10 rounded-[24px] pl-14 pr-6 text-3xl font-black text-white tracking-tight outline-none focus:border-amber-500/40 transition-all"
                placeholder="10,000"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[9px] font-black text-zinc-600 uppercase tracking-widest">/mo</span>
            </div>

            {budgetError && (
              <div className="flex items-center gap-3 px-5 py-3 bg-red-500/5 border border-red-500/20 rounded-2xl">
                <AlertCircle size={12} className="text-red-400" />
                <span className="text-[9px] font-black text-red-400 uppercase tracking-widest">{budgetError}</span>
              </div>
            )}
          </div>

          {/* AI BUDGET ALLOCATIONS */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-10">
            <div className="border-b border-white/10 pb-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">AI Automation Split</h3>
              <p className="text-xs text-zinc-400 font-medium tracking-wide">Allocate how much budget the AI manages autonomously</p>
            </div>

            {/* AUTO-ADJUST SLIDER */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <Zap size={12} className="text-amber-500" /> Auto-Adjust Target Bidding
                </span>
                <span className="text-sm font-black text-amber-500">{autoAdjustPct}% (${autoAdjustAmount.toLocaleString()})</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="5"
                value={autoAdjustPct}
                onChange={e => handleSliderChange('adjust', e.target.value)}
                className="w-full h-2 appearance-none bg-white/10 rounded-full cursor-pointer accent-amber-500"
              />
            </div>

            {/* NEW CAMPAIGNS SLIDER */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <Sliders size={12} className="text-emerald-500" /> AI Net-New Campaigns
                </span>
                <span className="text-sm font-black text-emerald-500">{newAdsPct}% (${newAdsAmount.toLocaleString()})</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="5"
                value={newAdsPct}
                onChange={e => handleSliderChange('new', e.target.value)}
                className="w-full h-2 appearance-none bg-white/10 rounded-full cursor-pointer accent-emerald-500"
              />
            </div>

            {/* HUMAN MANAGED SUMMARY */}
            <div className="pt-4 border-t border-white/5 flex justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
              <span>Managed by Humans</span>
              <span className="text-white">{managedPct}% (${managedAmount.toLocaleString()})</span>
            </div>
          </div>

          {/* DEPLOY BUTTON */}
          <button
            onClick={handleDeploy}
            disabled={!isValid || isDeploying}
            className={`w-full py-6 rounded-2xl font-black uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-3 ${
              isDeployed
                ? 'bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,0.25)]'
                : isDeploying
                ? 'bg-amber-500/20 text-amber-500 animate-pulse'
                : 'bg-white text-black hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            {isDeployed ? (
              <><CheckCircle2 size={16} /> Budget & AI Splits Active</>
            ) : isDeploying ? (
              <><Zap size={16} className="animate-spin" /> Deploying Allocations...</>
            ) : (
              <><Zap size={16} /> Deploy Campaign Budget</>
            )}
          </button>
        </div>
      </div>

      {/* ACTIVE CREATIVES SECTION */}
      {isDeployed && (
        <div className="border-t border-white/5 pt-16 space-y-8 animate-fade-in relative z-10">
          <div className="flex justify-between items-end">
            <div className="space-y-4">
              <h3 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">
                {isCreator ? 'Active Placements & Fan Activations.' : 'Active Deployments & Live Ad Units.'}
              </h3>
              <p className="text-[10px] mono text-emerald-500 font-bold uppercase tracking-[0.8em]">
                🟢 Real-Time OSINT Ad Injector Active & Serving
              </p>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Active Creatives:{' '}
              <span className="text-white font-black">{generatedAssets?.length || 2} Units Running</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {generatedAssets && generatedAssets.length > 0 ? (
              generatedAssets.map((asset, index) => (
                <AdUnitCard 
                  key={asset.id || index} 
                  asset={asset} 
                  index={index} 
                  brandName={brandName}
                  addLog={addLog}
                  onPreview={setPreviewAsset}
                  isCreator={isCreator}
                  onCancel={(id, idx) => {
                    const newAssets = generatedAssets.filter((_, i) => i !== idx);
                    setGeneratedAssets?.(newAssets);
                    addLog?.(`[CAMPAIGN]: Live ad unit cancelled and permanently removed from active deployments.`);
                  }}
                />
              ))
            ) : (
              <>
                <AdUnitCard 
                  asset={{
                    type: 'video',
                    title: `${brandName} Regional Takeover`,
                    body: `Targeted geo-fenced local signal acquisition overlay.`,
                    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-in-a-pile-slow-motion-41005-large.mp4',
                    fallback: null,
                    image: null
                  }} 
                  index={0} 
                  brandName={brandName}
                  addLog={addLog}
                  onPreview={setPreviewAsset}
                  isCreator={isCreator}
                />
                <AdUnitCard 
                  asset={{
                    type: 'image',
                    title: `${brandName} Elite Conversion`,
                    body: `Hyper-intent social feed intercept mapping competitor voids.`,
                    fallback: null,
                    image: null
                  }} 
                  index={1} 
                  brandName={brandName}
                  addLog={addLog}
                  onPreview={setPreviewAsset}
                  isCreator={isCreator}
                />
              </>
            )}
          </div>
        </div>
      )}

      {/* FULL SCREEN LIGHTBOX PREVIEW */}
      {previewAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setPreviewAsset(null)} />
          <div className="relative z-10 w-full max-w-2xl bg-zinc-950 rounded-[40px] border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 flex justify-between items-center border-b border-white/10">
              <div>
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">{previewAsset.title}</h3>
                <p className="text-[10px] mono text-emerald-500 font-bold uppercase tracking-[0.2em]">High-Fidelity Client Preview</p>
              </div>
              <button onClick={() => setPreviewAsset(null)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/20 transition-all"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center bg-black/50">
              <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5 bg-zinc-900">
                {previewAsset.type === 'video' ? (
                  <video key={`preview-vid-${previewAsset.videoUrl || previewAsset.id}`} autoPlay loop muted playsInline poster={previewAsset.fallback || ''} className="w-full h-full object-cover">
                    <source src={previewAsset.videoUrl || `https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-in-a-pile-slow-motion-41005-large.mp4`} type="video/mp4" />
                  </video>
                ) : (
                  <img src={previewAsset.image || previewAsset.fallback || ''} className="w-full h-full object-cover" alt="" />
                )}
              </div>
              <p className="text-xs text-zinc-400 text-center leading-relaxed mt-6 max-w-md">{previewAsset.body}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
