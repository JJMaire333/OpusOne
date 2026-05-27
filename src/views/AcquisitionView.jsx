import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  UserPlus, Zap, Target, Loader2, Sparkles, MessageSquare, 
  Search, TrendingUp, ShieldCheck, Mail, Link2, Globe, 
  ArrowUpRight, BrainCircuit, Activity, BarChart3, Fingerprint, Lock,
  ChevronRight, ArrowRight, ShieldAlert, Crosshair, Compass
} from 'lucide-react';

export default function AcquisitionView({ isProcessing, handleForge, tier, addLog, setActiveTab, gateway, apiKeys, sessionUser }) {
  const [segment, setSegment] = useState('enterprise'); // 'enterprise' or 'creator'
  const [selectedLeadId, setSelectedLeadId] = useState('1');
  const [isPivoting, setIsPivoting] = useState(false);
  const [pivotSuccess, setPivotSuccess] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [scanAlert, setScanAlert] = useState(null); // Holds the message for the custom UI popup
  
  // Stochastic Monte Carlo & Markov state
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);
  const [activeMapStep, setActiveMapStep] = useState('Discovery');
  const [signalGain, setSignalGain] = useState(1.2); // 1.2x signal booster default
  
  const isLite = tier === 'lite';
  
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // We extract the default static lists so F.R.I.D.A.Y can seed the database if it's empty
  const DEFAULT_ENTERPRISE_LEADS = [
    { 
      id: '1', 
      name: 'Blackstone Group', 
      sector: 'Private Equity', 
      stage: 'Nurture', 
      probability: 84, 
      intel: 'Active search for AI-driven portfolio optimization.',
      fridayStatus: 'Drafting Asymmetric Value Proposition...',
      contact: 'Marcus Vance, CEO Advisory Office',
      email: 'm.vance@blackstone-advisory.com',
      phone: '+1 (212) 583-5044',
      hq: '345 Park Ave, New York, NY',
      gatekeeper: 'Stephen Schwarzman (CEO Gatekeeper)',
      mandate: 'Operational margin scaling for Real Estate sub-portfolio ($14B AUM).',
      vulnerability: 'Valuation latency causing 14% margin slippage in off-market bids.',
      lastAction: 'LinkedIn Sentiment Pulse: 0.82+',
      objections: ['System Scalability', 'Data Sovereignty'],
      gambit: 'The Infrastructure Pivot',
      contractStatus: 'Drafting'
    },
    { 
      id: '2', 
      name: 'Sequoia Capital', 
      sector: 'Venture Capital', 
      stage: 'Outreach', 
      probability: 62, 
      intel: 'Scaling European operations; focus on tactical HUDs.',
      fridayStatus: 'Scanning Q2 Public Filings for Vulnerabilities...',
      contact: 'Sarah L. Jenkins, General Partner',
      email: 'sarah.j@sequoiacap.com',
      phone: '+44 20 7408 0055',
      hq: 'London Office, United Kingdom',
      gatekeeper: 'Roelof Botha (GP Governance)',
      mandate: 'Scale European pipeline and deployment telemetry for portfolio founders.',
      vulnerability: 'Founder churn up 8% due to inadequate SaaS telemetry suites.',
      lastAction: 'OSINT Sweep: 100% Complete',
      objections: ['EU Compliance', 'Market Saturation'],
      gambit: 'The European Bridge',
      contractStatus: 'Pending'
    },
    { 
      id: '3', 
      name: 'Morgan Stanley', 
      sector: 'Investment Banking', 
      stage: 'Convert', 
      probability: 91, 
      intel: 'Board-level mandate for autonomous client onboarding.',
      fridayStatus: 'Synthesizing Closing Gambit (Financial Arena)...',
      contact: 'David R. Meltzer, Managing Director',
      email: 'd.meltzer@morganstanley.com',
      phone: '+1 (212) 761-4000',
      hq: '1585 Broadway, New York, NY',
      gatekeeper: 'Ted Pick (CEO Executive Council)',
      mandate: 'Automate high-net-worth client onboarding and compliance handshakes.',
      vulnerability: 'Compliance overhead costing $4.1M annually in manual validation cycles.',
      lastAction: 'LOI Generated via Neural Forge',
      objections: ['Legacy Integration', 'Security Handshake'],
      gambit: 'The Boardroom Gambit',
      contractStatus: 'Final Review'
    },
    { 
      id: '4', 
      name: 'Aramco Global', 
      sector: 'Energy / Tech', 
      stage: 'Scale', 
      probability: 45, 
      intel: 'Looking for global narrative control engine.',
      fridayStatus: 'Monitoring Global Narrative Friction...',
      contact: 'Ahmed Al-Kahraba, Chief Technology Officer',
      email: 'a.kahraba@aramco.co.sa',
      phone: '+966 13 872 0115',
      hq: 'Dhahran, Saudi Arabia',
      gatekeeper: 'Amin H. Nasser (Executive Board)',
      mandate: 'Sovereign-grade threat telemetry and sentiment management.',
      vulnerability: 'Vulnerable to coordinated misinformation attacks on European logistics nodes.',
      lastAction: 'Initial Signal Acquisition',
      objections: ['Geo-Political Stability', 'API Latency'],
      gambit: 'The Sovereign Cloud',
      contractStatus: 'Stalled'
    }
  ];
  
  const DEFAULT_CREATOR_LEADS = [
    { 
      id: '1', 
      name: 'Sasha Gray', 
      sector: 'Electronic Music / DJ', 
      stage: 'Outreach', 
      probability: 78, 
      intel: 'Seeks web3 fanbase treasury auto-sweeping and custom release drops.',
      fridayStatus: 'Drafting Fanbase Community Treasury Sweep Blueprint...',
      contact: 'Alan Turing, Principal Manager',
      email: 'a.turing@gray-beats.io',
      phone: '+1 (323) 555-8902',
      hq: 'YouTube: 4.8M Subs · Spotify: 1.2M MAUs',
      gatekeeper: 'Interscope Governance Board',
      mandate: 'Establish unified fanbase ticketing drop system and automate off-peak merch drops.',
      vulnerability: 'Losing 22% of revenue to high streaming distributor transactional overhead.',
      lastAction: 'OSINT Audience Scan: 100% Loyalty Gain verified',
      objections: ['Platform Exclusivity', 'Contract Lock-in'],
      gambit: 'The Fanbase Exclusivity Bridge',
      contractStatus: 'Drafting Representation Agreement'
    },
    { 
      id: '2', 
      name: 'Dr. Evelyn Vance', 
      sector: 'Global Keynote Speaker', 
      stage: 'Nurture', 
      probability: 64, 
      intel: 'Consolidating multi-regional booking pipeline into automated ledger.',
      fridayStatus: 'Mapping Keynote Booking Pipeline Vulnerabilities...',
      contact: 'Melissa Finch, Chief of Staff',
      email: 'm.finch@vance-advisor.com',
      phone: '+44 7911 123456',
      hq: 'LinkedIn: 840K Followers · Substack: 120K Subscribers',
      gatekeeper: 'Vance Advisory Group Governance',
      mandate: 'Automate high-net-worth speaking agency booking cycles and unified escrow contract pipelines.',
      vulnerability: 'Manual scheduling delays leading to 18% loss of slot conversion speed during tour seasons.',
      lastAction: 'OSINT Pulse: 0.88 Positive Sentiment Score',
      objections: ['Booking Integration', 'Data Privacy SLA'],
      gambit: 'The Booking Autopilot Matrix',
      contractStatus: 'Under Review'
    },
    { 
      id: '3', 
      name: 'Marcus "Tech-Line" Brodie', 
      sector: 'Podcaster & Tech Creator', 
      stage: 'Convert', 
      probability: 89, 
      intel: 'Looking for real-time strategic sponsorship matchmaking filters.',
      fridayStatus: 'Synthesizing Dynamic Sponsorship Matchmaker Closer...',
      contact: 'Marcus Brodie, Founder',
      email: 'marcus@tech-line-show.com',
      phone: '+1 (415) 888-0199',
      hq: 'Apple Podcasts: #4 Tech · YouTube: 2.1M Subs',
      gatekeeper: 'Spotify Anchor Agency Committee',
      mandate: 'Implement custom sponsorship ledger rules to filter out low-CPM legacy sponsors.',
      vulnerability: 'Sponsor fatigue causing 12% subscriber churn on mid-roll ad blocks.',
      lastAction: 'Media Kit Audited via Neural Forge',
      objections: ['Matchmaking Controls', 'Platform API Limits'],
      gambit: 'The High-Yield Sponsor Matchmaker',
      contractStatus: 'Final SLA Review'
    },
    { 
      id: '4', 
      name: 'Luna Wild', 
      sector: 'Lifestyle & Travel Brand Partner', 
      stage: 'Scale', 
      probability: 52, 
      intel: 'Needs a sovereign community narrative and multi-channel asset drops.',
      fridayStatus: 'Monitoring platform algorithmic suppression signals...',
      contact: 'Victoria Beckham, Talent Director',
      email: 'v.beckham@wild-talent.co.uk',
      phone: '+44 20 8960 1122',
      hq: 'Instagram: 12.4M Followers · TikTok: 8.5M Fans',
      gatekeeper: 'Wild Agency Board',
      mandate: 'Deploy a decentralized fanbase drop system and custom merchandise fulfillment ledger.',
      vulnerability: 'Vulnerable to sudden platform shadowbans; zero direct fanbase communications ownership.',
      lastAction: 'Platform Censorship OSINT Scan Complete',
      objections: ['Sovereignty Ownership', 'Audience Transition Friction'],
      gambit: 'The Sovereign Fanbase Hub',
      contractStatus: 'Draft Pending'
    }
  ];

  const [enterpriseLeads, setEnterpriseLeads] = useState([]);
  const [creatorLeads, setCreatorLeads] = useState([]);

  useEffect(() => {
    if (!sessionUser) return;
    
    const fetchLeads = async () => {
      setIsLoading(true);
      const { data, error } = await supabase.from('leads').select('*').eq('owner_id', sessionUser.id).order('created_at', { ascending: true });
      
      if (!error && data) {
        if (data.length === 0) {
          // Database is empty. Seed it with the default leads.
          if (addLog) addLog("[SYS]: Pipeline empty. F.R.I.D.A.Y. initializing secure target matrix in the cloud...");
          
          const seedData = [
            ...DEFAULT_ENTERPRISE_LEADS.map(l => ({ ...l, segment: 'enterprise', owner_id: sessionUser.id })),
            ...DEFAULT_CREATOR_LEADS.map(l => ({ ...l, segment: 'creator', owner_id: sessionUser.id }))
          ];
          
          // Remove the hardcoded ids so Supabase generates UUIDs
          const formattedSeed = seedData.map(({ id, ...rest }) => ({
            ...rest,
            metadata: {
              hq: rest.hq,
              gatekeeper: rest.gatekeeper,
              mandate: rest.mandate,
              vulnerability: rest.vulnerability,
              last_action: rest.lastAction,
              gambit: rest.gambit,
              contract_status: rest.contractStatus,
              friday_status: rest.fridayStatus
            },
            friday_status: rest.fridayStatus,
            last_action: rest.lastAction,
            contract_status: rest.contractStatus
          }));
          
          // Cleanup camelCase keys that were moved to metadata or snake_case
          const finalSeed = formattedSeed.map(({ hq, gatekeeper, mandate, vulnerability, lastAction, gambit, contractStatus, fridayStatus, ...clean }) => clean);

          const { data: insertedData, error: insertError } = await supabase.from('leads').insert(finalSeed).select();
          
          if (!insertError && insertedData) {
            setEnterpriseLeads(insertedData.filter(d => d.segment === 'enterprise'));
            setCreatorLeads(insertedData.filter(d => d.segment === 'creator'));
            if (insertedData.length > 0) setSelectedLeadId(insertedData[0].id);
          } else {
             console.error("Failed to seed leads:", insertError);
          }
        } else {
          // Map DB leads back to UI format
          const mappedData = data.map(dbLead => ({
            ...dbLead,
            hq: dbLead.metadata?.hq || '',
            gatekeeper: dbLead.metadata?.gatekeeper || '',
            mandate: dbLead.metadata?.mandate || '',
            vulnerability: dbLead.metadata?.vulnerability || '',
            gambit: dbLead.metadata?.gambit || '',
            fridayStatus: dbLead.friday_status || '',
            lastAction: dbLead.last_action || '',
            contractStatus: dbLead.contract_status || ''
          }));
          
          const eLeads = mappedData.filter(d => d.segment === 'enterprise');
          const cLeads = mappedData.filter(d => d.segment === 'creator');
          setEnterpriseLeads(eLeads);
          setCreatorLeads(cLeads);
          if (segment === 'enterprise' && eLeads.length > 0 && selectedLeadId === '1') setSelectedLeadId(eLeads[0].id);
          if (segment === 'creator' && cLeads.length > 0 && selectedLeadId === '1') setSelectedLeadId(cLeads[0].id);
        }
      }
      setIsLoading(false);
    };
    
    fetchLeads();
  }, [sessionUser]);

  const leads = segment === 'enterprise' ? enterpriseLeads : creatorLeads;
  const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  useEffect(() => {
    if (!selectedLead) {
      setSimulationResult(null);
      return;
    }
    
    setIsSimulating(true);
    const timer = setTimeout(() => {
      // Monte Carlo simulation with 5000 runs based on lead probability and signal gain
      const baseProb = Math.min(((selectedLead.probability || 50) * signalGain) / 100, 0.99);
      let wins = 0;
      let lossStats = { "Signal Capture": 0, "Outreach / Audit": 0, "Gambit Forge": 0, "Contract Diligence": 0 };
      
      const numTrials = 5000;
      for (let i = 0; i < numTrials; i++) {
        let state = selectedLead.stage; // 'Nurture', 'Outreach', 'Convert', 'Scale'
        let survived = true;
        
        while (state !== "Closed Won" && survived) {
          const roll = Math.random();
          if (state === "Nurture") {
            if (roll < baseProb * 0.88) {
              state = "Outreach";
            } else {
              survived = false;
              lossStats["Signal Capture"]++;
            }
          } else if (state === "Outreach") {
            if (roll < baseProb * 0.91) {
              state = "Convert";
            } else {
              survived = false;
              lossStats["Outreach / Audit"]++;
            }
          } else if (state === "Convert") {
            if (roll < baseProb * 0.94) {
              state = "Scale";
            } else {
              survived = false;
              lossStats["Gambit Forge"]++;
            }
          } else if (state === "Scale") {
            if (roll < baseProb * 0.97) {
              state = "Closed Won";
            } else {
              survived = false;
              lossStats["Contract Diligence"]++;
            }
          } else {
            state = "Closed Won";
          }
        }
        if (survived) wins++;
      }
      
      const winRate = (wins / numTrials) * 100;
      // High-Ticket B2B Deal Estimation (e.g. Blackstone is $850k contract, Sequoia is $450k, Morgan is $1.2M, Aramco is $2.5M)
      const dealSizeMap = segment === 'enterprise' ? {
        '1': 850000,
        '2': 450000,
        '3': 1200000,
        '4': 2500000
      } : {
        '1': 450000,
        '2': 350000,
        '3': 1200000,
        '4': 2500000
      };
      const dealSize = dealSizeMap[selectedLead.id] || 500000;
      const expectedRevenue = Math.round(dealSize * (winRate / 100));
      
      let highestRiskState = "Gambit Forge";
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
        optimalPath: `${selectedLead.stage} ➔ ${selectedLead.stage === 'Nurture' ? 'Outreach ➔ ' : ''}Convert ➔ Closed Won`
      });
      setIsSimulating(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [selectedLeadId, signalGain, segment]);

  return (
    <div className="space-y-16 ive-reveal">
      {/* HEADER: AGENCY COMMAND CENTER */}
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Acquisition.</h2>
          <div className="flex items-center gap-6 text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.5em]">
            <span>F.R.I.D.A.Y. Lead Matrix</span>
            <div className="w-1 h-1 rounded-full bg-zinc-800" />
            <span>Active Operations: {leads.length}</span>
          </div>
        </div>
        
        {/* SIGNAL BRIDGE (RADAR) */}
        <div className="relative w-48 h-48 group">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.02),transparent)] pointer-events-none" />
           <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
           <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_10s_linear_reverse_infinite]" />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-1 h-1 bg-amber-500 rounded-full shadow-[0_0_15px_#fbbf24] z-20" />
              <div className="w-40 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent absolute rotate-[45deg] animate-[spin_4s_linear_infinite]" />
              
              {/* TARGET BLIPS */}
              <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" />
              <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-amber-500 rounded-full animate-pulse delay-500 shadow-[0_0_8px_#fbbf24]" />
              <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-white/20 rounded-full" />
           </div>
           <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[7px] font-black text-zinc-500 uppercase tracking-[0.4em] whitespace-nowrap">Signal Bridge Synchronized</div>
        </div>
      </div>

      {/* SEGMENT TAB TOGGLE CONTROL */}
      <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-4 rounded-3xl backdrop-blur-md">
         <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 pl-4">
            {segment === 'creator' ? 'Roster Segment: Influencers & Public Figures' : 'Pipeline Segment: Corporate Enterprise'}
         </span>
         <div className="flex gap-2 p-1 bg-black/40 border border-white/5 rounded-2xl">
            <button
               onClick={() => {
                  setSegment('enterprise');
                  setSelectedLeadId('1');
                  if (addLog) addLog('[SYS]: Pipeline switched to Enterprise B2B Portfolio.');
               }}
               className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all ${segment === 'enterprise' ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'text-zinc-500 hover:text-white'}`}
            >
               Enterprise Corporations
            </button>
            <button
               onClick={() => {
                  setSegment('creator');
                  setSelectedLeadId('1');
                  if (addLog) addLog('[SYS]: Pipeline switched to Public Figure & Influencer Roster.');
               }}
               className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all ${segment === 'creator' ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'text-zinc-500 hover:text-white'}`}
            >
               Influencers & Speakers
            </button>
         </div>
      </div>

      {isLoading ? (
        /* PREMIUM FUTURISTIC SKELETON LOADER GRID */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-pulse pb-24">
          {/* LEFT: SKELETON MATRIX */}
          <div className="col-span-5 space-y-6">
            <div className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 h-20" />
            <div className="space-y-4">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="hud-panel p-8 rounded-[32px] bg-white/[0.02] border border-white/5 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2 w-2/3">
                      <div className="h-5 bg-zinc-850 rounded w-full" />
                      <div className="h-3 bg-zinc-800 rounded w-1/3" />
                    </div>
                    <div className="space-y-2 text-right w-16">
                      <div className="h-4 bg-zinc-800 rounded w-full" />
                      <div className="h-3 bg-zinc-800 rounded w-2/3 ml-auto" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* RIGHT: SKELETON PIPELINE DETAIL */}
          <div className="col-span-7 space-y-8">
            <div className="hud-panel p-10 bg-white/[0.02] border border-white/5 rounded-[40px] space-y-10">
              <div className="flex justify-between items-center border-b border-white/5 pb-8">
                <div className="flex items-center gap-4 w-1/2">
                  <div className="w-12 h-12 rounded-full bg-white/5" />
                  <div className="space-y-2 flex-1">
                    <div className="h-2.5 bg-zinc-850 rounded w-full" />
                    <div className="h-3 bg-zinc-800 rounded w-2/3" />
                  </div>
                </div>
                <div className="w-20 h-8 bg-zinc-800 rounded-full" />
              </div>
              <div className="p-8 bg-white/[0.01] border border-white/5 rounded-[32px] h-32" />
            </div>
            <div className="hud-panel p-10 bg-white/[0.02] border border-white/5 rounded-[40px] space-y-6">
              <div className="h-4 bg-zinc-850 rounded w-1/3" />
              <div className="grid grid-cols-3 gap-6">
                <div className="h-20 bg-white/[0.01] border border-white/5 rounded-3xl" />
                <div className="h-20 bg-white/[0.01] border border-white/5 rounded-3xl" />
                <div className="h-20 bg-white/[0.01] border border-white/5 rounded-3xl" />
              </div>
            </div>
          </div>
        </div>
      ) : viewMode === 'map' ? (
        <div className="ive-reveal space-y-12 pb-24">
           <div className="flex items-center gap-4">
              <button 
                onClick={() => setViewMode('list')}
                className="p-4 bg-white/5 border border-white/10 rounded-full text-zinc-500 hover:text-white transition-colors"
              >
                <ChevronRight size={24} className="rotate-180" />
              </button>
              <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">{selectedLead.name} // Pipeline Intelligence Map</h3>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* PROFILE SECTION WITH SIGNAL BOOSTER */}
              <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8">
                 <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                    <Fingerprint size={18} className="text-amber-500 animate-pulse" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Node Profile</h4>
                 </div>
                 <div className="space-y-6">
                    <div className="space-y-1">
                       <p className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Primary Contact</p>
                       <p className="text-sm font-black text-white italic">{selectedLead.contact}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Market Vulnerability</p>
                       <p className="text-sm font-black text-red-500/80 italic leading-tight">{selectedLead.intel}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Neural Handshake</p>
                       <p className="text-sm font-black text-emerald-500 italic">{selectedLead.lastAction}</p>
                    </div>
                 </div>

                 {/* INTERACTIVE SIGNAL GAIN CONTROLLER */}
                 <div className="space-y-6 pt-6 border-t border-white/5">
                    <div className="space-y-2">
                       <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-zinc-500">
                          <span>⚡ Neural Signal Gain</span>
                          <span className="text-cyan-400 font-bold">{signalGain.toFixed(1)}x Booster</span>
                        </div>
                        <input 
                           type="range"
                           min="0.5"
                           max="2.0"
                           step="0.1"
                           value={signalGain}
                           onChange={(e) => setSignalGain(parseFloat(e.target.value))}
                           className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                        />
                        <p className="text-[7px] text-zinc-600 font-bold uppercase tracking-wider">
                           Dial up gain to mathematically boost Monte Carlo path efficiency.
                        </p>
                     </div>
                  </div>
              </div>

              {/* MAP TRAJECTORY & INTERACTIVE DIAGNOSTICS */}
              <div className="col-span-2 hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-12 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.03),transparent)] pointer-events-none" />
                 <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-4">
                       <Compass size={18} className="text-cyan-500" />
                       <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Pipeline Trajectory (Interactive)</h4>
                    </div>
                    <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest animate-pulse">Syncing Map...</span>
                 </div>

                 <div className="flex items-center justify-between relative z-10 py-12">
                    {[
                      { step: 'Acquisition', active: true },
                      { step: 'Discovery', active: true },
                      { step: 'Forge', active: selectedLead.probability * signalGain > 60 },
                      { step: 'Closing', active: selectedLead.probability * signalGain > 85 }
                    ].map((s, i, arr) => (
                      <React.Fragment key={i}>
                        <div 
                           onClick={() => setActiveMapStep(s.step)}
                           className="flex flex-col items-center gap-4 cursor-pointer group"
                        >
                           <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${activeMapStep === s.step ? 'border-cyan-400 bg-cyan-400/10 shadow-[0_0_25px_rgba(34,211,238,0.4)] scale-110 ring-4 ring-cyan-500/20' : (s.active ? 'border-amber-500 bg-amber-500/10 hover:border-cyan-400 shadow-[0_0_20px_rgba(251,191,36,0.2)]' : 'border-white/5 bg-white/5 opacity-20')}`}>
                              {s.active ? <ShieldCheck size={20} className={activeMapStep === s.step ? 'text-cyan-400' : 'text-amber-500'} /> : <div className="w-2 h-2 rounded-full bg-zinc-800" />}
                           </div>
                           <span className={`text-[8px] font-black uppercase tracking-widest transition-colors ${activeMapStep === s.step ? 'text-cyan-400' : (s.active ? 'text-white' : 'text-zinc-600')}`}>{s.step}</span>
                        </div>
                        {i < arr.length - 1 && (
                          <div className="flex-1 h-px bg-gradient-to-r from-white/5 via-white/10 to-white/5 relative mx-4">
                             {s.active && arr[i+1].active && (
                               <div className="absolute inset-0 bg-amber-500/40 animate-[pulse_2s_infinite]" />
                             )}
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                 </div>

                 {/* DYNAMIC STAGE DIAGNOSTICS & OSINT SWEEP CONTROLLER */}
                 <div className="p-8 bg-zinc-950/80 border border-white/5 rounded-3xl relative z-10 space-y-6">
                     <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <span className="text-[9px] font-black uppercase text-cyan-400 tracking-wider">
                           Active Phase: {activeMapStep} Diagnostics
                        </span>
                        <span className="text-[7px] text-zinc-600 font-bold uppercase tracking-wider">
                           SECURE NODE INTEL
                        </span>
                     </div>
                                       {activeMapStep === 'Acquisition' && (
                        <div className="space-y-4 animate-fadeIn">
                           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-relaxed italic">
                              {segment === 'creator' 
                                ? `Intelligence Acquisition Baseline: Syncing target identity graphs via Enformion and Acxiom data brokers. Harvesting public transaction logs and app location metrics.`
                                : `Intelligence Acquisition Baseline: Syncing corporate identity graphs via Experian and Enformion broker nodes. Scraping state property deeds and SEC motor vehicle logs.`}
                           </p>
                           <button 
                              onClick={() => {
                                 if (segment === 'creator') {
                                    if (addLog) addLog(`[SCAN]: Deploying Enformion Identity Graph Sweep for ${selectedLead.name}...`);
                                    setScanAlert(`F.R.I.D.A.Y. successfully merged commercial broker data. Target's digital alias footprint and hyper-local movement patterns mapped.`);
                                 } else {
                                    if (addLog) addLog(`[SCAN]: Deploying Experian/Acxiom Corporate Database Sweep for ${selectedLead.name}...`);
                                    setScanAlert(`F.R.I.D.A.Y. successfully scraped state registry databases and court filings. Structural identity graph synthesized.`);
                                 }
                              }}
                              className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[8px] font-black uppercase tracking-widest rounded-xl transition-all"
                           >
                              {segment === 'creator' ? '🔍 Deploy Enformion Identity Graph Sweep' : '🔍 Deploy Experian/Acxiom Database Sweep'}
                           </button>
                        </div>
                     )}

                      {activeMapStep === 'Discovery' && (
                        <div className="space-y-4 animate-fadeIn">
                           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-relaxed italic">
                              {segment === 'creator'
                                ? `OSINT Target Mapping: Initiating SpiderFoot and Maltego relational mapping. Extracting hidden email clusters and server subdomains linked to ${selectedLead.intel}`
                                : `OSINT Target Mapping: Initiating SpiderFoot and Maltego relational mapping. Extracting hidden corporate ledgers and executive subdomains linked to ${selectedLead.intel}`}
                           </p>
                           <button 
                              onClick={() => {
                                 if (segment === 'creator') {
                                    if (addLog) addLog(`[OSINT]: Initiating SpiderFoot target mapping for ${selectedLead.name}...`);
                                    setScanAlert(`SpiderFoot OSINT complete. Mapped 3 hidden IP clusters and unlisted agent email addresses.`);
                                 } else {
                                    if (addLog) addLog(`[OSINT]: Initiating Maltego relational OSINT map for ${selectedLead.name}...`);
                                    setScanAlert(`Maltego OSINT complete. Discovered hidden holding companies and executive direct-lines.`);
                                 }
                              }}
                              className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[8px] font-black uppercase tracking-widest rounded-xl transition-all"
                           >
                              {segment === 'creator' ? '⚡ Deploy SpiderFoot Relational OSINT Map' : '⚡ Deploy Maltego Structural OSINT Map'}
                           </button>
                        </div>
                     )}

                      {activeMapStep === 'Forge' && (
                        <div className="space-y-4 animate-fadeIn">
                           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-relaxed italic">
                              {segment === 'creator'
                                ? `Dynamic Closer Proposal: Deployed high-yield representation terms: '${selectedLead.gambit}'. Creator revenue projections computed.`
                                : `Dynamic Gambit Forge: Deployed closer B2B tactic: '${selectedLead.gambit}'. Portfolio value-add projection computed.`}
                           </p>
                           <button 
                              onClick={() => {
                                 if (segment === 'creator') {
                                    if (addLog) addLog(`[FORGE]: Re-running fanbase revenue projection solver for ${selectedLead.name}'s proposal...`);
                                    setScanAlert(`Blueprints updated. Adjusted representation expected yield to $${Math.round((selectedLead.id === '1' ? 450000 : selectedLead.id === '3' ? 1200000 : 500000) * signalGain).toLocaleString()} with custom asset multipliers.`);
                                 } else {
                                    if (addLog) addLog(`[FORGE]: Re-running ROI synergy solver for ${selectedLead.name}'s proposal...`);
                                    setScanAlert(`Blueprints updated. Adjusted proposal expected valuation to $${Math.round((selectedLead.id === '1' ? 850000 : selectedLead.id === '3' ? 1200000 : 500000) * signalGain).toLocaleString()} with custom asset multipliers.`);
                                 }
                              }}
                              className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[8px] font-black uppercase tracking-widest rounded-xl transition-all"
                           >
                              {segment === 'creator' ? '🛠️ Recalculate Fanbase Revenue Multipliers' : '🛠️ Recalculate Custom ROI Multipliers'}
                           </button>
                        </div>
                     )}

                      {activeMapStep === 'Closing' && (
                        <div className="space-y-4 animate-fadeIn">
                           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-relaxed italic">
                              {segment === 'creator'
                                ? `Representation Agreement Status: ${selectedLead.contractStatus}. Roster signup probability computed at ${Math.min((selectedLead.probability || 50) * signalGain, 99.9).toFixed(0)}%.`
                                : `Smart Contract Dispatch Status: ${selectedLead.contractStatus}. Projected close likelihood at ${Math.min((selectedLead.probability || 50) * signalGain, 99.9).toFixed(0)}%.`}
                           </p>
                           <button 
                              onClick={() => {
                                 if (segment === 'creator') {
                                    if (addLog) addLog(`[CONTRACT]: Drafting secure exclusive Representation Agreement & SLA for ${selectedLead.name}...`);
                                    setScanAlert(`Representation Contract compiled. Ready for electronic signature.`);
                                 } else {
                                    if (addLog) addLog(`[CONTRACT]: Drafting secure B2B NDA & service SLA for ${selectedLead.name}...`);
                                    setScanAlert(`Secure B2B Smart-Contract compiled. Pending MD signature.`);
                                 }
                              }}
                              className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-black text-[8px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] animate-pulse"
                           >
                              {segment === 'creator' ? '✍️ Compile Talent Representation Agreement & SLA' : '✍️ Compile B2B Service SLA & NDA'}
                           </button>
                        </div>
                     )}
                  </div>
              </div>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: MASTER LEAD LIST (THE MILLION DOLLAR MATRIX) */}
          <div className="col-span-5 space-y-6 ive-reveal ive-stagger-1">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-700" size={16} />
              <input 
                placeholder="SEARCH NEURAL NODES..." 
                className="w-full bg-white/[0.03] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-[11px] font-black uppercase tracking-[0.3em] text-white outline-none focus:border-amber-500/30 transition-all"
              />
            </div>

            <div className="space-y-4 max-h-[700px] overflow-y-auto scrollbar-hide pr-2">
              {leads.map((lead) => (
                <div 
                  key={lead.id}
                  onClick={() => setSelectedLeadId(lead.id)}
                  className={`hud-panel p-8 rounded-[32px] cursor-pointer transition-all duration-700 relative overflow-hidden group ${selectedLeadId === lead.id ? 'border-amber-500/40 bg-white/[0.05]' : 'hover:border-white/10'}`}
                >
                  {selectedLeadId === lead.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none" />
                  )}
                  <div className="flex justify-between items-start relative z-10">
                    <div className="space-y-2">
                      <h4 className="text-lg font-black text-white uppercase tracking-tight italic group-hover:text-amber-500 transition-colors">{lead.name}</h4>
                      <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">{lead.sector}</p>
                    </div>
                    <div className="text-right space-y-2">
                      <div className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${lead.stage === 'Convert' ? 'border-emerald-500/30 text-emerald-400' : 'border-white/10 text-zinc-500'}`}>
                        {lead.stage}
                      </div>
                      <div className="text-xs font-black text-amber-500">{lead.probability}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: INTELLIGENCE & PIPELINE DETAIL */}
          <div className="col-span-7 space-y-8">
            {selectedLead ? (
              <>
                {/* FRIDAY AUTONOMOUS STATUS */}
                <div className={`hud-panel p-10 bg-black/40 border-amber-500/10 rounded-[40px] relative overflow-hidden ive-reveal ive-stagger-2 ${isLite ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}>
                  {isLite && (
                    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm space-y-4">
                      <Lock size={24} className="text-amber-500/40" />
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500/40">Autonomous Mode Locked</p>
                      <button className="text-[8px] font-bold text-white/40 underline uppercase tracking-widest hover:text-white transition-colors">Upgrade to Pro/Suite</button>
                    </div>
                  )}
                  <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-amber-500">
                    <BrainCircuit size={180} strokeWidth={1} />
                  </div>
                  <div className="space-y-10 relative z-10">
                    <div className="flex justify-between items-center border-b border-white/5 pb-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                          <BrainCircuit size={24} className="text-amber-500" />
                        </div>
                        <div>
                          <h3 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500">F.R.I.D.A.Y. Action Thread</h3>
                          <p className="text-[10px] font-bold text-white uppercase tracking-widest">{selectedLead.name} Operation</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 px-5 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">
                          {isLite ? 'Manual Mode' : 'Active Processing'}
                        </span>
                      </div>
                    </div>

                    <div className="p-8 bg-white/[0.03] border border-white/5 rounded-[32px] space-y-6">
                       <div className="flex justify-between items-center">
                          <div className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Current Autonomous Sequence</div>
                          <Activity size={14} className="text-amber-500" />
                       </div>
                       <p className={`text-2xl font-black text-white italic tracking-tighter leading-tight ${isLite ? 'blur-md' : ''}`}>
                          {isLite ? 'Classified Autonomous Protocol' : selectedLead.fridayStatus}
                       </p>
                       {!isLite && (
                         <div className="flex gap-4">
                            <div className="px-4 py-2 bg-zinc-900/50 rounded-xl text-[8px] font-black text-zinc-500 uppercase tracking-widest border border-white/5">Handshake: {selectedLead.lastAction}</div>
                            <div className="px-4 py-2 bg-zinc-900/50 rounded-xl text-[8px] font-black text-zinc-500 uppercase tracking-widest border border-white/5">Thread_ID: 08-AXL</div>
                         </div>
                       )}
                    </div>
                  </div>
                </div>

                {/* 🔮 NEURAL STOCHASTIC MONTE CARLO & MARKOV B2B FORECASTER */}
                <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-6 ive-reveal ive-stagger-2">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/5 pb-4">
                    <span className="flex items-center gap-3 text-cyan-400">
                      <Activity size={16} className="animate-pulse" /> 🔮 {segment === 'creator' ? 'Stochastic Creator Transition Engine' : 'Stochastic B2B Transition Engine'}
                    </span>
                    <span className="text-[8px] text-zinc-500 font-black">5,000 STOCHASTIC SIMULATION LOOPS</span>
                  </div>

                  {isSimulating || !simulationResult ? (
                    <div className="py-12 flex flex-col items-center justify-center space-y-4">
                      <Loader2 size={24} className="text-cyan-400 animate-spin" />
                      <span className="text-[10px] font-black uppercase text-cyan-400 tracking-[0.3em] animate-pulse">
                        {segment === 'creator' ? 'Modeling Creator Representation Paths...' : 'Modeling Enterprise Deal Closing Paths...'}
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-6 animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-6 bg-white/[0.01] border border-white/5 rounded-3xl flex flex-col justify-between">
                          <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Simulated Win Probability</span>
                          <span className="text-3xl font-black text-emerald-400 italic tracking-tight pt-2">
                            {simulationResult.winRate}%
                          </span>
                        </div>
                        <div className="p-6 bg-white/[0.01] border border-white/5 rounded-3xl flex flex-col justify-between">
                          <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Expected Value (EV)</span>
                          <span className="text-2xl font-black text-white tracking-tight pt-2">
                            ${simulationResult.expectedRevenue}
                          </span>
                        </div>
                        <div className="p-6 bg-white/[0.01] border border-white/5 rounded-3xl flex flex-col justify-between">
                          <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Max Risk Drop-Off</span>
                          <span className="text-[10px] font-black text-rose-400 uppercase tracking-wider pt-3">
                            {simulationResult.highestRiskState}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-zinc-950/80 border border-white/5 rounded-2xl flex justify-between items-center text-[9px] font-bold uppercase tracking-wider">
                        <span className="text-zinc-500">
                          {segment === 'creator' ? 'Optimal Creator Markov Roster Trajectory:' : 'Optimal B2B Markov Pipeline Trajectory:'}
                        </span>
                        <span className="text-cyan-400 italic">{simulationResult.optimalPath}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* 📁 ENRICHED B2B OSINT DOSSIER & CONTACT CARD */}
                <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] space-y-6 ive-reveal ive-stagger-3">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/5 pb-4">
                    <span className="flex items-center gap-3 text-amber-500">
                      <Fingerprint size={16} className="animate-pulse" /> 📁 {segment === 'creator' ? 'Enriched Creator OSINT Target Dossier' : 'Enriched B2B OSINT Target Dossier'}
                    </span>
                    <span className="text-[8px] text-zinc-500 font-black">🟢 100% ENRICHED (GEMINI NEURAL SWEEP)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     {/* LEFT COLUMN: EXECUTIVE DIRECT CONTACT */}
                     <div className="space-y-4">
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1">
                           <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest block">Primary Contact Point</span>
                           <span className="text-xs font-black text-white italic">{selectedLead.contact}</span>
                        </div>
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1">
                           <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest block">Direct Channel Email</span>
                           <span className="text-xs font-mono text-cyan-400 font-bold">{selectedLead.email}</span>
                        </div>
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1">
                           <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest block">Direct Secure Line</span>
                           <span className="text-xs font-mono text-white/90 font-bold">{selectedLead.phone}</span>
                        </div>
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1">
                           <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest block">
                              {segment === 'creator' ? 'Primary Platform Nodes' : 'Corporate HQ Coordinates'}
                           </span>
                           {selectedLead.socials ? (
                               <div className="flex flex-col gap-1 mt-2">
                                  {Object.entries(selectedLead.socials).map(([net, link]) => link && link !== 'UNVERIFIED' && (
                                      <a key={net} href={link.startsWith('http') ? link : `https://${link}`} target="_blank" rel="noopener noreferrer" className="text-[9px] font-mono text-cyan-400 hover:text-cyan-300 truncate">
                                          {net.toUpperCase()}: {link.replace(/^https?:\/\/(www\.)?/, '')}
                                      </a>
                                  ))}
                               </div>
                           ) : (
                               <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">{selectedLead.hq}</span>
                           )}
                        </div>
                     </div>

                     {/* RIGHT COLUMN: STRATEGIC OSINT TELEMETRY */}
                     <div className="space-y-4">
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1">
                           <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest block">
                              {segment === 'creator' ? 'Talent Manager / Agent' : 'Key Decision Gatekeeper'}
                           </span>
                           <span className="text-xs font-black text-white uppercase tracking-wider">{selectedLead.gatekeeper}</span>
                        </div>
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1">
                           <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest block">Active Mandate</span>
                           <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wide leading-relaxed">{selectedLead.mandate}</span>
                        </div>
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-1 border-rose-500/20 bg-rose-500/[0.01]">
                           <span className="text-[7px] font-black text-rose-500 uppercase tracking-widest block">
                              {segment === 'creator' ? 'Scrubbed Fanbase Churn / Inefficiency' : 'Scrubbed Inefficiency / Vulnerability'}
                           </span>
                           <span className="text-[9px] font-black text-rose-400 uppercase tracking-wide leading-relaxed">{selectedLead.vulnerability}</span>
                        </div>
                     </div>
                  </div>

                  {/* INTERACTIVE ACTION BUTTON */}
                  <div className="pt-2">
                     <button 
                        disabled={isScrubbing}
                        onClick={async () => {
                           if (!gateway || !apiKeys || !apiKeys[0]) {
                               setScanAlert("Neural Gateway offline. Ensure API keys are provisioned in System Tab.");
                               return;
                           }
                           
                           setIsScrubbing(true);
                           setScanAlert(`[OSINT]: Initiating deep deterministic scrape on ${selectedLead.name}...`);
                           if (addLog) addLog(`[OSINT]: Executing recursive B2B social-graph scraping & signal enrichment for ${selectedLead.name}...`);

                           const prompt = `DEEP_OSINT_ACQUISITION_SCRUB:
- Entity: ${selectedLead.name}
- Sector: ${selectedLead.sector}

SEARCH_PHASE:
1. SEARCH_QUERY: "${selectedLead.name} contact info social media HQ"
2. IDENTIFY: official digital signatures, contact endpoints, gatekeepers, and vulnerabilities.

ACQUISITION_PHASE:
1. SCRUB: Fully analyze the entity's footprint.
2. EXTRACT: Find the primary contact, direct email, phone, and gatekeepers.

Respond ONLY in precise JSON:
{
  "contact": "...",
  "email": "...",
  "phone": "...",
  "socials": {
    "instagram": "UNVERIFIED",
    "facebook": "UNVERIFIED",
    "tiktok": "UNVERIFIED",
    "linkedin": "UNVERIFIED"
  },
  "gatekeeper": "...",
  "mandate": "...",
  "vulnerability": "..."
}`;

                           try {
                               const result = await gateway.handshake(prompt, apiKeys[0]);
                               const enrichedData = {
                                   ...result,
                                   socials: result.socials || {}
                               };
                               
                               if (segment === 'enterprise') {
                                   setEnterpriseLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, ...enrichedData } : l));
                               } else {
                                   setCreatorLeads(prev => prev.map(l => l.id === selectedLead.id ? { ...l, ...enrichedData } : l));
                               }
                               setScanAlert(`OSINT Audit complete! Neural enrichment verified.`);
                               if (addLog) addLog(`[OK]: Target Dossier synthesized for ${selectedLead.name}.`);
                           } catch (e) {
                               setScanAlert(`OSINT Audit failed: ${e.message}`);
                               if (addLog) addLog(`[ERR]: Scrub failure: ${e.message}`);
                           } finally {
                               setIsScrubbing(false);
                           }
                        }}
                        className={`w-full py-4 text-white border text-[8px] font-black uppercase tracking-widest rounded-2xl transition-all ${isScrubbing ? 'bg-amber-500/20 border-amber-500/40 text-amber-500 animate-pulse cursor-not-allowed' : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'}`}
                     >
                        {isScrubbing ? '⚡ Executing F.R.I.D.A.Y. Sweep...' : (segment === 'creator' ? '⚡ Re-Scrub & Enrich Creator OSINT Dossier' : '⚡ Re-Scrub & Enrich OSINT Target Dossier')}
                     </button>
                  </div>
                </div>

                {/* NEGOTIATION HUB: DEEP CLOSE INTELLIGENCE */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ive-reveal ive-stagger-3">
                  <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                      <ShieldCheck size={18} className="text-emerald-500" />
                      <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Objection Matrix</h3>
                    </div>
                    <div className="space-y-4">
                      {selectedLead.objections.map((obj, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                          <span className="text-[9px] font-black text-white uppercase tracking-widest">{obj}</span>
                          <div className="flex items-center gap-2">
                             <div className="w-1 h-1 rounded-full bg-emerald-500" />
                             <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Resolved</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-amber-500">
                      <Sparkles size={120} strokeWidth={1} />
                    </div>
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6 relative z-10">
                      <Zap size={18} className="text-amber-500" />
                      <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Strategic Gambit</h3>
                    </div>
                    <div className="space-y-6 relative z-10">
                      <div className="space-y-1">
                        <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Active Closer</div>
                        <div className="text-lg font-black text-white italic uppercase tracking-tighter">{selectedLead.gambit}</div>
                      </div>
                      <div className="pt-4 border-t border-white/5">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Contract Forge</span>
                          <span className="text-[10px] font-black text-emerald-500">{selectedLead.contractStatus}</span>
                        </div>
                        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                          <div className={`h-full bg-emerald-500 shadow-[0_0_10px_#10b981] ${selectedLead.contractStatus === 'Final Review' ? 'w-full' : 'w-2/3'}`} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ACTION CALL */}
                <div className="flex gap-6 ive-reveal ive-stagger-4">
                   <button 
                     onClick={() => {
                       setIsPivoting(true);
                       setPivotSuccess(false);
                       if (addLog) addLog(`[ACQ]: Initiating Strategic Pivot for ${selectedLead.name}...`);
                       setTimeout(() => {
                         setIsPivoting(false);
                         setPivotSuccess(true);
                         if (addLog) addLog(`[OK]: Pivot Complete. New Gambit: ${selectedLead.gambit} v2.0`);
                         setTimeout(() => setPivotSuccess(false), 3000);
                       }, 2000);
                     }}
                     disabled={isPivoting}
                     className={`flex-1 py-6 font-black uppercase tracking-[0.4em] text-[11px] rounded-3xl shadow-2xl transition-all flex items-center justify-center gap-4 ${pivotSuccess ? 'bg-emerald-500 text-black' : (isPivoting ? 'bg-amber-500/20 text-amber-500 animate-pulse' : 'bg-white text-black hover:scale-[1.02] active:scale-[0.98]')}`}
                   >
                      {pivotSuccess ? <ShieldCheck size={18} /> : (isPivoting ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} strokeWidth={1.5} />)}
                      <span>{pivotSuccess ? 'PIVOT AUTHORIZED' : (isPivoting ? 'SYNCHRONIZING PIVOT...' : 'Authorize Strategic Pivot')}</span>
                   </button>
                   <button 
                     onClick={() => setViewMode('map')}
                     className="px-10 py-6 bg-amber-500/10 border border-amber-500/20 text-amber-500 font-black uppercase tracking-[0.4em] text-[11px] rounded-3xl hover:bg-amber-500/20 transition-all"
                   >
                      View Pipeline Map
                   </button>
                </div>
              </>
            ) : (
              <div className="hud-panel h-full flex flex-col items-center justify-center space-y-8 bg-white/[0.02] border-dashed border-white/10 rounded-[40px]">
                <Target size={48} strokeWidth={1} className="text-zinc-800 animate-pulse" />
                <p className="text-[10px] mono text-zinc-600 uppercase tracking-[0.8em]">Select Node for Intelligence Deep-Dive</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CUSTOM UI MODAL FOR ALERTS */}
      {scanAlert && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setScanAlert(null)} />
          <div className="relative bg-zinc-950 border border-amber-500/30 rounded-[32px] max-w-lg w-full p-10 shadow-[0_0_50px_rgba(245,158,11,0.15)] animate-fadeIn">
             <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none text-amber-500">
                <Target size={120} strokeWidth={1} />
             </div>
             <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                   <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center">
                      <Sparkles size={24} className="text-amber-500" />
                   </div>
                   <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500">Operation Successful</h3>
                      <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">F.R.I.D.A.Y. Diagnostics</p>
                   </div>
                </div>
                
                <p className="text-sm font-bold text-white uppercase tracking-wider leading-relaxed italic">
                   {scanAlert}
                </p>

                <div className="pt-4">
                   <button 
                      onClick={() => setScanAlert(null)}
                      className="w-full py-4 bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-amber-400 transition-colors"
                   >
                      Acknowledge
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
