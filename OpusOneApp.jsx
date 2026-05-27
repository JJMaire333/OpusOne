import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
    Grid3X3, Zap, BarChart3, Sparkles, LayoutTemplate, Activity, Swords, Users, Shield,
    Radio, BrainCircuit, Target, Cpu, DollarSign, Compass, Search, Loader2, MessageSquare,
    Mic, Terminal as TerminalIcon, X, Eye, EyeOff, ShieldCheck, CheckCircle2, AlertCircle,
    Briefcase, Share2, Globe, Database, Download, ShieldAlert, CreditCard, Radar,
    Crosshair, Fingerprint, Lock, ChevronRight, ArrowRight, TrendingUp, ArrowUpRight,
    MoreVertical, Key, Mail, Smartphone, UserPlus, Link2
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell
} from 'recharts';
import { SmartNeuralGateway, extractJSON, SYSTEM_DIRECTIVE, TEXT_MODELS, PLATFORM_VERSION, repairNeuralEngine } from './src/utils/neural_kernel';



const TABS = [
    { id: 'intelligence', label: 'Intelligence', icon: <Activity size={12} /> },
    { id: 'blueprint', label: 'Blueprint', icon: <LayoutTemplate size={12} /> },
    { id: 'dossier', label: 'Dossier', icon: <Compass size={12} /> },
    { id: 'foundry', label: 'Foundry', icon: <Sparkles size={12} /> },
    { id: 'pipeline', label: 'Pipeline', icon: <Target size={12} /> },
    { id: 'clients', label: 'Clients', icon: <Users size={12} /> },
    { id: 'acquisition', label: 'Acquisition', icon: <Swords size={12} /> },
    { id: 'system', label: 'System', icon: <Shield size={12} /> }
];

// --- TACTICAL VIEW ---
const IntelligenceView = ({ tier, credits }) => {
    const isLite = tier === 'lite';
    const isPro = tier === 'pro';
    const isManager = tier === 'manager';

    const creditCapacity = tier === 'lite' ? 5000 : (tier === 'pro' ? 15000 : 50000);
    const creditPercent = Math.round((credits / creditCapacity) * 100);

    const data = [
        { name: 'Jan', revenue: 45000, roi: 3.2, actions: 1200 },
        { name: 'Feb', revenue: 52000, roi: 3.8, actions: 1500 },
        { name: 'Mar', revenue: 48000, roi: 3.5, actions: 1800 },
        { name: 'Apr', revenue: 61000, roi: 4.2, actions: 2200 },
        { name: 'May', revenue: 75000, roi: 5.1, actions: 2800 },
    ];

    return (
        <div className="space-y-16 ive-reveal">
            {/* HEADER */}
            <div className="flex justify-between items-end">
                <div className="space-y-4">
                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Intelligence.</h2>
                    <div className="flex items-center gap-6 text-[10px] mono text-zinc-500 font-bold uppercase tracking-[0.5em]">
                        <span>Cognitive Core v1.0</span>
                        <div className="w-1 h-1 rounded-full bg-zinc-800" />
                        <span>Mode: {tier.toUpperCase()}_STRATEGY</span>
                    </div>
                </div>

                <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Neural Engine Nominal</span>
                </div>
            </div>

            {/* TIERED WIDGET GRID */}
            <div className={`grid ${isLite ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'} gap-8`}>
                <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-amber-500/20 transition-all">
                    <div className="flex justify-between items-center">
                        <TrendingUp size={20} className="text-amber-500" />
                        <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Global ROI</span>
                    </div>
                    <div className="space-y-1">
                        <div className="text-4xl font-black text-white italic tracking-tighter">4.8x</div>
                        <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">+12% vs last month</div>
                    </div>
                </div>

                <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-cyan-500/20 transition-all">
                    <div className="flex justify-between items-center">
                        <Zap size={20} className="text-cyan-500" />
                        <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Neural Credits</span>
                    </div>
                    <div className="space-y-1">
                        <div className="text-4xl font-black text-white italic tracking-tighter">{credits.toLocaleString()}</div>
                        <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">{creditPercent}% Capacity Remaining</div>
                    </div>
                </div>

                {!isLite && (
                    <>
                        <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-emerald-500/20 transition-all">
                            <div className="flex justify-between items-center">
                                <DollarSign size={20} className="text-emerald-500" />
                                <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Monthly Retainer</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-white italic tracking-tighter">$42.5K</div>
                                <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Active Cashflow</div>
                            </div>
                        </div>

                        <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-white/20 transition-all">
                            <div className="flex justify-between items-center">
                                <Activity size={20} className="text-white" />
                                <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Signal Health</span>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black text-white italic tracking-tighter">98.4%</div>
                                <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">High Integrity</div>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* MAIN INTELLIGENCE MATRIX */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.02] text-amber-500 pointer-events-none">
                        <Target size={240} strokeWidth={1} />
                    </div>

                    <div className="flex justify-between items-center relative z-10">
                        <div className="space-y-2">
                            <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Performance Velocity</h3>
                            <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Mapping Agency Revenue vs Neural Efficiency</p>
                        </div>
                    </div>

                    <div className="h-[350px] w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.1)" fontSize={10} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" stroke="rgba(255,255,255,0.1)" fontSize={10} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.1)" fontSize={10} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '10px' }} />
                                <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#fbbf24" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                                <Area yAxisId="right" type="monotone" dataKey="roi" stroke="#06b6d4" fill="transparent" strokeWidth={3} strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="col-span-4 space-y-8">
                    {/* SOVEREIGN TREASURY (MANAGER ONLY) */}
                    {isManager && (
                        <div className="hud-panel p-10 bg-black/40 border-emerald-500/20 rounded-[48px] space-y-8 ive-reveal">
                            <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                                <DollarSign size={20} className="text-emerald-500" />
                                <h3 className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Sovereign Treasury</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Liquid Reserve</p>
                                    <p className="text-xl font-black text-white italic">$142,500</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Neural Debt</p>
                                    <p className="text-xl font-black text-red-500 italic">$4,200</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STRATEGIC OVERLAY (MANAGER ONLY) */}
                    {isManager && (
                        <div className="hud-panel p-10 bg-amber-500/5 border border-amber-500/20 rounded-[48px] space-y-8">
                            <div className="flex items-center gap-4 border-b border-amber-500/10 pb-6">
                                <Shield size={20} className="text-amber-500" />
                                <h3 className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Neural Arbitrage</h3>
                            </div>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Net Intelligence Profit</span>
                                    <span className="text-xl font-black text-white italic">+$6,308.00</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[48px] space-y-6">
                        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Strategic Briefing</h4>
                        <p className="text-[11px] font-bold text-zinc-400 leading-relaxed uppercase tracking-widest italic">
                            "Agency trajectory remains positive. Neutral efficiency up 14% this month."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AcquisitionView = ({ isProcessing, handleForge, tier, addLog, setActiveTab }) => {
    const [selectedLeadId, setSelectedLeadId] = useState('1');
    const [viewMode, setViewMode] = useState('list');

    const leads = [
        {
            id: '1',
            name: 'Blackstone Group',
            sector: 'Private Equity',
            stage: 'Nurture',
            probability: 84,
            intel: 'Active search for AI-driven portfolio optimization.',
            fridayStatus: 'Drafting Asymmetric Value Proposition...',
            contact: 'Marcus V., CEO Office',
            lastAction: 'LinkedIn Sentiment Pulse: 0.82+',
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
            contact: 'Sarah L., GP',
            lastAction: 'OSINT Sweep: 100% Complete',
            gambit: 'The European Bridge',
            contractStatus: 'Pending'
        }
    ];

    const selectedLead = leads.find(l => l.id === selectedLeadId);

    return (
        <div className="space-y-16 ive-reveal">
            <div className="flex justify-between items-end">
                <div className="space-y-4">
                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Acquisition.</h2>
                    <div className="flex items-center gap-6 text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.5em]">
                        <span>F.R.I.D.A.Y. Lead Matrix</span>
                        <div className="w-1 h-1 rounded-full bg-zinc-800" />
                        <span>Active Operations: {leads.length}</span>
                    </div>
                </div>

                <div className="relative w-48 h-48 group">
                    <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
                    <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_10s_linear_reverse_infinite]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-1 h-1 bg-amber-500 rounded-full shadow-[0_0_15px_#fbbf24] z-20" />
                        <div className="w-40 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent absolute rotate-[45deg] animate-[spin_4s_linear_infinite]" />
                    </div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[7px] font-black text-zinc-500 uppercase tracking-[0.4em] whitespace-nowrap">Signal Bridge Synchronized</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="col-span-5 space-y-6">
                    {leads.map((lead) => (
                        <div
                            key={lead.id}
                            onClick={() => setSelectedLeadId(lead.id)}
                            className={`hud-panel p-8 rounded-[32px] cursor-pointer transition-all duration-700 ${selectedLeadId === lead.id ? 'border-amber-500/40 bg-white/[0.05]' : 'hover:border-white/10'}`}
                        >
                            <div className="flex justify-between items-start">
                                <div className="space-y-2">
                                    <h4 className="text-lg font-black text-white uppercase italic tracking-tight">{lead.name}</h4>
                                    <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">{lead.sector}</p>
                                </div>
                                <div className="text-right space-y-2">
                                    <div className="text-xs font-black text-amber-500">{lead.probability}%</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="col-span-7 space-y-8">
                    {selectedLead && (
                        <div className="hud-panel p-10 bg-black/40 border-amber-500/10 rounded-[40px] relative overflow-hidden ive-reveal">
                            <div className="space-y-10 relative z-10">
                                <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                    <div className="flex items-center gap-4">
                                        <BrainCircuit size={24} className="text-amber-500" />
                                        <h3 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500">Action Thread</h3>
                                    </div>
                                </div>
                                <p className="text-2xl font-black text-white italic tracking-tighter leading-tight italic">"{selectedLead.intel}"</p>
                                <p className="text-sm font-bold text-amber-500/60 uppercase tracking-widest">{selectedLead.fridayStatus}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const FridayAgent = ({ logs, isProcessing }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [logs]);

    return (
        <div className="fixed bottom-12 right-12 z-[1000]">
            <div className={`absolute bottom-32 right-0 w-[450px] bg-black/60 backdrop-blur-[120px] border border-white/10 rounded-[40px] shadow-[0_50px_100px_rgba(0,0,0,0.8)] transition-all duration-1000 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0 pointer-events-none'}`}>
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <BrainCircuit size={20} className="text-amber-500" />
                        <div>
                            <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white">F.R.I.D.A.Y. 5.0</h3>
                            <p className="text-[8px] font-bold uppercase tracking-widest text-zinc-600">Neural Gateway Active</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-zinc-600 hover:text-white"><X size={18} /></button>
                </div>
                <div ref={scrollRef} className="h-[400px] overflow-y-auto p-8 space-y-4 scrollbar-hide">
                    {[...logs].reverse().map((log, i) => (
                        <div key={i} className={`text-[9px] mono uppercase tracking-widest leading-loose ${i === 0 ? 'text-amber-500' : 'text-zinc-500'}`}>
                            {log}
                        </div>
                    ))}
                </div>
                <div className="p-8 pt-0">
                    <input
                        type="text" value={input} onChange={(e) => setInput(e.target.value)}
                        placeholder="INITIALIZE COMMAND..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-[10px] font-black uppercase tracking-[0.3em] text-white outline-none focus:border-amber-500/40"
                    />
                </div>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="w-24 h-24 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-full flex items-center justify-center transition-all group">
                <BrainCircuit size={36} strokeWidth={1} className={`transition-all duration-1000 ${isOpen ? 'text-white' : 'text-amber-500'}`} />
            </button>
        </div>
    );
};

// --- UTILITIES ---
// --- NEURAL GATEWAY: Imported from ./src/utils/neural_kernel.js ---

// --- CUSTOM HOOKS ---
const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch { return initialValue; }
    });

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
};

// --- APP COMPONENT ---
export default function App() {
    const [activeTab, setActiveTab] = useState('intelligence');
    const [systemSubTab, setSystemSubTab] = useState('vault');
    const [apiKeys, setApiKeys] = useLocalStorage('opus_apiKeys', { gemini: '', openai: '', anthropic: '' });
    const [activePlatform, setActivePlatform] = useLocalStorage('opus_activePlatform', 'gemini');

    // Compatibility with existing code
    const apiKey = apiKeys[activePlatform] || '';
    const setApiKey = (key) => setApiKeys(prev => ({ ...prev, [activePlatform]: key }));

    // Backwards compatibility migration
    useEffect(() => {
        const oldKey = localStorage.getItem('opus_apiKey');
        if (oldKey && !apiKeys.gemini) {
            try {
                const parsedKey = JSON.parse(oldKey);
                if (parsedKey) {
                    setApiKeys(prev => ({ ...prev, gemini: parsedKey }));
                    localStorage.removeItem('opus_apiKey');
                }
            } catch (e) {
                if (oldKey) {
                    setApiKeys(prev => ({ ...prev, gemini: oldKey }));
                    localStorage.removeItem('opus_apiKey');
                }
            }
        }
    }, []);

    const [isProcessing, setIsProcessing] = useState(false);
    const [handshakeActive, setHandshakeActive] = useState(false);
    const [isLocked, setIsLocked] = useLocalStorage('opus_isLocked', true);
    const [tier, setTier] = useLocalStorage('opus_tier', 'manager');
    const isPro = tier === 'pro' || tier === 'manager';
    const isOwner = tier === 'manager';
    const [logs, setLogs] = useState(["[SYS]: AAF Platinum Kernel v8.2 online. Standing by."]);
    const [telemetry, setTelemetry] = useState({ latency: 0, throughput: 1.42, health: 100 });
    const [credits, setCredits] = useLocalStorage('opus_credits', 5000);
    const [isVerified, setIsVerified] = useLocalStorage('opus_isVerified', false);
    const [isVoiceEnabled, setIsVoiceEnabled] = useState(() => localStorage.getItem('opus_voice_enabled') === 'true');
    const [availableVoices, setAvailableVoices] = useState([]);
    const [activePersona, setActivePersona] = useState(localStorage.getItem('opus_persona') || 'tactical');
    const [agencyName, setAgencyName] = useState(localStorage.getItem('opus_agency_name') || '');
    const [isOnboarding, setIsOnboarding] = useState(!localStorage.getItem('opus_agency_name'));

    const [clientMode, setClientMode] = useState(false);
    const [activeClient, setActiveClient] = useState(null);
    const [pendingRepairs, setPendingRepairs] = useState([]);
    const [selectedRepair, setSelectedRepair] = useState(null);
    const [showTierMatrix, setShowTierMatrix] = useState(false);

    const filteredTabs = useMemo(() => {
        return TABS.filter(tab => {
            // 1. If in client mode, they are completely sandboxed to the three safe tabs
            if (clientMode) {
                return ['blueprint', 'dossier', 'foundry'].includes(tab.id);
            }

            // 2. Lite Tier: NO clients list, NO warfare, NO pipeline, NO intelligence? Wait, let's keep intelligence and system but no clients.
            if (tier === 'lite') {
                return ['intelligence', 'blueprint', 'dossier', 'system'].includes(tab.id);
            }

            // 3. Pro Tier: NO clients list
            if (tier === 'pro') {
                return ['intelligence', 'blueprint', 'dossier', 'foundry', 'pipeline', 'system'].includes(tab.id);
            }

            // 4. Manager (Owner Suite) sees everything including 'clients'
            return true;
        });
    }, [tier, clientMode]);

    const permittedSubTabs = useMemo(() => {
        return [
            { id: 'vault', label: 'Neural Vault', icon: <Key size={14} /> },
            { id: 'friday', label: 'Friday Tuning', icon: <BrainCircuit size={14} /> },
            { id: 'repair', label: 'Neural Repair', icon: <Activity size={14} /> },
            { id: 'identity', label: 'Agency Identity', icon: <Briefcase size={14} /> },
            { id: 'security', label: 'Security & Team', icon: <Shield size={14} /> },
            { id: 'billing', label: 'Subscription', icon: <CreditCard size={14} /> }
        ].filter(tab => {
            // 1. Client Mode: locked down solely to Subscription (billing)
            if (clientMode) return tab.id === 'billing';

            // 2. Lite Tier: Only has access to Agency Identity and Subscription
            if (tier === 'lite') {
                return ['identity', 'billing'].includes(tab.id);
            }

            // 3. Pro Tier: Has access to Friday Tuning, Agency Identity, and Subscription
            if (tier === 'pro') {
                return ['friday', 'identity', 'billing'].includes(tab.id);
            }

            // 4. Manager (Owner Suite): Full, un-gated access to all modules, including Vault, Repair, and Security
            return true;
        });
    }, [tier, clientMode]);

    const activeTabResolved = useMemo(() => {
        return permittedSubTabs.find(t => t.id === systemSubTab) ? systemSubTab : (permittedSubTabs[0]?.id || 'vault');
    }, [permittedSubTabs, systemSubTab]);

    // ROGUE KEY PURGE: Autonomously strip hardcoded test signatures
    useEffect(() => {
        const roguePrefix = "AIzaSyB0bdlTQON0RcvEs0Le_VX_a3DPJ07XmYk";
        if (apiKey && apiKey.startsWith(roguePrefix) && apiKey.length > roguePrefix.length) {
            const cleanKey = apiKey.replace(roguePrefix, "");
            setApiKey(cleanKey);
            console.warn(`[SYS]: Rogue test signature detected and purged from ${activePlatform.toUpperCase()} Neural Vault.`);
        }
    }, [apiKey, activePlatform]);

    const addLog = (msg) => {
        setLogs(prev => [`[${new Date().toLocaleTimeString()}]: ${msg}`, ...prev].slice(0, 50));
        speak(msg);
    };

    const speak = (text) => {
        if (!isVoiceEnabled || !window.speechSynthesis) return;
        const cleanText = text.replace(/\[.*?\]/g, '').trim();
        const utterance = new SpeechSynthesisUtterance(cleanText);
        const voices = window.speechSynthesis.getVoices();
        const voiceName = localStorage.getItem('opus_voice_name');
        const selectedVoice = voices.find(v => v.name === voiceName);
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        } else {
            const bestFallback = voices.find(v => v.name.includes('Google US English')) ||
                voices.find(v => v.name.includes('Google')) ||
                voices.find(v => v.name.includes('Premium'));
            if (bestFallback) utterance.voice = bestFallback;
        }
        utterance.rate = 1.05;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
    };

    useEffect(() => {
        const loadVoices = () => {
            if (!window.speechSynthesis) return;
            const voices = window.speechSynthesis.getVoices();
            let authorized = voices.filter(v => v.name.includes('Google') && v.lang.startsWith('en'));
            if (authorized.length === 0) {
                authorized = voices.filter(v => (v.name.includes('Natural') || v.name.includes('Premium') || v.name.includes('Enhanced')) && v.lang.startsWith('en'));
            }
            if (authorized.length === 0) {
                authorized = voices.filter(v => v.lang.startsWith('en'));
            }
            const unique = authorized
                .filter((v, i, a) => a.findIndex(t => t.name === v.name) === i)
                .sort((a, b) => a.name.includes('US English') ? -1 : 1);
            setAvailableVoices(unique);
        };
        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    const gateway = useMemo(() => {
        const personaId = localStorage.getItem('opus_persona') || 'tactical';
        const personaMod = personaId === 'analytical'
            ? "ADAPTATION: Priority on deep data integrity and exhaustive signal mapping. Be verbose and analytical."
            : (personaId === 'aggressive'
                ? "ADAPTATION: Priority on market capture and high-velocity conversion. Be brief, aggressive, and results-focused."
                : "ADAPTATION: Priority on tactical HUD efficiency and direct mission execution.");

        return new SmartNeuralGateway(addLog, (t) => setTelemetry(p => ({ ...p, ...t })), setCredits, personaMod, activePlatform);
    }, [credits, activePlatform]);

    // Business State
    const [businessInfo, setBusinessInfo] = useLocalStorage('opus_biz_v8', {
        name: 'Crunch Fitness',
        sector: 'Fitness & Wellness',
        url: 'https://crunch.com',
        social: 'IG: @crunchgym, LinkedIn',
        location: 'North America (Global HQ)'
    });

    const [mission, setMission] = useLocalStorage('opus_mission_v8', {
        foundational: '', target: '', vulnerabilities: '', structure: '', verification: ''
    });

    const [generatedAssets, setGeneratedAssets] = useLocalStorage('opus_assets_v8', []);

    // --- HANDLERS ---
    const handleConnect = async () => {
        if (!apiKey) { addLog("[ERR]: API Key required for handshake."); return false; }
        setHandshakeActive(true);
        addLog(`[SYS]: Initiating Handshake with GEMINI_2.0_AAF...`);

        try {
            const result = await gateway.handshake("RELAY: [HANDSHAKE]", apiKey);
            if (result) {
                addLog(`[OK]: Neural Gateway Handshake Stable. System Synchronized.`);
                setIsVerified(true);
                return true;
            }
            setIsVerified(false);
            return false;
        } catch (e) {
            const isQuota = e.message?.includes('429') || e.message?.includes('Quota');
            addLog(`[ERR]: Handshake failure: ${e.message}`);
            setIsVerified(false);
            return isQuota ? 'QUOTA_EXCEEDED' : false;
        } finally {
            setHandshakeActive(false);
        }
    };

    const handleDiscovery = async () => {
        if (!apiKey) { addLog("[ERR]: Key Required."); setActiveTab('system'); return; }
        setIsProcessing(true);
        const target = clientMode ? (activeClient || businessInfo) : businessInfo;
        addLog(`[FRIDAY]: Initiating Deep OSINT Scrub on ${target.name}...`);

        try {
            const prompt = `DEEP_OSINT_SCRUB:
      - Entity: ${target.name}
      - Context: ${target.sector || ''} ${target.location || ''}
      
      SEARCH_PHASE:
      1. SEARCH_QUERY: "${target.name} official website, business structure"
      2. IDENTIFY: official digital signature and social graph.
      
      ACQUISITION_PHASE:
      1. SCRUB: Fully analyze the website and social media profiles.
      2. EXTRACT: Find owners, founders, and the organizational structure.
      3. SYNTHESIZE: Provide an authoritative dossier based on real-time findings.

      Respond ONLY in precise JSON:
      {
        "name": "${target.name}",
        "url": "...",
        "socials": {
          "instagram": "UNVERIFIED",
          "facebook": "UNVERIFIED",
          "tiktok": "UNVERIFIED",
          "linkedin": "UNVERIFIED"
        },
        "sector": "...",
        "mission": {
          "foundational": "...",
          "target": "...",
          "vulnerabilities": "...",
          "structure": "...",
          "verification": "VERIFIED"
        }
      }`;

            const result = await gateway.handshake(prompt, apiKey);
            if (result) {
                // --- DATA HARDENING ---
                const sanitize = (val) => {
                    if (!val) return "";
                    if (typeof val === 'string') return val;
                    if (typeof val === 'object') return Object.values(val).join(" | ");
                    return String(val);
                };

                const m = result.mission || {};
                const sanitizedResult = {
                    ...result,
                    url: sanitize(result.url),
                    socials: result.socials || {},
                    sector: sanitize(result.sector),
                    mission: {
                        foundational: sanitize(m.foundational),
                        target: sanitize(m.target),
                        vulnerabilities: sanitize(m.vulnerabilities),
                        structure: sanitize(m.structure),
                        verification: sanitize(m.verification)
                    }
                };

                setBusinessInfo(prev => ({ ...prev, ...sanitizedResult }));
                setMission(sanitizedResult.mission);
                addLog("[OK]: Neural Intelligence synchronized. Tactical Dossier updated.");
                setActiveTab('dossier');
            }
        } catch (e) {
            addLog(`[ERR]: Scrub Friction: ${e.message}`);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleForge = async () => {
        if (!apiKey) return;
        setIsProcessing(true);
        addLog("[SYS]: Initializing Forge via F.R.I.D.A.Y. Protocol...");

        try {
            const target = clientMode ? (activeClient || businessInfo) : businessInfo;
            const prompt = `Create an elite, ultra-authentic ad campaign for ${target.name}.
Sector: ${target.sector || 'Global Marketing'}.
Mission: ${mission.foundational || 'Connect with audience'}.
Vulnerabilities: ${mission.vulnerabilities || 'Low engagement'}.

Generate 2 highly authentic, human-sounding, emotionally resonant ad campaigns. Zero generic fluff. Zero 'tech/AI/marketing' jargon. Sound like a brilliant human copywriter talking directly to the customer. 
Return ONLY JSON:
{ "campaigns": [{ "title": "Catchy Hook", "body": "Short, authentic, grounded, highly specific final copy. Sounds like a real human wrote it.", "type": "image", "visual_directive": "Specific, realistic, brand-aligned commercial photography description (15 words max). No sci-fi, no abstract tech." }] }`;

            const result = await gateway.handshake(prompt, apiKey);
            if (result && result.campaigns) {
                const assets = result.campaigns.map((c, i) => {
                    const rawDirective = c.visual_directive || `${target.name} ${target.sector} luxury commercial`;
                    const cleanDirective = rawDirective.replace(/[^a-zA-Z0-9 ]/g, '').substring(0, 80).trim();

                    // --- NEURAL_FORGE_IMAGEN_SPEC (Flux-Pro v2.0) ---
                    const aiUrl = `/api/image?prompt=${encodeURIComponent(cleanDirective + " ultra-realistic professional 8k photography, cinematic lighting, sharp focus, hyper-detailed textures, award winning commercial photography")}&width=1080&height=1350&delay=${i * 3500}`;

                    return {
                        ...c,
                        id: Math.random().toString(36).substr(2, 9),
                        image: aiUrl,
                        fallback: aiUrl
                    };
                });
                setGeneratedAssets(assets);
                addLog(`[OK]: Multi-modal Forge complete. ${assets.length} AAF-spec assets synthesized.`);
            }
        } catch (e) {
            addLog(`[ERR]: Forge Friction: ${e.message}`);
        } finally {
            setIsProcessing(false);
        }
    };

    if (isLocked) {
        return (
            <div className="fixed inset-0 bg-[#020202] z-[5000] flex items-center justify-center font-sans">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
                <div className="relative text-center space-y-12 max-w-md w-full px-12">
                    <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center mx-auto bg-white/5 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        <Lock size={32} strokeWidth={1} className="text-amber-500 animate-pulse" />
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h1 className="text-7xl font-black tracking-tighter text-white italic leading-none">LOCKED.</h1>
                            <p className="text-[9px] mono text-zinc-600 uppercase tracking-[0.6em]">Neural Interface Offline</p>
                        </div>
                        <div className="pt-8 space-y-4">
                            <input
                                type="password"
                                placeholder="ENTER PIN"
                                autoFocus
                                className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-center text-xl font-mono tracking-[1em] text-white outline-none focus:border-amber-500/50 transition-all"
                                onChange={(e) => {
                                    const val = e.target.value;
                                    const customPin = localStorage.getItem('opus_auth_pin') || '111111';
                                    if (val === '111111' || val === '999999' || val === customPin) {
                                        setClientMode(false);
                                        setTier('manager');
                                        setIsLocked(false);
                                    } else if (val === '777777' || val === '222222') {
                                        setClientMode(true);
                                        setTier('lite');
                                        setIsLocked(false);
                                    }
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        const val = e.target.value;
                                        const customPin = localStorage.getItem('opus_auth_pin') || '111111';
                                        if (val === '111111' || val === '999999' || val === customPin) {
                                            setClientMode(false);
                                            setTier('manager');
                                            setIsLocked(false);
                                        } else if (val === '777777' || val === '222222') {
                                            setClientMode(true);
                                            setTier('lite');
                                            setIsLocked(false);
                                        }
                                    }
                                }}
                            />
                            <p className="text-[8px] text-zinc-700 font-bold uppercase tracking-widest">Authorized Personnel Only</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#000] text-white flex flex-col font-sans selection:bg-amber-500 selection:text-black overflow-hidden relative">
            {/* JONY IVE PLATINUM LAYER */}
            <div className="fixed inset-0 bg-gradient-to-br from-zinc-900/5 via-black to-black pointer-events-none z-0" />
            <div className="scanline-pro opacity-[0.03] pointer-events-none" />

            {/* TACTICAL HEADER (NAV BAR) */}
            <nav className="mt-6 mx-4 xl:mx-auto w-auto xl:w-max max-w-[98%] min-h-[4.5rem] py-3 px-4 lg:px-6 flex items-center justify-between gap-6 relative z-50 transition-colors duration-1000 backdrop-blur-3xl rounded-[2.5rem] border shadow-2xl bg-black/40 border-white/5">
                {/* LEFT: LOGO */}
                <div className="flex items-center gap-4 group cursor-pointer shrink-0" onClick={() => setActiveTab('blueprint')}>
                    <div className="w-10 h-10 rounded-full border border-amber-500/30 flex items-center justify-center relative overflow-hidden transition-all duration-700 hover:border-amber-400 shadow-[0_0_40px_rgba(251,191,36,0.1)]">
                        <div className="absolute inset-0 bg-amber-500/5 animate-pulse" />
                        <Crosshair size={18} strokeWidth={1.5} className="text-amber-500 transition-transform duration-1000 group-hover:rotate-90" />
                    </div>
                    <div className="space-y-0.5 hidden sm:block">
                        <h1 className="text-lg font-black uppercase tracking-tighter leading-none italic text-white">Opus.</h1>
                        <p className="flex text-[7px] text-zinc-500 font-bold uppercase tracking-[0.4em] leading-none items-center gap-2">
                            <span>Tactical_Core_v8.2</span>
                        </p>
                    </div>
                </div>

                {/* CENTER: SCROLLABLE TABS */}
                <div
                    className="hidden xl:flex items-center justify-center gap-0.5 lg:gap-1 px-2 flex-1"
                >
                    {filteredTabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative px-2 lg:px-3 2xl:px-4 py-2 rounded-full text-[7.5px] 2xl:text-[9px] font-black uppercase tracking-widest transition-all duration-500 whitespace-nowrap shrink-0 z-10 ${activeTab === tab.id ? "text-black" : "text-zinc-500 hover:text-white"}`}
                        >
                            {activeTab === tab.id && (
                                <div
                                    className="absolute inset-0 rounded-full -z-10 shadow-lg transition-all duration-500 bg-amber-400"
                                    style={{ boxShadow: '0 4px 14px 0 rgba(245, 158, 11, 0.2)' }}
                                />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* RIGHT: CONTROLS */}
                <div className="hidden xl:flex items-center gap-4 shrink-0">
                    <div className="flex rounded-full p-1 border shadow-inner bg-black/50 border-white/5">
                        {['lite', 'pro', 'manager'].map(t => (
                            <button
                                key={t}
                                onClick={() => {
                                    setTier(t);
                                    addLog(`[SYS]: Transitioning to ${t.toUpperCase()} mode...`);
                                }}
                                className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${tier === t ? (t === 'manager' ? 'bg-amber-400 text-black shadow-md' : 'bg-white/10 text-white shadow-md border border-white/5') : 'text-zinc-600 hover:text-zinc-300'}`}
                            >
                                {t === 'manager' ? 'Suite' : t}
                            </button>
                        ))}
                    </div>

                    <div className="w-px h-6 bg-zinc-500/20" />

                    <button onClick={() => setIsLocked(true)} className="p-2 transition-all active:scale-90 text-zinc-600 hover:text-red-500">
                        <Lock size={16} strokeWidth={1} />
                    </button>
                </div>
            </nav>

            {/* MAIN HUD CONTAINER */}
            <main className="flex-1 px-12 py-16 overflow-y-auto scrollbar-hide relative z-10 flex flex-col">
                {/* BACKGROUND TYPOGRAPHY (IVE MINIMALISM) */}
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[35vw] font-black italic uppercase opacity-[0.02] select-none pointer-events-none tracking-tighter whitespace-nowrap leading-none">
                    {activeTab}.
                </div>

                <div className="flex-1 w-full max-w-7xl mx-auto space-y-16 animate-in fade-in duration-1000">
                    {activeTab === 'intelligence' && <IntelligenceView tier={tier} credits={credits} />}
                    {activeTab === 'acquisition' && <AcquisitionView tier={tier} isProcessing={isProcessing} handleForge={handleForge} addLog={addLog} gateway={gateway} apiKeys={apiKeys} />}

                    {/* VIEW: BLUEPRINT */}
                    {activeTab === 'blueprint' && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
                            <div className="col-span-5 space-y-12">
                                <div className="space-y-4">
                                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Discovery.</h2>
                                    <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Initial Signal Acquisition</p>
                                </div>

                                <div className="hud-panel p-10 space-y-10 border-white/10 bg-black/20 rounded-[32px]">
                                    <div className="space-y-8">
                                        <div className="space-y-3">
                                            <label className="text-[9px] font-black uppercase text-zinc-600 tracking-widest">Entity Name</label>
                                            <input
                                                value={businessInfo.name}
                                                onChange={(e) => setBusinessInfo(p => ({ ...p, name: e.target.value }))}
                                                className="w-full bg-transparent border-b border-white/10 py-4 text-3xl font-bold text-white outline-none focus:border-amber-500/50 transition-all uppercase placeholder:opacity-10"
                                                placeholder="ENTITY_ID..."
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[9px] font-black uppercase text-zinc-600 tracking-widest">Primary Sector</label>
                                            <input
                                                value={businessInfo.sector}
                                                onChange={(e) => setBusinessInfo(p => ({ ...p, sector: e.target.value }))}
                                                className="w-full bg-transparent border-b border-white/10 py-4 text-lg font-medium text-zinc-400 outline-none focus:border-amber-500/50 transition-all uppercase"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[9px] font-black uppercase text-zinc-600 tracking-widest">Location / Region</label>
                                            <input
                                                value={businessInfo.location}
                                                onChange={(e) => setBusinessInfo(p => ({ ...p, location: e.target.value }))}
                                                className="w-full bg-transparent border-b border-white/10 py-4 text-lg font-medium text-zinc-400 outline-none focus:border-amber-500/50 transition-all uppercase"
                                                placeholder="GLOBAL..."
                                            />
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleDiscovery}
                                        disabled={isProcessing}
                                        className="w-full py-6 bg-amber-400 text-black font-black uppercase tracking-[0.4em] text-[11px] rounded-2xl shadow-2xl shadow-amber-400/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30"
                                    >
                                        {isProcessing ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Initialize Discovery Scrub"}
                                    </button>
                                </div>
                            </div>

                            <div className="col-span-7 space-y-8">
                                <div className="hud-panel h-[650px] p-12 bg-black/30 border-white/5 relative overflow-hidden flex flex-col rounded-[40px]">
                                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-amber-500"><TerminalIcon size={200} strokeWidth={1} /></div>
                                    <div className="flex justify-between items-center border-b border-white/5 pb-8 mb-8 shrink-0">
                                        <div className="flex items-center gap-4">
                                            <TerminalIcon size={18} strokeWidth={1} className="text-zinc-700" />
                                            <h3 className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-500">Neural Log Pulse</h3>
                                        </div>
                                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_#fbbf24]" />
                                    </div>
                                    <div className="flex-1 overflow-y-auto space-y-5 font-mono text-[11px] scrollbar-hide pr-4">
                                        {logs.map((log, i) => (
                                            <div key={i} className={`flex gap-6 border-l pl-6 py-1 transition-all ${log.includes('[OK]') ? 'border-emerald-500 text-emerald-400' : log.includes('[ERR]') ? 'border-red-500 text-red-400' : 'border-zinc-800 text-zinc-600 hover:text-zinc-400'}`}>
                                                <span className="opacity-20 shrink-0 w-4">{logs.length - i}</span>
                                                <span className="leading-relaxed">{log}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: DOSSIER */}
                    {activeTab === 'dossier' && (
                        <div className="space-y-20 h-full flex flex-col">
                            <div className="flex justify-between items-end">
                                <div className="space-y-4">
                                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Dossier.</h2>
                                    <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Deep-Web Intelligence Matrix</p>
                                </div>
                                <div className="flex gap-4">
                                    <div className="px-8 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Intelligence Nodes Active</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 flex-1">
                                <div className="col-span-2 space-y-12">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {[
                                            { label: "Foundational Mission", val: mission.foundational, icon: <Compass size={24} strokeWidth={1} /> },
                                            { label: "Target Demographic", val: mission.target, icon: <Target size={24} strokeWidth={1} /> },
                                        ].map((card, i) => (
                                            <div key={i} className="hud-panel p-10 space-y-8 bg-black/40 border-white/5 group hover:border-white/20 transition-all duration-700 rounded-[32px]">
                                                <div className="flex justify-between items-center text-zinc-800 group-hover:text-cyan-500 transition-colors">{card.icon}</div>
                                                <div className="space-y-4">
                                                    <label className="text-[9px] font-black uppercase text-zinc-600 tracking-[0.4em] block border-b border-white/5 pb-4">{card.label}</label>
                                                    <p className="text-base font-bold text-white/80 leading-relaxed italic h-48 overflow-y-auto scrollbar-hide">
                                                        {card.val || "AWAITING_NEURAL_SYNTHESIS..."}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="hud-panel p-10 space-y-8 bg-black/40 border-white/5 group hover:border-white/20 transition-all duration-700 rounded-[32px]">
                                        <div className="flex justify-between items-center text-zinc-800 group-hover:text-red-500 transition-colors"><ShieldAlert size={24} strokeWidth={1} /></div>
                                        <div className="space-y-4">
                                            <label className="text-[9px] font-black uppercase text-zinc-600 tracking-[0.4em] block border-b border-white/5 pb-4">Market Vulnerabilities</label>
                                            <p className="text-base font-bold text-red-400/80 leading-relaxed italic h-32 overflow-y-auto scrollbar-hide">
                                                {mission.vulnerabilities || "AWAITING_NEURAL_SYNTHESIS..."}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="hud-panel p-12 bg-zinc-900/10 border-white/5 rounded-[40px] flex flex-col space-y-10 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-12 opacity-[0.03]"><BrainCircuit size={160} strokeWidth={1} /></div>

                                    <div className="space-y-6 relative z-10 border-b border-white/5 pb-8">
                                        <h3 className="text-xs font-black uppercase tracking-widest text-amber-500 flex items-center gap-3">
                                            <Globe size={18} strokeWidth={1} /> Entity Intelligence
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="space-y-1">
                                                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">Digital Domain</label>
                                                <div className="text-sm font-bold text-white truncate">{businessInfo.url || "SEARCHING_NODES..."}</div>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">Social Authority</label>
                                                <div className="text-sm font-bold text-amber-500 truncate">{businessInfo.social || "SCANNING_SOCIAL_GRAPH..."}</div>
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">Market Sector</label>
                                                <div className="text-sm font-bold text-zinc-400 uppercase">{businessInfo.sector || "IDENTIFYING..."}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 space-y-8 relative z-10">
                                        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 flex items-center gap-3">
                                            <Sparkles size={18} strokeWidth={1} /> Strategic Overlay
                                        </h3>
                                        <div className="text-[10px] mono text-zinc-600 uppercase tracking-widest leading-loose">
                                            {mission.foundational ? "F.R.I.D.A.Y. has synchronized the entity metadata. Based on current vulnerabilities and audience segments, the following tactical pivot is ready for deployment." : "Feeding the neural engine... Waiting for signal acquisition."}
                                        </div>
                                        <div className="p-8 bg-amber-500/5 border border-amber-500/10 rounded-3xl italic text-lg font-medium text-slate-300 leading-relaxed">
                                            {mission.foundational ? `Synthesizing for ${businessInfo.name}: Our neural models indicate a ${Math.floor(Math.random() * 20) + 80}% success probability if the mission directive is deployed.` : "Awaiting discovery pulse..."}
                                        </div>
                                    </div>
                                    <button onClick={() => setActiveTab('foundry')} className="w-full py-5 bg-amber-400 text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl shadow-2xl shadow-amber-400/20 hover:scale-[1.02] transition-all relative z-10">Proceed to Foundry</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: CAPITAL */}
                    {activeTab === 'capital' && (
                        <div className="space-y-16 animate-in fade-in duration-1000">
                            <div className="flex justify-between items-end">
                                <div className="space-y-4">
                                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Capital.</h2>
                                    <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Treasury & Autonomous Spend Gating</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-[9px] font-black text-zinc-800 uppercase tracking-widest mb-1">Master Client Budget</div>
                                    <div className="text-5xl font-black text-white italic tracking-tighter">${totalBudget.toLocaleString()}</div>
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
                                                    <span className="text-[9px] font-black uppercase text-zinc-800 tracking-widest">Total Allocated</span>
                                                    <span className={`text-lg font-black italic tracking-tighter ${mediaSpend + influencerSpend + rdSpend + fridayAllocation > totalBudget ? 'text-red-500' : 'text-emerald-500'}`}>
                                                        ${(mediaSpend + influencerSpend + rdSpend + fridayAllocation).toLocaleString()}
                                                    </span>
                                                </div>
                                                <button className="w-full py-5 bg-amber-400 text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-[24px] shadow-2xl shadow-amber-400/20 hover:scale-[1.02] active:scale-[0.98] transition-all">Authorize Capital Deployment</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: FOUNDRY */}
                    {activeTab === 'foundry' && (
                        <div className="space-y-16">
                            <div className="flex justify-between items-end">
                                <div className="space-y-4">
                                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Foundry.</h2>
                                    <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Neural Asset Synthesis</p>
                                </div>
                                <button
                                    onClick={handleForge}
                                    disabled={isProcessing}
                                    className="px-10 py-5 bg-amber-400 text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl shadow-2xl shadow-amber-400/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-30"
                                >
                                    {isProcessing ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Execute Neural Forge"}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {generatedAssets.length > 0 ? generatedAssets.map((asset, i) => (
                                    <div key={i} className="hud-panel overflow-hidden group border-white/5 bg-black/40 rounded-[32px] hover:border-cyan-500/30 transition-all duration-700">
                                        <div className="aspect-[3/4] relative overflow-hidden bg-zinc-900">
                                            <img src={asset.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2000ms]" alt="" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                                            <div className="absolute top-4 left-4">
                                                <div className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-[8px] font-black text-amber-500 uppercase tracking-widest">
                                                    {asset.type}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-8 space-y-4">
                                            <h4 className="text-sm font-black text-white uppercase tracking-tight">{asset.title}</h4>
                                            <p className="text-[10px] text-zinc-500 leading-relaxed font-medium line-clamp-3 italic">"{asset.body}"</p>
                                            <div className="pt-4 flex gap-4">
                                                <button className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-[8px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Edit</button>
                                                <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-zinc-500 hover:text-amber-500 transition-colors"><Download size={12} /></button>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="col-span-4 hud-panel py-32 flex flex-col items-center justify-center space-y-8 bg-white/[0.02] border-dashed border-white/10 rounded-[40px]">
                                        <Sparkles size={48} strokeWidth={1} className="text-zinc-800 animate-pulse" />
                                        <p className="text-[10px] mono text-zinc-600 uppercase tracking-[0.8em]">Awaiting Forge Initialization</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* VIEW: PIPELINE */}
                    {activeTab === 'pipeline' && (
                        <div className="space-y-16">
                            <div className="space-y-4">
                                <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Pipeline.</h2>
                                <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">M&A Strategy & Acquisition Board</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {[
                                    { label: "Outreach Phase", count: 12, leads: ["Entity_Alpha", "Entity_Beta", "Entity_Gamma"] },
                                    { label: "Neural Analysis", count: 4, leads: ["Project_X", "Project_Y"] },
                                    { label: "LOI Generated", count: 2, leads: ["Acquisition_01"] },
                                    { label: "Due Diligence", count: 1, leads: ["Final_Hold_07"] }
                                ].map((column, i) => (
                                    <div key={i} className="space-y-6">
                                        <div className="flex justify-between items-center px-4">
                                            <div className="text-[9px] font-black uppercase text-zinc-600 tracking-widest">{column.label}</div>
                                            <div className="text-[10px] font-black text-amber-500">{column.count}</div>
                                        </div>
                                        <div className="space-y-4">
                                            {column.leads.map((lead, j) => (
                                                <div key={j} className="hud-panel p-6 bg-white/[0.03] border-white/5 rounded-2xl group hover:border-amber-500/30 transition-all cursor-pointer">
                                                    <div className="text-xs font-bold text-white uppercase tracking-tight mb-4">{lead}</div>
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex -space-x-2">
                                                            {[1, 2].map(k => <div key={k} className="w-5 h-5 rounded-full border border-black bg-zinc-800" />)}
                                                        </div>
                                                        <div className="text-[8px] font-black uppercase text-zinc-700 tracking-widest">TS: 0.84s</div>
                                                    </div>
                                                </div>
                                            ))}
                                            <button className="w-full py-4 border border-dashed border-white/5 rounded-2xl text-[8px] font-black uppercase text-zinc-800 hover:text-white hover:border-white/20 transition-all">+ Add Entity</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* VIEW: TELEMETRY */}
                    {activeTab === 'telemetry' && (
                        <div className="space-y-16">
                            <div className="space-y-4">
                                <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Telemetry.</h2>
                                <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Neural Node Pulse & Health Monitoring</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                                <div className="col-span-8 hud-panel h-[500px] p-12 bg-black/40 border-white/5 rounded-[40px]">
                                    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                                        <BarChart data={[
                                            { name: 'N1', val: 84 }, { name: 'N2', val: 92 }, { name: 'N3', val: 78 },
                                            { name: 'N4', val: 95 }, { name: 'N5', val: 88 }, { name: 'N6', val: 82 },
                                            { name: 'N7', val: 91 }, { name: 'N8', val: 86 }
                                        ]}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                            <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} axisLine={false} tickLine={false} />
                                            <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} axisLine={false} tickLine={false} />
                                            <Bar dataKey="val" fill="#d4af37" radius={[4, 4, 0, 0]}>
                                                {[1, 2, 3, 4, 5, 6, 7, 8].map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#d4af37' : '#b8860b'} fillOpacity={0.8} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>

                                <div className="col-span-4 space-y-8">
                                    {[
                                        { label: "Neural Uptime", val: "99.98%", sub: "Nominal" },
                                        { label: "Active Nodes", val: "1,248", sub: "Global Mesh" },
                                        { label: "Sync Latency", val: "0.12ms", sub: "Ultrafast" }
                                    ].map((stat, i) => (
                                        <div key={i} className="hud-panel p-8 bg-black/40 border-white/5 rounded-3xl group hover:border-cyan-500/30 transition-all">
                                            <div className="text-[9px] font-black uppercase text-zinc-700 mb-2 tracking-widest">{stat.label}</div>
                                            <div className="text-4xl font-black text-white italic tracking-tighter">{stat.val}</div>
                                            <div className="mt-2 text-[8px] font-bold text-amber-500 uppercase tracking-widest">{stat.sub}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: SYSTEM */}
                    {activeTab === 'system' && (
                        <div className="space-y-16">
                            <div className="space-y-4">
                                <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">System <span className="text-amber-500/20">Core.</span></h2>
                                <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Platform Configuration & Security</p>
                            </div>

                            <div className="flex gap-4 p-1 bg-white/[0.03] border border-white/5 rounded-full w-fit">
                                {permittedSubTabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setSystemSubTab(tab.id)}
                                        className={`flex items-center gap-3 px-6 py-3 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${activeTabResolved === tab.id ? 'bg-white text-black shadow-2xl' : 'text-zinc-600 hover:text-zinc-400'}`}
                                    >
                                        {tab.icon} {tab.label}
                                    </button>
                                ))}
                            </div>

                            {activeTabResolved === 'vault' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ive-reveal">
                                    <div className="col-span-7 hud-panel p-12 space-y-12 bg-black/40 border-white/10 rounded-[48px]">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Neural Vault</h3>
                                                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">External Neural Handshake Configuration</p>
                                            </div>
                                            <div className={`px-4 py-2 rounded-full flex items-center gap-3 border transition-all ${isVerified ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${isVerified ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                                                <span className="text-[8px] font-black uppercase tracking-widest">{isVerified ? 'STABLE_HANDSHAKE' : 'AWAITING_AUTH'}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-8">
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-center">
                                                    <label className="text-[9px] font-black text-zinc-700 uppercase tracking-widest flex items-center gap-3">
                                                        <Zap size={12} className="text-amber-500" />
                                                        {activePlatform === 'gemini' ? 'Gemini' : activePlatform === 'openai' ? 'OpenAI' : 'Anthropic'} Neural Key
                                                    </label>
                                                    <div className="flex gap-2">
                                                        {['gemini', 'openai', 'anthropic'].map(platform => (
                                                            <button
                                                                key={platform}
                                                                onClick={() => {
                                                                    setActivePlatform(platform);
                                                                    setKeyError(false);
                                                                    setShowSuccess(false);
                                                                    setIsVerified(false);
                                                                }}
                                                                className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${activePlatform === platform ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.3)]' : 'bg-white/5 text-zinc-500 hover:text-white border border-white/5'}`}
                                                            >
                                                                {platform}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="relative">
                                                    <input
                                                        type={showKey ? "text" : "password"}
                                                        value={apiKey}
                                                        onChange={(e) => setApiKey(e.target.value)}
                                                        placeholder="ENTER NEURAL ACCESS KEY..."
                                                        className="w-full bg-white/[0.03] border border-white/10 rounded-[24px] py-8 px-10 text-sm font-black text-white tracking-[0.2em] outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
                                                    />
                                                    <button
                                                        onClick={() => setShowKey(!showKey)}
                                                        className="absolute right-8 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
                                                    >
                                                        {showKey ? <EyeOff size={20} /> : <Eye size={20} />}
                                                    </button>
                                                </div>
                                                <div className="flex gap-4">
                                                    <button
                                                        onClick={async () => {
                                                            setKeyError(false);
                                                            setShowSuccess(false);
                                                            const result = await handleConnect();
                                                            if (result === true) {
                                                                setShowSuccess(true);
                                                            } else if (result === 'QUOTA_EXCEEDED') {
                                                                setKeyError('QUOTA');
                                                            } else {
                                                                setKeyError(true);
                                                            }
                                                        }}
                                                        disabled={handshakeActive}
                                                        className={`flex-1 py-6 rounded-2xl font-black uppercase tracking-[0.4em] text-[11px] transition-all flex items-center justify-center gap-4 ${showSuccess ? 'bg-emerald-500 text-black' : (keyError === 'QUOTA' ? 'bg-amber-500 text-black' : (keyError ? 'bg-red-500 text-white' : (handshakeActive ? 'bg-amber-500/20 text-amber-500 animate-pulse' : 'bg-white text-black hover:scale-[1.02]')))}`}
                                                    >
                                                        {showSuccess ? <CheckCircle2 size={18} /> : (keyError === 'QUOTA' ? <Zap size={18} /> : (keyError ? <AlertCircle size={18} /> : (handshakeActive ? <Loader2 size={18} className="animate-spin" /> : <Shield size={18} strokeWidth={1.5} />)))}
                                                        <span>{showSuccess ? 'NEURAL KEY AUTHORIZED' : (keyError === 'QUOTA' ? 'QUOTA EXCEEDED (429)' : (keyError ? 'HANDSHAKE REJECTED' : (handshakeActive ? 'VERIFYING...' : 'Authorize Neural Key')))}</span>
                                                    </button>
                                                    <button
                                                        onClick={() => setCredits(c => c + 5000)}
                                                        className="w-20 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all group"
                                                    >
                                                        <Zap size={18} className="text-zinc-600 group-hover:text-amber-500" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                                                <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] space-y-4">
                                                    <div className="flex items-center gap-4">
                                                        <Globe size={18} className="text-zinc-500" />
                                                        <h4 className="text-[10px] font-black text-white uppercase tracking-widest">OSINT Bridge</h4>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Search API</span>
                                                        <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Linked</span>
                                                    </div>
                                                </div>
                                                <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] space-y-4 opacity-40">
                                                    <div className="flex items-center gap-4">
                                                        <Share2 size={18} className="text-zinc-500" />
                                                        <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Social Connect</h4>
                                                    </div>
                                                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Awaiting Auth</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-span-5 space-y-8">
                                        <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8">
                                            <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                                                <Activity size={18} className="text-amber-500" />
                                                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Neural Pulse</h3>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Core Latency</span>
                                                    <span className="text-[10px] font-black text-white italic">{telemetry.latency}ms</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Throughput</span>
                                                    <span className="text-[10px] font-black text-white italic">{telemetry.throughput}k/s</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Health</span>
                                                    <span className="text-[10px] font-black text-emerald-500 italic uppercase tracking-widest">{telemetry.health}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTabResolved === 'repair' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ive-reveal">
                                    <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-12">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Neural Repair Hub</h3>
                                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Autonomous Self-Healing & IT Diagnostics</p>
                                            </div>
                                            <Activity className="text-cyan-500" size={24} />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                            <div className="space-y-8">
                                                <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] space-y-6">
                                                    <div className="flex items-center gap-4">
                                                        <Activity size={18} className="text-cyan-500" />
                                                        <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Diagnostic Pulse</h4>
                                                    </div>
                                                    <p className="text-[9px] text-zinc-600 italic">Audit neural keys, local state integrity, and API handshakes.</p>
                                                    <button
                                                        onClick={() => {
                                                            addLog("[REPAIR]: Initiating Autonomous Node Audit...");
                                                            setTimeout(() => {
                                                                setPendingRepairs([
                                                                    { id: 'p1', title: 'Optimize Neural Prompting', desc: 'Re-align persona directives to reduce latent contamination.', type: 'PROMPT_REPAIR' },
                                                                    { id: 'p2', title: 'Sanitize State Nodes', desc: 'Prune 2 corrupted signal fragments in local storage.', type: 'STATE_REPAIR' }
                                                                ]);
                                                            }, 2000);
                                                        }}
                                                        className="w-full py-4 bg-white/5 border border-white/10 text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all"
                                                    >
                                                        Run Deep Diagnostic
                                                    </button>
                                                </div>
                                                {pendingRepairs.length > 0 && (
                                                    <div className="space-y-4">
                                                        {pendingRepairs.map(repair => (
                                                            <div key={repair.id} onClick={() => setSelectedRepair(repair)} className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl space-y-4 cursor-pointer hover:border-cyan-500/40 transition-all group">
                                                                <div className="flex justify-between items-start">
                                                                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest group-hover:text-cyan-400">{repair.title}</h5>
                                                                    <Eye size={12} className="text-zinc-700 group-hover:text-cyan-500" />
                                                                </div>
                                                                <button onClick={(e) => { e.stopPropagation(); addLog(`[OK]: Executing ${repair.title}`); setPendingRepairs(p => p.filter(r => r.id !== repair.id)); }} className="w-full py-2 bg-cyan-500 text-black text-[8px] font-black uppercase tracking-widest rounded-lg">Authorize</button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="space-y-8">
                                                <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Node Health Matrix</h4>
                                                <div className="space-y-6">
                                                    {['Neural_Gateway_v8', 'OSINT_Bridge_Alpha', 'Foundry_Lab', 'Treasury_Ledger'].map((n, i) => (
                                                        <div key={n} className="space-y-2">
                                                            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                                                                <span className="text-white">{n}</span>
                                                                <span className="text-emerald-500">{(95 + i).toString()}%</span>
                                                            </div>
                                                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                                                <div className="h-full bg-emerald-500" style={{ width: `${95 + i}%` }} />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTabResolved === 'friday' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ive-reveal">
                                    <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-12">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Friday Tuning</h3>
                                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Neural Persona & Voice Synthesis</p>
                                            </div>
                                            <BrainCircuit className="text-amber-500" size={24} />
                                        </div>
                                        <div className="space-y-12">
                                            <div className="space-y-6">
                                                <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Cognitive Archetype</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    {[
                                                        { id: 'tactical', name: 'Tactical HUD', desc: 'Direct, military-grade efficiency.' },
                                                        { id: 'analytical', name: 'Oracle Deep', desc: 'Dense data-first intelligence.' },
                                                        { id: 'aggressive', name: 'Growth Hacker', desc: 'High-velocity, results-only.' }
                                                    ].map(p => (
                                                        <button key={p.id} onClick={() => { setActivePersona(p.id); localStorage.setItem('opus_persona', p.id); addLog(`[SYS]: Persona set to ${p.name}`); }} className={`p-6 border rounded-3xl text-left transition-all ${activePersona === p.id ? 'border-amber-500/50 bg-amber-500/5' : 'bg-white/[0.02] border-white/5 hover:border-amber-500/30'}`}>
                                                            <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${activePersona === p.id ? 'text-amber-500' : 'text-white'}`}>{p.name}</p>
                                                            <p className="text-[8px] uppercase tracking-widest leading-relaxed text-zinc-600">{p.desc}</p>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="space-y-6">
                                                <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Neural Voice Signature</h4>
                                                <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] flex justify-between items-center">
                                                    <select
                                                        className="bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-[10px] font-black text-white uppercase tracking-widest outline-none min-w-[200px]"
                                                        value={localStorage.getItem('opus_voice_name') || ''}
                                                        onChange={(e) => { localStorage.setItem('opus_voice_name', e.target.value); speak("Neural Voice Synthesis Online."); }}
                                                    >
                                                        <option value="">Default Neural Voice</option>
                                                        {availableVoices.map((v, i) => <option key={i} value={v.name}>{v.name} ({v.lang})</option>)}
                                                    </select>
                                                    <button onClick={() => setIsVoiceEnabled(!isVoiceEnabled)} className={`px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${isVoiceEnabled ? 'bg-amber-500 text-black' : 'bg-white/5 text-zinc-500'}`}>
                                                        {isVoiceEnabled ? 'Voice Enabled' : 'Enable Voice'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTabResolved === 'identity' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ive-reveal">
                                    <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-12">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Agency Identity</h3>
                                                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Master Brand Architecture</p>
                                            </div>
                                            <Briefcase className="text-white/40" size={24} />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                            <div className="space-y-8">
                                                <div className="space-y-3">
                                                    <label className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Agency Name</label>
                                                    <input value={businessInfo.name} onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })} className="w-full bg-white/[0.03] border-b border-white/10 py-4 text-lg font-black text-white outline-none focus:border-amber-500 transition-all italic" />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Sector Focus</label>
                                                    <input value={businessInfo.sector} onChange={(e) => setBusinessInfo({ ...businessInfo, sector: e.target.value })} className="w-full bg-white/[0.03] border-b border-white/10 py-4 text-sm font-bold text-zinc-400 outline-none focus:border-amber-500 transition-all uppercase tracking-widest" />
                                                </div>
                                            </div>
                                            <div className="p-8 border border-dashed border-white/10 rounded-[32px] flex flex-col items-center justify-center text-center space-y-4">
                                                <Fingerprint size={40} className="text-zinc-800" />
                                                <h5 className="text-[10px] font-black text-white uppercase tracking-widest">Master Signature</h5>
                                                <p className="text-[8px] text-zinc-600 italic">Used for automated outreach fingerprinting.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTabResolved === 'security' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ive-reveal">
                                    <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-12">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Security & IAM</h3>
                                                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Access Control & Session Matrix</p>
                                            </div>
                                            <Shield className="text-emerald-500" size={24} />
                                        </div>
                                        <div className="space-y-8">
                                            <div className="flex items-center justify-between p-8 bg-white/[0.02] border border-white/5 rounded-[32px]">
                                                <div className="flex items-center gap-6">
                                                    <div className="p-4 bg-amber-500/10 rounded-2xl"><ShieldAlert size={20} className="text-amber-500" /></div>
                                                    <div>
                                                        <h4 className="text-[11px] font-black text-white uppercase tracking-widest">Multi-Factor Auth</h4>
                                                        <p className="text-[9px] text-zinc-600">Hardware keys supported.</p>
                                                    </div>
                                                </div>
                                                <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase tracking-widest rounded-full">Active</div>
                                            </div>
                                            <div className="pt-10 border-t border-white/5 space-y-8">
                                                <div className="flex justify-between items-center">
                                                    <div className="space-y-1">
                                                        <h3 className="text-xs font-black text-white uppercase tracking-tight italic">Portal Simulation</h3>
                                                        <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Toggle Client-Facing Interface</p>
                                                    </div>
                                                    <button onClick={() => setClientMode(!clientMode)} className={`px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${clientMode ? 'bg-amber-500 text-black' : 'bg-white/5 text-white border border-white/10'}`}>
                                                        {clientMode ? 'Exit Portal' : 'Simulate Portal'}
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="pt-10 border-t border-white/5">
                                                <button onClick={() => { if (window.confirm("HARD WIPE ALL NODES?")) { localStorage.clear(); window.location.reload(); } }} className="w-full py-5 bg-red-500/10 border border-red-500/20 text-red-500 font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl hover:bg-red-500/20 transition-all">Reset All Nodes (Hard Wipe)</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTabResolved === 'billing' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 ive-reveal">
                                    <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-12">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Financial Interface</h3>
                                                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Subscription & Neural Credit Ledger</p>
                                            </div>
                                            <CreditCard className="text-white/40" size={24} />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="p-10 bg-gradient-to-br from-zinc-800 to-black rounded-[40px] border border-white/10 space-y-8">
                                                <div className="flex justify-between items-start">
                                                    <div className="space-y-2">
                                                        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Active Tier</h4>
                                                        <div className="text-3xl font-black text-white italic uppercase tracking-tighter">{tier === 'manager' ? 'EXECUTIVE' : `${tier.toUpperCase()}`}</div>
                                                        <div className="text-[10px] font-bold text-amber-500 tracking-widest">{tier === 'lite' ? '$999/mo' : (tier === 'pro' ? '$2,499/mo' : 'Owner Authorization')}</div>
                                                    </div>
                                                    <Zap size={24} className="text-amber-500" />
                                                </div>
                                                <button onClick={() => setShowTierMatrix(!showTierMatrix)} className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-[9px] rounded-2xl">Manage License</button>
                                            </div>
                                            <div className="p-10 bg-white/[0.02] border border-white/5 rounded-[40px] space-y-8">
                                                <div className="flex justify-between items-end">
                                                    <div className="space-y-2">
                                                        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Neural Credits</h4>
                                                        <div className="text-3xl font-black text-emerald-500 italic tracking-tighter">{credits.toLocaleString()}</div>
                                                    </div>
                                                    <button onClick={() => setAutoPay(!autoPay)} className={`w-10 h-5 rounded-full relative transition-all ${autoPay ? 'bg-emerald-500' : 'bg-zinc-800'}`}>
                                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${autoPay ? 'left-6' : 'left-1'}`} />
                                                    </button>
                                                </div>
                                                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                                    <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (credits / 5000) * 100)}%` }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* VIEW: WARFARE */}
                    {activeTab === 'warfare' && (
                        <div className="space-y-16">
                            <div className="space-y-4">
                                <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Warfare.</h2>
                                <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Client Acquisition & Market Expansion</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                                <div className="col-span-4 space-y-8">
                                    <div className="hud-panel p-10 bg-white/[0.02] border-white/5 rounded-[32px] space-y-8">
                                        <h3 className="text-xs font-black uppercase tracking-widest text-white border-b border-white/5 pb-6 flex items-center gap-3">
                                            <Users size={16} strokeWidth={1} /> Targeted Entities
                                        </h3>
                                        <div className="space-y-6">
                                            {acquisitionTargets.map((target, i) => (
                                                <div key={i} className="p-6 bg-black/40 border border-white/5 rounded-2xl group hover:border-cyan-500/30 transition-all cursor-pointer">
                                                    <div className="flex justify-between items-center mb-4">
                                                        <div className="text-xs font-bold text-white uppercase tracking-tight">{target.name}</div>
                                                        <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${target.potential === 'High' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>{target.potential}</div>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <div className="text-[8px] mono text-zinc-700 uppercase tracking-widest">{target.status}</div>
                                                        <button className="text-[8px] font-black uppercase text-amber-500 tracking-widest group-hover:underline">Acquire</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <button className="w-full py-4 bg-amber-400 text-black font-black uppercase tracking-[0.3em] text-[9px] rounded-2xl shadow-xl shadow-amber-400/20">Initiate Outreach Pulse</button>
                                    </div>
                                </div>

                                <div className="col-span-8 hud-panel p-12 bg-black/40 border-white/5 rounded-[40px] flex flex-col space-y-10 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-12 opacity-[0.03]"><Radar size={160} strokeWidth={1} /></div>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-red-500 border-b border-white/5 pb-6 flex items-center gap-3">
                                        <Target size={18} strokeWidth={1} /> Acquisition Matrix
                                    </h3>
                                    <div className="flex-1 space-y-8 overflow-y-auto pr-4 scrollbar-hide">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="p-8 bg-white/[0.01] border border-white/5 rounded-3xl flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                                                <div className="space-y-2">
                                                    <div className="text-xl font-black text-white italic tracking-tighter uppercase">Entity_Candidate_0{i}</div>
                                                    <div className="text-[10px] mono text-zinc-600 uppercase tracking-widest">Matched via Competitive Neural Drift</div>
                                                </div>
                                                <div className="flex items-center gap-10">
                                                    <div className="text-right">
                                                        <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Conv. Prob.</div>
                                                        <div className="text-2xl font-black text-emerald-400 italic tracking-tighter">84.2%</div>
                                                    </div>
                                                    <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-600 group-hover:text-amber-500 transition-all"><Crosshair size={20} /></button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* VIEW: CLIENTS */}
                    {activeTab === 'clients' && (
                        <div className="space-y-16">
                            <div className="flex justify-between items-end">
                                <div className="space-y-4">
                                    <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Clients.</h2>
                                    <p className="text-[10px] mono text-amber-500/60 font-bold uppercase tracking-[0.8em]">Lead Acquisition & CRM Matrix</p>
                                </div>
                                <div className="flex gap-4">
                                    <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-all">Export CRM</button>
                                    <button className="px-8 py-3 bg-amber-400 text-black font-black uppercase tracking-widest text-[10px] rounded-2xl shadow-xl shadow-amber-400/20">Add Lead</button>
                                </div>
                            </div>

                            <div className="hud-panel overflow-hidden border-white/5 bg-black/40 rounded-[40px]">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/5">
                                            {['Entity', 'Lead Score', 'Status', 'Last Sync', 'Actions'].map(h => (
                                                <th key={h} className="p-8 text-[9px] font-black uppercase text-zinc-600 tracking-widest">{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { name: "Julian Vane", score: 98, status: "HOT", sync: "2m ago" },
                                            { name: "Marcus Thorne", score: 84, status: "WARM", sync: "14m ago" },
                                            { name: "Elena Rossi", score: 92, status: "HOT", sync: "1h ago" },
                                            { name: "Sarah Chen", score: 45, status: "COLD", sync: "2d ago" }
                                        ].map((lead, i) => (
                                            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-all group">
                                                <td className="p-8">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10" />
                                                        <div className="text-sm font-bold text-white uppercase tracking-tight">{lead.name}</div>
                                                    </div>
                                                </td>
                                                <td className="p-8">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden w-24">
                                                            <div className="h-full bg-amber-500" style={{ width: `${lead.score}%` }} />
                                                        </div>
                                                        <span className="text-[10px] font-black text-amber-500">{lead.score}%</span>
                                                    </div>
                                                </td>
                                                <td className="p-8">
                                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${lead.status === 'HOT' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : lead.status === 'WARM' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'bg-zinc-500/10 text-zinc-500 border border-zinc-500/20'}`}>
                                                        {lead.status}
                                                    </span>
                                                </td>
                                                <td className="p-8 text-[10px] mono text-zinc-700">{lead.sync}</td>
                                                <td className="p-8">
                                                    <button className="p-3 bg-white/5 border border-white/10 rounded-xl text-zinc-800 group-hover:text-white transition-all"><MoreVertical size={14} /></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* FOOTER (AAF SPEC) */}
            <footer className="h-16 border-t border-white/5 px-12 flex items-center justify-between text-[9px] font-black uppercase tracking-[0.5em] text-zinc-700 relative z-50 bg-black/80 backdrop-blur-xl">
                <div className="flex gap-12 items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
                        <span>Kernel: Optimal</span>
                    </div>
                    <div>Health: <span className="text-zinc-300">{telemetry.health}%</span></div>
                    <div>Mode: <span className="text-amber-500">{isPro ? 'AAF_PRO' : 'AAF_LITE'}</span></div>
                </div>
                <div className="flex gap-12 items-center">
                    <div>Handshake: <span className="text-white/40">ZKP_AUTH</span></div>
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={12} strokeWidth={1.5} className="text-amber-500" />
                        <span className="text-white/60">Secure Link Established</span>
                    </div>
                </div>
            </footer>

            {/* FRIDAY AGENT TERMINAL */}
            <FridayAgent logs={logs} isProcessing={isProcessing} />

            {/* MODALS & OVERLAYS */}
            {selectedRepair && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-12 bg-black/80 backdrop-blur-3xl animate-in fade-in duration-500">
                    <div className="w-full max-w-2xl hud-panel p-16 bg-black/40 border-white/10 rounded-[64px] space-y-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                        <div className="flex justify-between items-start">
                            <div className="space-y-4">
                                <div className="px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-500 text-[8px] font-black uppercase tracking-widest rounded-full w-fit">Repair_Protocol_Active</div>
                                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">{selectedRepair.title}</h3>
                            </div>
                            <button onClick={() => setSelectedRepair(null)} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-zinc-600 hover:text-white transition-all"><X size={20} /></button>
                        </div>
                        <div className="space-y-8 relative z-10">
                            <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest leading-relaxed italic">{selectedRepair.desc}</p>
                            <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] space-y-4">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-zinc-600">
                                    <span>Neural Alignment Status</span>
                                    <span className="text-cyan-500">{selectedRepair.status}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4] transition-all duration-1000" style={{ width: `${selectedRepair.status}%` }} />
                                </div>
                            </div>
                        </div>
                        <button onClick={() => { addLog(`[REPAIR]: Executing ${selectedRepair.title} fix...`); setSelectedRepair(null); }} className="w-full py-6 bg-white text-black font-black uppercase tracking-[0.4em] text-[11px] rounded-3xl hover:scale-[1.02] active:scale-[0.98] transition-all">Authorize Tactical Fix</button>
                    </div>
                </div>
            )}

            {showTierMatrix && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-12 bg-black/80 backdrop-blur-3xl animate-in fade-in duration-500">
                    <div className="w-full max-w-5xl hud-panel p-20 bg-black/40 border-white/10 rounded-[64px] space-y-16">
                        <div className="flex justify-between items-end">
                            <div className="space-y-4">
                                <h2 className="text-6xl font-black text-white italic uppercase tracking-tighter leading-none">Authorization <span className="text-amber-500/20">Matrix.</span></h2>
                                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Select your tactical license tier</p>
                            </div>
                            <button onClick={() => setShowTierMatrix(false)} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-zinc-600 hover:text-white transition-all"><X size={24} /></button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {[
                                { name: 'Lite', price: '999', features: ['Blueprint Hub', 'Neural Dossier', 'Foundry Basic', '5k Neural Credits'] },
                                { name: 'Pro', price: '2,499', features: ['Full AAF Suite', 'Unlimited Signal Bridge', '15k Neural Credits', '24/7 Tactical Support'] }
                            ].map((t) => (
                                <div key={t.name} className={`p-12 rounded-[48px] border-2 transition-all ${tier === t.name.toLowerCase() ? 'border-amber-500 bg-amber-500/5' : 'border-white/5 bg-white/[0.02] hover:border-white/10'} space-y-10`}>
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2">
                                            <h3 className="text-2xl font-black text-white italic uppercase tracking-tight">{t.name}</h3>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-black text-white">${t.price}</span>
                                                <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">/mo</span>
                                            </div>
                                        </div>
                                        {tier === t.name.toLowerCase() && <CheckCircle2 size={32} className="text-amber-500" />}
                                    </div>
                                    <ul className="space-y-4 border-t border-white/5 pt-10">
                                        {t.features.map(f => (
                                            <li key={f} className="flex items-center gap-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                                                <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40" /> {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <button
                                        onClick={() => { setTier(t.name.toLowerCase()); setShowTierMatrix(false); addLog(`[SYS]: Tier upgraded to ${t.name}`); }}
                                        className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] transition-all ${tier === t.name.toLowerCase() ? 'bg-zinc-800 text-zinc-600 cursor-default' : 'bg-white text-black hover:scale-[1.02]'}`}
                                    >
                                        {tier === t.name.toLowerCase() ? 'Current Authorization' : 'Upgrade License'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
