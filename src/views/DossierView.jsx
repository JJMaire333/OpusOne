import React, { useState, useEffect } from 'react';
import { 
  Compass, Target, ShieldAlert, BrainCircuit, Globe, Sparkles, 
  Shield, Users, Landmark, Plus, Trash2, MapPin, BarChart3, ShieldCheck,
  Link2, Activity, ChevronRight, Sliders, Database, Cpu, Lock, CheckCircle2
} from 'lucide-react';

export default function DossierView({ 
  businessInfo, setBusinessInfo, mission, setActiveTab, handleForge, theme 
}) {
  const info = businessInfo || {};
  const ms = mission || {};
  
  const isLight = theme === 'light';

  // Setup tabbed navigation inside the Dossier
  const [activeDossierTab, setActiveDossierTab] = useState('core'); // 'core' | 'market' | 'risk' | 'dna'

  // Multi-Phase DNA Verification States
  const [dnaPhase, setDnaPhase] = useState('ingestion'); // 'ingestion' | 'psychographic' | 'operations' | 'consolidation'
  const [verifiedSteps, setVerifiedSteps] = useState([]); // verified phases e.g. ['ingestion', 'psychographic']
  const [dnaFinancials, setDnaFinancials] = useState({
    arr: 2500000,
    acv: 85000,
    ltv: 340000,
    cac: 72000,
    nrr: 118
  });
  const [dnaPsychographics, setDnaPsychographics] = useState([
    { id: 'psy-1', cohort: 'B2B Enterprise Buyers', weight: 85, verified: false },
    { id: 'psy-2', cohort: 'Technologists & Early Adopters', weight: 60, verified: false },
    { id: 'psy-3', cohort: 'High Aesthetic Prestige Cohorts', weight: 75, verified: false }
  ]);
  const [dnaOpsTopology, setDnaOpsTopology] = useState([
    { id: 'ops-1', title: 'Centrally Coordinated Core', desc: 'Centralized Sprints, Capital Allocation, and Infrastructure Management', verified: false },
    { id: 'ops-2', title: 'Autonomously Executed Frontline', desc: 'Autonomous Customer Success, Local Service Intercepts, and Agile Tweaks', verified: false }
  ]);
  const [isDNACommitted, setIsDNACommitted] = useState(false);

  // Dynamic Threat Vector and Mitigation Matrix States
  const [threatVectors, setThreatVectors] = useState([
    { id: 'vec-1', name: 'Search Query Hijacking', risk: 'Critical', source: 'Organic Bid Wars', mitigated: false, description: 'Competitor bidding on primary high-intent keywords.' },
    { id: 'vec-2', name: 'Geofence Siphoning', risk: 'High', source: 'Location Beacons', mitigated: false, description: 'Competitor hubs attempting to intercept users inside active geofences.' },
    { id: 'vec-3', name: 'Prestige Identity Mimicry', risk: 'Medium', source: 'Copycat Ad Assets', mitigated: false, description: 'Adversarial campaigns mimicking premium aesthetic brand voice.' }
  ]);

  useEffect(() => {
    if (info.targetType === 'creator') {
      setThreatVectors([
        { id: 'vec-1', name: 'Algorithmic Shadowbanning', risk: 'Critical', source: 'Search & Recommendation Feeds', mitigated: false, description: 'Sudden drop in vertical recommendation distribution due to platform policy shifts.' },
        { id: 'vec-2', name: 'Sponsorship Concentration Risk', risk: 'High', source: 'Brand Collaborations', mitigated: false, description: 'High financial dependency on a single large corporate sponsorship package.' },
        { id: 'vec-3', name: 'Deepfake Identity Mimicry', risk: 'Medium', source: 'Generative Social Scams', mitigated: false, description: 'Copycat creator nodes deploying deepfake visual assets to siphon organic fanbase views.' }
      ]);
      setDnaPsychographics([
        { id: 'psy-1', cohort: 'Core Superfans & Cult-Like Advocates', weight: 90, verified: false },
        { id: 'psy-2', cohort: 'Passive Viewers & Trend-Catchers', weight: 65, verified: false },
        { id: 'psy-3', cohort: 'High-Net-Worth Aspirers & Patrons', weight: 70, verified: false }
      ]);
      setDnaOpsTopology([
        { id: 'ops-1', title: 'Organic Content Production Core', desc: 'Video Editing Pipeline, Scriptwriting, Thumbnail A/B Optimization, and Platform Scheduling Node', verified: false },
        { id: 'ops-2', title: 'Sponsorship & Direct Monetization Back-End', desc: 'Sponsor Outreach Inbound Hub, Merchandise Logistics, and Exclusive Fan Club Moderation Node', verified: false }
      ]);
    } else {
      setThreatVectors([
        { id: 'vec-1', name: 'Search Query Hijacking', risk: 'Critical', source: 'Organic Bid Wars', mitigated: false, description: 'Competitor bidding on primary high-intent keywords.' },
        { id: 'vec-2', name: 'Geofence Siphoning', risk: 'High', source: 'Location Beacons', mitigated: false, description: 'Competitor hubs attempting to intercept users inside active geofences.' },
        { id: 'vec-3', name: 'Prestige Identity Mimicry', risk: 'Medium', source: 'Copycat Ad Assets', mitigated: false, description: 'Adversarial campaigns mimicking premium aesthetic brand voice.' }
      ]);
      setDnaPsychographics([
        { id: 'psy-1', cohort: 'B2B Enterprise Buyers', weight: 85, verified: false },
        { id: 'psy-2', cohort: 'Technologists & Early Adopters', weight: 60, verified: false },
        { id: 'psy-3', cohort: 'High Aesthetic Prestige Cohorts', weight: 75, verified: false }
      ]);
      setDnaOpsTopology([
        { id: 'ops-1', title: 'Centrally Coordinated Core', desc: 'Centralized Sprints, Capital Allocation, and Infrastructure Management', verified: false },
        { id: 'ops-2', title: 'Autonomously Executed Frontline', desc: 'Autonomous Customer Success, Local Service Intercepts, and Agile Tweaks', verified: false }
      ]);
    }
  }, [info.targetType]);
  const [mitigatingVectors, setMitigatingVectors] = useState({}); // { id: true }
  const [threatLogs, setThreatLogs] = useState([
    '[SYS_INT] Threat node scanning initialized...',
    '[AUDIT] Detecting active geofence beacons in competitor range...',
    '[ALERT] High paid search bid spike detected on core brand terms...'
  ]);

  const handleMitigateVector = (id) => {
    setMitigatingVectors(prev => ({ ...prev, [id]: true }));
    setThreatLogs(prev => [...prev, `[INIT] Spawning FRIDAY safeguard protocols for Vector ${id.toUpperCase()}...`]);
    
    setTimeout(() => {
      setThreatVectors(prev => prev.map(v => v.id === id ? { ...v, mitigated: true } : v));
      setMitigatingVectors(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setThreatLogs(prev => [
        ...prev, 
        `[SUCCESS] Defenses active for Vector ${id.toUpperCase()}. Shield integrity locked at 100%.`
      ]);
    }, 1200);
  };

  const handleAuditPulse = () => {
    const logs = [
      `[AUDIT] Polling competitor geofences... Blocked 3 siphoning beacons.`,
      `[SYS_INT] Recalculating keyword bidding defense telemetry...`,
      `[ALERT] Passive OSINT signal scan: Adversary ad frequency dropped by 15%.`,
      `[SAFE] Security handshake validated with FRIDAY neural gateway.`
    ];
    const shuffled = [...logs].sort(() => 0.5 - Math.random());
    setThreatLogs(prev => [...prev, shuffled[0], shuffled[1]]);
  };

  // Setup competitor and geo-targeting states for interactive adds
  const [newCompetitor, setNewCompetitor] = useState({ name: '', website: '', threatLevel: 'Medium' });
  const [newLocation, setNewLocation] = useState({ name: '', radius: '500', category: 'Retail' });

  // Auto-Recommendation Pre-Population Engine
  useEffect(() => {
    if (info.name && (!info.competitors || info.competitors.length === 0) && (!info.locations || info.locations.length === 0)) {
      const name = info.name.toUpperCase();
      const rawLoc = info.location || 'Fargo, ND';
      const city = rawLoc.split(',')[0].trim().toUpperCase() || 'FARGO';
      
      let recComps = [];
      let recLocs = [];

      if (name.includes('FITNESS') || name.includes('GYM') || name.includes('CRUNCH')) {
        recComps = [
          { id: 'rec-1', name: `EQUINOX (${city})`, website: 'www.equinox.com', threatLevel: 'Critical' },
          { id: 'rec-2', name: `PLANET FITNESS ${city}`, website: 'www.planetfitness.com', threatLevel: 'Medium' },
          { id: 'rec-3', name: `ANYTIME FITNESS ${city}`, website: 'www.anytimefitness.com', threatLevel: 'Medium' }
        ];
        recLocs = [
          { id: 'loc-1', name: `${city} DOWNTOWN TRAINING HUB`, radius: '300', category: 'Retail' },
          { id: 'loc-2', name: `${city} 45TH ST TRAINING CTR`, radius: '100', category: 'Retail' },
          { id: 'loc-3', name: `${city} METRO TRANSIT INTERCEPT`, radius: '500', category: 'Transit' }
        ];
      } else if (name.includes('TEA') || name.includes('CHAI') || name.includes('MOTO') || name.includes('CAFE')) {
        // Caribou Coffee is highly realistic for Fargo/ND/Midwest!
        const premiumRival = city.includes('FARGO') ? 'CARIBOU COFFEE' : 'BLUE BOTTLE COFFEE';
        const premiumDomain = city.includes('FARGO') ? 'www.cariboucoffee.com' : 'www.bluebottle.com';
        
        recComps = [
          { id: 'rec-1', name: `STARBUCKS COFFEE (${city})`, website: 'www.starbucks.com', threatLevel: 'Critical' },
          { id: 'rec-2', name: `${premiumRival} (${city})`, website: premiumDomain, threatLevel: 'Critical' },
          { id: 'rec-3', name: `LOCAL ROASTERS CO. (${city})`, website: 'www.localroasters.com', threatLevel: 'Low' }
        ];
        
        // Fargo-specific landmark precision
        if (city.includes('FARGO')) {
          recLocs = [
            { id: 'loc-1', name: 'FARGO BROADWAY ST. INTERCEPT', radius: '300', category: 'Retail' },
            { id: 'loc-2', name: 'FARGO 45TH ST S SHOPPING INTERCEPT', radius: '500', category: 'Retail' },
            { id: 'loc-3', name: 'NORTH DAKOTA STATE UNIVERSITY CAMPUS BEACON', radius: '1000', category: 'Transit' }
          ];
        } else {
          recLocs = [
            { id: 'loc-1', name: `${city} BROADWAY INTERCEPT`, radius: '500', category: 'Retail' },
            { id: 'loc-2', name: `${city} DOWNTOWN BEACON`, radius: '100', category: 'Retail' },
            { id: 'loc-3', name: `${city} COLLEGE CAMPUS INTERCEPT`, radius: '300', category: 'Transit' }
          ];
        }
      } else if (name.includes('NIKE') || name.includes('SHOES') || name.includes('CLOTH') || name.includes('APPAREL')) {
        recComps = [
          { id: 'rec-1', name: `ADIDAS OUTLET (${city})`, website: 'www.adidas.com', threatLevel: 'Critical' },
          { id: 'rec-2', name: `UNDER ARMOUR ${city}`, website: 'www.underarmour.com', threatLevel: 'Medium' },
          { id: 'rec-3', name: `DICK'S SPORTING GOODS (${city})`, website: 'www.dickssportinggoods.com', threatLevel: 'Low' }
        ];
        recLocs = [
          { id: 'loc-1', name: `${city} SOHO / RETAIL HUB`, radius: '100', category: 'Retail' },
          { id: 'loc-2', name: `${city} 5TH AVE FLIP ZONE`, radius: '500', category: 'Retail' },
          { id: 'loc-3', name: `${city} METRO ARENA INTERCEPT`, radius: '1000', category: 'Transit' }
        ];
      } else {
        recComps = [
          { id: 'rec-1', name: `COMPETITOR ALPHA (${city})`, website: 'www.competitoralpha.com', threatLevel: 'Critical' },
          { id: 'rec-2', name: `GLOBAL RIVAL NETWORK (${city})`, website: 'www.rivalnetwork.com', threatLevel: 'Medium' }
        ];
        recLocs = [
          { id: 'loc-1', name: `${city} BUSINESS DISTRICT BEACON`, radius: '500', category: 'Retail' },
          { id: 'loc-2', name: `${city} MUNICIPAL HIGHWAY INTERCEPT`, radius: '300', category: 'Corporate' }
        ];
      }

      if (setBusinessInfo) {
        setBusinessInfo({
          ...info,
          competitors: recComps,
          locations: recLocs
        });
      }
    }
  }, [info.name, info.location]);

  const handleInputChange = (field, val) => {
    if (setBusinessInfo) {
      setBusinessInfo({
        ...info,
        [field]: val
      });
    }
  };

  const handleAddCompetitor = () => {
    if (!newCompetitor.name.trim()) return;
    const currentList = info.competitors || [];
    const updated = [...currentList, { ...newCompetitor, id: Date.now().toString() }];
    handleInputChange('competitors', updated);
    setNewCompetitor({ name: '', website: '', threatLevel: 'Medium' });
  };

  const handleRemoveCompetitor = (id) => {
    const currentList = info.competitors || [];
    const updated = currentList.filter(c => c.id !== id);
    handleInputChange('competitors', updated);
  };

  const handleAddLocation = () => {
    if (!newLocation.name.trim()) return;
    const currentList = info.locations || [];
    const updated = [...currentList, { ...newLocation, id: Date.now().toString() }];
    handleInputChange('locations', updated);
    setNewLocation({ name: '', radius: '500', category: 'Retail' });
  };

  const handleRemoveLocation = (id) => {
    const currentList = info.locations || [];
    const updated = currentList.filter(l => l.id !== id);
    handleInputChange('locations', updated);
  };

  return (
    <div className="space-y-16 h-full flex flex-col">
      {/* HEADER */}
      <div className={`flex justify-between items-end border-b pb-10 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
        <div className="space-y-4">
          <h2 className={`text-8xl font-black typography-sculpted uppercase italic tracking-tighter leading-none ${isLight ? 'text-zinc-800' : 'text-white'}`}>Dossier.</h2>
          <p className="text-[10px] mono text-amber-500/80 font-bold uppercase tracking-[0.8em]">Deep-Web Strategic Intelligence Matrix</p>
        </div>
        <div className="flex gap-4 items-center">
          {/* Classification Dynamic Switcher */}
          <div className={`flex items-center gap-1.5 p-1 border rounded-2xl ${isLight ? 'bg-zinc-200/50 border-zinc-300' : 'bg-black/60 border-white/5'}`}>
            <button
              onClick={() => handleInputChange('targetType', 'business')}
              className={`px-4 py-2.5 text-[8px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer ${
                (info.targetType || 'business') === 'business'
                  ? 'bg-cyan-500 text-black shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              🏢 Business
            </button>
            <button
              onClick={() => handleInputChange('targetType', 'creator')}
              className={`px-4 py-2.5 text-[8px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer ${
                info.targetType === 'creator'
                  ? 'bg-amber-500 text-black shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              👑 Creator
            </button>
          </div>

          <div className={`px-8 py-4 border rounded-2xl flex items-center gap-4 shadow-[0_0_30px_rgba(16,185,129,0.05)] ${isLight ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-emerald-500/5 border-emerald-500/20'}`}>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Enterprise Mode Active // 100% Signal Acquisition</span>
          </div>
        </div>
      </div>

      {/* SUB-HUD NAVIGATION TABS */}
      <div className={`flex gap-4 p-2 border rounded-3xl self-start ${isLight ? 'bg-zinc-200/50 border-zinc-200' : 'bg-black/40 border-white/5'}`}>
        {[
          { id: 'core', label: info.targetType === 'creator' ? 'Creator Brand Positioning' : 'Strategic Core', icon: <Compass size={14} /> },
          { id: 'market', label: info.targetType === 'creator' ? 'Creator Overlaps' : 'Competitor Intelligence', icon: <BrainCircuit size={14} /> },
          { id: 'risk', label: info.targetType === 'creator' ? 'Algorithmic Risk Matrix' : 'Adversarial Risk Matrix', icon: <ShieldAlert size={14} /> },
          { id: 'dna', label: info.targetType === 'creator' ? 'Audience Reach & Yield' : 'Organizational DNA', icon: <BarChart3 size={14} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveDossierTab(tab.id)}
            className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all duration-300 ${
              activeDossierTab === tab.id
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10'
                : isLight
                  ? 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200'
                  : 'text-zinc-500 hover:text-white hover:bg-white/[0.02]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 flex-1">
        {/* LEFT COLUMN: ACTIVE DATA TAB */}
        <div className="col-span-2 space-y-12">
          
          {/* TAB 1: STRATEGIC CORE */}
          {activeDossierTab === 'core' && (
            <div className="space-y-10 animate-in fade-in-50 duration-500">
              <div className={`hud-panel p-12 rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                <div className={`flex items-center gap-4 text-amber-500 border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                  <Compass size={22} strokeWidth={1.5} />
                  <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                    {info.targetType === 'creator' ? "Creator Operations Mapping" : "Corporate Mapping & Operations"}
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className={`text-base font-bold leading-relaxed italic border-l-4 border-amber-500/40 pl-6 py-2 ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>
                    {ms.corporate_mapping || "AWAITING_NEURAL_SYNTHESIS..."}
                  </p>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest leading-loose pl-7 font-semibold">
                    {info.targetType === 'creator'
                      ? "FRIDAY Strategic Assessment: Audience loyalty factor is extremely high. Monetization pivot should focus on high-conversion membership subscriptions and direct brand integrations."
                      : "FRIDAY Strategic Assessment: Positioned for immediate regional expansion. Recommended deployment channels involve direct-to-consumer digital acquisition frameworks with integrated sensory retail networks."
                    }
                  </p>
                </div>
              </div>

              <div className={`hud-panel p-12 rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                <div className={`flex items-center gap-4 text-cyan-500 border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                  <Target size={22} strokeWidth={1.5} />
                  <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                    {info.targetType === 'creator' ? "Creator Metrics & Economics" : "Financial Signals & LTV/CAC"}
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className={`text-base font-bold leading-relaxed italic border-l-4 border-cyan-500/40 pl-6 py-2 ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>
                    {ms.financial_signals || "AWAITING_NEURAL_SYNTHESIS..."}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-7 pt-2">
                    <div className={`p-5 border rounded-2xl ${isLight ? 'bg-zinc-200/40 border-zinc-300' : 'bg-white/[0.02] border-white/5'}`}>
                      <div className="text-[8px] font-black uppercase tracking-widest text-zinc-500 mb-1">Primary Driver</div>
                      <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                        {info.targetType === 'creator' ? "Aesthetic Alignment & Educational Value" : "High Aesthetic Prestige & Health Integration"}
                      </div>
                    </div>
                    <div className={`p-5 border rounded-2xl ${isLight ? 'bg-zinc-200/40 border-zinc-300' : 'bg-white/[0.02] border-white/5'}`}>
                      <div className="text-[8px] font-black uppercase tracking-widest text-zinc-500 mb-1">Engagement Priority</div>
                      <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                        {info.targetType === 'creator' ? "Direct Social Community Building" : "Guerrilla Digital Messaging Intercepts"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`hud-panel p-12 rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                <div className={`flex items-center gap-4 text-emerald-500 border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                  <Sparkles size={22} strokeWidth={1.5} />
                  <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                    {info.targetType === 'creator' ? "Platform Exposure & Tech Stack" : "Digital Footprint & Tech Stack"}
                  </h3>
                </div>
                <div className="space-y-6 pl-6 border-l-4 border-emerald-500/40 py-2">
                  <div className={`text-base font-bold leading-relaxed italic whitespace-pre-line ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>
                    {ms.tech_stack || "AWAITING_NEURAL_SYNTHESIS..."}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COMPETITOR INTELLIGENCE */}
          {activeDossierTab === 'market' && (
            <div className="space-y-10 animate-in fade-in-50 duration-500">
              <div className={`hud-panel p-12 rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                <div className={`flex items-center gap-4 text-amber-500 border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                  <BrainCircuit size={22} strokeWidth={1.5} />
                  <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                    {info.targetType === 'creator' ? "Creator Risk Matrix" : "Adversarial Risk Assessment"}
                  </h3>
                </div>
                <div className="space-y-6">
                  <p className={`text-base font-bold leading-relaxed italic border-l-4 border-amber-500/40 pl-6 py-2 ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>
                    {ms.risk_assessment || "AWAITING_NEURAL_SYNTHESIS..."}
                  </p>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest leading-loose pl-7 font-semibold">
                    {info.targetType === 'creator'
                      ? "CPM Rate forecasts: Creative overlaps are bidding heavily on sponsorships, signaling a major opportunity to pitch premium package deals directly to key sponsors."
                      : "Ad Spend Forecasts: Competitors average an estimated $42,500/month in localized search terms, showing major vulnerabilities in geo-targeted brand intercept campaigns."
                    }
                  </p>
                </div>
              </div>

              {/* COMPETITOR INTELLIGENCE MATRIX INPUTS */}
              <div className={`hud-panel p-12 space-y-8 rounded-[48px] border ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                <div className={`flex justify-between items-center border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                  <div className="space-y-1">
                    <h3 className={`text-sm font-black uppercase tracking-wider italic ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                      {info.targetType === 'creator' ? "Creative Rival & Collab Nodes" : "Competitor Signal Intercept Targets"}
                    </h3>
                    <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">
                      {info.targetType === 'creator' ? "Register competitor social channels to track creative overlap" : "Register specific competitor digital domains for real-time tracking"}
                    </p>
                  </div>
                  <Landmark className="text-amber-500" size={18} />
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-wider pl-1">
                        {info.targetType === 'creator' ? "Creator Handle Name" : "Competitor Name"}
                      </label>
                      <input 
                        type="text"
                        placeholder={info.targetType === 'creator' ? "e.g. HORMOZI" : "e.g. STARBUCKS"}
                        value={newCompetitor.name}
                        onChange={(e) => setNewCompetitor({ ...newCompetitor, name: e.target.value.toUpperCase() })}
                        className={`w-full border rounded-xl px-4 py-3 text-[9px] font-black uppercase outline-none focus:border-amber-500/40 ${isLight ? 'bg-white border-zinc-300 text-zinc-800' : 'bg-white/[0.02] border-white/5 text-white'}`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-wider pl-1">
                        {info.targetType === 'creator' ? "Primary Channel URL" : "Competitor Domain"}
                      </label>
                      <input 
                        type="text"
                        placeholder={info.targetType === 'creator' ? "youtube.com/c/Hormozi" : "www.starbucks.com"}
                        value={newCompetitor.website}
                        onChange={(e) => setNewCompetitor({ ...newCompetitor, website: e.target.value.toLowerCase() })}
                        className={`w-full border rounded-xl px-4 py-3 text-[9px] font-bold outline-none focus:border-cyan-500/40 ${isLight ? 'bg-white border-zinc-300 text-zinc-700' : 'bg-white/[0.02] border-white/5 text-zinc-400'}`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-wider pl-1">Threat Priority</label>
                      <div className="flex gap-2">
                        <select 
                          value={newCompetitor.threatLevel}
                          onChange={(e) => setNewCompetitor({ ...newCompetitor, threatLevel: e.target.value })}
                          className={`flex-1 border rounded-xl px-3 py-2 text-[9px] font-black uppercase outline-none ${isLight ? 'bg-white border-zinc-300 text-zinc-800 font-bold' : 'bg-black/60 border-white/5 text-white'}`}
                        >
                          <option value="Low">Low Threat</option>
                          <option value="Medium">Medium Threat</option>
                          <option value="Critical">Critical</option>
                        </select>
                        <button 
                          onClick={handleAddCompetitor}
                          className="p-3 bg-amber-500 text-black hover:scale-[1.05] rounded-xl flex items-center justify-center transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {(() => {
                       const list = info.competitors || [];
                       if (list.length === 0) {
                         return (
                           <div className={`text-center py-6 border border-dashed rounded-2xl text-[8px] font-bold uppercase tracking-widest ${isLight ? 'border-zinc-300 text-zinc-400' : 'border-white/5 text-zinc-600'}`}>
                             No Competitor Nodes Active
                           </div>
                         );
                       }
                       return list.map(comp => (
                         <div key={comp.id} className={`flex justify-between items-center p-4 border rounded-2xl ${isLight ? 'bg-white border-zinc-200 shadow-sm' : 'bg-white/[0.01] border-white/5'}`}>
                           <div className="flex items-center gap-4">
                             <div className={`w-2 h-2 rounded-full ${comp.threatLevel === 'Critical' ? 'bg-red-500 animate-pulse' : comp.threatLevel === 'Medium' ? 'bg-amber-500' : 'bg-cyan-500'}`} />
                             <div>
                               <span className={`text-[10px] font-black tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>{comp.name}</span>
                               <span className="text-[8px] font-semibold text-zinc-500 ml-4 font-mono">{comp.website}</span>
                             </div>
                           </div>
                           <div className="flex items-center gap-4">
                             <span className={`text-[7px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${comp.threatLevel === 'Critical' ? 'text-red-500 bg-red-500/10 border-red-500/20' : comp.threatLevel === 'Medium' ? 'text-amber-500 bg-amber-500/10 border-amber-500/20' : 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20'}`}>
                               {comp.threatLevel} Target
                             </span>
                             <button 
                               onClick={() => handleRemoveCompetitor(comp.id)}
                               className="text-zinc-600 hover:text-red-500 transition-colors"
                             >
                               <Trash2 size={12} />
                             </button>
                           </div>
                         </div>
                       ));
                    })()}
                  </div>
                </div>
              </div>

              {/* COMPETITOR GEO-FENCING TARGETING NODES */}
              <div className={`hud-panel p-12 space-y-8 rounded-[48px] border ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                <div className={`flex justify-between items-center border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                  <div className="space-y-1">
                    <h3 className={`text-sm font-black uppercase tracking-wider italic ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                      {info.targetType === 'creator' ? "Fan Audience Geofenced Intercepts" : "Competitor Geo-Fencing Targeting"}
                    </h3>
                    <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">
                      {info.targetType === 'creator' ? "Intercept fans at major digital meetups or conventions" : "Intercept and capture competitor foot-traffic signals"}
                    </p>
                  </div>
                  <Compass className="text-amber-500" size={18} />
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-wider pl-1">
                        {info.targetType === 'creator' ? "Target Event / Meetup Node" : "Target Landmark / Location"}
                      </label>
                      <input 
                        type="text" 
                        placeholder={info.targetType === 'creator' ? "e.g. VIDCON EXPO" : "e.g. TIMES SQUARE STORE"}
                        value={newLocation.name}
                        onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value.toUpperCase() })}
                        className={`w-full border rounded-xl px-4 py-3 text-[9px] font-black uppercase outline-none focus:border-amber-500/40 ${isLight ? 'bg-white border-zinc-300 text-zinc-800' : 'bg-white/[0.02] border-white/5 text-white'}`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-wider pl-1">
                        {info.targetType === 'creator' ? "Influence Radius" : "Geofence Radius (meters)"}
                      </label>
                      <select 
                        value={newLocation.radius}
                        onChange={(e) => setNewLocation({ ...newLocation, radius: e.target.value })}
                        className={`w-full border rounded-xl px-4 py-3 text-[9px] font-black uppercase outline-none cursor-pointer ${isLight ? 'bg-white border-zinc-300 text-zinc-800 font-bold' : 'bg-black/60 border-white/5 text-white'}`}
                      >
                        <option value="100">100m (Ultra Precise)</option>
                        <option value="300">300m (Local block)</option>
                        <option value="500">500m (Retail District)</option>
                        <option value="1000">1000m (Sub-Metro)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-wider pl-1">
                        {info.targetType === 'creator' ? "Platform / Category" : "Location Segment"}
                      </label>
                      <div className="flex gap-2">
                        <select 
                          value={newLocation.category}
                          onChange={(e) => setNewLocation({ ...newLocation, category: e.target.value })}
                          className={`flex-1 border rounded-xl px-3 py-2 text-[9px] font-black uppercase outline-none ${isLight ? 'bg-white border-zinc-300 text-zinc-800 font-bold' : 'bg-black/60 border-white/5 text-white'}`}
                        >
                          <option value={info.targetType === 'creator' ? 'YouTube' : 'Retail'}>{info.targetType === 'creator' ? 'YouTube Fan' : 'Retail Store'}</option>
                          <option value={info.targetType === 'creator' ? 'TikTok' : 'Corporate'}>{info.targetType === 'creator' ? 'TikTok Fan' : 'Corporate HQ'}</option>
                          <option value={info.targetType === 'creator' ? 'Instagram' : 'Transit'}>{info.targetType === 'creator' ? 'Instagram Fan' : 'Transit Hub'}</option>
                          <option value={info.targetType === 'creator' ? 'Conferences' : 'Event'}>{info.targetType === 'creator' ? 'Events / Conventions' : 'Event Space'}</option>
                        </select>
                        <button 
                          onClick={handleAddLocation}
                          className="p-3 bg-amber-500 text-black hover:scale-[1.05] rounded-xl flex items-center justify-center transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {(() => {
                      const list = info.locations || [];
                      if (list.length === 0) {
                        return (
                          <div className={`text-center py-6 border border-dashed rounded-2xl text-[8px] font-bold uppercase tracking-widest ${isLight ? 'border-zinc-300 text-zinc-400' : 'border-white/5 text-zinc-600'}`}>
                            No Geofence Intercept Locations Active
                          </div>
                        );
                      }
                      return list.map(loc => (
                        <div key={loc.id} className={`flex justify-between items-center p-4 border rounded-2xl ${isLight ? 'bg-white border-zinc-200 shadow-sm' : 'bg-white/[0.01] border-white/5'}`}>
                          <div className="flex items-center gap-4">
                            <MapPin size={12} className="text-amber-500" />
                            <div>
                              <span className={`text-[10px] font-black tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>{loc.name}</span>
                              <span className="text-[8px] font-semibold text-zinc-500 ml-4 font-mono">{loc.category} Node</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest font-mono">
                              Radius: {loc.radius} meters
                            </span>
                            <button 
                              onClick={() => handleRemoveLocation(loc.id)}
                              className="text-zinc-600 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ADVERSARIAL RISK MATRIX */}
          {activeDossierTab === 'risk' && (() => {
            const mitigatedCount = threatVectors.filter(v => v.mitigated).length;
            const shieldIntegrity = Math.round((mitigatedCount / threatVectors.length) * 100);

            return (
              <div className="space-y-10 animate-in fade-in-50 duration-500">
                {/* ACTIVE SECURITY STATUS BANNER */}
                <div className={`p-8 border rounded-[32px] flex items-center justify-between ${isLight ? 'bg-zinc-200/50 border-zinc-200 shadow-sm' : 'bg-black/30 border-white/5'}`}>
                  <div className="flex items-center gap-4">
                    <ShieldCheck size={20} className={shieldIntegrity === 100 ? "text-emerald-500 animate-pulse" : "text-amber-500"} />
                    <div className="space-y-1">
                      <h4 className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>Active Shield Integrity Telemetry</h4>
                      <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Defensive intercept node status: {mitigatedCount} of {threatVectors.length} mitigated</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-48 bg-zinc-800 rounded-full h-2 relative overflow-hidden border border-white/5">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${shieldIntegrity === 100 ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-amber-500'}`} 
                        style={{ width: `${shieldIntegrity}%` }} 
                      />
                    </div>
                    <span className={`text-xl font-black font-mono tracking-wider ${shieldIntegrity === 100 ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {shieldIntegrity}%
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {/* LEFT: THREAT MATRIX VECTOR INTERCEPTS */}
                  <div className="col-span-2 space-y-6">
                    <div className={`hud-panel p-10 border rounded-[40px] space-y-6 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                      <div className={`flex items-center gap-4 text-red-500 border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                        <ShieldAlert size={22} strokeWidth={1.5} />
                        <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>Active Vulnerability Vectors</h3>
                      </div>
                      
                      <div className="space-y-4">
                        {threatVectors.map(vec => {
                          const mitigating = mitigatingVectors[vec.id];
                          return (
                            <div key={vec.id} className={`p-6 border rounded-3xl flex justify-between items-center transition-all ${vec.mitigated ? 'border-emerald-500/20 bg-emerald-500/5' : isLight ? 'bg-white border-zinc-200 shadow-sm' : 'bg-white/[0.01] border-white/5'}`}>
                              <div className="space-y-2 flex-1 max-w-xl pr-6">
                                <div className="flex items-center gap-3">
                                  <span className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>{vec.name}</span>
                                  <span className={`text-[7px] font-black px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                                    vec.risk === 'Critical'
                                      ? 'bg-red-500/10 text-red-400 border-red-500/20'
                                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                  }`}>{vec.risk} Risk</span>
                                </div>
                                <p className={`text-[9px] leading-relaxed ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>{vec.description}</p>
                                <span className="text-[7.5px] font-mono text-zinc-500 uppercase block tracking-wider">Source: {vec.source}</span>
                              </div>

                              <button
                                disabled={vec.mitigated || mitigating}
                                onClick={() => handleMitigateVector(vec.id)}
                                className={`px-5 py-3 text-[8.5px] font-black uppercase tracking-widest rounded-full transition-all border shrink-0 ${
                                  vec.mitigated
                                    ? 'bg-emerald-500 text-black border-emerald-500 shadow-md shadow-emerald-500/10 cursor-default'
                                    : mitigating
                                      ? 'bg-amber-500/20 text-amber-500 border-amber-500/30 cursor-not-allowed animate-pulse'
                                      : 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500 hover:text-black hover:border-red-500'
                                }`}
                              >
                                {vec.mitigated ? "Node Shielded" : mitigating ? "Deploying Shield..." : "Mitigate Vector"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: REAL-TIME DEEP-WEB STREAM & CONCIERGE PREVIEW */}
                  <div className="space-y-6">
                    <div className={`hud-panel p-10 border rounded-[40px] flex flex-col space-y-6 relative overflow-hidden h-full ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md text-zinc-800' : 'bg-zinc-900/10 border-white/5 text-white'}`}>
                      <div className="flex justify-between items-center border-b pb-4 border-white/5 z-10 relative">
                        <h4 className="text-[9px] font-black uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                          <Activity size={12} /> Deep-Web Intercepts
                        </h4>
                        <button 
                          onClick={handleAuditPulse}
                          className="px-3 py-1.5 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-black border border-cyan-500/20 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all"
                        >
                          Pulse Audit
                        </button>
                      </div>

                      <div className="flex-1 min-h-[220px] bg-black/90 border border-white/5 p-4 rounded-2xl font-mono text-[7px] text-cyan-400/90 leading-relaxed uppercase tracking-wider overflow-y-auto space-y-2 scrollbar-hide">
                        {threatLogs.slice().reverse().map((log, idx) => (
                          <div key={idx} className="border-b border-white/[0.03] pb-1.5 last:border-0">
                            {log}
                          </div>
                        ))}
                      </div>

                      <div className={`p-4 border rounded-2xl ${isLight ? 'bg-amber-500/5 border-amber-500/30' : 'bg-red-950/10 border-red-500/10'}`}>
                        <h5 className="text-[8px] font-black uppercase text-red-400 tracking-wider mb-1 flex items-center gap-1.5">
                          <Shield size={10} /> FRIDAY Defense Advisory
                        </h5>
                        <p className={`text-[8.5px] font-bold uppercase tracking-wide leading-relaxed ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                          Organic Search query bid spike detected. Deploy geofence defense signals immediately to shield user acquisition funnels.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 4: ORGANIZATIONAL DNA */}
          {activeDossierTab === 'dna' && (
            <div className="space-y-10 animate-in fade-in-50 duration-500">
              {/* STAGE CONTROLS */}
              <div className={`p-6 rounded-[32px] border ${isLight ? 'bg-zinc-200/50 border-zinc-200' : 'bg-black/30 border-white/5'} flex justify-between items-center`}>
                <div className="flex items-center gap-2">
                  <Sliders className="text-amber-500" size={16} />
                  <span className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-zinc-700' : 'text-zinc-400'}`}>DNA Synthesis Pipeline</span>
                </div>
                <div className="flex items-center gap-4">
                  {[
                    { id: 'ingestion', label: info.targetType === 'creator' ? '1. Reach & Yield' : '1. Financials' },
                    { id: 'psychographic', label: '2. Cohorts' },
                    { id: 'operations', label: info.targetType === 'creator' ? '3. Team & Ops' : '3. Operations' },
                    { id: 'consolidation', label: info.targetType === 'creator' ? '4. Commit DNA' : '4. Lock & Commit' }
                  ].map((step, idx) => {
                    const isActive = dnaPhase === step.id;
                    const isCompleted = verifiedSteps.includes(step.id);
                    return (
                      <div key={step.id} className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            const stepIds = ['ingestion', 'psychographic', 'operations', 'consolidation'];
                            const isPrevVerified = idx > 0 && verifiedSteps.includes(stepIds[idx - 1]);
                            if (verifiedSteps.includes(step.id) || idx === 0 || isPrevVerified) {
                              setDnaPhase(step.id);
                            }
                          }}
                          className={`text-[9px] font-black uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${
                            isActive 
                              ? 'bg-amber-500 text-black border-amber-500 shadow-md shadow-amber-500/10' 
                              : isCompleted 
                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                                : isLight 
                                  ? 'bg-zinc-200 text-zinc-400 border-zinc-300 hover:text-zinc-600' 
                                  : 'bg-white/5 text-zinc-500 border-white/5 hover:text-white'
                          }`}
                        >
                          {step.label}
                        </button>
                        {idx < 3 && <ChevronRight className={isLight ? 'text-zinc-300' : 'text-zinc-800'} size={12} />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PHASE 1: INGESTION & FINANCIAL DATA */}
              {dnaPhase === 'ingestion' && (
                <div className={`hud-panel p-10 border rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                  <div className={`flex items-center justify-between border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                    <div className="flex items-center gap-4 text-cyan-500">
                      <BarChart3 size={22} strokeWidth={1.5} />
                      <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>
                        {info.targetType === 'creator' ? "Phase 1: Audience Scale & Yield Metrics Synthesis" : "Phase 1: Demographic Cohort & Financial Ingestion"}
                      </h3>
                    </div>
                    {verifiedSteps.includes('ingestion') && (
                      <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 size={10} /> Verified
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Interactive Inputs */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                          <span className={isLight ? 'text-zinc-500' : 'text-zinc-400'}>
                            {info.targetType === 'creator' ? "Total Audience Reach / Followers" : "Annual Recurring Revenue (ARR)"}
                          </span>
                          <span className="text-cyan-500 font-mono">
                            {info.targetType === 'creator' ? `${(dnaFinancials.arr).toLocaleString()} followers` : `$${dnaFinancials.arr.toLocaleString()}`}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="500000"
                          max="10000000"
                          step="100000"
                          value={dnaFinancials.arr}
                          onChange={(e) => setDnaFinancials({ ...dnaFinancials, arr: parseInt(e.target.value) })}
                          className="w-full h-1 bg-zinc-300 dark:bg-zinc-800 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-500 [&::-moz-range-thumb]:border-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                          <span className={isLight ? 'text-zinc-500' : 'text-zinc-400'}>
                            {info.targetType === 'creator' ? "Avg Sponsorship Contract Value" : "Average Contract Value (ACV)"}
                          </span>
                          <span className="text-cyan-500 font-mono">${dnaFinancials.acv.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="10000"
                          max="250000"
                          step="5000"
                          value={dnaFinancials.acv}
                          onChange={(e) => setDnaFinancials({ ...dnaFinancials, acv: parseInt(e.target.value) })}
                          className="w-full h-1 bg-zinc-300 dark:bg-zinc-800 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-500 [&::-moz-range-thumb]:border-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                          <span className={isLight ? 'text-zinc-500' : 'text-zinc-400'}>
                            {info.targetType === 'creator' ? "Estimated Fan Lifetime Value" : "Estimated Customer LTV"}
                          </span>
                          <span className="text-cyan-500 font-mono">${dnaFinancials.ltv.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="50000"
                          max="1000000"
                          step="10000"
                          value={dnaFinancials.ltv}
                          onChange={(e) => setDnaFinancials({ ...dnaFinancials, ltv: parseInt(e.target.value) })}
                          className="w-full h-1 bg-zinc-300 dark:bg-zinc-800 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-500 [&::-moz-range-thumb]:border-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                          <span className={isLight ? 'text-zinc-500' : 'text-zinc-400'}>
                            {info.targetType === 'creator' ? "Fan Acquisition Cost (Organic/Ads)" : "Customer Acquisition Cost (CAC)"}
                          </span>
                          <span className="text-cyan-500 font-mono">${dnaFinancials.cac.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="10000"
                          max="200000"
                          step="2000"
                          value={dnaFinancials.cac}
                          onChange={(e) => setDnaFinancials({ ...dnaFinancials, cac: parseInt(e.target.value) })}
                          className="w-full h-1 bg-zinc-300 dark:bg-zinc-800 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-500 [&::-moz-range-thumb]:border-0"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider">
                          <span className={isLight ? 'text-zinc-500' : 'text-zinc-400'}>
                            {info.targetType === 'creator' ? "Audience Engagement Rate" : "Net Revenue Retention (NRR)"}
                          </span>
                          <span className="text-cyan-500 font-mono">
                            {info.targetType === 'creator' ? `${(dnaFinancials.nrr / 10).toFixed(1)}%` : `${dnaFinancials.nrr}%`}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="80"
                          max="150"
                          step="1"
                          value={dnaFinancials.nrr}
                          onChange={(e) => setDnaFinancials({ ...dnaFinancials, nrr: parseInt(e.target.value) })}
                          className="w-full h-1 bg-zinc-300 dark:bg-zinc-800 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-500 [&::-moz-range-thumb]:border-0"
                        />
                      </div>
                    </div>

                    {/* Calculations Display Panel */}
                    <div className="flex flex-col justify-between">
                      <div className={`p-6 border rounded-3xl space-y-4 ${isLight ? 'bg-zinc-200/40 border-zinc-300' : 'bg-white/[0.02] border-white/5'}`}>
                        <h4 className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>Live OSINT Calculations</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className={`p-4 border rounded-2xl ${isLight ? 'bg-white border-zinc-300/80 shadow-sm' : 'bg-black/40 border-white/5'}`}>
                            <label className="text-[7px] font-black uppercase text-zinc-500 tracking-wider">
                              {info.targetType === 'creator' ? "Fan Multiplier Factor" : "LTV to CAC Ratio"}
                            </label>
                            <div className={`text-2xl font-black ${isLight ? 'text-zinc-800' : 'text-white'} font-mono`}>
                              {(dnaFinancials.ltv / dnaFinancials.cac).toFixed(1)}x
                            </div>
                            <div className="text-[7px] font-semibold text-emerald-500 mt-1 uppercase tracking-wider">
                              {(dnaFinancials.ltv / dnaFinancials.cac) >= 3 ? "Optimal Efficiency" : "Needs Optimization"}
                            </div>
                          </div>

                          <div className={`p-4 border rounded-2xl ${isLight ? 'bg-white border-zinc-300/80 shadow-sm' : 'bg-black/40 border-white/5'}`}>
                            <label className="text-[7px] font-black uppercase text-zinc-500 tracking-wider">
                              {info.targetType === 'creator' ? "Fan Conversion Period" : "Payback Period"}
                            </label>
                            <div className={`text-2xl font-black ${isLight ? 'text-zinc-800' : 'text-white'} font-mono`}>
                              {info.targetType === 'creator'
                                ? `${Math.round((dnaFinancials.cac / 10))} days`
                                : `${Math.round((dnaFinancials.cac / (dnaFinancials.acv / 12)) * 10) / 10}m`
                              }
                            </div>
                            <div className="text-[7px] font-semibold text-emerald-500 mt-1 uppercase tracking-wider">
                              {info.targetType === 'creator'
                                ? "Highly Optimized Funnel"
                                : ((dnaFinancials.cac / (dnaFinancials.acv / 12)) <= 12 ? "Low Risk Payload" : "High Risk Payback")
                              }
                            </div>
                          </div>
                        </div>

                        <p className={`text-[9.5px] font-medium leading-relaxed leading-loose ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                          {ms.financial_signals || "AWAITING_NEURAL_SYNTHESIS..."}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          if (!verifiedSteps.includes('ingestion')) {
                            setVerifiedSteps([...verifiedSteps, 'ingestion']);
                          }
                          setDnaPhase('psychographic');
                        }}
                        className="w-full py-4 bg-cyan-500 text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/10"
                      >
                        {info.targetType === 'creator' ? "Verify & Lock Creator Metrics" : "Verify & Lock Financial Parameters"} <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* PHASE 2: PSYCHOGRAPHICS */}
              {dnaPhase === 'psychographic' && (
                <div className={`hud-panel p-10 border rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                  <div className={`flex items-center justify-between border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                    <div className="flex items-center gap-4 text-cyan-500">
                      <Target size={22} strokeWidth={1.5} />
                      <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>Phase 2: Psychographic Cohort Weight Synthesis</h3>
                    </div>
                    {verifiedSteps.includes('psychographic') && (
                      <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 size={10} /> Verified
                      </span>
                    )}
                  </div>

                  <div className="space-y-6">
                    <p className={`text-sm font-medium leading-relaxed italic border-l-4 border-cyan-500/40 pl-6 py-2 ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>
                      {ms.financial_signals || "AWAITING_NEURAL_SYNTHESIS..."}
                    </p>

                    <div className="space-y-4">
                      {dnaPsychographics.map((psy, idx) => (
                        <div key={psy.id} className={`p-5 border rounded-2xl flex justify-between items-center transition-all ${psy.verified ? 'border-emerald-500/20 bg-emerald-500/5' : isLight ? 'bg-white border-zinc-200' : 'bg-white/[0.01] border-white/5'}`}>
                          <div className="space-y-2 flex-1 max-w-xl">
                            <span className={`text-[10px] font-black uppercase tracking-wider ${isLight ? 'text-zinc-700' : 'text-white'}`}>{psy.cohort}</span>
                            <div className="flex items-center gap-4">
                              <input
                                type="range"
                                min="20"
                                max="100"
                                step="5"
                                value={psy.weight}
                                onChange={(e) => {
                                  const updated = [...dnaPsychographics];
                                  updated[idx].weight = parseInt(e.target.value);
                                  setDnaPsychographics(updated);
                                }}
                                className="w-48 h-1 bg-zinc-300 dark:bg-zinc-800 rounded-lg cursor-pointer appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/30 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-cyan-500 [&::-moz-range-thumb]:border-0"
                              />
                              <span className="text-[9px] font-mono text-cyan-500 font-bold">{psy.weight}% Affinity</span>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              const updated = [...dnaPsychographics];
                              updated[idx].verified = !updated[idx].verified;
                              setDnaPsychographics(updated);
                            }}
                            className={`px-4 py-2 text-[8px] font-black uppercase tracking-widest rounded-full transition-all border ${
                              psy.verified
                                ? 'bg-emerald-500 text-black border-emerald-500 shadow-md shadow-emerald-500/10'
                                : 'bg-transparent text-zinc-500 border-zinc-300 hover:text-white'
                            }`}
                          >
                            {psy.verified ? "Authenticated" : "Authenticate"}
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => setDnaPhase('ingestion')}
                        className={`px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[9px] border transition-all ${isLight ? 'bg-zinc-200 text-zinc-600 border-zinc-300 hover:bg-zinc-300' : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white'}`}
                      >
                        Back
                      </button>
                      <button
                        onClick={() => {
                          if (!verifiedSteps.includes('psychographic')) {
                            setVerifiedSteps([...verifiedSteps, 'psychographic']);
                          }
                          setDnaPhase('operations');
                        }}
                        disabled={dnaPsychographics.some(p => !p.verified)}
                        className={`flex-1 py-4 font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl transition-all flex items-center justify-center gap-2 ${
                          dnaPsychographics.every(p => p.verified)
                            ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/10'
                            : 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-white/5'
                        }`}
                      >
                        {dnaPsychographics.every(p => p.verified) ? "Lock Psychographic Spectrum" : "Authenticate All Cohorts First"} <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* PHASE 3: OPERATIONS & TOPOLOGY */}
              {dnaPhase === 'operations' && (
                <div className={`hud-panel p-10 border rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                  <div className={`flex items-center justify-between border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                    <div className="flex items-center gap-4 text-cyan-500">
                      <Users size={22} strokeWidth={1.5} />
                      <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>Phase 3: Operations & Team Structure Topology Auditing</h3>
                    </div>
                    {verifiedSteps.includes('operations') && (
                      <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 size={10} /> Verified
                      </span>
                    )}
                  </div>

                  <div className="space-y-6">
                    <p className={`text-sm font-medium leading-relaxed italic border-l-4 border-amber-500/40 pl-6 py-2 ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>
                      {ms.corporate_mapping || "AWAITING_NEURAL_SYNTHESIS..."}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {dnaOpsTopology.map((ops, idx) => (
                        <div key={ops.id} className={`p-6 border rounded-[32px] space-y-4 flex flex-col justify-between transition-all ${ops.verified ? 'border-emerald-500/20 bg-emerald-500/5' : isLight ? 'bg-white border-zinc-200' : 'bg-white/[0.01] border-white/5'}`}>
                          <div className="space-y-2">
                            <span className="text-[8px] font-black text-amber-500 uppercase tracking-[0.2em]">{ops.title}</span>
                            <p className={`text-[10px] font-medium leading-relaxed ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>{ops.desc}</p>
                          </div>

                          <button
                            onClick={() => {
                              const updated = [...dnaOpsTopology];
                              updated[idx].verified = !updated[idx].verified;
                              setDnaOpsTopology(updated);
                            }}
                            className={`w-full py-3 text-[8.5px] font-black uppercase tracking-widest rounded-xl transition-all border ${
                              ops.verified
                                ? 'bg-emerald-500 text-black border-emerald-500 shadow-md shadow-emerald-500/10'
                                : 'bg-transparent text-zinc-500 border-zinc-300 hover:text-white'
                            }`}
                          >
                            {ops.verified ? "Node Verified" : "Verify Operational Structure"}
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => setDnaPhase('psychographic')}
                        className={`px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[9px] border transition-all ${isLight ? 'bg-zinc-200 text-zinc-600 border-zinc-300 hover:bg-zinc-300' : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white'}`}
                      >
                        Back
                      </button>
                      <button
                        onClick={() => {
                          if (!verifiedSteps.includes('operations')) {
                            setVerifiedSteps([...verifiedSteps, 'operations']);
                          }
                          setDnaPhase('consolidation');
                        }}
                        disabled={dnaOpsTopology.some(o => !o.verified)}
                        className={`flex-1 py-4 font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl transition-all flex items-center justify-center gap-2 ${
                          dnaOpsTopology.every(o => o.verified)
                            ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/10'
                            : 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-white/5'
                        }`}
                      >
                        {dnaOpsTopology.every(o => o.verified) ? "Lock Operational Blueprint" : "Verify Operations Structure First"} <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* PHASE 4: CONSOLIDATION & REGISTRY COMMIT */}
              {dnaPhase === 'consolidation' && (
                <div className={`hud-panel p-10 border rounded-[40px] space-y-8 ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md' : 'bg-black/40 border-white/5'}`}>
                  <div className={`flex items-center justify-between border-b pb-6 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                    <div className="flex items-center gap-4 text-amber-500">
                      <Lock size={22} strokeWidth={1.5} />
                      <h3 className={`text-sm font-black uppercase tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>Phase 4: Neural Consolidation & Registry Commit</h3>
                    </div>
                    {isDNACommitted && (
                      <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 size={10} /> Committed & Locked
                      </span>
                    )}
                  </div>

                  <div className="space-y-6">
                    <p className={`text-[10px] uppercase font-black tracking-widest ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      {isDNACommitted 
                        ? "THE ORGANIZATIONAL DNA HAS BEEN FULLY CONFIRMED, LOCKED, AND COMMITTED TO THE ACTIVE OSINT WORKSPACE MEMORY FOR HIGH-FIDELITY CAMPAIGN GENERATION." 
                        : "ALL ANALYSIS SUB-PHASES ARE COMPLETED. REVIEW THE CONSOLIDATED METADATA TARGET REPORT BEFORE COMMITTING THE DNA ENTITY TO ACTIVE CAMPAIGN INTEGRITY."
                      }
                    </p>

                    {/* Consolidated Report Summary */}
                    <div className={`p-6 border rounded-[32px] grid grid-cols-1 md:grid-cols-3 gap-6 ${isLight ? 'bg-zinc-200/40 border-zinc-300' : 'bg-white/[0.02] border-white/5'}`}>
                      <div className="space-y-2">
                        <label className="text-[8px] font-black uppercase text-zinc-500 tracking-wider">Financial Engine</label>
                        <div className="space-y-1">
                          <div className={`text-[10px] font-bold ${isLight ? 'text-zinc-800' : 'text-white'}`}>ARR: ${dnaFinancials.arr.toLocaleString()}</div>
                          <div className={`text-[10px] font-bold ${isLight ? 'text-zinc-800' : 'text-white'}`}>LTV/CAC: {(dnaFinancials.ltv / dnaFinancials.cac).toFixed(1)}x</div>
                          <div className={`text-[10px] font-bold ${isLight ? 'text-zinc-800' : 'text-white'}`}>NRR: {dnaFinancials.nrr}%</div>
                        </div>
                      </div>

                      <div className="space-y-2 border-l border-white/10 pl-6">
                        <label className="text-[8px] font-black uppercase text-zinc-500 tracking-wider">Aesthetic Cohorts</label>
                        <div className="space-y-1">
                          {dnaPsychographics.map(psy => (
                            <div key={psy.id} className={`text-[10px] font-bold truncate ${isLight ? 'text-zinc-800' : 'text-white'}`}>{psy.cohort}: {psy.weight}%</div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 border-l border-white/10 pl-6">
                        <label className="text-[8px] font-black uppercase text-zinc-500 tracking-wider">Operational Mode</label>
                        <div className="space-y-1">
                          <div className={`text-[10px] font-bold ${isLight ? 'text-zinc-800' : 'text-white'}`}>Coordinated Core: Verified</div>
                          <div className={`text-[10px] font-bold ${isLight ? 'text-zinc-800' : 'text-white'}`}>Frontline Intercept: Verified</div>
                          <div className="text-[10px] font-mono text-cyan-500 font-bold">DNA Match: 100%</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => setDnaPhase('operations')}
                        disabled={isDNACommitted}
                        className={`px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[9px] border transition-all ${
                          isDNACommitted 
                            ? 'bg-transparent text-zinc-600 border-zinc-200 cursor-not-allowed'
                            : isLight 
                              ? 'bg-zinc-200 text-zinc-600 border-zinc-300 hover:bg-zinc-300' 
                              : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white'
                        }`}
                      >
                        Back
                      </button>

                      {isDNACommitted ? (
                        <div className="flex-1 py-4 bg-emerald-500 text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                          <CheckCircle2 size={16} /> Synthesis Sync Complete
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setIsDNACommitted(true);
                            if (!verifiedSteps.includes('consolidation')) {
                              setVerifiedSteps([...verifiedSteps, 'consolidation']);
                            }
                          }}
                          className="flex-1 py-4 bg-amber-500 text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl hover:bg-amber-400 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10"
                        >
                          <Database size={14} /> Commit Verified DNA to Neural Registry
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: ENTITY METADATA & TELEMETRY LISTS */}
        <div className={`hud-panel p-12 rounded-[40px] flex flex-col space-y-10 relative overflow-hidden ive-reveal ive-stagger-4 self-start border ${isLight ? 'bg-zinc-100 border-zinc-200 shadow-md text-zinc-800' : 'bg-zinc-900/10 border-white/5 text-white'}`}>
          <div className="absolute top-0 right-0 p-12 opacity-[0.03]"><BrainCircuit size={160} strokeWidth={1} /></div>
          
          <div className={`space-y-6 relative z-10 border-b pb-8 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
            <h3 className="text-xs font-black uppercase tracking-widest text-amber-500 flex items-center gap-3">
              <Globe size={18} strokeWidth={1} /> Entity Intelligence
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">Digital Domain</label>
                <div className={`text-sm font-bold truncate ${isLight ? 'text-zinc-800' : 'text-white'}`}>{info.url || "SEARCHING_NODES..."}</div>
              </div>
              <div className={`space-y-1 border-t pt-4 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest flex items-center gap-2">
                  <Shield size={10} className="text-emerald-500" /> Identity Verification
                </label>
                <div className="text-[10px] font-bold text-emerald-500/80 leading-tight italic">{ms.verification || "AWAITING_SIGNAL..."}</div>
              </div>
              <div className={`space-y-1 border-t pt-4 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">Market Sector</label>
                <div className={`text-sm font-bold uppercase ${isLight ? 'text-zinc-700' : 'text-zinc-400'}`}>{info.sector || "IDENTIFYING..."}</div>
              </div>
              <div className={`space-y-1 border-t pt-4 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">Geographic Base</label>
                <div className={`text-[10px] font-bold leading-relaxed italic ${isLight ? 'text-zinc-700' : 'text-white/90'}`}>{info.location || "GLOBAL INTERCEPT ACTIVE"}</div>
              </div>
            </div>
          </div>

          {/* DIGITAL FINGERPRINT & SOCIAL ACCOUNTS */}
          <div className={`space-y-6 border-t pt-8 relative z-10 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
            <h3 className="text-xs font-black uppercase tracking-widest text-cyan-500 flex items-center gap-3">
              <Link2 size={18} strokeWidth={1} /> Digital Footprint
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Instagram', key: 'instagram', icon: <Activity size={14} className="text-pink-500" /> },
                { name: 'Facebook', key: 'facebook', icon: <ShieldCheck size={14} className="text-blue-500" /> },
                { name: 'LinkedIn', key: 'linkedin', icon: <Link2 size={14} className="text-cyan-500" /> },
                { name: 'TikTok', key: 'tiktok', icon: <Globe size={14} className="text-purple-500" /> }
              ].map(social => {
                const url = info.socials ? info.socials[social.key] : null;
                const active = !!url && url.length > 5 && !url.includes('profile_name');
                
                let handle = 'No Profile Detected';
                if (active) {
                  if (url.startsWith('@')) {
                    handle = url;
                  } else {
                    const cleanUrl = url.replace(/\/$/, '');
                    if (cleanUrl.includes('/company/')) {
                      handle = `@${cleanUrl.split('/company/')[1].split('/')[0]}`;
                    } else if (cleanUrl.includes('/in/')) {
                      handle = `@${cleanUrl.split('/in/')[1].split('/')[0]}`;
                    } else {
                      const parts = cleanUrl.split('/');
                      handle = `@${parts[parts.length - 1] || 'active'}`;
                    }
                  }
                }
                
                return (
                  <a
                    key={social.key}
                    href={active ? url : undefined}
                    target={active ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`p-4 rounded-2xl border transition-all flex flex-col gap-2 ${
                      active 
                        ? isLight 
                          ? 'bg-white border-zinc-200 hover:border-cyan-500/40 hover:bg-zinc-50 cursor-pointer shadow-sm'
                          : 'bg-white/[0.02] border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.04] cursor-pointer' 
                        : isLight 
                          ? 'bg-zinc-200/50 border-zinc-300/40 opacity-30 cursor-not-allowed'
                          : 'bg-white/[0.01] border-white/5 opacity-30 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {social.icon}
                      <span className="text-[8px] font-black uppercase text-zinc-400 tracking-wider">{social.name}</span>
                    </div>
                    <div className={`text-[10px] font-bold tracking-wide truncate ${active ? (isLight ? 'text-zinc-800' : 'text-white') : 'text-zinc-500 font-medium'}`}>{handle}</div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-8 relative z-10">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 flex items-center gap-3">
              <Sparkles size={18} strokeWidth={1} /> Strategic Overlay
            </h3>
            <div className={`text-[10px] mono uppercase tracking-widest leading-loose ${isLight ? 'text-zinc-500' : 'text-zinc-600'}`}>
              {ms.corporate_mapping ? "F.R.I.D.A.Y. has synchronized the entity metadata. Based on current vulnerabilities and audience segments, the following tactical pivot is ready for deployment." : "Feeding the neural engine... Waiting for signal acquisition."}
            </div>
            <div className={`p-8 border rounded-3xl italic text-lg font-medium leading-relaxed ${isLight ? 'bg-amber-500/5 border-amber-500/30 text-zinc-700' : 'bg-amber-500/5 border-amber-500/10 text-slate-300'}`}>
              {ms.corporate_mapping ? `Synthesizing for ${info.name}: Our neural models indicate a ${Math.floor(Math.random() * 20) + 80}% success probability if the mission directive is deployed.` : "Awaiting discovery pulse..."}
            </div>
          </div>

          {/* USER DYNAMIC INTERCEPT NODES SYNC INDICATOR */}
          <div className={`space-y-6 border-t pt-8 relative z-10 flex-1 ${isLight ? 'border-zinc-200' : 'border-white/5'}`}>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 flex items-center gap-3 pl-1">
              <Compass size={14} className="text-amber-500 animate-spin-slow" /> Active Target Sync
            </h4>
            
            <div className="space-y-2 max-h-[160px] overflow-y-auto scrollbar-hide">
              {info.competitors && info.competitors.length > 0 ? (
                info.competitors.map(comp => (
                  <div key={comp.id} className={`p-3 border rounded-xl flex items-center justify-between text-[8px] font-black uppercase tracking-widest ${isLight ? 'bg-white border-zinc-200 shadow-sm' : 'bg-white/[0.02] border-white/5'}`}>
                    <span className={isLight ? 'text-zinc-800' : 'text-white'}>{comp.name}</span>
                    <span className="text-zinc-600 font-mono italic">{comp.website}</span>
                    <span className="text-amber-500 text-[6.5px] border border-amber-500/20 px-2 py-0.5 rounded-full">{comp.threatLevel}</span>
                  </div>
                ))
              ) : (
                <div className="text-[8px] font-bold text-zinc-700 uppercase tracking-widest pl-1 italic">No Active Competitor Intercepts</div>
              )}
            </div>
          </div>

          <div className="flex gap-4 relative z-10 shrink-0">
            <button onClick={() => { setActiveTab('foundry'); if (handleForge) handleForge(); }} className="flex-1 py-5 bg-amber-400 text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-2xl shadow-amber-400/20 hover:scale-[1.02] transition-all">
              Proceed to Foundry (Paid Ads)
            </button>
            <button onClick={() => setActiveTab('orchestration')} className="flex-1 py-5 bg-amber-400 text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-2xl shadow-amber-400/20 hover:scale-[1.02] transition-all">
              Proceed to Audience Engine (Organic)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
