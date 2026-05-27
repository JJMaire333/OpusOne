import React, { useState, useEffect } from 'react';
import { 
  Target, Users, ArrowRight, ArrowLeft, Activity, BrainCircuit, 
  Shield, MapPin, DollarSign, Briefcase, Plus, X, Globe, TrendingUp, Info,
  Zap, Mail, MessageSquare, ShieldAlert, Cpu, Sparkles, Send, CheckCircle
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function PipelineView({ 
  acquisitionTargets = [], 
  setAcquisitionTargets = () => {},
  addLog = () => {},
  setBusinessInfo = () => {},
  setActiveTab = () => {},
  handleDiscovery = () => {},
  setIsScrubSuccess = () => {},
  activeClient = null,
  sessionUser = null
}) {
  const getDynamicClientProfile = (lead) => {
    const clientName = activeClient?.name || '';
    const clientSector = activeClient?.sector || '';
    
    // 1. DENTAL CLINIC PROFILE
    if (clientName.toLowerCase().includes('dental') || clientSector.toLowerCase().includes('dental') || clientSector.toLowerCase().includes('health')) {
      return {
        title: "🦷 DENTAL DIAGNOSTIC PROFILE",
        badge: "HIGH-TICKET DENTAL LEADER",
        fields: [
          { label: "Primary Goal / Treatment", value: lead.fitnessGoal || "Dental Implants Intake" },
          { label: "Patient Anxiety / Struggle", value: lead.struggle || "Fear of dental procedures & cost" },
          { label: "Assigned Practitioner", value: lead.ptTrainerMatch || "Dr. Sarah Vance (Prosthodontist)" },
          { label: "Conversion Propensity", value: lead.ptPropensity || "High (85% Match)" }
        ],
        historyLabel: "Dental / Health History:",
        historyValue: lead.injuryHistory || "Missing molar / minor gum recession"
      };
    }
    
    // 2. FITNESS / GYM PROFILE (Crunch Fitness)
    if (clientName.toLowerCase().includes('fitness') || clientName.toLowerCase().includes('gym') || clientName.toLowerCase().includes('crunch')) {
      return {
        title: "💪 CRUNCH FITNESS PT PROFILE",
        badge: "HIGH-TICKET PT TARGET",
        fields: [
          { label: "Primary Fitness Goal", value: lead.fitnessGoal || "Weight Loss & Muscle Toning" },
          { label: "Core Physical Struggle", value: lead.struggle || "Consistency & Machine Confidence" },
          { label: "Trainer Match", value: lead.ptTrainerMatch || "Coach Elena (Strength & Tone)" },
          { label: "PT Buy Propensity", value: lead.ptPropensity || "High (82% Match)" }
        ],
        historyLabel: "Medical / Injury History:",
        historyValue: lead.injuryHistory || "None"
      };
    }

    // 3. REAL ESTATE / BROKERAGE PROFILE
    if (clientName.toLowerCase().includes('estate') || clientName.toLowerCase().includes('property') || clientSector.toLowerCase().includes('real estate')) {
      return {
        title: "🏡 REAL ESTATE ACQUISITION INTEL",
        badge: "PREMIUM BUYER TARGET",
        fields: [
          { label: "Investment / Property Goal", value: lead.fitnessGoal || "Multi-Family Buy-out" },
          { label: "Core Acquisition Obstacle", value: lead.struggle || "Finding off-market properties" },
          { label: "Assigned Lead Broker", value: lead.ptTrainerMatch || "Elena Rostova (Commercial)" },
          { label: "Closing Propensity", value: lead.ptPropensity || "High (90% Match)" }
        ],
        historyLabel: "Capital / Buying Status:",
        historyValue: lead.injuryHistory || "Pre-Approved up to $1.5M"
      };
    }

    // 4. CAFE / RESTAURANT PROFILE
    if (clientName.toLowerCase().includes('cafe') || clientName.toLowerCase().includes('moto') || clientName.toLowerCase().includes('tea') || clientSector.toLowerCase().includes('food') || clientSector.toLowerCase().includes('beverage')) {
      return {
        title: "🍵 LOYALTY & LIFESTYLE PROFILE",
        badge: "RECURRING CLUB INFLOW",
        fields: [
          { label: "Beverage Preference", value: lead.fitnessGoal || "Premium Matcha / Chai Latte" },
          { label: "Purchase Frequency", value: lead.struggle || "Daily morning intake regular" },
          { label: "Ambassador Lead Match", value: lead.ptTrainerMatch || "Direct to Store Manager" },
          { label: "Voucher Match Propensity", value: lead.ptPropensity || "High (95% Match)" }
        ],
        historyLabel: "Dietary Restrictions:",
        historyValue: lead.injuryHistory || "Gluten-Free / Oat Milk preference"
      };
    }

    // 5. GENERIC B2C INTENT PROFILE
    return {
      title: "📊 B2C CUSTOMER INTENT PROFILE",
      badge: "PREMIUM CONVERSION LEAD",
      fields: [
        { label: "Primary Intent / Need", value: lead.fitnessGoal || "Premium Package Intake" },
        { label: "Core Obstacle / Objection", value: lead.struggle || "Onboarding friction" },
        { label: "Assigned Rep Match", value: lead.ptTrainerMatch || "Assigned Account Executive" },
        { label: "Onboarding Match Propensity", value: lead.ptPropensity || "High (80% Match)" }
      ],
      historyLabel: "Additional Context / Medical Notes:",
      historyValue: lead.injuryHistory || "Receptive to automated follow-up"
    };
  };
  // Toggle between F.R.I.D.A.Y. Autonomous Nurture and Human Manual Mode
  const [autonomousMode, setAutonomousMode] = useState(() => {
    return localStorage.getItem('opus_pipeline_autonomous') === 'true';
  });

  // Unified Target Database (B2C Customer Leads, Competitor Conquests, Joint Ventures)
  const [targets, setTargets] = useState([]);

  useEffect(() => {
    async function fetchLeads() {
      if (!sessionUser) return;
      
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .eq('owner_id', sessionUser.id)
        .order('created_at', { ascending: false });
        
      if (!error && data) {
        // Map DB schema to frontend expectation
        const formatted = data.map(d => ({
          db_id: d.id, // Supabase UUID
          id: d.metadata?.id || `acq_${Date.now()}_${Math.random()}`,
          name: d.name,
          type: d.metadata?.type || 'Customer Lead',
          sector: d.sector || '',
          valuation: d.metadata?.valuation || '$2,000 LTV',
          status: d.stage || 'Outreach Phase',
          signal: d.probability || 50,
          location: d.metadata?.location || '',
          owner: d.metadata?.owner || 'Organic Inflow',
          nurtureProgress: d.metadata?.nurtureProgress || 15,
          dripStep: d.metadata?.dripStep || 1,
          lastInteraction: d.last_action || '',
          nextTrigger: d.metadata?.nextTrigger || '',
          fridayAssessment: d.friday_status || '',
          fitnessGoal: d.metadata?.fitnessGoal || '',
          struggle: d.vulnerability || '',
          ptPropensity: d.metadata?.ptPropensity || '',
          ptTrainerMatch: d.metadata?.ptTrainerMatch || '',
          injuryHistory: d.metadata?.injuryHistory || ''
        }));
        setTargets(formatted);
        setAcquisitionTargets(formatted);
      }
    }
    fetchLeads();
  }, [sessionUser, setAcquisitionTargets]);

  useEffect(() => {
    localStorage.setItem('opus_pipeline_autonomous', autonomousMode);
    addLog(`[SYSTEM]: Switched Pipeline Board to ${autonomousMode ? '🤖 F.R.I.D.A.Y. AUTONOMOUS CO-PILOT' : '👤 HUMAN MANUAL COMMAND'} mode.`);
  }, [autonomousMode]);

  // F.R.I.D.A.Y. Autonomous simulation pulse in the background
  useEffect(() => {
    if (!autonomousMode) return;
    const interval = setInterval(() => {
      const rand = Math.random();
      
      // 30% chance to autonomously crawl and discover a new B2C consumer lead in the area!
      if (rand < 0.3) {
        const prospectiveNames = ["Daniel Craig", "Sophia Loren", "Christian Bale", "Scarlett Johansson", "Liam Neeson"];
        const prospectiveSectors = ["Premium Plan Intake", "Elite Gym Membership", "High-Ticket Consult"];
        const prospectiveLocations = ["1.2 miles away", "3.5 miles away", "0.4 miles away"];
        const prospectiveSources = ["Google Map Scan", "Insta Sentiment Sweep", "Local Ad Match"];
        
        const randomName = prospectiveNames[Math.floor(Math.random() * prospectiveNames.length)];
        const randomSector = prospectiveSectors[Math.floor(Math.random() * prospectiveSectors.length)];
        const randomLocation = prospectiveLocations[Math.floor(Math.random() * prospectiveLocations.length)];
        const randomSource = prospectiveSources[Math.floor(Math.random() * prospectiveSources.length)];
        const randomLTV = `$${Math.floor(Math.random() * 8 + 2) * 1000} LTV`;

        setTargets(prev => {
          if (prev.some(t => t.name === randomName)) return prev;
          
          const newAutoTarget = {
            id: `acq_auto_${Date.now()}`,
            name: randomName,
            type: "Customer Lead",
            sector: randomSector,
            valuation: randomLTV,
            status: "Outreach Phase",
            signal: Math.floor(Math.random() * 20) + 75,
            location: randomLocation,
            owner: randomSource,
            nurtureProgress: 15,
            dripStep: 1,
            lastInteraction: `F.R.I.D.A.Y. captured lead details via autonomous local crawler.`,
            nextTrigger: "Queue cold outreach text in 1 hr",
            fridayAssessment: `Autonomous discovery. Resident matched positive conversion markers in target proximity.`
          };
          
          addLog(`[🤖 F.R.I.D.A.Y. autonomous]: Discovered high-value local prospect "${randomName}" (${randomSector}) via ${randomSource}. Registered node into Outreach.`);
          return [newAutoTarget, ...prev];
        });
      } else {
        // 70% chance to nurture an existing lead
        setTargets(prev => {
          if (prev.length === 0) return prev;
          const randomIndex = Math.floor(Math.random() * prev.length);
          return prev.map((t, idx) => {
            if (idx === randomIndex && t.nurtureProgress < 98) {
              const nextProgress = Math.min(t.nurtureProgress + Math.floor(Math.random() * 4) + 1, 98);
              addLog(`[🤖 F.R.I.D.A.Y. autonomous]: Optimizing drip sequences for "${t.name}". Nurture score rising to ${nextProgress}%.`);
              return {
                ...t,
                nurtureProgress: nextProgress,
                lastInteraction: `F.R.I.D.A.Y. automated text sequence updated. Lead response rating: Positive.`
              };
            }
            return t;
          });
        });
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [autonomousMode]);

  const columns = [
    { label: "Outreach Phase" },
    { label: "Neural Analysis" },
    { label: "LOI Generated" },
    { label: "Due Diligence" }
  ];

  // Selected Target Modal
  const [selectedTarget, setSelectedTarget] = useState(null);
  
  // Stochastic Monte Carlo & Markov state
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);

  useEffect(() => {
    if (!selectedTarget) {
      setSimulationResult(null);
      return;
    }
    
    setIsSimulating(true);
    const timer = setTimeout(() => {
      // Execute 5,000 stochastic trials based on nurtureProgress
      const progress = selectedTarget.nurtureProgress || 50;
      const baseProb = progress / 100;
      
      let wins = 0;
      let lossStats = { "Outreach Phase": 0, "Neural Analysis": 0, "Due Diligence": 0, "LOI Generated": 0 };
      
      const numTrials = 5000;
      for (let i = 0; i < numTrials; i++) {
        let state = selectedTarget.status;
        let survived = true;
        
        // Markov Chain State transitions
        while (state !== "Closed Won" && survived) {
          const roll = Math.random();
          if (state === "Outreach Phase") {
            if (roll < baseProb * 0.9) {
              state = "Neural Analysis";
            } else {
              survived = false;
              lossStats["Outreach Phase"]++;
            }
          } else if (state === "Neural Analysis") {
            if (roll < baseProb * 0.92) {
              state = "Due Diligence";
            } else {
              survived = false;
              lossStats["Neural Analysis"]++;
            }
          } else if (state === "Due Diligence") {
            if (roll < baseProb * 0.95) {
              state = "LOI Generated";
            } else {
              survived = false;
              lossStats["Due Diligence"]++;
            }
          } else if (state === "LOI Generated") {
            if (roll < baseProb * 0.98) {
              state = "Closed Won";
            } else {
              survived = false;
              lossStats["LOI Generated"]++;
            }
          } else {
            state = "Closed Won";
          }
        }
        if (survived) wins++;
      }
      
      const winRate = (wins / numTrials) * 100;
      const ltvNum = parseInt(selectedTarget.valuation.replace(/[^0-9]/g, '')) || 0;
      const expectedRevenue = Math.round(ltvNum * (winRate / 100));
      
      // Find highest risk drop-off state
      let highestRiskState = "Due Diligence";
      let highestRiskVal = 0;
      Object.entries(lossStats).forEach(([k, v]) => {
        if (v > highestRiskVal) {
          highestRiskVal = v;
          highestRiskState = k;
        }
      });
      
      setSimulationResult({
        winRate: winRate.toFixed(1),
        expectedRevenue: expectedRevenue.toLocaleString(),
        highestRiskState: highestRiskState,
        optimalPath: `${selectedTarget.status === 'Outreach Phase' ? 'Outreach ➔ ' : ''}${selectedTarget.status === 'Neural Analysis' ? 'Analysis ➔ ' : ''}Due Diligence ➔ Closed Won`
      });
      setIsSimulating(false);
    }, 1000); // 1s simulation lag
    return () => clearTimeout(timer);
  }, [selectedTarget, selectedTarget?.nurtureProgress, selectedTarget?.status]);
  
  // Objection Handler REPL State
  const [objectionText, setObjectionText] = useState('');
  const [replResponse, setReplResponse] = useState('');
  const [isSolving, setIsSolving] = useState(false);

  // Add Target Drawer
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTarget, setNewTarget] = useState({
    name: '',
    type: 'Customer Lead',
    sector: '',
    valuation: '',
    location: '',
    owner: '',
    status: 'Outreach Phase'
  });

  const handleMove = async (id, direction) => {
    let nextStatus = '';
    let targetDbId = null;
    
    setTargets(prev => prev.map(t => {
      if (t.id === id) {
        targetDbId = t.db_id;
        const currentIndex = columns.findIndex(col => col.label === t.status);
        let nextIndex = currentIndex + direction;
        if (nextIndex >= 0 && nextIndex < columns.length) {
          nextStatus = columns[nextIndex].label;
          addLog(`[SYSTEM]: Moved "${t.name}" (${t.type}) to "${nextStatus}".`);
          return { ...t, status: nextStatus };
        }
      }
      return t;
    }));

    if (targetDbId && nextStatus) {
      await supabase.from('leads').update({ stage: nextStatus }).eq('id', targetDbId);
    }
  };

  const handleAddTarget = async (e) => {
    e.preventDefault();
    if (!newTarget.name || !newTarget.sector || !sessionUser) return;

    const valFormatted = newTarget.valuation.includes('LTV') || newTarget.valuation.includes('Est') 
      ? newTarget.valuation 
      : `${newTarget.valuation} LTV`;

    const cleanTarget = {
      id: `acq_${Date.now()}`,
      name: newTarget.name,
      type: newTarget.type,
      sector: newTarget.sector,
      valuation: valFormatted || "$2,000 LTV",
      status: newTarget.status,
      signal: Math.floor(Math.random() * 30) + 70,
      location: newTarget.location || "1.5 miles away",
      owner: newTarget.owner || "Organic Inflow",
      nurtureProgress: 15,
      dripStep: 1,
      lastInteraction: "Registered new lead node in active database.",
      nextTrigger: "Deploy Hook Sequence in 1 hr",
      fridayAssessment: `New lead added under ${newTarget.type} operations. Initial scanning active.`
    };

    // Insert into Supabase
    const { data, error } = await supabase.from('leads').insert({
      owner_id: sessionUser.id,
      name: cleanTarget.name,
      sector: cleanTarget.sector,
      stage: cleanTarget.status,
      probability: cleanTarget.signal,
      last_action: cleanTarget.lastInteraction,
      friday_status: cleanTarget.fridayAssessment,
      metadata: {
        id: cleanTarget.id,
        type: cleanTarget.type,
        valuation: cleanTarget.valuation,
        location: cleanTarget.location,
        owner: cleanTarget.owner,
        nurtureProgress: cleanTarget.nurtureProgress,
        dripStep: cleanTarget.dripStep,
        nextTrigger: cleanTarget.nextTrigger,
        fitnessGoal: '',
        ptPropensity: '',
        ptTrainerMatch: '',
        injuryHistory: ''
      }
    }).select().single();

    if (!error && data) {
      cleanTarget.db_id = data.id;
      setTargets(prev => [...prev, cleanTarget]);
      addLog(`[SYSTEM]: Registered new lead target: "${cleanTarget.name}" [${cleanTarget.type}]`);
    } else {
      console.error(error);
      addLog(`[ERROR]: Failed to persist lead target.`);
    }
    
    // Reset Form
    setNewTarget({
      name: '',
      type: 'Customer Lead',
      sector: '',
      valuation: '',
      location: '',
      owner: '',
      status: 'Outreach Phase'
    });
    setIsAddOpen(false);
  };

  const handleConquest = (lead) => {
    setBusinessInfo({
      name: lead.name,
      location: lead.location,
      sector: lead.sector,
      url: lead.url || `https://www.${lead.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      address: lead.location,
      phone: '',
      email: '',
      socials: { instagram: '', facebook: '', linkedin: '', tiktok: '' }
    });
    
    setIsScrubSuccess(false);
    setActiveTab('blueprint');
    addLog(`[SYSTEM]: Initiating active tactical conquest against target "${lead.name}"...`);
    
    setTimeout(() => {
      handleDiscovery();
    }, 250);
    
    setSelectedTarget(null);
  };

  const handleSolveObjection = (e) => {
    e.preventDefault();
    if (!objectionText.trim()) return;
    setIsSolving(true);
    setReplResponse('');

    setTimeout(() => {
      const obj = objectionText.toLowerCase();
      let rebuttal = "";

      if (obj.includes('price') || obj.includes('expensive') || obj.includes('cost')) {
        rebuttal = "F.R.I.D.A.Y. SCRIPT: 'The standard human agency markup is 400% for manual tasks. Our platform operates at 90% lower operational costs because it is algorithmic. You are not paying for agency overhead; you are buying direct organic conversions at utility pricing.'";
      } else if (obj.includes('time') || obj.includes('busy')) {
        rebuttal = "F.R.I.D.A.Y. SCRIPT: 'We require 0 hours of management. F.R.I.D.A.Y. operates entirely in the background. We plug the signal bridge directly into your CRM, mapping customer lifetime value on auto-pilot.'";
      } else if (obj.includes('trust') || obj.includes('risk') || obj.includes('guarantee')) {
        rebuttal = "F.R.I.D.A.Y. SCRIPT: 'We operate on pure performance telemetry. All leads are 100% verified via Outscraper Maps protocols before they ever drop into your active board, ensuring zero-risk delivery.'";
      } else {
        rebuttal = `F.R.I.D.A.Y. SCRIPT: 'We bypass standard sales frictions. By plugging our live neural engine into your local market, we out-campaign competitors in real-time. Let us run a complimentary 24-hour diagnostic scan.'`;
      }

      setReplResponse(rebuttal);
      setIsSolving(false);
      addLog(`[🤖 F.R.I.D.A.Y.]: objection rebuttal generated successfully.`);
    }, 800);
  };

  const handleManualDrip = (leadId) => {
    setTargets(prev => prev.map(t => {
      if (t.id === leadId) {
        const nextStep = t.dripStep < 4 ? t.dripStep + 1 : 4;
        const progressInc = Math.min(t.nurtureProgress + 20, 100);
        const interactions = [
          "Dispatched Phase 1 Cold SMS sequence.",
          "Fired Phase 2 Digital Inefficiency Audit Report via encrypted email.",
          "Delivered Phase 3 Strategic Deal Proposal with custom ROI breakdown.",
          "Transmitted Phase 4 Final LOI Contract signature pack."
        ];
        const nextTriggers = [
          "Queue Audit Report in 12 hrs",
          "Queue custom ROI pitch deck in 24 hrs",
          "Awaiting human contract sign-off",
          "Closed Won node integration"
        ];
        
        addLog(`[SYSTEM]: Manual drip dispatched for "${t.name}". Advancing to Drip ${nextStep}/4.`);
        
        return {
          ...t,
          dripStep: nextStep,
          nurtureProgress: progressInc,
          lastInteraction: interactions[nextStep - 1],
          nextTrigger: nextTriggers[nextStep - 1]
        };
      }
      return t;
    }));

    if (selectedTarget && selectedTarget.id === leadId) {
      setSelectedTarget(prev => ({
        ...prev,
        dripStep: prev.dripStep < 4 ? prev.dripStep + 1 : 4,
        nurtureProgress: Math.min(prev.nurtureProgress + 20, 100),
        lastInteraction: [
          "Dispatched Phase 1 Cold SMS sequence.",
          "Fired Phase 2 Digital Inefficiency Audit Report via encrypted email.",
          "Delivered Phase 3 Strategic Deal Proposal with custom ROI breakdown.",
          "Transmitted Phase 4 Final LOI Contract signature pack."
        ][Math.min(prev.dripStep, 3)]
      }));
    }
  };

  const getValuationSum = (colLabel) => {
    const sum = targets
      .filter(t => t.status === colLabel)
      .reduce((acc, curr) => {
        const valStr = curr.valuation.replace(/[^0-9]/g, '');
        return acc + (parseInt(valStr) || 0);
      }, 0);
    return sum > 0 ? `$${sum.toLocaleString()}` : "$0";
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Customer Lead": return "text-cyan-400 border-cyan-400/20 bg-cyan-400/5";
      case "Competitor Conquest": return "text-rose-400 border-rose-400/20 bg-rose-400/5";
      case "Joint Venture": return "text-amber-400 border-amber-400/20 bg-amber-400/5";
      default: return "text-zinc-400 border-zinc-400/10 bg-zinc-400/5";
    }
  };

  return (
    <div className="space-y-16 ive-reveal relative pb-24">
      {/* HEADER SECTION WITH AUTONOMOUS SWITCH */}
      <div className="flex justify-between items-center bg-black/20 border border-white/5 p-8 rounded-[36px] backdrop-blur-md relative overflow-hidden">
        {autonomousMode && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(245,158,11,0.03),transparent)] pointer-events-none animate-pulse" />
        )}
        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-6xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Pipeline.</h2>
            <div className="flex items-center gap-2 border border-white/10 bg-white/5 px-3 py-1 rounded-full">
              <Cpu size={12} className={autonomousMode ? "text-amber-500 animate-spin" : "text-zinc-600"} />
              <span className="text-[9px] font-black uppercase text-zinc-400 tracking-wider">
                {autonomousMode ? "F.R.I.D.A.Y. Active" : "Human Active"}
              </span>
            </div>
          </div>
          <p className="text-[9px] mono text-amber-500/60 font-bold uppercase tracking-[0.6em]">Unified Growth & Conversion Funnel</p>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center gap-6 relative z-10">
          {/* AUTONOMOUS MODE TOGGLE */}
          <div className="flex items-center gap-3 bg-zinc-900/60 border border-white/5 p-2.5 rounded-2xl">
            <span className={`text-[8px] font-black uppercase tracking-widest ${!autonomousMode ? 'text-zinc-400' : 'text-zinc-600'}`}>Manual</span>
            <button 
              onClick={() => setAutonomousMode(prev => !prev)}
              className={`w-14 h-7 rounded-full p-1 transition-all ${autonomousMode ? 'bg-amber-500' : 'bg-zinc-800'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-black transition-transform ${autonomousMode ? 'translate-x-7' : 'translate-x-0'} flex items-center justify-center`}>
                <Cpu size={10} className={autonomousMode ? "text-amber-400" : "text-zinc-600"} />
              </div>
            </button>
            <span className={`text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 ${autonomousMode ? 'text-amber-400 animate-pulse' : 'text-zinc-600'}`}>
              Autonomous
            </span>
          </div>

          <button 
            onClick={() => setIsAddOpen(true)}
            className="px-6 py-4 bg-white text-black font-black uppercase text-[9px] tracking-widest rounded-2xl flex items-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus size={12} strokeWidth={3} /> Add Target
          </button>
        </div>
      </div>

      {/* MATRIX NEON GRID SWEEPER (AUTONOMOUS GRAPHIC OVERLAY) */}
      {autonomousMode && (
        <div className="absolute inset-x-0 top-36 h-0.5 bg-gradient-to-r from-transparent via-amber-500/35 to-transparent animate-[pulse_3s_infinite] pointer-events-none" />
      )}

      {/* KANBAN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {columns.map((column, i) => {
          const leads = targets.filter(t => t.status === column.label);
          return (
            <div key={i} className="space-y-6 ive-reveal">
              {/* COLUMN HEADER */}
              <div className="flex flex-col gap-2 px-4 border-b border-white/5 pb-4">
                <div className="flex justify-between items-center">
                  <div className="text-[10px] font-black uppercase text-white tracking-widest flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${autonomousMode ? 'bg-amber-500 animate-ping' : 'bg-amber-500'}`} />
                    {column.label}
                  </div>
                  <div className="px-2.5 py-0.5 bg-white/5 border border-white/10 rounded-full text-[9px] font-black text-amber-500">
                    {leads.length}
                  </div>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-wider">Total LTV Value:</span>
                  <span className="text-[9px] font-black text-zinc-400">{getValuationSum(column.label)}</span>
                </div>
              </div>

              {/* CARDS LIST */}
              <div className={`space-y-6 min-h-[500px] p-2 rounded-[32px] border border-dashed transition-all ${autonomousMode ? 'bg-amber-500/[0.005] border-amber-500/5' : 'bg-white/[0.01] border-white/[0.02]'}`}>
                {leads.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-24 text-center space-y-3 opacity-25">
                    <Briefcase size={20} className="text-zinc-600" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Node empty</span>
                  </div>
                ) : (
                  leads.map((lead) => (
                    <div 
                      key={lead.id} 
                      className={`hud-panel p-8 bg-black/60 border rounded-[32px] group transition-all relative overflow-hidden flex flex-col justify-between h-[230px] ${autonomousMode ? 'border-amber-500/10 hover:border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.02)]' : 'border-white/5 hover:border-white/10'}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
                      
                      {/* TOP BAR: BADGES */}
                      <div className="flex justify-between items-start relative z-10">
                        <span className={`text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 border rounded-lg ${getTypeColor(lead.type)}`}>
                          {lead.type}
                        </span>
                        
                        {/* NURTURE PROGRESS GLOW */}
                        <div className="flex items-center gap-1.5 bg-black/30 border border-white/5 px-2 py-0.5 rounded-lg">
                          <Sparkles size={8} className="text-emerald-400 animate-pulse" />
                          <span className="text-[8px] font-black text-emerald-400">{lead.nurtureProgress}%</span>
                        </div>
                      </div>

                      {/* MIDDLE: INFO */}
                      <div className="space-y-1 relative z-10 pt-4 cursor-pointer" onClick={() => setSelectedTarget(lead)}>
                        <div className="flex items-center gap-2">
                          <h4 className="text-lg font-black text-white uppercase italic tracking-tight group-hover:text-amber-400 transition-colors flex items-center gap-2">
                            {lead.name}
                          </h4>
                          <Info size={10} className="text-zinc-700 group-hover:text-amber-500 transition-colors" />
                        </div>
                        <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">{lead.sector}</p>
                        <div className="flex items-center gap-4 text-[9px] font-bold text-zinc-600 uppercase tracking-wider mt-1">
                          <span className="flex items-center gap-0.5"><MapPin size={8} /> {lead.location}</span>
                          <span className="text-zinc-400 font-black">{lead.valuation}</span>
                        </div>
                      </div>

                      {/* STEP DRIP MONITOR */}
                      <div className="relative z-10 mt-2 bg-white/[0.02] border border-white/5 rounded-xl p-2 flex justify-between items-center text-[8px] uppercase tracking-wider font-bold">
                        <span className="text-zinc-500">Drip Phase:</span>
                        <span className={lead.dripStep === 4 ? "text-emerald-400" : "text-amber-500"}>
                          {lead.dripStep}/4 Dispatched
                        </span>
                      </div>

                      {/* BOTTOM ACTIONS CONTAINER */}
                      <div className="pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
                        {/* LEFT PREV BUTTON */}
                        <button
                          onClick={() => handleMove(lead.id, -1)}
                          disabled={i === 0}
                          className={`p-2 bg-white/5 border border-white/5 rounded-xl transition-all ${i === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-white/10 hover:border-amber-500/30 text-zinc-400 hover:text-white'}`}
                        >
                          <ArrowLeft size={10} />
                        </button>

                        <button 
                          onClick={() => handleManualDrip(lead.id)}
                          className="px-3 py-1.5 bg-white/5 border border-white/5 hover:border-amber-500/30 text-zinc-400 hover:text-white rounded-lg text-[7px] font-black uppercase tracking-wider transition-all"
                        >
                          Drip next
                        </button>

                        {/* RIGHT NEXT BUTTON */}
                        <button
                          onClick={() => handleMove(lead.id, 1)}
                          disabled={i === columns.length - 1}
                          className={`p-2 bg-white/5 border border-white/5 rounded-xl transition-all ${i === columns.length - 1 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-white/10 hover:border-amber-500/30 text-zinc-400 hover:text-white'}`}
                        >
                          <ArrowRight size={10} />
                        </button>
                      </div>
                    </div>
                  ))
                )}

                {/* PLUS ENTITY BUTTON */}
                <button 
                  onClick={() => {
                    setNewTarget(prev => ({ ...prev, status: column.label }));
                    setIsAddOpen(true);
                  }}
                  className="w-full py-6 border border-dashed border-white/5 hover:border-amber-500/20 rounded-[32px] text-[8px] font-black uppercase text-zinc-700 hover:text-amber-500 hover:bg-white/[0.01] transition-all flex items-center justify-center gap-2"
                >
                  <Plus size={10} strokeWidth={3} /> Add lead
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* DETAIL MODAL DRILLDOWN WITH OBJECTION REPL & DRIP VISUALIZER */}
      {selectedTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-8">
          <div className="hud-panel p-12 bg-zinc-950/95 border border-white/10 rounded-[48px] max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 relative overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.01] to-transparent pointer-events-none" />
            
            <button 
              onClick={() => {
                setSelectedTarget(null);
                setReplResponse('');
                setObjectionText('');
              }}
              className="absolute top-8 right-8 p-3 bg-white/5 border border-white/5 hover:border-white/10 text-zinc-400 hover:text-white rounded-full transition-all"
            >
              <X size={16} />
            </button>

            {/* LEFT PROFILE & DRIP SEQUENCER */}
            <div className="space-y-8">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className={`text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 border rounded-lg ${getTypeColor(selectedTarget.type)}`}>
                    {selectedTarget.type}
                  </span>
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                    Lead Identity
                  </span>
                </div>
                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter pt-2">
                  {selectedTarget.name}
                </h3>
              </div>

              {/* TARGET DETAILS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest block">Customer LTV Value</span>
                  <span className="text-sm font-black text-white tracking-tight">{selectedTarget.valuation}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest block">Geographic Proximity</span>
                  <span className="text-sm font-black text-white tracking-tight">{selectedTarget.location}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest block">Source Node</span>
                  <span className="text-sm font-black text-white tracking-tight">{selectedTarget.owner}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest block">Nurture Progress</span>
                  <span className="text-sm font-black text-emerald-400 tracking-tight">{selectedTarget.nurtureProgress}%</span>
                </div>
              </div>

              {/* DYNAMIC INDUSTRY INTEL PROFILE (Adapts perfectly to any active client niche) */}
              {(() => {
                const profile = getDynamicClientProfile(selectedTarget);
                return (
                  <div className="p-6 bg-amber-500/[0.02] border border-amber-500/10 rounded-[28px] space-y-4">
                    <div className="flex justify-between items-center text-[9px] font-black text-white uppercase tracking-[0.2em] border-b border-white/5 pb-3">
                      <span className="flex items-center gap-2 text-amber-500">
                        <Sparkles size={12} className="animate-pulse" /> {profile.title}
                      </span>
                      <span className="text-[8px] text-zinc-500 font-black">{profile.badge}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[9px] uppercase tracking-wider font-bold">
                      {profile.fields.map((f, fIdx) => (
                        <div key={fIdx} className="space-y-1">
                          <span className="text-[7px] font-black text-zinc-600 uppercase tracking-widest block">{f.label}</span>
                          <span className={`${f.label.includes('Struggle') || f.label.includes('Anxiety') || f.label.includes('Obstacle') || f.label.includes('Objection') ? 'text-red-400/80' : f.label.includes('Propensity') ? 'text-emerald-400 font-black tracking-widest' : f.label.includes('Trainer') || f.label.includes('Broker') || f.label.includes('Practitioner') || f.label.includes('Rep') ? 'text-cyan-400' : 'text-white'} italic`}>
                            {f.value}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[8px] uppercase tracking-wider font-bold">
                      <span className="text-[7px] font-black text-zinc-600 uppercase tracking-widest">{profile.historyLabel}</span>
                      <span className={`text-[7px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${profile.historyValue.toLowerCase().includes('none') ? 'text-zinc-500 border-zinc-500/10 bg-zinc-500/5' : 'text-rose-400 border-rose-400/20 bg-rose-400/5'}`}>
                        {profile.historyValue}
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* DRIP STATUS VISUALIZER */}
              <div className="p-6 bg-white/[0.01] border border-white/5 rounded-[28px] space-y-4">
                <div className="flex justify-between items-center text-[9px] font-black text-white uppercase tracking-widest">
                  <span className="flex items-center gap-2"><Mail size={12} className="text-amber-500" /> Drip Funnel Timeline</span>
                  <span className="text-zinc-500">Step {selectedTarget.dripStep} of 4</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map(s => (
                    <div 
                      key={s} 
                      className={`h-2.5 rounded-full transition-all duration-500 ${s <= selectedTarget.dripStep ? 'bg-gradient-to-r from-amber-500 to-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.3)]' : 'bg-zinc-900 border border-white/5'}`}
                    />
                  ))}
                </div>
                <div className="space-y-2 mt-2 pt-2 border-t border-white/5">
                  <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Last Drip Interaction:</div>
                  <div className="text-[9px] font-bold text-zinc-400 uppercase tracking-wide leading-relaxed">
                    "{selectedTarget.lastInteraction}"
                  </div>
                  {selectedTarget.dripStep < 4 && (
                    <div className="text-[8px] font-black text-amber-500 uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
                      <Zap size={10} className="animate-bounce" /> Next Trigger: {selectedTarget.nextTrigger}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    setSelectedTarget(null);
                    setReplResponse('');
                    setObjectionText('');
                  }}
                  className="flex-1 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-black uppercase text-[9px] tracking-widest rounded-2xl transition-all"
                >
                  Close
                </button>
                <button 
                  onClick={() => handleConquest(selectedTarget)}
                  className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 text-black font-black uppercase text-[9px] tracking-widest rounded-2xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                >
                  Conquest Blueprint
                </button>
              </div>
            </div>

            {/* RIGHT CO-PILOT DIALOG: OBJECTION HANDLER & ASYMMETRIC CLOSER */}
            <div className="space-y-8 border-l border-white/5 pl-12 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-[10px] font-black text-white uppercase tracking-widest">
                  <BrainCircuit size={16} className="text-amber-500 animate-pulse" />
                  F.R.I.D.A.Y. Nurturing Brain
                </div>
                <p className="text-[10px] text-zinc-400 font-bold leading-relaxed uppercase tracking-wide">
                  "{selectedTarget.fridayAssessment}"
                </p>

                {/* 🔮 NEURAL MONTE CARLO & MARKOV STOCHASTIC FORECASTER */}
                <div className="p-6 bg-black/40 border border-white/5 rounded-[28px] space-y-4">
                  <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-[0.15em] border-b border-white/5 pb-3">
                    <span className="flex items-center gap-2 text-cyan-400">
                      <Activity size={12} className="animate-pulse" /> 🔮 STOCHASTIC TRANSITION ENGINE
                    </span>
                    <span className="text-[7px] text-zinc-500 font-black">5,000 MONTE CARLO TRIALS</span>
                  </div>

                  {isSimulating || !simulationResult ? (
                    <div className="py-8 flex flex-col items-center justify-center space-y-3">
                      <Cpu size={18} className="text-cyan-400 animate-spin" />
                      <span className="text-[8px] font-black uppercase text-cyan-400 tracking-widest animate-pulse">Running Markov Probability Sweep...</span>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col justify-between">
                          <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Simulated Win Rate</span>
                          <span className="text-2xl font-black text-emerald-400 italic tracking-tight pt-1">
                            {simulationResult.winRate}%
                          </span>
                        </div>
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col justify-between">
                          <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Expected Value (EV)</span>
                          <span className="text-xl font-black text-white tracking-tight pt-1">
                            ${simulationResult.expectedRevenue}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[7px] font-black uppercase tracking-widest text-zinc-500">
                          <span>Optimal Markov Transition Path</span>
                          <span className="text-cyan-400 font-bold">92% path efficiency</span>
                        </div>
                        <div className="text-[8px] font-black text-zinc-400 uppercase tracking-widest bg-zinc-950 p-2.5 rounded-lg border border-white/5 text-center italic">
                          {simulationResult.optimalPath}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[7px] uppercase tracking-wider font-bold">
                        <span className="text-zinc-600 font-black tracking-widest">Max Drop-Off Risk Stage:</span>
                        <span className="text-red-400 px-2 py-0.5 bg-red-400/5 border border-red-400/20 rounded font-black">
                          {simulationResult.highestRiskState} Drop-off
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* THE OBJECTION HANDLER REPL */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div>
                    <h5 className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Objection Handler REPL</h5>
                    <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-wide mt-1">
                      Type any objection they raise (e.g. \"price\", \"trust\", \"busy\") to synthesize the asymmetric rebuttal script.
                    </p>
                  </div>
                  <form onSubmit={handleSolveObjection} className="flex gap-3">
                    <input 
                      type="text"
                      value={objectionText}
                      onChange={(e) => setObjectionText(e.target.value)}
                      placeholder="e.g. objection: too expensive..."
                      className="flex-1 bg-white/[0.02] border border-white/10 rounded-xl py-3 px-4 text-xs font-bold text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                    />
                    <button 
                      type="submit" 
                      disabled={isSolving || !objectionText.trim()}
                      className="p-3.5 bg-amber-500 hover:bg-amber-600 text-black rounded-xl transition-all flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Send size={12} strokeWidth={3} />
                    </button>
                  </form>

                  {/* REPL OUTPUT SCREEN */}
                  {isSolving && (
                    <div className="p-4 bg-white/[0.01] border border-dashed border-white/10 rounded-xl flex items-center gap-3">
                      <Cpu size={12} className="text-amber-500 animate-spin" />
                      <span className="text-[8px] font-black uppercase text-amber-500 tracking-wider">Solving Objection...</span>
                    </div>
                  )}

                  {!isSolving && replResponse && (
                    <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-[20px] space-y-2 animate-fadeIn">
                      <div className="text-[8px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
                        <CheckCircle size={10} /> Script Generated
                      </div>
                      <p className="text-[10px] font-bold text-zinc-300 uppercase tracking-wide leading-relaxed italic">
                        {replResponse}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* MANUAL ACTION HUB */}
              <div className="pt-6 border-t border-white/5 space-y-4">
                <div>
                  <h5 className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Nurture Actions</h5>
                  <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-wide mt-1">
                    {autonomousMode 
                      ? "🤖 F.R.I.D.A.Y. Co-Pilot is dripping this target autonomously." 
                      : "👤 Manual command. Trigger next step to gain the sale."}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => handleManualDrip(selectedTarget.id)}
                    disabled={selectedTarget.dripStep === 4}
                    className="flex-1 py-4 bg-white text-black font-black uppercase text-[8px] tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 hover:bg-amber-500 disabled:opacity-20 disabled:cursor-not-allowed"
                  >
                    <Mail size={12} /> Dispatch Drip Step
                  </button>
                  
                  {autonomousMode ? (
                    <button 
                      onClick={() => setAutonomousMode(false)}
                      className="px-6 py-4 bg-zinc-900 border border-white/10 text-white font-black uppercase text-[8px] tracking-widest rounded-xl transition-all hover:bg-red-950/20 hover:text-red-500 hover:border-red-500/20"
                    >
                      Override
                    </button>
                  ) : (
                    <button 
                      onClick={() => setAutonomousMode(true)}
                      className="px-6 py-4 bg-amber-500/10 border border-amber-500/20 text-amber-500 font-black uppercase text-[8px] tracking-widest rounded-xl transition-all hover:bg-amber-500 hover:text-black animate-pulse"
                    >
                      Delegate to AI
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD TARGET MODAL / DRAWER */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-8">
          <form 
            onSubmit={handleAddTarget}
            className="hud-panel p-12 bg-zinc-950 border border-white/10 rounded-[48px] max-w-lg w-full space-y-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            
            <button 
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="absolute top-8 right-8 p-3 bg-white/5 border border-white/5 hover:border-white/10 text-zinc-400 hover:text-white rounded-full transition-all"
            >
              <X size={16} />
            </button>

            <div className="space-y-2">
              <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter flex items-center gap-3">
                <Target className="text-amber-500" size={24} /> Add Active Lead
              </h3>
              <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">
                Insert a new targeted consumer lead or partner under active sales nurturing.
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Lead Name</label>
                  <input 
                    type="text" 
                    value={newTarget.name}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, name: e.target.value }))}
                    required
                    placeholder="e.g. Sarah Jenkins..."
                    className="w-full bg-white/[0.02] border border-white/10 rounded-[18px] py-5 px-6 text-xs font-bold text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Lead Category</label>
                  <select 
                    value={newTarget.type}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full bg-zinc-900 border border-white/10 rounded-[18px] py-5 px-6 text-xs font-black uppercase text-white outline-none focus:border-amber-500/40 transition-all"
                  >
                    <option value="Customer Lead">Customer Lead</option>
                    <option value="Competitor Conquest">Competitor Conquest</option>
                    <option value="Joint Venture">Joint Venture</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Service Sought / Campaign</label>
                  <input 
                    type="text" 
                    value={newTarget.sector}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, sector: e.target.value }))}
                    required
                    placeholder="e.g. Premium Plan Intake..."
                    className="w-full bg-white/[0.02] border border-white/10 rounded-[18px] py-5 px-6 text-xs font-bold text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Customer Lifetime Value (LTV)</label>
                  <input 
                    type="text" 
                    value={newTarget.valuation}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, valuation: e.target.value }))}
                    placeholder="e.g. $4,800..."
                    className="w-full bg-white/[0.02] border border-white/10 rounded-[18px] py-5 px-6 text-xs font-bold text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Proximity / Distance</label>
                  <input 
                    type="text" 
                    value={newTarget.location}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g. 2.1 miles away..."
                    className="w-full bg-white/[0.02] border border-white/10 rounded-[18px] py-5 px-6 text-xs font-bold text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Source Node</label>
                  <input 
                    type="text" 
                    value={newTarget.owner}
                    onChange={(e) => setNewTarget(prev => ({ ...prev, owner: e.target.value }))}
                    placeholder="e.g. Ad Click Inflow..."
                    className="w-full bg-white/[0.02] border border-white/10 rounded-[18px] py-5 px-6 text-xs font-bold text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Initial Pipeline Stage</label>
                <select 
                  value={newTarget.status}
                  onChange={(e) => setNewTarget(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full bg-zinc-900 border border-white/10 rounded-[18px] py-5 px-6 text-xs font-black uppercase text-white outline-none focus:border-amber-500/40 transition-all"
                >
                  {columns.map((col, idx) => (
                    <option key={idx} value={col.label}>{col.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="flex-1 py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-black uppercase text-[10px] tracking-widest rounded-2xl transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 py-5 bg-amber-500 hover:bg-amber-600 text-black font-black uppercase text-[10px] tracking-widest rounded-2xl transition-all shadow-[0_0_30px_rgba(245,158,11,0.2)]"
              >
                Register Lead
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
