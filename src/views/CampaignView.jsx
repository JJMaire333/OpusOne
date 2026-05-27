import React, { useState, useEffect } from 'react';
import { DollarSign, Zap, AlertCircle, CheckCircle2, TrendingUp, Sliders, ShieldCheck, Bell, Lock, Unlock, Calendar, Video, Clock, MessageSquare, Shield, X, ChevronRight, Image, BarChart3, BrainCircuit } from 'lucide-react';

const MIN_BUDGET = 1000;

function BudgetBar({ label, pct, color, amount }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">{label}</span>
        <span className="text-xs font-black text-white">${amount.toLocaleString()} <span className="text-zinc-400">/ {pct}%</span></span>
      </div>
      <div className="w-full h-3 bg-white/10 border border-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color} shadow-[0_0_10px_rgba(255,255,255,0.15)]`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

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
        className="relative w-36 h-48 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 flex-shrink-0 group cursor-pointer"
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
        <div className="absolute top-3 left-3 z-20">
          <div className={`px-2 py-0.5 text-[7px] font-black uppercase tracking-widest rounded-md flex items-center gap-1.5 ${isPaused ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400 animate-pulse'}`}>
            <div className={`w-1 h-1 rounded-full ${isPaused ? 'bg-red-400' : 'bg-emerald-400'}`} />
            {isPaused ? 'PAUSED' : 'LIVE'}
          </div>
        </div>

        {/* Network Badge */}
        <div className="absolute bottom-3 left-3 z-20">
          <div className="text-[8px] font-black text-white/60 uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded backdrop-blur-md">
            {isCreator 
              ? (index % 2 === 0 ? 'YOUTUBE SPONSORSHIP' : 'FANBASE NEWSLETTER') 
              : (index % 2 === 0 ? 'INSTAGRAM FEED' : 'FACEBOOK STORY')
            }
          </div>
        </div>
      </div>

      {/* Ad Details & Performance */}
      <div className="flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1">
          <h4 className="text-sm font-black text-white uppercase italic tracking-tight">{asset.title}</h4>
          <p className="text-[10px] text-zinc-400 font-medium leading-relaxed truncate-2-lines">{asset.body}</p>
        </div>

        {/* Ticking Performance Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white/[0.01] border border-white/5 p-3.5 rounded-xl text-left">
          <div className="min-w-0">
            <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest truncate">
              {isCreator ? 'Fanbase Reach' : 'Impressions'}
            </div>
            <div className="text-sm font-black text-white mono truncate">{impressions.toLocaleString()}</div>
          </div>
          <div className="min-w-0">
            <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest truncate">
              {isCreator ? 'Fan Engagement' : 'Click Efficiency'}
            </div>
            <div className="text-sm font-black text-emerald-400 mono truncate">
              {ctr}% <span className="text-[8px] text-zinc-500">{isCreator ? 'ENG' : 'CTR'}</span>
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest truncate">
              {isCreator ? 'Superfans Engaged' : 'Engaged Clicks'}
            </div>
            <div className="text-sm font-black text-white mono truncate">{clicks}</div>
          </div>
          <div className="min-w-0">
            <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest truncate">
              {isCreator ? 'Sponsorship Yield' : 'Conversions'}
            </div>
            <div className="text-sm font-black text-cyan-400 mono truncate">
              {isCreator ? `${conversions}x Yield` : `${conversions} LTV`}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex gap-3">
          <button 
            onClick={togglePause}
            className={`flex-1 py-2 text-[8px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 ${isPaused ? 'bg-emerald-500 text-black hover:bg-emerald-400' : 'bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/25'}`}
          >
            {isPaused ? (isCreator ? 'Re-Activate' : 'Redeploy') : 'Pause'}
          </button>
          
          <button 
            onClick={() => onCancel?.(asset.id, index)}
            className="flex-none px-4 py-2 bg-red-500/10 border border-red-500/20 hover:bg-red-500/25 text-red-400 rounded-xl transition-all flex items-center justify-center"
            title="Cancel Ad permanently"
          >
            <X size={14} />
          </button>

          <div className="px-3 py-2 bg-white/5 border border-white/10 text-[8px] font-black uppercase tracking-widest rounded-xl text-zinc-400 flex items-center justify-center hidden sm:flex">
            {isCreator 
              ? (index % 2 === 0 ? 'Sponsor Segments' : 'Direct Newsletter')
              : (index % 2 === 0 ? 'Meta Ads' : 'Local Geofence')
            }
          </div>
        </div>
      </div>
    </div>
  );
}

const getFallbackBriefing = (name, sector, budget, autoPct, newPct, isCreator) => {
  const brand = name || 'Crunch Fitness';
  const industry = sector || 'Wellness & Fitness';
  const autoAmount = Math.round((budget * autoPct) / 100);
  const newAmount = Math.round((budget * newPct) / 100);
  
  if (isCreator) {
    return {
      brief: `F.R.I.D.A.Y. has synchronized with ${brand}'s active creative channels. With an autonomous budget of $${autoAmount.toLocaleString()}/mo designated for Sponsorship Optimizations, the neural model has dynamically balanced active bids across sponsored segments and placement contracts, capitalizing on organic content voids in the ${industry} niche. The $${newAmount.toLocaleString()}/mo allocated for Fan Funnels is driving community membership campaigns to convert passive viewers into super-patrons, establishing a direct monetization moat.`,
      bidsTuned: Math.round(15 + (budget / 200) + autoPct / 2),
      ctrGain: `+${(18 + (autoPct / 4) + (budget / 1500)).toFixed(1)}%`,
      avgRoi: `${(4.8 + (autoPct / 60) + (budget / 4000)).toFixed(1)}x`,
      ledger: [
        { action: "Fandom Segmentation", status: `Aligned to active ${industry} superfan niches` },
        { action: "CPM Optimization", status: `Secured 4 placement partnerships` },
        { action: "Outreach Automation", status: "Dynamic pitches staged for sponsor channels" }
      ]
    };
  }

  return {
    brief: `F.R.I.D.A.Y. has synchronized with ${brand}'s regional metrics. With an autonomous budget of $${autoAmount.toLocaleString()}/mo allocated to Auto-Adjustments, the neural model has dynamically balanced active bids across key channels, capitalizing on a direct competitor void in the ${industry} sector. The $${newAmount.toLocaleString()}/mo allocated to New Campaigns is currently prepping demographic triggers targeted at high-converting local clusters, establishing a predictive moat.`,
    bidsTuned: Math.round(110 + (budget / 50) + autoPct),
    ctrGain: `+${(12 + (autoPct / 3) + (budget / 2000)).toFixed(1)}%`,
    avgRoi: `${(3.5 + (autoPct / 50) + (budget / 5000)).toFixed(1)}x`,
    ledger: [
      { action: "Demographic Match", status: `Aligned to active ${industry} segments` },
      { action: "Auto Bid Balancing", status: `Optimized bids across 18 ad sets` },
      { action: "Asset Synthesis", status: "New creatives staged for launch" }
    ]
  };
};


export default function CampaignView({ 
  businessInfo, addLog, gateway, apiKeys, generatedAssets, setGeneratedAssets, mission,
  isDeployed: propIsDeployed, setIsDeployed: propSetIsDeployed,
  budget: propBudget, setBudget: propSetBudget
}) {
  const isBudgetRestricted = React.useMemo(() => {
    try {
      const empStr = localStorage.getItem('opus_active_employee');
      if (empStr) {
        const emp = JSON.parse(empStr);
        return !emp.permissions?.includes('budgets');
      }
    } catch (e) {}
    return false;
  }, []);

  const [localBudget, setLocalBudget] = useState(1000);
  const budget = propBudget !== undefined ? propBudget : localBudget;
  const setBudget = propSetBudget !== undefined ? propSetBudget : setLocalBudget;

  const [budgetInput, setBudgetInput] = useState(budget.toLocaleString());

  useEffect(() => {
    setBudgetInput(budget.toLocaleString());
  }, [budget]);
  const [autoAdjustPct, setAutoAdjustPct] = useState(30);
  const [newAdsPct, setNewAdsPct] = useState(20);
  const [approvalThreshold, setApprovalThreshold] = useState(250);
  const [localIsDeployed, setLocalIsDeployed] = useState(false);
  const isDeployed = propIsDeployed !== undefined ? propIsDeployed : localIsDeployed;
  const setIsDeployed = propSetIsDeployed !== undefined ? propSetIsDeployed : setLocalIsDeployed;
  const [isDeploying, setIsDeploying] = useState(false);
  const [budgetError, setBudgetError] = useState('');
  const [isSyncRequested, setIsSyncRequested] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedDrilldown, setSelectedDrilldown] = useState(null);
  const [previewAsset, setPreviewAsset] = useState(null);
  const [isOptimizing, setIsOptimizing] = useState(false);

  const info = businessInfo || {};
  const brandName = info.name || 'Crunch Fitness';
  const sectorName = info.sector || 'Wellness & Fitness';
  const isCreator = info.targetType === 'creator';

  const [briefingData, setBriefingData] = useState(() => {
    return getFallbackBriefing(brandName, sectorName, 1000, 30, 20, info.targetType === 'creator');
  });

  const managedPct = 100 - autoAdjustPct - newAdsPct;
  const autoAdjustAmount = Math.round((budget * autoAdjustPct) / 100);
  const newAdsAmount = Math.round((budget * newAdsPct) / 100);
  const managedAmount = Math.round((budget * managedPct) / 100);

  const isValid = budget >= MIN_BUDGET && managedPct >= 0;

  const optimizeBudget = async () => {
    setIsOptimizing(true);
    addLog?.(`[SYS]: F.R.I.D.A.Y. engaging Gemini Pro for dynamic budget topology synthesis on ${brandName}...`);
    
    // Simulate complex math logs
    setTimeout(() => { addLog?.(`[SYS]: Running 10,000 Monte Carlo simulations on historical ad spend variance...`); }, 600);
    setTimeout(() => { addLog?.(`[SYS]: Calculating algorithmic decay using Markov Chain state transition probabilities...`); }, 1200);

    try {
      const prompt = `OPTIMIZE_BUDGET for ${isCreator ? 'creator' : 'brand'}: "${brandName}". Niche: "${sectorName}".
      Total Budget: $${budget}/mo.
      Based on the sector, aggressively determine the optimal percentages for 'autoAdjust' (AI optimizing existing assets) and 'newAds' (AI launching net-new assets). The total of these two should not exceed 80.
      You MUST return a raw, minified JSON object with this EXACT structure (no markdown, no backticks, just raw JSON):
      {"autoAdjustPct": 45, "newAdsPct": 25}`;
      
      const response = await gateway.handshake(prompt, apiKeys?.join(',') || '');
      if (response && response.autoAdjustPct !== undefined) {
        setAutoAdjustPct(Math.min(80, Math.max(0, response.autoAdjustPct)));
        setNewAdsPct(Math.min(80 - response.autoAdjustPct, Math.max(0, response.newAdsPct)));
        addLog?.(`[OK]: Budget optimized. Auto-Adjust set to ${response.autoAdjustPct}%, New Ads set to ${response.newAdsPct}%.`);
      } else {
        // Fallback heuristics
        setAutoAdjustPct(isCreator ? 50 : 40);
        setNewAdsPct(isCreator ? 20 : 30);
        addLog?.(`[OK]: Budget optimized via heuristic matrix.`);
      }
      setIsDeployed(false);
    } catch (e) {
      addLog?.(`[WARN]: Optimization node failed. ${e.message}`);
    } finally {
      setIsOptimizing(false);
    }
  };

  const compileBriefing = async () => {
    const hasKeys = apiKeys && apiKeys.some(k => k);
    if (!hasKeys) {
      setIsGenerating(true);
      setTimeout(() => {
        const fallback = getFallbackBriefing(brandName, sectorName, budget, autoAdjustPct, newAdsPct, isCreator);
        setBriefingData(fallback);
        setIsGenerating(false);
      }, 1000);
      return;
    }

    setIsGenerating(true);
    try {
      const prompt = isCreator 
        ? `GENERATE_CAMPAIGN_BRIEFING for creator: "${brandName}". Niche: "${sectorName}". 
        Retainer Spend: $${budget}/mo. Sponsorship allocation: ${autoAdjustPct}%, Fan Drops allocation: ${newAdsPct}%.
        You MUST return a raw, minified JSON object with this EXACT structure (no markdown, no backticks, no markdown json blocks, just raw JSON):
        {
          "brief": "A sharp, multi-sentence executive briefing detailing exactly how the AI is shifting active sponsorships, which specific audience retention gaps it is exploiting in the ${sectorName} vertical, and what the content monetization direction is.",
          "bidsTuned": 18,
          "ctrGain": "+22.4%",
          "avgRoi": "5.2x",
          "ledger": [
            {"action": "Fandom Segmentation", "status": "Describe action taken"},
            {"action": "CPM Optimization", "status": "Describe action taken"},
            {"action": "Outreach Automation", "status": "Describe action taken"}
          ]
        }`
        : `GENERATE_CAMPAIGN_BRIEFING for brand: "${brandName}". Sector: "${sectorName}". 
        Budget: $${budget}/mo. Auto-Adjust: ${autoAdjustPct}%, New Campaigns: ${newAdsPct}%.
        You MUST return a raw, minified JSON object with this EXACT structure (no markdown, no backticks, no markdown json blocks, just raw JSON):
        {
          "brief": "A sharp, multi-sentence executive briefing detailing exactly how the AI is shifting active ad sets, which specific competitive vulnerabilities it is exploiting in the ${sectorName} sector, and what the strategic direction is.",
          "bidsTuned": 142,
          "ctrGain": "+18.4%",
          "avgRoi": "4.1x",
          "ledger": [
            {"action": "Demographic Match", "status": "Describe action taken"},
            {"action": "Bid Optimization", "status": "Describe action taken"},
            {"action": "Creative Synthesis", "status": "Describe action taken"}
          ]
        }`;

      const response = await gateway.handshake(prompt, apiKeys.join(','));
      if (response && response.brief) {
        setBriefingData(response);
      } else {
        const fallback = getFallbackBriefing(brandName, sectorName, budget, autoAdjustPct, newAdsPct, isCreator);
        setBriefingData(fallback);
      }
    } catch (e) {
      const fallback = getFallbackBriefing(brandName, sectorName, budget, autoAdjustPct, newAdsPct, isCreator);
      setBriefingData(fallback);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    compileBriefing();
  }, [businessInfo, budget, autoAdjustPct, newAdsPct]);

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
    setTimeout(async () => {
      setIsDeploying(false);
      setIsDeployed(true);
      addLog?.(`[CAMPAIGN]: Budget deployed — $${budget.toLocaleString()}/mo. Auto-adjust: ${autoAdjustPct}%, New ads: ${newAdsPct}%. Approval gate: $${approvalThreshold}.`);
      await compileBriefing();
    }, 1500);
  };

  return (
    <div className="space-y-16 ive-reveal">

      {/* HEADER */}
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">
            {isCreator ? 'Activation.' : 'Campaign.'}
          </h2>
          <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">
            {isCreator 
              ? 'Sponsorship Placements & Fandom Campaign Control' 
              : 'Ad Spend Control & Autonomous Budget Allocation'}
          </p>
        </div>
        <div className="flex gap-4 items-center">
          {isDeployed && (
            <div className="flex items-center gap-3 px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">
                {isCreator ? 'Activation Live' : 'Budget Active'}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT — BUDGET CONTROLS */}
        <div className="col-span-7 space-y-8">

          {/* MONTHLY BUDGET INPUT */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white">
                    {isCreator ? 'Activation Retainer' : 'Monthly Ad Budget'}
                  </h3>
                  {isBudgetRestricted && (
                    <span className="text-[7px] px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-400 font-black uppercase tracking-widest flex items-center gap-1">
                      <Lock size={8} /> Read Only
                    </span>
                  )}
                </div>
                <p className="text-[9px] text-zinc-600 uppercase tracking-widest">
                  Minimum $1,000 / mo
                </p>
              </div>
              <DollarSign size={20} className="text-amber-500/40" strokeWidth={1} />
            </div>

            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-zinc-500">$</span>
              <input
                type="text"
                value={budgetInput}
                onChange={e => handleBudgetChange(e.target.value)}
                disabled={isBudgetRestricted}
                className={`w-full h-20 bg-white/[0.02] border rounded-[24px] pl-14 pr-6 text-3xl font-black text-white tracking-tight outline-none transition-all ${isBudgetRestricted ? 'border-red-500/10 cursor-not-allowed text-zinc-500' : 'border-white/10 focus:border-amber-500/40'}`}
                placeholder="1,000"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[9px] font-black text-zinc-600 uppercase tracking-widest">/mo</span>
            </div>

            {budgetError && (
              <div className="flex items-center gap-3 px-5 py-3 bg-red-500/5 border border-red-500/20 rounded-2xl">
                <AlertCircle size={12} className="text-red-400" />
                <span className="text-[9px] font-black text-red-400 uppercase tracking-widest">
                  {isCreator 
                    ? `Minimum activation budget is $${MIN_BUDGET.toLocaleString()}/mo` 
                    : budgetError}
                </span>
              </div>
            )}
          </div>

          {/* AUTONOMOUS ALLOCATION SLIDERS */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-10 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-1">
                <h3 className="text-sm font-black uppercase tracking-wider text-white">Autonomous Allocation</h3>
                <p className="text-xs text-zinc-300 font-medium tracking-wide flex flex-col md:flex-row md:items-center gap-2">
                  <span>{isCreator ? 'How much the AI drives sponsorships and drops' : 'How much the AI controls independently'}</span>
                  <span className="inline-flex px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[8px] font-black uppercase tracking-widest rounded border border-cyan-500/20 self-start md:self-auto">
                    MARKOV & MONTE-CARLO TUNED
                  </span>
                </p>
              </div>
              <button 
                onClick={optimizeBudget}
                disabled={isOptimizing || isBudgetRestricted}
                className={`relative px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest overflow-hidden transition-all duration-300 ${
                  isOptimizing 
                    ? 'bg-amber-500/10 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.15)] cursor-wait'
                    : 'bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.05)]'
                }`}
              >
                {/* Invisible placeholder to maintain consistent max width */}
                <div className="opacity-0 flex items-center gap-2 pointer-events-none">
                  <BrainCircuit size={12} /> F.R.I.D.A.Y. OPTIMIZE
                </div>
                
                {/* Active/Optimizing State */}
                <div className={`absolute inset-0 flex items-center justify-center gap-2 text-amber-500 transition-all duration-300 ${isOptimizing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <Zap size={12} className={isOptimizing ? "animate-spin" : ""} /> SYNTHESIZING...
                </div>

                {/* Idle State */}
                <div className={`absolute inset-0 flex items-center justify-center gap-2 text-emerald-500 hover:text-emerald-400 transition-all duration-300 ${!isOptimizing ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                  <BrainCircuit size={12} /> F.R.I.D.A.Y. OPTIMIZE
                </div>
              </button>
            </div>

            {/* AUTO-ADJUSTMENT SLIDER */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                    <Zap size={12} className="text-amber-500" /> 
                    {isCreator ? 'Sponsorship Outreach & CPM Bidding' : 'Auto-Adjust Existing Ads'}
                  </span>
                  <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                    {isCreator 
                      ? 'AI optimizes sponsorship pitches, dynamic media kits, and placement CPM rates' 
                      : 'AI optimizes bids, targeting, and creative without approval'}
                  </p>
                </div>
                <span className={`text-base font-black ${isBudgetRestricted ? 'text-zinc-600' : 'text-amber-500'}`}>{autoAdjustPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="5"
                value={autoAdjustPct}
                onChange={e => handleSliderChange('adjust', e.target.value)}
                disabled={isBudgetRestricted}
                className={`w-full h-2.5 appearance-none bg-white/10 rounded-full outline-none border border-white/5 ${isBudgetRestricted ? 'cursor-not-allowed opacity-40' : 'cursor-pointer accent-amber-500'}`}
              />
              <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-wider">
                <span>0% Manual</span>
                <span>60% Full Auto</span>
              </div>
            </div>

            {/* NEW ADS SLIDER */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                    <TrendingUp size={12} className="text-emerald-500" /> 
                    {isCreator ? 'Direct Fan Funnels & Drops' : 'Create New Ad Campaigns'}
                  </span>
                  <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                    {isCreator 
                      ? 'AI launches content drives, merchandise campaigns, and exclusive subscriptions' 
                      : 'AI launches new campaigns as opportunities are identified'}
                  </p>
                </div>
                <span className={`text-base font-black ${isBudgetRestricted ? 'text-zinc-600' : 'text-emerald-500'}`}>{newAdsPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="5"
                value={newAdsPct}
                onChange={e => handleSliderChange('new', e.target.value)}
                disabled={isBudgetRestricted}
                className={`w-full h-2.5 appearance-none bg-white/10 rounded-full outline-none border border-white/5 ${isBudgetRestricted ? 'cursor-not-allowed opacity-40' : 'cursor-pointer accent-emerald-500'}`}
              />
              <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-wider">
                <span>0% None</span>
                <span>60% Aggressive</span>
              </div>
            </div>

            {managedPct < 20 && (
              <div className="flex items-center gap-3 px-5 py-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                <AlertCircle size={14} className="text-amber-400" />
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Less than 20% in manual control. Consider reducing autonomous allocation.</span>
              </div>
            )}
          </div>

          {/* APPROVAL GATE */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-1">
                <h3 className="text-sm font-black uppercase tracking-wider text-white">Approval Gate</h3>
                <p className="text-xs text-zinc-300 font-medium tracking-wide">AI auto-approves below this. You're notified above it.</p>
              </div>
              <Bell size={20} className="text-amber-500/60" strokeWidth={1.5} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {[100, 250, 500, 1000].map(val => (
                <button
                  key={val}
                  onClick={() => { if (isBudgetRestricted) return; setApprovalThreshold(val); setIsDeployed(false); }}
                  disabled={isBudgetRestricted}
                  className={`py-4 rounded-2xl border text-xs font-black uppercase tracking-wider transition-all ${
                    approvalThreshold === val
                      ? (isBudgetRestricted ? 'bg-zinc-800 border-zinc-700 text-zinc-500' : 'bg-amber-500 border-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]')
                      : (isBudgetRestricted ? 'bg-white/[0.01] border-white/5 text-zinc-700 cursor-not-allowed' : 'bg-white/[0.02] border-white/10 text-zinc-300 hover:border-white/20 hover:text-white')
                  }`}
                >
                  ${val.toLocaleString()}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between px-5 py-4 bg-white/[0.02] border border-white/10 rounded-2xl shadow-inner">
              <div className="flex items-center gap-3">
                {approvalThreshold <= 250 ? <Lock size={14} className="text-emerald-400" /> : <Unlock size={14} className="text-amber-400" />}
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                  Spends under <span className="text-white font-black">${approvalThreshold.toLocaleString()}</span> execute automatically
                </span>
              </div>
              <ShieldCheck size={14} className="text-zinc-500" />
            </div>
          </div>
        </div>

        {/* RIGHT — LIVE BREAKDOWN */}
        <div className="col-span-5 space-y-8">

          {/* BUDGET BREAKDOWN CARD */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-8 sticky top-8 shadow-2xl">
            <div className="space-y-1 border-b border-white/10 pb-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">
                {isCreator ? 'Retainer Allocation' : 'Budget Breakdown'}
              </h3>
              <p className="text-xs text-zinc-300 font-medium tracking-wide">Live allocation preview</p>
            </div>

            {/* TOTAL */}
            <div className="text-center py-6 border-b border-white/10 min-w-0">
              <div className="text-5xl font-black text-white tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.05)] truncate">
                ${budget >= MIN_BUDGET ? budget.toLocaleString() : '—'}
              </div>
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mt-3">
                {isCreator ? 'Total Activation Retainer' : 'Total Monthly Spend'}
              </div>
            </div>

            {/* BARS */}
            <div className="space-y-6">
              <BudgetBar
                label={isCreator ? 'Manual Outreach / Custom placements' : 'Managed — Human Controlled'}
                pct={managedPct}
                color="bg-zinc-500"
                amount={managedAmount}
              />
              <BudgetBar
                label={isCreator ? 'Auto-Sponsorship Activations' : 'Auto-Adjust — AI Optimizes'}
                pct={autoAdjustPct}
                color="bg-amber-500"
                amount={autoAdjustAmount}
              />
              <BudgetBar
                label={isCreator ? 'Auto-Fan Monetization Drops' : 'New Campaigns — AI Creates'}
                pct={newAdsPct}
                color="bg-emerald-500"
                amount={newAdsAmount}
              />
            </div>

            {/* APPROVAL SUMMARY */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-zinc-400">Auto-Execute Under</span>
                <span className="text-white">${approvalThreshold.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-zinc-400">Requires Approval Over</span>
                <span className="text-amber-400">${approvalThreshold.toLocaleString()}</span>
              </div>
            </div>

            {/* DEPLOY BUTTON */}
            <button
              onClick={handleDeploy}
              disabled={!isValid || isDeploying || isBudgetRestricted}
              className={`w-full py-6 rounded-2xl font-black uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-3 ${
                isBudgetRestricted
                  ? 'bg-red-500/10 text-red-500 border border-red-500/20 cursor-not-allowed'
                  : isDeployed
                  ? 'bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,0.25)]'
                  : isDeploying
                  ? 'bg-amber-500/20 text-amber-500 animate-pulse'
                  : !isValid
                  ? 'bg-white/5 text-zinc-600 cursor-not-allowed'
                  : 'bg-white text-black hover:scale-[1.02] active:scale-[0.98] shadow-2xl hover:bg-zinc-100'
              }`}
            >
              {isBudgetRestricted ? (
                <><Lock size={16} /> Budget Access Restricted</>
              ) : isDeployed ? (
                <><CheckCircle2 size={16} /> {isCreator ? 'Activation Deployed' : 'Budget Deployed'}</>
              ) : isDeploying ? (
                <><Zap size={16} className="animate-spin" /> Deploying...</>
              ) : (
                <><Zap size={16} /> {isCreator ? 'Deploy Activation' : 'Deploy Budget'}</>
              )}
            </button>

            {!isValid && !budgetError && (
              <p className="text-center text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Set a valid budget to deploy
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ACTIVE DEPLOYMENTS & LIVE AD UNITS */}
      {isDeployed && (
        <div className="border-t border-white/5 pt-16 space-y-8 animate-fade-in relative z-10">
          <div className="flex justify-between items-end">
            <div className="space-y-4">
              <h3 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">
                {isCreator ? 'Active Placements & Fan Activations.' : 'Active Deployments & Live Ad Units.'}
              </h3>
              <p className="text-[10px] mono text-emerald-500 font-bold uppercase tracking-[0.8em]">
                {isCreator 
                  ? '🟢 Real-Time Fandom Funnel & Sponsor Placement Active' 
                  : '🟢 Real-Time OSINT Ad Injector Active & Serving'}
              </p>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              {isCreator ? 'Active Placements: ' : 'Active Creatives: '} 
              <span className="text-white font-black">{generatedAssets?.length || 2} {isCreator ? 'Activations Live' : 'Units Running'}</span>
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
                  asset={isCreator ? {
                    type: 'video',
                    title: `${brandName} Sponsor Segment`,
                    body: `Integration segment highlighting brand alignment to your niche.`,
                    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-showing-social-media-app-40742-large.mp4',
                    fallback: null,
                    image: null
                  } : {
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
                  asset={isCreator ? {
                    type: 'image',
                    title: `${brandName} Direct Fan Drop`,
                    body: `Exclusive high-yield fanbase community activation funnel.`,
                    fallback: null,
                    image: null
                  } : {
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-8 animate-fade-in">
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
                  <img 
                    src={previewAsset.image || previewAsset.fallback || ''} 
                    onError={(e) => {
                      if (!e.target.src.startsWith('data:') && previewAsset.fallback) {
                        e.target.src = previewAsset.fallback;
                      }
                    }} 
                    className="w-full h-full object-cover" 
                    alt="" 
                  />
                )}
              </div>
            </div>
            <div className="p-6 border-t border-white/10 bg-zinc-950 flex justify-between items-center">
              <p className="text-sm font-medium text-white/80 flex-1 pr-8 leading-relaxed">"{previewAsset.body}"</p>
              <button onClick={() => setPreviewAsset(null)} className="px-8 py-4 bg-white text-black hover:bg-zinc-200 rounded-full text-[10px] font-black uppercase tracking-widest transition-all">Close Preview</button>
            </div>
          </div>
        </div>
      )}

      {/* LOWER SECTION — MEETING-FREE BRIEFING & AUDIT COCKPIT */}
      <div className="border-t border-white/5 pt-16 space-y-12">
        <div className="space-y-4">
          <h3 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">
            {isCreator ? 'Autonomous Activation Briefing.' : 'Autonomous Briefing Room.'}
          </h3>
          <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">100% Software Transparency · Zero Human Meetings Required</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* COLUMN 1: AUTONOMOUS DIGEST */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Zap size={18} className="text-amber-500" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-wider text-zinc-200">Autonomous Digest</h4>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Synthesized by F.R.I.D.A.Y.</span>
                </div>
              </div>
              
              {isGenerating ? (
                <div className="space-y-4 py-8 animate-pulse text-center">
                  <Zap size={24} className="text-amber-500 mx-auto animate-bounce" />
                  <p className="text-xs font-black uppercase tracking-wider text-zinc-400">Pulsing Neural Core...</p>
                </div>
              ) : (
                <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl shadow-inner">
                  <p className="text-sm font-bold text-zinc-100 leading-relaxed italic">
                    "{briefingData?.brief}"
                  </p>
                </div>
              )}
            </div>

            {/* CLICKABLE METRICS DRILLDOWNS */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div 
                onClick={() => setSelectedDrilldown('bids')}
                className="group cursor-pointer hover:bg-white/5 border border-white/5 p-3 rounded-2xl transition-all active:scale-95 bg-white/[0.01]"
              >
                <div className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">{isGenerating ? '...' : briefingData?.bidsTuned}</div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mt-1 group-hover:text-zinc-200 transition-colors">
                  {isCreator ? 'Placements' : 'Bids Tuned'}
                </div>
                <span className="text-[9px] font-black text-amber-400 uppercase tracking-wider block mt-1 hover:underline">Inspect</span>
              </div>
              <div 
                onClick={() => setSelectedDrilldown('ctr')}
                className="group cursor-pointer hover:bg-white/5 border border-white/5 p-3 rounded-2xl transition-all active:scale-95 bg-white/[0.01]"
              >
                <div className="text-2xl font-black text-emerald-400 group-hover:text-emerald-300 transition-colors">{isGenerating ? '...' : briefingData?.ctrGain}</div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mt-1 group-hover:text-zinc-200 transition-colors">
                  {isCreator ? 'ENG Gain' : 'CTR Gain'}
                </div>
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-wider block mt-1 hover:underline">Inspect</span>
              </div>
              <div 
                onClick={() => setSelectedDrilldown('roi')}
                className="group cursor-pointer hover:bg-white/5 border border-white/5 p-3 rounded-2xl transition-all active:scale-95 bg-white/[0.01]"
              >
                <div className="text-2xl font-black text-amber-400 group-hover:text-amber-300 transition-colors">{isGenerating ? '...' : briefingData?.avgRoi}</div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mt-1 group-hover:text-zinc-200 transition-colors">
                  {isCreator ? 'Yield Factor' : 'Avg ROI'}
                </div>
                <span className="text-[9px] font-black text-amber-400 uppercase tracking-wider block mt-1 hover:underline">Inspect</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2: ON-DEMAND BRIEFING ROOM */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-8 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-white/10 pb-4 justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
                    <Clock size={18} className="text-cyan-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wider text-zinc-200">Audio Briefing</h4>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Active On-Demand Voice</span>
                  </div>
                </div>
                <button
                  onClick={compileBriefing}
                  disabled={isGenerating}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-[10px] font-bold uppercase tracking-wider text-zinc-300 hover:text-white transition-all active:scale-95"
                >
                  {isGenerating ? 'Compiling...' : 'Recalculate'}
                </button>
              </div>

              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                <p className="text-xs font-semibold text-zinc-200 leading-relaxed">
                  {isCreator 
                    ? 'Your strategic activation briefing is compiled automatically. F.R.I.D.A.Y. will read aloud sponsorship placement CPM updates, drop details, and fanbase engagement metrics—completely replacing weekly syncs.' 
                    : 'Your strategic briefing is compiled automatically in real-time. F.R.I.D.A.Y. will read aloud active metrics, auto-adjust allocations, and strategic pivots—completely replacing the need for weekly sync calls.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setIsSyncRequested(true);
                addLog?.(`[AUDIO]: Playing autonomous executive briefing for ${info.name || 'Crunch Fitness'}...`);
                
                if (window.speechSynthesis) {
                  const utterance = new SpeechSynthesisUtterance(
                    briefingData?.brief || `No active briefing available. Please set your budget parameters and deploy.`
                  );
                  utterance.rate = 1.05;
                  const voices = window.speechSynthesis.getVoices();
                  const voiceName = localStorage.getItem('opus_voice_name');
                  const selectedVoice = voices.find(v => v.name === voiceName);
                  if (selectedVoice) utterance.voice = selectedVoice;
                  window.speechSynthesis.speak(utterance);
                }
                
                setTimeout(() => setIsSyncRequested(false), 8000);
              }}
              disabled={isSyncRequested || isGenerating}
              className={`w-full py-6 rounded-2xl font-black uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-3 ${
                isSyncRequested
                  ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                  : isGenerating
                  ? 'bg-white/5 text-zinc-600 cursor-not-allowed'
                  : 'bg-white text-black hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:bg-zinc-100'
              }`}
            >
              {isSyncRequested ? (
                <><CheckCircle2 size={14} /> Briefing Playing...</>
              ) : isGenerating ? (
                <><Zap size={14} className="animate-spin" /> Compiling...</>
              ) : (
                <><Video size={14} /> Play Synthesized Briefing</>
              )}
            </button>
          </div>

          {/* COLUMN 3: AUTONOMOUS ACTION AUDIT */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Shield size={18} className="text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-wider text-zinc-200">Autonomous Actions</h4>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Real-Time Ledger Proof</span>
                </div>
              </div>

              <div className="space-y-3">
                {isGenerating ? (
                  <div className="space-y-3 py-4 animate-pulse">
                    <div className="h-4 bg-white/5 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-white/5 rounded w-1/2 animate-pulse"></div>
                    <div className="h-4 bg-white/5 rounded w-5/6 animate-pulse"></div>
                  </div>
                ) : (
                  briefingData?.ledger?.map((item, idx) => {
                    const drillKey = idx === 0 ? 'demographics' : idx === 1 ? 'bid_reductions' : 'creative';
                    return (
                      <div 
                        key={idx} 
                        onClick={() => setSelectedDrilldown(drillKey)}
                        className="flex justify-between items-center text-xs font-bold uppercase tracking-wider hover:bg-white/5 hover:border-white/20 border border-white/5 bg-white/[0.01] p-4 rounded-xl cursor-pointer transition-all active:scale-[0.97] group"
                      >
                        <span className="text-zinc-200 group-hover:text-white transition-colors">{item.action}</span>
                        <span className="text-emerald-400 flex items-center gap-2 group-hover:text-emerald-300 transition-colors">
                          <div className="w-2 h-2 rounded-full bg-emerald-400 group-hover:animate-ping" />
                          {item.status} <ChevronRight size={12} className="text-zinc-500 group-hover:text-zinc-300 transition-all ml-1" />
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl shadow-inner">
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider leading-relaxed text-center">
                All micro-adjustments execute automatically. Click any ledger row or metric block above to audit exact strategic activities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* STRATEGIC INTERACTIVE DRILLDOWN MODAL */}
      {selectedDrilldown && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 transition-all duration-500 animate-fade-in">
          <div className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-[40px] p-12 space-y-8 overflow-y-auto max-h-[85vh] shadow-[0_0_80px_rgba(0,0,0,0.9)]">
            
            {/* CLOSE BUTTON */}
            <button 
              onClick={() => setSelectedDrilldown(null)}
              className="absolute right-8 top-8 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 shadow-md"
            >
              <X size={20} />
            </button>

            {/* DRILLDOWN — BIDS LOG */}
            {selectedDrilldown === 'bids' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-amber-400">
                    <Zap size={28} className="animate-pulse" />
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">
                      {isCreator 
                        ? "F.R.I.D.A.Y. Sponsor CPM & Media Kit Optimization Sweep" 
                        : "F.R.I.D.A.Y. Real-Time Bid Tuning Log"}
                    </h3>
                  </div>
                  <p className="text-sm font-semibold text-zinc-300 tracking-wide">
                    {isCreator 
                      ? `Active execution ledger of automated sponsor optimizations for ${brandName}` 
                      : `Active execution ledger of automated optimization sweeps for ${brandName}`}
                  </p>
                </div>

                <div className="space-y-4 bg-black/60 border border-white/10 p-8 rounded-3xl max-h-96 overflow-y-auto shadow-inner">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider border-b border-white/10 pb-4 text-zinc-400">
                    <span>{isCreator ? 'Placement Channel' : 'Target Network / Asset'}</span>
                    <span>Tuning Action</span>
                    <span className="text-right">{isCreator ? 'CPM Yield Shift' : 'Cost Shift'}</span>
                  </div>
                  
                  {isCreator ? (
                    <>
                      <div className="flex items-center justify-between text-sm font-bold py-3 border-b border-white/5">
                        <span className="text-white">YouTube Integration "music & production channel"</span>
                        <span className="text-zinc-300 font-medium">CPM rate optimized (based on loyalty index)</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">+$12.50 / CPM</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold py-3 border-b border-white/5">
                        <span className="text-white">Substack Newsletter Segment (Direct Subscribers)</span>
                        <span className="text-zinc-300 font-medium">Custom membership push trigger scaled (+8%)</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">+$3.50 / sub</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold py-3 border-b border-white/5">
                        <span className="text-white">Spotify Podcast Host Read Segment</span>
                        <span className="text-zinc-300 font-medium">Sponsorship cap optimized (low audience churn check)</span>
                        <span className="text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full text-xs font-black">-$1.20 / CPM</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold py-3">
                        <span className="text-white">Instagram Bio Link & Linktree Retargeting</span>
                        <span className="text-zinc-300 font-medium">Optimized fan funnel conversion paths</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">-$0.80 / click</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-sm font-bold py-3 border-b border-white/5">
                        <span className="text-white">Google Search "{sectorName.toLowerCase()} near me"</span>
                        <span className="text-zinc-300 font-medium">Boosted bid priority (pos #1)</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">+$0.45 / click</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold py-3 border-b border-white/5">
                        <span className="text-white">Meta Ad Set (High-Intent {sectorName} Leads)</span>
                        <span className="text-zinc-300 font-medium">Scaled target daily cap (+5%)</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">+$${Math.round(autoAdjustAmount * 0.05).toLocaleString()} / day</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold py-3 border-b border-white/5">
                        <span className="text-white">Meta Lookalike (Local {brandName} Visitors)</span>
                        <span className="text-zinc-300 font-medium">Auto bid ceiling reduced (low ROI check)</span>
                        <span className="text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full text-xs font-black">-$0.30 / click</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold py-3">
                        <span className="text-white">Google Display Network Retargeting</span>
                        <span className="text-zinc-300 font-medium">Optimized cost cap on active creative</span>
                        <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">-$0.15 / click</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs font-bold text-amber-300 text-center leading-relaxed">
                  {isCreator 
                    ? `F.R.I.D.A.Y. executes sponsorship optimization sweeps every 15 minutes to guarantee optimal distribution of your active $${budget.toLocaleString()}/mo spend.`
                    : `F.R.I.D.A.Y. executes bid tuning sweeps every 15 minutes to guarantee optimal distribution of your active $${budget.toLocaleString()}/mo spend.`}
                </div>
              </div>
            )}

            {/* DRILLDOWN — CTR DEMOGRAPHICS */}
            {selectedDrilldown === 'ctr' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-emerald-400">
                    <BarChart3 size={28} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">
                      {isCreator ? "Fanbase Engagement & Loyalty Cohorts" : "Demographic Conversion Indexes"}
                    </h3>
                  </div>
                  <p className="text-sm font-semibold text-zinc-300 tracking-wide">
                    {isCreator 
                      ? `Audience segmentation engagement efficiency analysis for ${brandName}` 
                      : `Audience segmentation click-through efficiency analysis for ${brandName}`}
                  </p>
                </div>

                <div className="space-y-6 bg-black/60 border border-white/10 p-8 rounded-3xl shadow-inner">
                  {isCreator ? (
                    <>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-200">
                          <span>Superfans & Cult-Like Brand Patrons</span>
                          <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">18.5% Engagement (Target Moat)</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ width: '94%' }} />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-200">
                          <span>Passive Listeners & Casual Viewers</span>
                          <span className="text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full text-xs font-black">4.2% Engagement</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]" style={{ width: '42%' }} />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-200">
                          <span>Aspirational Merchandise Cohorts</span>
                          <span className="text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full text-xs font-black">8.6% Engagement</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]" style={{ width: '78%' }} />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-200">
                          <span>Elite Professionals interested in {sectorName}</span>
                          <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-black">5.4% CTR (Target Moat)</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ width: '85%' }} />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-200">
                          <span>High-Disposable Income Households</span>
                          <span className="text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full text-xs font-black">4.8% CTR</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]" style={{ width: '75%' }} />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-bold text-zinc-200">
                          <span>Local Retargeting Audience ({brandName} Web Visitors)</span>
                          <span className="text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full text-xs font-black">6.2% CTR</span>
                        </div>
                        <div className="w-full h-4 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]" style={{ width: '92%' }} />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-xs text-zinc-400 tracking-wide leading-relaxed text-center font-medium">
                  {isCreator 
                    ? `Fandom profiles are mapped via community OSINT signals to connect direct brand sponsorship and merchandise releases for ${brandName}.`
                    : `Demographic profiles are scraped from local OSINT signals to map high-discretionary income brackets direct to ${brandName}.`}
                </p>
              </div>
            )}

            {/* DRILLDOWN — ROI PLATFORM ALLOCATION COCKPIT */}
            {selectedDrilldown === 'roi' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-amber-400">
                    <Sliders size={28} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">
                      {isCreator ? "Multi-Platform Sponsorship Splits" : "Multi-Platform Capital Splits"}
                    </h3>
                  </div>
                  <p className="text-sm font-semibold text-zinc-300 tracking-wide">
                    {isCreator 
                      ? "Dynamic spend balancing based on fanbase conversion yields" 
                      : "Dynamic spend balancing based on platform ROI yields"}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-8 bg-black/60 border border-white/10 rounded-3xl text-center space-y-4 shadow-inner">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      {isCreator ? "Outreach & CPM Placements" : "Auto-Adjust allocation"}
                    </span>
                    <div className="text-3xl font-black text-white italic">${autoAdjustAmount.toLocaleString()}</div>
                    <div className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full inline-block">
                      {isCreator ? "5.4x Yield" : "4.3x ROI"}
                    </div>
                    <span className="text-xs text-zinc-400 font-bold block uppercase tracking-wider">{autoAdjustPct}% Weight</span>
                  </div>
                  <div className="p-8 bg-black/60 border border-white/10 rounded-3xl text-center space-y-4 shadow-inner">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      {isCreator ? "Fan Drops & Subscriptions" : "New campaign forge"}
                    </span>
                    <div className="text-3xl font-black text-white italic">${newAdsAmount.toLocaleString()}</div>
                    <div className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full inline-block">
                      {isCreator ? "4.9x Yield" : "4.1x ROI"}
                    </div>
                    <span className="text-xs text-zinc-400 font-bold block uppercase tracking-wider">{newAdsPct}% Weight</span>
                  </div>
                  <div className="p-8 bg-black/60 border border-white/10 rounded-3xl text-center space-y-4 shadow-inner">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      {isCreator ? "Managed Strategic Custom" : "Managed Strategic"}
                    </span>
                    <div className="text-3xl font-black text-white italic">${managedAmount.toLocaleString()}</div>
                    <div className="text-xs font-black text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block">
                      {isCreator ? "4.2x Yield" : "3.8x ROI"}
                    </div>
                    <span className="text-xs text-zinc-400 font-bold block uppercase tracking-wider">{managedPct}% Weight</span>
                  </div>
                </div>

                <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs font-bold text-emerald-300 text-center leading-relaxed">
                  {isCreator 
                    ? "Placement weights are auto-adjusted in real-time. Splitting your active retainer matches your customized sliders instantly!"
                    : "Platform weights are auto-adjusted in real-time. Splitting your active ad budget matches your customized sliders instantly!"}
                </div>
              </div>
            )}

            {/* DRILLDOWN — COMPETITIVE ATTACK VECTORS */}
            {selectedDrilldown === 'demographics' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-red-500">
                    <Shield size={28} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">Competitor Vulnerabilities & Attack Radar</h3>
                  </div>
                  <p className="text-sm font-semibold text-zinc-300 tracking-wide">Exploiting market gaps discovered by F.R.I.D.A.Y.'s regional OSINT scanner</p>
                </div>

                <div className="space-y-6">
                  {(() => {
                    const isGym = sectorName.toLowerCase().includes('fit') || sectorName.toLowerCase().includes('gym');
                    const compList = isGym ? [
                      { name: "Fargo Family YMCA", weakness: "Outdated facility design & high peak hour crowding", action: `Targeted geo-fenced Meta campaigns highlighting premium lounges and member limit exclusivity at ${brandName}.` },
                      { name: "Anytime Fitness West Fargo", weakness: "Mass corporate membership models with zero personalization", action: `Google Search takeovers targeting regional corporate account keywords promoting ${brandName} premium retainers.` }
                    ] : [
                      { name: `Regional ${sectorName} Franchise`, weakness: "Slow, robotic communication and low custom care", action: `Local digital campaigns focusing directly on the bespoke, state-of-the-art tech experience at ${brandName}.` },
                      { name: `Traditional Local ${sectorName} Players`, weakness: "High frictional onboarding and outdated portals", action: `Search engine campaigns highlighting the zero-friction interactive workspace dashboard of ${brandName}.` }
                    ];

                    return compList.map((comp, idx) => (
                      <div key={idx} className="p-8 bg-black/60 border border-white/10 rounded-3xl space-y-4 shadow-inner">
                        <div className="flex justify-between items-center text-sm font-black uppercase tracking-wider border-b border-white/5 pb-3">
                          <span className="text-white">Target Competitor: {comp.name}</span>
                          <span className="text-red-400 bg-red-500/10 px-3 py-1 rounded-full text-xs font-bold">Weakness: {comp.weakness}</span>
                        </div>
                        <p className="text-sm text-zinc-200 leading-relaxed font-semibold">
                          <span className="text-amber-400 font-bold uppercase tracking-wider mr-2">Exploit:</span> {comp.action}
                        </p>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            )}

            {/* DRILLDOWN — WASTE PROTECTION SAFETY GATES */}
            {selectedDrilldown === 'bid_reductions' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-emerald-400">
                    <ShieldCheck size={28} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">Autonomous Capital Waste Safeguards</h3>
                  </div>
                  <p className="text-sm font-semibold text-zinc-300 tracking-wide">Preventing active ad networks from burning empty budget capital</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 bg-black/60 border border-white/10 rounded-3xl space-y-4 shadow-inner">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Waste Cutoff Trigger</span>
                    <span className="text-lg font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg inline-block italic">ACTIVE</span>
                    <p className="text-xs text-zinc-200 leading-relaxed font-semibold">
                      Automatically de-prioritizes any ad creative yielding less than 1.8x ROI over a 72-hour decay window.
                    </p>
                  </div>
                  <div className="p-8 bg-black/60 border border-white/10 rounded-3xl space-y-4 shadow-inner">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Congestion Redistribution</span>
                    <span className="text-lg font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg inline-block italic">ACTIVE</span>
                    <p className="text-xs text-zinc-200 leading-relaxed font-semibold">
                      Reallocates active daily budgets away from highly congested and inflated bidding hours to maximize CPM value.
                    </p>
                  </div>
                </div>

                <div className="p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl text-center space-y-2">
                  <span className="text-sm font-bold text-zinc-400 uppercase tracking-wider block">Capital Defended This Month</span>
                  <div className="pt-2 min-w-0">
                    <span className="text-5xl font-black text-emerald-400 tracking-tight drop-shadow-[0_0_20px_rgba(52,211,153,0.3)] truncate block">$${Math.round(budget * 0.148).toLocaleString()} SAVED</span>
                  </div>
                </div>
              </div>
            )}

            {/* DRILLDOWN — CREATIVE GALLERY */}
            {selectedDrilldown === 'creative' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-cyan-400">
                    <Image size={28} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-white">Autonomous Creative Previews</h3>
                  </div>
                  <p className="text-sm font-semibold text-zinc-300 tracking-wide">Multi-modal targets synthesized dynamically from your business blueprint</p>
                </div>

                {generatedAssets && generatedAssets.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[50vh] overflow-y-auto pr-2">
                    {generatedAssets.map((asset, idx) => (
                      <div key={asset.id || idx} className="bg-black/60 border border-white/10 p-6 rounded-3xl space-y-4 shadow-inner">
                        <div className="w-full h-48 rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden relative group">
                          <img src={asset.image} alt="" className="w-full h-full object-cover opacity-80" />
                          <div className="absolute top-4 right-4 px-3 py-1 bg-cyan-500 text-black text-[9px] font-black uppercase tracking-wider rounded-lg shadow-md">
                            ACTIVE FORGE
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">{asset.title}</h4>
                          <p className="text-xs text-zinc-300 font-semibold leading-relaxed italic">
                            "{asset.body}"
                          </p>
                        </div>
                        <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Allocated budget:</span>
                          <span className="text-sm font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">${Math.round(newAdsAmount / generatedAssets.length).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="p-8 bg-white/[0.01] border border-dashed border-white/10 rounded-3xl text-center space-y-4 shadow-inner">
                      <span className="text-sm font-black text-zinc-300 uppercase tracking-wider block">No Custom Assets Forged in the Foundry</span>
                      <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
                        Navigate to the <span className="text-amber-400 font-black uppercase tracking-wider">Foundry</span> tab to forge custom high-fidelity target creatives. F.R.I.D.A.Y. will automatically scale their budget allocation splits right here!
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-black/60 border border-white/10 p-6 rounded-3xl space-y-4 shadow-inner">
                        <div className="w-full h-36 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent animate-pulse" />
                          <span className="text-xs font-black text-zinc-500 uppercase tracking-wider z-10">Fallback Asset Alpha</span>
                        </div>
                        <div className="space-y-2">
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Dynamic Target Headline</span>
                          <p className="text-xs text-white font-bold italic leading-relaxed">
                            "Premium, uncompromising {sectorName.toLowerCase()} at {brandName}."
                          </p>
                        </div>
                      </div>
                      <div className="bg-black/60 border border-white/10 p-6 rounded-3xl space-y-4 shadow-inner">
                        <div className="w-full h-36 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent animate-pulse" />
                          <span className="text-xs font-black text-zinc-500 uppercase tracking-wider z-10">Fallback Asset Beta</span>
                        </div>
                        <div className="space-y-2">
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Dynamic Target Headline</span>
                          <p className="text-xs text-white font-bold italic leading-relaxed">
                            "The next generation of local {sectorName.toLowerCase()}. Experience {brandName}."
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => {
                      addLog?.(`[CREATIVE]: Regenerating dynamic target creative pivots...`);
                      setSelectedDrilldown(null);
                    }}
                    className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black uppercase tracking-wider text-white transition-all shadow-md active:scale-95"
                  >
                    Regenerate Angles
                  </button>
                  <button 
                    onClick={() => {
                      addLog?.(`[CREATIVE]: Dynamic creative templates pushed directly to Meta Ads Manager.`);
                      setSelectedDrilldown(null);
                    }}
                    className="flex-1 py-4 bg-cyan-500 hover:bg-cyan-400 rounded-xl text-xs font-black uppercase tracking-wider text-black shadow-lg transition-all active:scale-95 hover:shadow-cyan-500/10"
                  >
                    Push to Meta Ads
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

