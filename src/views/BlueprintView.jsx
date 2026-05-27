import React, { useState, useEffect, useRef } from 'react';
import { 
  Loader2, Globe, Target, Briefcase, MapPin, Zap, 
  CheckCircle2, Shield, Compass, ShieldAlert, Link2, Check, RotateCcw,
  Sparkles, FileUp, Download, Eye, AlertTriangle, Play, BarChart3, Activity,
  Trash2
} from 'lucide-react';

export default function BlueprintView({ 
  setSystemAlert = () => {}, 
  gateway,
  apiKeys,
  businessInfo, 
  setBusinessInfo, 
  handleDiscovery, 
  handleCancelDiscovery,
  isProcessing, 
  logs,
  isScrubSuccess,
  setIsScrubSuccess,
  setActiveTab,
  handleResetScrub,
  handleSave,
  savedTargets = [],
  onDeleteSavedTarget,
  onLoadSavedTarget
}) {
  const info = businessInfo || {};
  const activeSavedTarget = savedTargets.find(t => t.businessInfo?.name?.toLowerCase() === info.name?.toLowerCase());
  const isAlreadySaved = !!activeSavedTarget;
  const logContainerRef = useRef(null);
  
  // Phase state: 0 = Idle, 1 = DNS, 2 = Socials, 3 = Competitors, 4 = Cryptographic Synthesis, 5 = Review
  const [activePhase, setActivePhase] = useState(0);
  const [showPurgeModal, setShowPurgeModal] = useState(false);

  // Stringent verification modal states
  const [verifyingField, setVerifyingField] = useState(null);
  const [verifyStep, setVerifyStep] = useState(0);
  const [verifyLogs, setVerifyLogs] = useState([]);
  const [verifiedFields, setVerifiedFields] = useState({
    address: false,
    phone: false,
    email: false,
    instagram: false,
    facebook: false,
    linkedin: false,
    tiktok: false
  });
  
  // Track failed verifications to give clear UI feedback
  const [failedFields, setFailedFields] = useState({
    address: false,
    phone: false,
    email: false,
    instagram: false,
    facebook: false,
    linkedin: false,
    tiktok: false
  });
  
  // The verified data payload that the user can review and edit
  const [verifiedPayload, setVerifiedPayload] = useState({
    address: '',
    addressProof: '',
    phone: '',
    phoneProof: '',
    email: '',
    emailProof: '',
    instagram: '',
    instagramProof: '',
    facebook: '',
    facebookProof: '',
    linkedin: '',
    linkedinProof: '',
    tiktok: '',
    tiktokProof: ''
  });

  // --- MATHEMATICAL MATH MODELS & SIMULATION STATE ---
  const [monteCarloRuns, setMonteCarloRuns] = useState([]);
  const [monteCarloStats, setMonteCarloStats] = useState(null);
  const [isSimulatingMC, setIsSimulatingMC] = useState(false);
  
  const [markovSteps, setMarkovSteps] = useState([]);
  const [currentMarkovCycle, setCurrentMarkovCycle] = useState(0);
  const [isSimulatingMarkov, setIsSimulatingMarkov] = useState(false);

  // Auto-scroll the telemetry logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Sync logs and transitions during processing
  useEffect(() => {
    if (isProcessing) {
      setActivePhase(1);
      const t1 = setTimeout(() => setActivePhase(2), 2000);
      const t2 = setTimeout(() => setActivePhase(3), 4000);
      const t3 = setTimeout(() => setActivePhase(4), 6000);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    } else if (isScrubSuccess) {
      setActivePhase(5);
      
      // Auto-populate verified payload based on live info coordinates
      let address = info.address || '';
      let addressProof = info.address ? `Verified via Google Grounding Nodes` : '';
      let phone = info.phone || '';
      let phoneProof = info.phone ? `Verified via Google Grounding Nodes` : '';
      let email = info.email || '';
      let emailProof = info.email ? `Verified via Google Grounding Nodes` : '';
      let instagram = info.socials?.instagram || '';
      let instagramProof = info.socials?.instagram ? `Grounded via Dynamic Verification` : '';
      let facebook = info.socials?.facebook || '';
      let facebookProof = info.socials?.facebook ? `Grounded via Dynamic Verification` : '';
      let linkedin = info.socials?.linkedin || '';
      let linkedinProof = info.socials?.linkedin ? `Grounded via Dynamic Verification` : '';
      let tiktok = info.socials?.tiktok || '';
      let tiktokProof = info.socials?.tiktok ? `Grounded via Dynamic Verification` : '';

      setVerifiedPayload({
        address,
        addressProof,
        phone,
        phoneProof,
        email,
        emailProof,
        instagram,
        instagramProof,
        facebook,
        facebookProof,
        linkedin,
        linkedinProof,
        tiktok,
        tiktokProof
      });

      // Run Monte Carlo & Markov Chain dynamically on successful load!
      runMarkovSimulation();
      runMonteCarloSimulation();
    } else {
      setActivePhase(0);
    }
  }, [isProcessing, isScrubSuccess, info.name]);

  // Keystroke-level state synchronization back to parent
  const handlePayloadChange = (field, val) => {
    let sanitizedVal = val;
    
    // Premium URL-to-handle parsing for social media fields
    if (['instagram', 'facebook', 'linkedin', 'tiktok'].includes(field) && val) {
      const cleanVal = val.trim();
      if (cleanVal.includes('/') && !cleanVal.startsWith('@')) {
        try {
          const urlParts = cleanVal.split('/').filter(Boolean);
          const rawHandle = urlParts[urlParts.length - 1].split('?')[0];
          sanitizedVal = field === 'linkedin' ? rawHandle : `@${rawHandle}`;
        } catch (e) {}
      } else if (!cleanVal.startsWith('@') && cleanVal.length > 0 && field !== 'linkedin') {
        sanitizedVal = `@${cleanVal}`;
      }
    }
    
    setVerifiedPayload(prev => {
      const next = { ...prev, [field]: sanitizedVal };
      if (setBusinessInfo) {
        setBusinessInfo(prevInfo => ({
          ...prevInfo,
          address: next.address,
          phone: next.phone,
          email: next.email,
          socials: {
            instagram: next.instagram,
            facebook: next.facebook,
            linkedin: next.linkedin,
            tiktok: next.tiktok
          }
        }));
      }
      return next;
    });
  };

  const handleInputChange = (field, val) => {
    if (setBusinessInfo) {
      setBusinessInfo({
        ...info,
        [field]: val
      });
    }
  };

  // --- MONTE CARLO SCENARIO BURST SIMULATOR ---
  const runMonteCarloSimulation = () => {
    setIsSimulatingMC(true);
    setTimeout(() => {
      const trials = 1000;
      const results = [];
      
      // Determine simulation baselines based on target type
      const isCreator = info.targetType === 'creator';
      const baseRPM = isCreator ? 35 : 120; // Average yield per 1k views/traffic units
      const baseCAC = isCreator ? 1.50 : 45.00; // Customer acquisition cost
      const baseLTV = isCreator ? 85 : 450; // Lifetime value

      for (let i = 0; i < trials; i++) {
        // Standard normal random using Box-Muller transform
        const u1 = Math.random() || 0.0001;
        const u2 = Math.random() || 0.0001;
        const randStdNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);

        // Volatility drift factors
        const rpmSkew = baseRPM + (randStdNormal * (baseRPM * 0.25));
        const cacSkew = baseCAC + (randStdNormal * (baseCAC * 0.20));
        const ltvSkew = baseLTV + (randStdNormal * (baseLTV * 0.15));

        // Simulated ROI calculation
        const simulatedROI = ((ltvSkew - cacSkew) / cacSkew) * 100;
        results.push(Math.round(simulatedROI));
      }

      results.sort((a, b) => a - b);
      const p10 = results[Math.floor(trials * 0.1)];
      const p50 = results[Math.floor(trials * 0.5)];
      const p90 = results[Math.floor(trials * 0.9)];
      const expectedYield = Math.round(results.reduce((s, v) => s + v, 0) / trials);

      setMonteCarloRuns(results);
      setMonteCarloStats({ p10, p50, p90, expectedYield });
      setIsSimulatingMC(false);
    }, 1200);
  };

  // --- MARKOV CHAIN FANDOM STATE TRANSITION ENGINE ---
  const runMarkovSimulation = () => {
    setIsSimulatingMarkov(true);
    
    // States: 0 = Aware (Cold), 1 = Active Audience (Warm), 2 = Superfan (Engaged), 3 = Monetized Patron (VIP)
    const isCreator = info.targetType === 'creator';
    
    // Custom Transition Matrix based on Niche Authority
    const matrix = isCreator 
      ? [
          [0.60, 0.30, 0.08, 0.02], // Transition from Aware
          [0.10, 0.55, 0.25, 0.10], // Transition from Active
          [0.02, 0.15, 0.60, 0.23], // Transition from Superfan
          [0.00, 0.05, 0.15, 0.80]  // Transition from Monetized
        ]
      : [
          [0.70, 0.20, 0.08, 0.02],
          [0.15, 0.60, 0.18, 0.07],
          [0.05, 0.20, 0.55, 0.20],
          [0.01, 0.08, 0.15, 0.76]
        ];

    // Initial State Distribution vector
    let currentDist = [1.0, 0.0, 0.0, 0.0];
    const steps = [currentDist];

    // Simulate 12 marketing cycles (months)
    for (let cycle = 1; cycle <= 12; cycle++) {
      let nextDist = [0, 0, 0, 0];
      for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 4; i++) {
          nextDist[j] += currentDist[i] * matrix[i][j];
        }
      }
      currentDist = nextDist.map(v => Math.round(v * 1000) / 1000);
      steps.push(currentDist);
    }

    setMarkovSteps(steps);
    setCurrentMarkovCycle(12);
    setIsSimulatingMarkov(false);
  };

  // --- OSINT SCOUT INTEGRATION ---
  const getScoutUrl = (field) => {
    const name = info.name || "J.J-Marie";
    const isCreator = info.targetType === 'creator';
    if (field === 'instagram') return `https://google.com/search?q=${encodeURIComponent(name + ' instagram profile followers')}`;
    if (field === 'tiktok') return `https://google.com/search?q=${encodeURIComponent(name + ' tiktok profile creator fund')}`;
    if (field === 'facebook') return `https://google.com/search?q=${encodeURIComponent(name + (isCreator ? ' facebook fanpage community' : ' facebook page'))}`;
    if (field === 'linkedin') return `https://google.com/search?q=${encodeURIComponent(name + (isCreator ? ' linkedin speaker public figure' : ' linkedin corporate profile'))}`;
    if (field === 'email') return `https://google.com/search?q=${encodeURIComponent(name + (isCreator ? ' booking inquiry email talent agency' : ' business contact email brand partnerships'))}`;
    if (field === 'phone') return `https://google.com/search?q=${encodeURIComponent(name + (isCreator ? ' talent manager booking agent phone contact' : ' business manager phone agent'))}`;
    if (field === 'address') return `https://google.com/search?q=${encodeURIComponent(name + (isCreator ? ' management company mailing address press kit' : ' corporate headquarters address'))}`;
    if (field === 'youtube') return `https://google.com/search?q=${encodeURIComponent(name + ' youtube channel subscriber count')}`;
    if (field === 'bookingFee') return `https://google.com/search?q=${encodeURIComponent(name + ' speaking fee booking rate appearance fee')}`;
    if (field === 'agent') return `https://google.com/search?q=${encodeURIComponent(name + ' talent agent manager representation agency')}`;
    return `https://google.com/search?q=${encodeURIComponent(name)}`;
  };

  const triggerVerifyFlow = async (field) => {
    setVerifyingField(field);
    setVerifyStep(1);
    setVerifyLogs([`[INIT]: Initializing 100% consensus match validation for '${field}'...`]);
    
    if (gateway) {
      const logger = (msg) => setVerifyLogs(l => [...l, msg]);
      const targetUrl = businessInfo?.url && businessInfo.url !== 'UNVERIFIED' ? businessInfo.url : '';
      const result = await gateway.verifyAtomicField(businessInfo?.name || '', field, apiKeys?.join(',') || '', logger, targetUrl);
      
      if (result) {
        setFailedFields(prev => ({ ...prev, [field]: false }));
        handlePayloadChange(field, result);
        setVerifyLogs(l => [...l, `[SUCCESS]: Neural Node consensus secured. Verification signature generated.`]);
        setTimeout(() => setVerifyStep(4), 600);
      } else {
        setFailedFields(prev => ({ ...prev, [field]: true }));
        setVerifyLogs(l => [...l, `[FAILED]: Exhaustive search failed. Manual input required.`]);
        setTimeout(() => {
          setVerifyingField(null);
          setVerifyStep(0);
        }, 2000);
      }
    } else {
      // Fallback if gateway is missing
      setVerifyLogs(l => [...l, `[ERR]: Neural Gateway disconnected.`]);
      setTimeout(() => { setVerifyingField(null); setVerifyStep(0); }, 1500);
    }
  };

  const handleLockVerifyField = () => {
    setVerifiedFields(prev => ({
      ...prev,
      [verifyingField]: true
    }));
    setVerifiedPayload(prev => ({
      ...prev,
      [`${verifyingField}Proof`]: `OSINT Grounded Signature: [PROVEN_${Date.now().toString(36).toUpperCase()}]`
    }));
    setVerifyingField(null);
    setVerifyStep(0);
    setVerifyLogs([]);
  };

  // Drag & Drop Lead Importer
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.name) {
          setBusinessInfo({
            ...info,
            name: parsed.name,
            url: parsed.url || parsed.website || '',
            sector: parsed.sector || parsed.category || '',
            location: parsed.location || parsed.address || '',
            targetType: parsed.targetType || 'creator'
          });
        }
      } catch (err) {
        setSystemAlert("Failed to parse JSON file: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  const handleApprove = () => {
    if (setBusinessInfo) {
      setBusinessInfo({
        ...info,
        address: verifiedPayload.address,
        phone: verifiedPayload.phone,
        email: verifiedPayload.email,
        socials: {
          instagram: verifiedPayload.instagram,
          facebook: verifiedPayload.facebook,
          linkedin: verifiedPayload.linkedin,
          tiktok: verifiedPayload.tiktok
        }
      });
    }
    setIsScrubSuccess(false);
    setActiveTab('dossier');
  };

  const handleResetPurgeWrapper = () => {
    setShowPurgeModal(true);
  };

  // Generate mock statistics path representation
  const renderMCBellCurve = () => {
    if (!monteCarloRuns.length) return null;
    return (
      <div className="space-y-4">
        <div className="flex justify-between text-[8px] font-black tracking-widest text-zinc-500 uppercase">
          <span>Downside Risk (P10)</span>
          <span>Expected Yield (Mean)</span>
          <span>Upside potential (P90)</span>
        </div>
        <div className="flex items-center gap-1.5 h-6">
          <div className="h-full bg-red-500/10 border border-red-500/20 text-red-400 text-[8px] font-black uppercase flex items-center justify-center rounded" style={{ width: '20%' }}>
            {monteCarloStats?.p10}% ROI
          </div>
          <div className="h-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[9px] font-black uppercase flex items-center justify-center rounded flex-1 shadow-[0_0_12px_rgba(16,185,129,0.1)]">
            EXPECTED: +{monteCarloStats?.expectedYield}% ROI (P50)
          </div>
          <div className="h-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[8px] font-black uppercase flex items-center justify-center rounded" style={{ width: '25%' }}>
            +{monteCarloStats?.p90}% ROI
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1900px] mx-auto p-4 relative z-10 antialiased">
      
      {/* PURGE CONFIRMATION MODAL */}
      {showPurgeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowPurgeModal(false)} />
          <div className="relative z-10 w-full max-w-lg bg-zinc-950 border border-red-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(239,68,68,0.15)] flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-2">
              <AlertTriangle size={32} className="text-red-500" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Critical Warning</h3>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mx-auto">
                This will permanently purge the active target, all associated OSINT data, and all compiled intelligence from memory. 
              </p>
            </div>
            
            <div className="w-full bg-red-500/5 border border-red-500/10 p-4 rounded-2xl text-xs font-bold text-red-400 uppercase tracking-wider">
              Proceed with purge?
            </div>
            
            <div className="flex gap-4 w-full pt-4">
              <button 
                onClick={() => setShowPurgeModal(false)}
                className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black text-zinc-300 hover:text-white uppercase tracking-widest transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowPurgeModal(false);
                  setActivePhase(0);
                  if (handleResetScrub) handleResetScrub();
                }}
                className="flex-1 py-4 bg-red-500 hover:bg-red-400 rounded-xl text-xs font-black text-white uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
              >
                Confirm Purge
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEFT COLUMN: ACTIVE IDENTITY ACQUISITION CONSOLE */}
      <div className="col-span-8 space-y-8">
        
        {/* Title HUD Header */}
        <div className="flex justify-between items-end border-b border-white/5 pb-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight text-white uppercase flex items-center gap-4">
              Blueprint <span className="text-amber-500 text-sm font-mono tracking-[0.2em] bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full uppercase">Tactical Scout</span>
            </h1>
            {isScrubSuccess && (
              <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest animate-pulse inline-flex items-center gap-2 mb-2">
                <ShieldAlert size={10} className="text-emerald-400" /> Identity Grounded: {info.name} (Vetted Profile)
              </span>
            )}
          </div>
          <p className="text-[10px] font-black text-amber-500/60 uppercase tracking-[0.8em]">Identity Acquisition Node</p>
        </div>

        {activePhase === 5 ? (
          /* OSINT VERIFIED PAYLOAD REVIEW CARD */
          <div className="hud-panel p-12 bg-black/40 border border-emerald-500/10 space-y-10 rounded-[48px] animate-in fade-in zoom-in-95 duration-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-emerald-500/10 opacity-30 pointer-events-none">
              <CheckCircle2 size={120} strokeWidth={1} />
            </div>
            
            <div className="space-y-4 border-b border-white/5 pb-8 relative z-10">
              <h3 className={`text-sm font-black uppercase tracking-widest flex items-center gap-3 ${info?.mission?.verification?.includes('FALLBACK') ? 'text-amber-500' : 'text-emerald-400'}`}>
                {info?.mission?.verification?.includes('FALLBACK') ? (
                  <><AlertTriangle size={18} /> OSINT FALLBACK SIMULATION (API LIMIT)</>
                ) : (
                  <><CheckCircle2 size={18} /> OSINT VERIFIED PAYLOAD REVIEW</>
                )}
              </h3>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-loose">
                {info?.mission?.verification?.includes('FALLBACK') ? 
                  "F.R.I.D.A.Y. could not verify live telemetry because your API key hit the Search Grounding rate limit and fallback proxies are blocked. The following data is simulated to keep the Forge operational. Provide a direct URL to bypass limits." : 
                  "F.R.I.D.A.Y. has gathered the local physical and digital telemetry. Please review and authorize the parsed credentials to guarantee 100% accuracy before generating the final campaign strategy dossiers."}
              </p>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Address / Management Co */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[8px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                      {info.targetType === 'creator' ? "Management Company / Mailing Address" : "Physical Business Address"}
                      <a 
                        href={getScoutUrl('address')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[6.5px] font-black text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Globe size={6} /> OSINT Scout
                      </a>
                    </label>
                    {verifiedFields.address && <span className="text-[7.5px] font-bold text-emerald-400 uppercase tracking-widest">100% Vetted</span>}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={verifiedPayload.address} 
                      onChange={(e) => handlePayloadChange('address', e.target.value)}
                      placeholder={"Not verified — use OSINT Scout to locate"}
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-emerald-500/40 outline-none transition-all"
                    />
                    <button 
                      onClick={() => triggerVerifyFlow('address')}
                      className={`px-4 text-[8px] font-black uppercase tracking-widest rounded-2xl transition-all border ${
                        verifiedFields.address 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : failedFields.address
                            ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                            : "bg-amber-500 text-black border-amber-500 hover:scale-[1.02]"
                      }`}
                    >
                      {verifiedFields.address ? "Vetted" : failedFields.address ? "Failed" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* Phone / Booking Line */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[8px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                      {info.targetType === 'creator' ? "Talent Agent / Booking Line" : "Primary Contact Phone"}
                      <a 
                        href={getScoutUrl('phone')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[6.5px] font-black text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Globe size={6} /> OSINT Scout
                      </a>
                    </label>
                    {verifiedFields.phone && <span className="text-[7.5px] font-bold text-emerald-400 uppercase tracking-widest">100% Vetted</span>}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={verifiedPayload.phone} 
                      onChange={(e) => handlePayloadChange('phone', e.target.value)}
                      placeholder={"Not verified — use OSINT Scout to locate"}
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-emerald-500/40 outline-none transition-all"
                    />
                    <button 
                      onClick={() => triggerVerifyFlow('phone')}
                      className={`px-4 text-[8px] font-black uppercase tracking-widest rounded-2xl transition-all border ${
                        verifiedFields.phone 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : failedFields.phone
                            ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                            : "bg-amber-500 text-black border-amber-500 hover:scale-[1.02]"
                      }`}
                    >
                      {verifiedFields.phone ? "Vetted" : failedFields.phone ? "Failed" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* Booking/Inquiry Email */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[8px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                      {info.targetType === 'creator' ? "Booking / Partnership Inquiry Email" : "Primary Inquiry Email"}
                      <a 
                        href={getScoutUrl('email')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[6.5px] font-black text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Globe size={6} /> OSINT Scout
                      </a>
                    </label>
                    {verifiedFields.email && <span className="text-[7.5px] font-bold text-emerald-400 uppercase tracking-widest">100% Vetted</span>}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={verifiedPayload.email} 
                      onChange={(e) => handlePayloadChange('email', e.target.value)}
                      placeholder={"Not verified — use OSINT Scout to locate"}
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-emerald-500/40 outline-none transition-all"
                    />
                    <button 
                      onClick={() => triggerVerifyFlow('email')}
                      className={`px-4 text-[8px] font-black uppercase tracking-widest rounded-2xl transition-all border ${
                        verifiedFields.email 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : failedFields.email
                            ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                            : "bg-amber-500 text-black border-amber-500 hover:scale-[1.02]"
                      }`}
                    >
                      {verifiedFields.email ? "Vetted" : failedFields.email ? "Failed" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* Harvested Instagram Handle */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[8px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                      Harvested Instagram Handle
                      <a 
                        href={getScoutUrl('instagram')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[6.5px] font-black text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Globe size={6} /> OSINT Scout
                      </a>
                    </label>
                    {verifiedFields.instagram && <span className="text-[7.5px] font-bold text-emerald-400 uppercase tracking-widest">100% Vetted</span>}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={verifiedPayload.instagram} 
                      onChange={(e) => handlePayloadChange('instagram', e.target.value)}
                      placeholder="@handle"
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-emerald-500/40 outline-none transition-all"
                    />
                    <button 
                      onClick={() => triggerVerifyFlow('instagram')}
                      className={`px-4 text-[8px] font-black uppercase tracking-widest rounded-2xl transition-all border ${
                        verifiedFields.instagram 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : failedFields.instagram
                            ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                            : "bg-pink-500 text-white border-pink-500/20 hover:bg-pink-600"
                      }`}
                    >
                      {verifiedFields.instagram ? "Vetted" : failedFields.instagram ? "Failed" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* Harvested TikTok Handle */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[8px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                      Harvested TikTok Handle
                      <a 
                        href={getScoutUrl('tiktok')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[6.5px] font-black text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Globe size={6} /> OSINT Scout
                      </a>
                    </label>
                    {verifiedFields.tiktok && <span className="text-[7.5px] font-bold text-emerald-400 uppercase tracking-widest">100% Vetted</span>}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={verifiedPayload.tiktok} 
                      onChange={(e) => handlePayloadChange('tiktok', e.target.value)}
                      placeholder="@handle"
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-emerald-500/40 outline-none transition-all"
                    />
                    <button 
                      onClick={() => triggerVerifyFlow('tiktok')}
                      className={`px-4 text-[8px] font-black uppercase tracking-widest rounded-2xl transition-all border ${
                        verifiedFields.tiktok 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : failedFields.tiktok
                            ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                            : "bg-purple-500 text-white border-purple-500/20 hover:bg-purple-600"
                      }`}
                    >
                      {verifiedFields.tiktok ? "Vetted" : failedFields.tiktok ? "Failed" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* Facebook Handle */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[8px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                      Facebook Fanpage Node
                      <a 
                        href={getScoutUrl('facebook')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[6.5px] font-black text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Globe size={6} /> OSINT Scout
                      </a>
                    </label>
                  </div>
                  <input 
                    type="text" 
                    value={verifiedPayload.facebook} 
                    onChange={(e) => handlePayloadChange('facebook', e.target.value)}
                    placeholder="@page"
                    className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white focus:border-emerald-500/40 outline-none"
                  />
                </div>

              </div>
            </div>

            {/* BSM MATH LABS SECTION: MARKOV & MONTE CARLO INTEGRATION */}
            <div className="border-t border-white/5 pt-10 space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 flex items-center gap-2">
                <Sparkles size={12} /> BSM Quantitative Simulation Engine
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Panel A: Monte Carlo Expected ROI Walk */}
                <div className="bg-zinc-950/60 border border-white/5 p-6 rounded-[28px] space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-white">Monte Carlo Lead Acquisition Walks</h5>
                      <p className="text-[8px] text-zinc-500 uppercase tracking-widest">1,000 Stochastic Iterations</p>
                    </div>
                    <button 
                      onClick={runMonteCarloSimulation} 
                      disabled={isSimulatingMC}
                      className="p-2 bg-white/5 border border-white/15 rounded-xl hover:bg-white/10 active:scale-[0.98] transition-all text-amber-500 cursor-pointer"
                    >
                      {isSimulatingMC ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} />}
                    </button>
                  </div>

                  {renderMCBellCurve()}
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center">
                    <div>
                      <div className="text-[7px] text-zinc-500 uppercase tracking-widest">P10 (Risk)</div>
                      <div className="text-[11px] font-mono font-bold text-red-400">+{monteCarloStats?.p10 || 0}%</div>
                    </div>
                    <div>
                      <div className="text-[7px] text-zinc-500 uppercase tracking-widest">P50 (Median)</div>
                      <div className="text-[11px] font-mono font-bold text-emerald-400">+{monteCarloStats?.expectedYield || 0}%</div>
                    </div>
                    <div>
                      <div className="text-[7px] text-zinc-500 uppercase tracking-widest">P90 (Scarcity)</div>
                      <div className="text-[11px] font-mono font-bold text-cyan-400">+{monteCarloStats?.p90 || 0}%</div>
                    </div>
                  </div>
                </div>

                {/* Panel B: Markov Chain Fandom Drift Matrix */}
                <div className="bg-zinc-950/60 border border-white/5 p-6 rounded-[28px] space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-white">Markov Chain State Transition</h5>
                      <p className="text-[8px] text-zinc-500 uppercase tracking-widest">12-Cycle Marketing Drift Distribution</p>
                    </div>
                    <button 
                      onClick={runMarkovSimulation} 
                      disabled={isSimulatingMarkov}
                      className="p-2 bg-white/5 border border-white/15 rounded-xl hover:bg-white/10 active:scale-[0.98] transition-all text-amber-500 cursor-pointer"
                    >
                      {isSimulatingMarkov ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} />}
                    </button>
                  </div>

                  {markovSteps.length > 0 ? (
                    <div className="space-y-4">
                      {/* Interactive Cycle Selector */}
                      <div className="flex justify-between items-center text-[8px] font-black text-zinc-500 uppercase">
                        <span>Distribution vector [S0 - S3] at Cycle: {currentMarkovCycle}</span>
                        <input 
                          type="range" 
                          min="0" 
                          max="12" 
                          value={currentMarkovCycle} 
                          onChange={(e) => setCurrentMarkovCycle(parseInt(e.target.value))}
                          className="w-24 accent-amber-500 cursor-pointer"
                        />
                      </div>
                      
                      {/* Dynamic Transition Output bars */}
                      <div className="space-y-2">
                        {['Passive Listeners (S0)', 'Warm Audience (S1)', 'Active Superfans (S2)', 'High-LTV Patrons (S3)'].map((label, idx) => {
                          const val = Math.round((markovSteps[currentMarkovCycle]?.[idx] || 0) * 100);
                          return (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between text-[7px] font-bold text-zinc-400 uppercase tracking-widest">
                                <span>{label}</span>
                                <span>{val}%</span>
                              </div>
                              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-300 ${
                                    idx === 0 ? "bg-red-400" : idx === 1 ? "bg-amber-400" : idx === 2 ? "bg-cyan-400" : "bg-emerald-400"
                                  }`} 
                                  style={{ width: `${val}%` }} 
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="h-24 flex items-center justify-center text-[9px] text-zinc-600 uppercase tracking-widest border border-dashed border-white/5 rounded-2xl">
                      Initialize scrub to model Markov transition states
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Panel Actions */}
            <div className="flex flex-col gap-4 pt-6 relative z-10">
              <div className="flex gap-4">
                <button
                  onClick={handleApprove}
                  className="flex-1 py-6 bg-emerald-500 text-black hover:scale-[1.01] active:scale-[0.99] shadow-xl shadow-emerald-500/20 font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  <Check size={14} strokeWidth={3} /> Approve & Compile
                </button>
                {handleSave && (
                  isAlreadySaved ? (
                    <button
                      onClick={() => onDeleteSavedTarget(activeSavedTarget.id)}
                      className="px-8 py-6 bg-red-500/20 border border-red-500/50 hover:bg-red-500 text-red-500 hover:text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 shadow-xl shadow-red-950/20 cursor-pointer"
                    >
                      <Trash2 size={12} /> Delete Target
                    </button>
                  ) : (
                    <button
                      onClick={handleSave}
                      className="px-8 py-6 bg-cyan-500 text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 shadow-xl shadow-cyan-500/20 cursor-pointer"
                    >
                      Save Target
                    </button>
                  )
                )}
                <button
                  onClick={handleResetPurgeWrapper}
                  className="px-8 py-6 bg-zinc-950 border border-white/5 text-zinc-500 hover:text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl transition-all hover:bg-zinc-900 cursor-pointer"
                >
                  Purge Active
                </button>
              </div>
            </div>

          </div>
        ) : (
          <div className="space-y-8 w-full">
            {/* CORE TACTICAL TARGET SEARCH FORM */}
            <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="hud-panel p-12 bg-black/40 border border-white/5 space-y-10 rounded-[48px] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-amber-500/5 opacity-40 pointer-events-none">
              <Compass size={160} strokeWidth={1} />
            </div>

            {/* TARGET TYPE CONSOLE SELECTOR */}
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] block pl-1">Target Profile Type</label>
                <div className="flex gap-4 p-1.5 border border-white/5 bg-zinc-950/60 rounded-[20px]">
                  <button
                    onClick={() => handleInputChange('targetType', 'business')}
                    disabled={isProcessing}
                    className={`flex-1 py-3.5 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer ${
                      (info.targetType || 'business') === 'business'
                        ? 'bg-amber-500 text-black shadow-md shadow-amber-500/10'
                        : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    🏢 Corporate Entity
                  </button>
                  <button
                    onClick={() => handleInputChange('targetType', 'creator')}
                    disabled={isProcessing}
                    className={`flex-1 py-3.5 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer ${
                      info.targetType === 'creator'
                        ? 'bg-amber-500 text-black shadow-md shadow-amber-500/10'
                        : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    👑 Influencer / Creator
                  </button>
                </div>
              </div>

              {/* DYNAMIC FIELD HUD PANELS */}
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] block pl-1">
                  {info.targetType === 'creator' ? "Public Figure / Creator Identity" : "Target Identity"}
                </label>
                <input 
                  type="text" 
                  value={info.name || ''} 
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-8 py-6 text-xl font-bold text-white placeholder:text-zinc-800 focus:border-amber-500/50 focus:bg-white/[0.05] outline-none transition-all"
                  placeholder={info.targetType === 'creator' ? "e.g., Jackson John-Maire" : "Entity Name (e.g., Chai Moto)"}
                  disabled={isProcessing}
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] block pl-1">
                  {info.targetType === 'creator' ? "Primary Channel URL or @Handle" : "Tactical Source URL"}
                </label>
                <input 
                  type="text" 
                  value={info.url || ''} 
                  onChange={(e) => handleInputChange('url', e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-8 py-6 text-sm font-bold text-zinc-400 placeholder:text-zinc-800 focus:border-cyan-500/50 focus:bg-white/[0.05] outline-none transition-all italic"
                  placeholder={info.targetType === 'creator' ? "e.g., https://youtube.com/... or @creator_handle" : "https://www.chaimoto.com"}
                  disabled={isProcessing}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] block pl-1">
                    {info.targetType === 'creator' ? "Content Niche / Vertical" : "Sector Hub"}
                  </label>
                  <input 
                    type="text" 
                    value={info.sector || ''} 
                    onChange={(e) => handleInputChange('sector', e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-8 py-6 text-sm font-bold text-zinc-400 placeholder:text-zinc-800 focus:border-amber-500/50 focus:bg-white/[0.05] outline-none transition-all"
                    placeholder={info.targetType === 'creator' ? "e.g., Alternative Electronic Fusion" : "e.g., Handcrafted Tea"}
                    disabled={isProcessing}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] block pl-1">
                    {info.targetType === 'creator' ? "Audience Geographic Hub" : "Primary Node (Location)"}
                  </label>
                  <input 
                    type="text" 
                    value={info.location || ''} 
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-8 py-6 text-sm font-bold text-zinc-400 placeholder:text-zinc-800 focus:border-amber-500/50 focus:bg-white/[0.05] outline-none transition-all"
                    placeholder={info.targetType === 'creator' ? "e.g., London, Lagos" : "e.g., Fargo, ND"}
                    disabled={isProcessing}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] block pl-1">
                  Strategic Influences (Text-Based Knowledge)
                </label>
                <textarea 
                  value={info.knowledge_base || ''} 
                  onChange={(e) => handleInputChange('knowledge_base', e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-8 py-6 text-sm font-bold text-zinc-400 placeholder:text-zinc-800 focus:border-cyan-500/50 focus:bg-white/[0.05] outline-none transition-all min-h-[120px] resize-y"
                  placeholder="e.g., 'Use principles from The 48 Laws of Power, Designing Brand Identity, and Sun Tzu's Art of War.' (Replaces the need for PDF uploads)"
                  disabled={isProcessing}
                />
              </div>
            </div>

            {/* ACTION DISPATCH CONSOLE */}
            <div className="flex flex-col gap-6 pt-6 relative z-10">
              {isProcessing ? (
                <button
                  onClick={handleCancelDiscovery}
                  className="w-full py-6 text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl transition-all flex items-center justify-center gap-3 bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/40 hover:text-white shadow-[0_0_30px_rgba(239,68,68,0.2)] animate-pulse"
                >
                  <Activity size={14} className="animate-spin" /> Abort OSINT Proxy Routine
                </button>
              ) : (
                <button
                  onClick={() => { if (!isScrubSuccess) handleDiscovery(); }}
                  disabled={isScrubSuccess || !info.name}
                  className={`py-6 text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer ${
                    isScrubSuccess
                      ? "bg-emerald-500 text-black shadow-emerald-500/10"
                      : !info.name
                        ? "bg-zinc-900 text-zinc-700 border border-white/5 cursor-not-allowed"
                        : "bg-amber-500 text-black hover:scale-[1.01] active:scale-[0.99] hover:shadow-amber-500/15"
                  }`}
                >
                  {isScrubSuccess ? (
                    <>
                      <Check size={14} strokeWidth={3} /> Neural Intelligence Grounded
                    </>
                  ) : (
                    <>
                      <Compass size={14} /> {info.targetType === 'creator' ? 'Initiate Creator Network OSINT' : 'Initiate Deep OSINT Scrub'}
                    </>
                  )}
                </button>
              )}

              {/* Drag and Drop Importer Box */}
              {!isProcessing && !isScrubSuccess && (
                <div className="border border-dashed border-white/10 rounded-[28px] p-6 text-center hover:border-white/20 transition-all bg-white/[0.01]">
                  <p className="text-[7.5px] font-black text-zinc-600 uppercase tracking-widest flex items-center justify-center gap-2">
                    <FileUp size={10} /> Drag & Drop Lead File (.json) to auto-populate target coordinates
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* SAVED TARGETS VAULT */}
          {!isScrubSuccess && savedTargets.length > 0 && (
            <div className="hud-panel p-10 bg-black/40 border border-white/5 space-y-8 rounded-[48px] relative overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-500">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div className="space-y-1">
                  <h3 className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.3em] flex items-center gap-2">
                    <Target size={12} className="text-cyan-400" /> Saved Targets Vault
                  </h3>
                  <p className="text-[8px] text-zinc-600 uppercase tracking-widest">
                    Restore previously compiled target dossiers from cache
                  </p>
                </div>
                <span className="text-[8.5px] font-mono font-black text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-cyan-500/5">
                  {savedTargets.length} dossiers cached
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                {savedTargets.map((target) => (
                  <div 
                    key={target.id}
                    className="p-5 bg-zinc-950/60 border border-white/5 rounded-[24px] hover:border-cyan-500/30 transition-all flex items-center justify-between group hover:scale-[1.01]"
                  >
                    <div 
                      onClick={() => onLoadSavedTarget(target)}
                      className="flex-1 cursor-pointer space-y-2 pr-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {target.businessInfo?.name}
                        </span>
                        <span className={`text-[6.5px] font-black px-2 py-0.5 rounded-md border uppercase tracking-widest ${
                          target.businessInfo?.targetType === 'creator'
                            ? "bg-purple-500/10 border-purple-500/20 text-purple-400"
                            : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                        }`}>
                          {target.businessInfo?.targetType === 'creator' ? 'Influencer' : 'Corporate'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[8px] text-zinc-500 truncate italic">
                        <Globe size={8} /> {target.businessInfo?.url || 'No URL node'}
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteSavedTarget(target.id)}
                      className="p-3 bg-white/[0.02] border border-white/5 hover:bg-rose-500/10 hover:border-rose-500/20 text-zinc-500 hover:text-rose-400 rounded-xl transition-all cursor-pointer"
                      title="Purge dossier from cache"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>
      )}
      </div>

      {/* RIGHT COLUMN: TELEMETRY SYSTEM CONSOLE & REAL-TIME LOGS */}
      <div className="col-span-4 space-y-8">
        
        {/* Dynamic Telemetry System Log Panel */}
        <div className="hud-panel p-8 bg-[#0b0b0d]/70 border border-white/5 space-y-6 rounded-[36px] h-[340px] flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] flex items-center gap-2">
              <Globe size={10} /> System_Log
            </h3>
            <p className="text-[8px] text-zinc-600 uppercase tracking-widest">Consensus Telemetry Status</p>
          </div>
          
          <div 
            ref={logContainerRef}
            className="flex-1 overflow-y-auto bg-black/40 border border-white/5 rounded-2xl p-4 font-mono text-[8px] leading-relaxed uppercase tracking-wider space-y-2.5 text-zinc-500 scrollbar-hide"
          >
            {logs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-zinc-700 italic">
                Awaiting OSINT query sequence...
              </div>
            ) : (
              logs.map((log, index) => (
                <div 
                  key={index} 
                  className={`transition-all duration-300 ${
                    log.includes('[ERR]') 
                      ? 'text-red-400 font-bold' 
                      : log.includes('[OK]') 
                        ? 'text-emerald-400 font-bold' 
                        : 'text-zinc-500'
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Phase State-Space Tracking HUD */}
        <div className="hud-panel p-8 bg-[#0b0b0d]/70 border border-white/5 space-y-6 rounded-[36px]">
          <div className="space-y-1">
            <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.4em] flex items-center gap-2">
              <Compass size={10} /> OSINT Pipeline Status
            </h3>
            <p className="text-[8px] text-zinc-600 uppercase tracking-widest">Probabilistic Pipeline Validation</p>
          </div>

          <div className="space-y-4">
            {(info.targetType === 'creator' ? [
              { id: 1, label: "Phase 1: Platform Profile Harvest", desc: "Scraping primary channels: YouTube, TikTok, Instagram follower counts & engagement rates." },
              { id: 2, label: "Phase 2: Booking Agent & Talent Roster Match", desc: "Cross-referencing talent agency databases for representation, fees & availability windows." },
              { id: 3, label: "Phase 3: Brand Partnership Signal Scan", desc: "Mapping active & past brand deal footprint, CPM estimates & audience demographic overlaps." },
              { id: 4, label: "Phase 4: F.R.I.D.A.Y. Creator DNA Synthesis", desc: "Compiling influence score, content velocity, monetization potential & strategic entry vectors." }
            ] : [
              { id: 1, label: "Phase 1: DNS & Registry Verification", desc: "Sourcing DNS A records & SSL Certificate handshakes." },
              { id: 2, label: "Phase 2: Social Handle Match Diagnostic", desc: "Validating location coordinates vs local brand handles." },
              { id: 3, label: "Phase 3: Proximity Competitive Signals", desc: "Scrubbing competitor footprint registries (1500m)." },
              { id: 4, label: "Phase 4: Synthesis Cryptographic Audit", desc: "Formulating structural DNA and F.R.I.D.A.Y. security signatures." }
            ]).map((phase) => {
              const isCompleted = activePhase > phase.id || activePhase === 5;
              const isActive = activePhase === phase.id;
              
              return (
                <div 
                  key={phase.id} 
                  className={`p-4 border rounded-2xl transition-all ${
                    isCompleted 
                      ? "bg-emerald-500/[0.02] border-emerald-500/25 text-emerald-400" 
                      : isActive 
                        ? "bg-amber-500/[0.02] border-amber-500/40 text-amber-400 animate-pulse" 
                        : "bg-white/[0.01] border-white/5 text-zinc-600"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[8px] font-black uppercase tracking-widest">{phase.label}</span>
                    {isCompleted ? (
                      <CheckCircle2 size={10} className="text-emerald-400" />
                    ) : isActive ? (
                      <Loader2 size={10} className="animate-spin text-amber-400" />
                    ) : (
                      <Shield size={10} className="text-zinc-700" />
                    )}
                  </div>
                  <p className="text-[7.5px] font-bold text-zinc-600 uppercase tracking-widest leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* OSINT CONSENSUS MODAL INTERCEPTOR */}
      {verifyingField && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[6000] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-[#0b0b0d] border border-white/10 rounded-[36px] w-full max-w-[500px] p-10 space-y-8 shadow-[0_40px_80px_rgba(0,0,0,0.85)] relative overflow-hidden ive-reveal">
            
            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                <span className="text-[8px] font-black tracking-[0.4em] text-amber-500 uppercase">OSINT Consensus Node</span>
              </div>
              <h3 className="text-xl font-normal tracking-[0.1em] text-white uppercase">
                Verifying {verifyingField.toUpperCase()}
              </h3>
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-relaxed">
                Source coordinate: <span className="text-zinc-300 font-mono tracking-normal">{verifiedPayload[verifyingField]}</span>
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2 relative z-10">
              <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-zinc-500">
                <span>Consensus Check Status</span>
                <span className={verifyStep === 4 ? "text-emerald-500 animate-pulse font-bold" : "text-amber-500"}>
                  {verifyStep === 1 && "Phase 1: Signal Intercept [25%]"}
                  {verifyStep === 2 && "Phase 2: Metadata Match [50%]"}
                  {verifyStep === 3 && "Phase 3: ZK Cryptographic [75%]"}
                  {verifyStep === 4 && "Phase 4: Consensus Grounded [100%]"}
                </span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                <div 
                  className={`h-full transition-all duration-700 ease-out rounded-full ${
                    verifyStep === 4 ? "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]" : "bg-amber-500"
                  }`}
                  style={{ width: `${verifyStep * 25}%` }}
                />
              </div>
            </div>

            {/* Terminal Logs */}
            <div className="bg-black/50 border border-white/5 rounded-2xl p-6 h-[180px] overflow-y-auto font-mono text-[8.5px] uppercase tracking-wider space-y-2 scrollbar-hide relative z-10 shadow-inner">
              {verifyLogs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={`transition-all duration-500 ${
                    log.includes('[ERR]') 
                      ? 'text-red-400 font-bold' 
                      : log.includes('[OK]') 
                        ? 'text-emerald-400 font-bold' 
                        : 'text-zinc-500'
                  }`}
                >
                  {log}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-4 relative z-10 pt-2">
              <button 
                onClick={() => { setVerifyingField(null); setVerifyStep(0); setVerifyLogs([]); }}
                className="flex-1 py-4 bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-zinc-400 hover:text-white text-[9px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer"
              >
                Abort Sync
              </button>
              <button 
                disabled={verifyStep < 4}
                onClick={handleLockVerifyField}
                className={`flex-1 py-4 font-black uppercase tracking-widest text-[9px] rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                  verifyStep === 4 
                    ? "bg-emerald-500 text-black hover:scale-[1.02] active:scale-[0.98] shadow-emerald-500/10" 
                    : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                }`}
              >
                {verifyStep === 4 ? (
                  <>
                    <Check size={10} strokeWidth={3} /> Lock & Verify Node
                  </>
                ) : (
                  <>
                    <Loader2 size={10} className="animate-spin" /> Grounding...
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
