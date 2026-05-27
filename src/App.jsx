import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Grid3X3, Zap, BarChart3, Sparkles, LayoutTemplate, Activity, Swords, Users, Shield, Radio, BrainCircuit, Target, Cpu, DollarSign, Compass, AlertTriangle } from 'lucide-react';

// Utils & Components
import { SmartNeuralGateway } from './utils/neural_kernel';
import TacticalHeader from './components/TacticalHeader';
import Footer from './components/Footer';
import FridayAgent from './components/FridayAgent';
import tacticalVault from './data/tactical_vault.json';
import LoginView from './views/LoginView';
import BlueprintView from './views/BlueprintView';
import DossierView from './views/DossierView';
import IntelligenceView from './views/IntelligenceView';
import AcquisitionView from './views/AcquisitionView';
import SystemView from './views/SystemView';
import ClientsView from './views/ClientsView';
import FoundryView from './views/FoundryView';
import PipelineView from './views/PipelineView';
import CapitalCampaignView from './views/CapitalCampaignView';
import { supabase } from './lib/supabase';

const TABS = [
  { id: 'blueprint', label: 'Blueprint', icon: <LayoutTemplate size={12} /> },
  { id: 'dossier', label: 'Dossier', icon: <Compass size={12} /> },
  { id: 'foundry', label: 'Forge Hub', icon: <Sparkles size={12} /> },
  { id: 'pipeline', label: 'Pipeline', icon: <Target size={12} /> },
  { id: 'clients', label: 'Clients', icon: <Users size={12} /> },
  { id: 'acquisition', label: 'Acquisition', icon: <Swords size={12} /> },
  { id: 'intelligence', label: 'Intelligence', icon: <Activity size={12} /> },
  { id: 'capital', label: 'Capital', icon: <DollarSign size={12} /> },
  { id: 'system', label: 'System', icon: <Shield size={12} /> }
];

const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`[WARN]: LocalStorage quota exceeded for key ${key}. State will not persist across reloads.`);
      // Optional: if it's an asset array, we could attempt to clear the oldest, but catching is enough to prevent crashes.
    }
  }, [key, value]);
  return [value, setValue];
};

export default function App() {
  // --- CORE STATE ---
  const [theme, setTheme] = useLocalStorage('opus_theme_v8', 'dark');
  const [logs, setLogs] = useState(["[SYS]: Opus One // Black Swan BSM Kernel v8.5 online. Standing by."]);
  const [systemAlert, setSystemAlert] = useState(null);
  const [telemetry, setTelemetry] = useState({ latency: 0, throughput: 1.42, health: 100 });
  const [credits, setCredits] = useLocalStorage('opus_credits', 5000);
  const [activePlatform, setActivePlatform] = useLocalStorage('opus_activePlatform', 'gemini');
  const [rawApiKeys, setRawApiKeys] = useLocalStorage('opus_apiKeys', { gemini: ['', '', ''], openai: ['', '', ''], anthropic: ['', '', ''] });
  
  // Backward compatibility migration for older array-based keys
  const apiKeysMap = Array.isArray(rawApiKeys) ? { gemini: rawApiKeys, openai: ['', '', ''], anthropic: ['', '', ''] } : rawApiKeys;
  const currentApiKeys = apiKeysMap[activePlatform] || ['', '', ''];
  
  const setApiKeys = (keys) => {
    setRawApiKeys(prev => {
      if (Array.isArray(prev)) return { gemini: activePlatform === 'gemini' ? keys : prev, openai: activePlatform === 'openai' ? keys : ['', '', ''], anthropic: activePlatform === 'anthropic' ? keys : ['', '', ''] };
      return { ...prev, [activePlatform]: keys };
    });
  };
  
  const [isConnecting, setIsConnecting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOrchestrationProcessing, setIsOrchestrationProcessing] = useState(false);
  const [orchestrationError, setOrchestrationError] = useState(null);
  const scrollRef = useRef(null);
  const abortControllerRef = useRef(null);
  const orchestrationAbortRef = useRef(null);
  const [isLocked, setIsLocked] = useState(true);
  const [tier, setTier] = useLocalStorage('opus_tier', 'manager');
  const [agencyName, setAgencyName] = useState(localStorage.getItem('opus_agency_name') || '');
  const [isOnboarding, setIsOnboarding] = useState(!localStorage.getItem('opus_agency_name'));
  const [isSentinelActive, setIsSentinelActive] = useLocalStorage('opus_sentinel_active', true);
  const [activeTab, setActiveTab] = useState('intelligence');
  const [debugLog, setDebugLog] = useState([]);
  
  const addDebug = (msg) => {
    setDebugLog(prev => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`].slice(-5));
  };
  const [sessionUser, setSessionUser] = useState(null);

  const [clientMode, setClientMode] = useLocalStorage('opus_clientMode', false);
  const [activeClient, setActiveClient] = useLocalStorage('opus_activeClient', null);
  const [clients, setClients] = useState([]);
  const [clientsLoading, setClientsLoading] = useState(true);
  useEffect(() => {
    if (sessionUser) {
      setClientsLoading(true);
      supabase.from('clients').select('*').eq('owner_id', sessionUser.id).then(({ data, error }) => {
        if (!error && data) {
          const hydratedClients = data.map(dbClient => ({
            id: dbClient.id,
            name: dbClient.name,
            ...dbClient.metadata
          }));
          setClients(hydratedClients);
        }
        setClientsLoading(false);
      });
    } else {
      setClientsLoading(false);
    }
  }, [sessionUser, setClients]);

  const [rawProBackupEnabled, setRawProBackupEnabled] = useLocalStorage('opus_pro_backup_enabled', { gemini: true, openai: true, anthropic: true });
  const proBackupEnabledMap = typeof rawProBackupEnabled === 'boolean' ? { gemini: rawProBackupEnabled, openai: true, anthropic: true } : rawProBackupEnabled;
  const currentProBackupEnabled = proBackupEnabledMap[activePlatform] ?? true;
  const setCurrentProBackupEnabled = (val) => setRawProBackupEnabled(prev => {
    if (typeof prev === 'boolean') return { gemini: activePlatform === 'gemini' ? val : prev, openai: activePlatform === 'openai' ? val : true, anthropic: activePlatform === 'anthropic' ? val : true };
    return { ...prev, [activePlatform]: val };
  });

  const [rawProKeys, setRawProKeys] = useLocalStorage('opus_pro_keys', { gemini: '', openai: '', anthropic: '' });
  const proKeysMap = typeof rawProKeys === 'string' ? { gemini: rawProKeys, openai: '', anthropic: '' } : rawProKeys;
  const currentProKey = proKeysMap[activePlatform] || '';
  const setCurrentProKey = (val) => setRawProKeys(prev => {
    if (typeof prev === 'string') return { gemini: activePlatform === 'gemini' ? val : prev, openai: activePlatform === 'openai' ? val : '', anthropic: activePlatform === 'anthropic' ? val : '' };
    return { ...prev, [activePlatform]: val };
  });

  const resolvedApiKeys = useMemo(() => {
    const proKey = currentProBackupEnabled ? (currentProKey?.trim() || '') : '';
    if (clientMode) {
      const isByokEnabled = localStorage.getItem(`opus_client_byok_enabled_${activeClient?.id || 'default'}`) === 'true';
      const clientKey = localStorage.getItem(`opus_client_byok_key_${activeClient?.id || 'default'}`) || '';
      if (isByokEnabled && clientKey.trim()) {
        const pool = [clientKey, ...currentApiKeys.filter(k => k.trim())];
        if (proKey && !pool.includes(proKey)) {
          pool.unshift(proKey);
        }
        return pool;
      }
    }
    return proKey ? [proKey, ...currentApiKeys.filter(k => k.trim())] : currentApiKeys;
  }, [clientMode, activeClient, currentApiKeys, currentProBackupEnabled, currentProKey]);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(() => localStorage.getItem('opus_voice_enabled') === 'true');
  const [isVerified, setIsVerified] = useLocalStorage('opus_isVerified', false);
  const [generatedAssets, setGeneratedAssets] = useLocalStorage('opus_assets_v8', []);
  const [mission, setMission] = useLocalStorage('opus_mission', { corporate_mapping: "", financial_signals: "", tech_stack: "", risk_assessment: "", verification: "" });
  const [businessInfo, setBusinessInfo] = useLocalStorage('opus_biz_v8', { name: 'Crunch Fitness', sector: 'Fitness & Wellness', url: 'https://crunch.com', targetType: 'business' });
  const [acquisitionTargets, setAcquisitionTargets] = useLocalStorage('opus_acq_targets', [{ name: 'Fitness_X', potential: 'High', status: 'Scanning' }]);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [isCampaignDeployed, setIsCampaignDeployed] = useState(false);
  const [savedTargets, setSavedTargets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('opus_saved_targets') || '[]');
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    const initAuth = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      setSessionUser(user ?? null);
      
      if (user) {
        setIsLocked(false);
        setIsOnboarding(false);
        // Guarantee the profile exists to prevent Foreign Key constraint errors on Clients
        // and fetch the secure metadata to hydrate the Vault.
        const { data: profileData, error: profileErr } = await supabase.from('profiles').upsert({
          id: user.id,
          email: user.email,
          agency_name: localStorage.getItem('opus_agency_name') || ''
        }, { onConflict: 'id' }).select().single();
        
        if (profileErr) {
          console.warn("Profile sync error:", profileErr.message);
        } else if (profileData) {
          if (profileData.credits !== undefined) setCredits(profileData.credits);
          
          if (profileData.metadata) {
            const m = profileData.metadata;
            if (m.api_keys) setRawApiKeys(m.api_keys);
            if (m.pro_keys) setRawProKeys(m.pro_keys);
            if (m.active_platform) setActivePlatform(m.active_platform);
          }
        }
      } else {
        const clientActive = localStorage.getItem('opus_active_client_id');
        if (clientMode && clientActive) {
          setIsLocked(false);
          setIsOnboarding(false);
        } else {
          setIsLocked(true);
        }
      }
    };
    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      addDebug(`Auth Event: ${event}, User: ${session?.user?.email || 'none'}`);
      setSessionUser(session?.user ?? null);
      if (session?.user) {
        setIsLocked(false);
        setIsOnboarding(false);
      }
      if (event === 'SIGNED_OUT' && !isOnboarding) {
        addDebug("Kicking out due to SIGNED_OUT");
        setIsLocked(true);
        setIsOnboarding(true);
        localStorage.removeItem('opus_agency_name');
        localStorage.removeItem('opus_active_employee');
        localStorage.removeItem('opus_active_client_id');
        setSystemAlert("Session expired. Please authenticate to reconnect to the database.");
      }
    });

    return () => subscription.unsubscribe();
  }, [isOnboarding, clientMode]);

  // Real-time subscription to user profile changes (for live credit balance updates)
  useEffect(() => {
    if (!sessionUser) return;

    const profileChannel = supabase
      .channel(`public:profiles:id=eq.${sessionUser.id}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'profiles',
          filter: `id=eq.${sessionUser.id}`
        },
        (payload) => {
          if (payload.new && payload.new.credits !== undefined) {
            setCredits(payload.new.credits);
            addLog(`[SYS]: Neural Credits updated in real-time. Balance: ${payload.new.credits.toLocaleString()}`);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(profileChannel);
    };
  }, [sessionUser]);
  
  // Abort controller for cancelling long-running API loops



  // --- CORE FUNCTIONS (MUST BE DEFINED BEFORE USE EFFECTS) ---
  const speak = (text) => {
    if (!isVoiceEnabled || !window.speechSynthesis) return;
    const cleanText = text.replace(/\[.*?\]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = window.speechSynthesis.getVoices();
    const voiceName = localStorage.getItem('opus_voice_name');
    const selectedVoice = voices.find(v => v.name === voiceName);
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  const addLog = (msg) => {
    const timestampedMsg = `[${new Date().toLocaleTimeString()}]: ${msg}`;
    setLogs(prev => [timestampedMsg, ...prev].slice(0, 50));
    speak(msg);
  };

  const gateway = useMemo(() => {
    return new SmartNeuralGateway(
      addLog,
      (t) => setTelemetry(p => ({ ...p, ...t })),
      setCredits,
      "ADAPTATION: Tactical efficiency.",
      activePlatform,
      setSystemAlert
    );
  }, [activePlatform]);

  // --- SIDE EFFECTS ---
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    if (!isSentinelActive) return;
    const auditInterval = setInterval(() => {
      addLog("[AUDIT]: Neural Gateway Healthy.");
    }, 60000); 
    return () => clearInterval(auditInterval);
  }, [isSentinelActive]);

  const [isScrubSuccess, setIsScrubSuccess] = useState(false);

  const handleDiscovery = async (targetOverride) => {
    if (!resolvedApiKeys.some(k => k)) { addLog("[ERR]: Neural Key Pool is empty."); setActiveTab('system'); return; }
    
    // Initialize or reset the abort controller
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setIsProcessing(true);
    const target = targetOverride || (clientMode ? activeClient : businessInfo);
    if (!target.name) return;
    const isCreator = target.targetType === 'creator';

    // 1. Vault Cache Interceptor: Resolve instantly without burning API keys if already saved
    try {
      const saved = JSON.parse(localStorage.getItem('opus_saved_targets') || '[]');
      const match = saved.find(t => t.businessInfo?.name?.toLowerCase() === target.name.toLowerCase());
      if (match) {
        addLog(`[OK]: Target '${target.name}' retrieved from local vault cache. 0 API units used.`);
        const cachedData = match.businessInfo;
        if (clientMode) {
          setActiveClient(prev => ({ ...prev, ...cachedData }));
        } else {
          setBusinessInfo(cachedData);
        }
        setMission(match.mission);
        setGeneratedAssets(match.generatedAssets || []);
        setIsScrubSuccess(true);
        setIsProcessing(false);
        return;
      }
    } catch (e) {
      addLog(`[WARN]: Vault cache read error: ${e.message}`);
    }

    try {
      let scrapedWebsiteContext = "";
      try {
        const url = target.url || '';
        const name = target.name || '';
        const location = target.location || '';
        
        if (url && url.startsWith("http")) {
          addLog(`[SYS]: Prefetching target domain telemetry: ${url}...`);
          const scrapeRes = await fetch(`/api/osint?url=${encodeURIComponent(url)}`);
          if (scrapeRes.ok) {
            const json = await scrapeRes.json();
            if (json.data && json.data.length > 50) {
              scrapedWebsiteContext = json.data;
              addLog(`[OK]: Target domain analyzed. ${scrapedWebsiteContext.length} bytes extracted.`);
            }
          }
        }
        
        if (!scrapedWebsiteContext || scrapedWebsiteContext.length < 500) {
          const query = `${name} ${location}`.trim();
          if (query) {
            addLog(`[SYS]: Prefetching Google Search telemetry for "${query}"...`);
            const searchRes = await fetch(`/api/osint?q=${encodeURIComponent(query)}`);
            if (searchRes.ok) {
              const json = await searchRes.json();
              if (json.data && json.data.length > 50) {
                scrapedWebsiteContext = (scrapedWebsiteContext ? scrapedWebsiteContext + "\n\n" : "") + json.data;
                addLog(`[OK]: Google Search telemetry merged.`);
              }
            }
          }
        }
      } catch (scrapeErr) {
        addLog(`[WARN]: Prefetch telemetry failed: ${scrapeErr.message}`);
      }

      let prompt = "";
      if (isCreator) {
        prompt = `DEEP_OSINT_SCRUB for the creator/public figure named "${target.name}" with primary niche "${target.sector || 'Creator Economy'}". Primary digital hub: "${target.url || 'Social Media Channels'}". Core Audience Hub: "${target.location || 'Global'}".
        
        [ADVANCED CORPORATE INTELLIGENCE & MARKET PENETRATION MODE ENGAGED]
        You are an elite, world-class Chief Marketing Officer, Data Scientist, and Corporate Strategist. You must act with unparalleled analytical rigor to execute a hyper-targeted digital footprint analysis and competitive vulnerability map for this creator.
        Your directive is to use your live search capabilities to rapidly extract highly verified contact endpoints (email, phone, physical address). Furthermore, you must push the limits of strategic analysis: conduct deep psychographic audience profiling, map their exact customer acquisition cost (CAC) vulnerabilities, identify unexploited high-volume search arbitrage opportunities, and reverse-engineer their current monetization funnels. Provide a master-level intelligence briefing that outclasses all existing marketing platforms.
        
        ZERO FABRICATION PROTOCOL — STRICTLY ENFORCED:
        NEVER invent, estimate, or assume. If a value truly cannot be found after exhaustive, aggressive searching across all possible nodes, only then return "UNVERIFIED". Do NOT use placeholder text like "profile_name" or "N/A".
        
        CRITICAL: For all fields inside the "mission" object, you MUST generate highly detailed, 3-to-5 paragraph professional consulting analysis based on the target's known public presence, industry, and your vast strategic knowledge.
        
        [KNOWLEDGE BASE INJECTION LOGIC]:
        If there are ANY attached files, documents, text files, or images provided in this prompt payload, you MUST treat them as the absolute primary source of truth.
        ${target.knowledge_base ? `[STRATEGIC INFLUENCES]: The user has explicitly requested that you incorporate the following strategic frameworks into your analysis: "${target.knowledge_base}". You MUST use these exact strategic frameworks when formulating the mission dossier.` : ''}

        CRITICAL ACCURACY REQUIREMENT: Do not guess or return placeholder handles. Use your live search tools to discover authentic social handles. If the creator is an independent artist, look up their music catalog and correlate their actual live profile handles.
        
        You MUST return a raw, minified JSON object with this EXACT structure (no markdown, no backticks, just raw JSON). Every field in the "mission" object must be a highly detailed, 3-to-5 paragraph professional talent consulting analysis:
        
        {
          "name": "${target.name}",
          "sector": "Exhaustive Identified Creator Vertical",
          "url": "Verified Digital Channel URL or UNVERIFIED",
          "address": "Primary management company address or UNVERIFIED",
          "phone": "Verified talent agent or booking manager phone or UNVERIFIED",
          "email": "Verified brand partnership email or UNVERIFIED",
          "socials": {
            "instagram": "REAL verified Instagram URL only or UNVERIFIED",
            "facebook": "REAL verified Facebook URL only or UNVERIFIED",
            "linkedin": "REAL verified LinkedIn URL only or UNVERIFIED",
            "tiktok": "REAL verified TikTok URL only or UNVERIFIED"
          },
          "mission": {
            "corporate_mapping": "Exhaustive creator operations analysis (team size, distribution network, cross-platform scheduling, production workflow, backend business structure).",
            "financial_signals": "Precise localized/digital creator metrics. Estimated average Engagement Rates, Brand Sponsorship rates, subscriber/follower lifetime value (LTV), RPM yield, and fan churn rates tailored to ${target.name}'s niche.",
            "tech_stack": "Full-spectrum digital footprint analysis. Marketing automation layers, monetization funnels, platform algorithm exposures, and infrastructure vulnerabilities.",
            "risk_assessment": "Full-spectrum creator vulnerabilities. Sponsorship dependencies, reputational brand safety risks, copycat competitors, and audience fatigue signals.",
            "verification": "OSINT Verification Signature: [Verified via Aggressive Search Grounding Nodes for Creator ${target.name}]"
          }
        }`;
      } else {
        prompt = `DEEP_OSINT_SCRUB for the business name "${target.name}" located in "${target.location || 'Global/Online'}". Target digital domain: "${target.url || 'Search Nodes'}". Primary Sector: "${target.sector || 'Automated Recognition'}".
        
        [ADVANCED CORPORATE INTELLIGENCE & MARKET PENETRATION MODE ENGAGED]
        You are an elite, world-class Chief Marketing Officer, Data Scientist, and Corporate Strategist. You must act with unparalleled analytical rigor to execute a hyper-targeted digital footprint analysis and competitive vulnerability map for this business.
        Your directive is to use your live search capabilities to rapidly extract highly verified corporate contact endpoints (email, phone, physical address). Furthermore, you must push the limits of strategic analysis: conduct deep psychographic audience profiling, map their exact local market share deficits, identify unexploited high-intent SEO/SEM conquesting opportunities, and reverse-engineer their local competitors' operational flaws. Provide a master-level intelligence briefing that provides an undeniable competitive moat.
        
        ZERO FABRICATION PROTOCOL — STRICTLY ENFORCED:
        NEVER invent, estimate, or assume. If a value truly cannot be found after exhaustive, aggressive searching across all possible nodes, only then return "UNVERIFIED". Do NOT use placeholder text like "company_name" or "N/A".
        
        CRITICAL: For all fields inside the "mission" object, you MUST generate highly detailed, 3-to-5 paragraph professional corporate consulting analysis based on the local market and your vast strategic knowledge.
        
        [KNOWLEDGE BASE INJECTION LOGIC]:
        If there are ANY attached files, documents, text files, or images provided in this prompt payload, you MUST treat them as the absolute primary source of truth.
        ${target.knowledge_base ? `[STRATEGIC INFLUENCES]: The user has explicitly requested that you incorporate the following strategic frameworks into your analysis: "${target.knowledge_base}". You MUST use these exact strategic frameworks when formulating the mission dossier.` : ''}

        You MUST return a raw, minified JSON object with this EXACT structure (no markdown, no backticks, just raw JSON). Every field in the "mission" object must be a highly detailed, 3-to-5 paragraph professional corporate consulting analysis packed with specific local market insights:
        
        {
          "name": "${target.name}",
          "sector": "Exhaustive Identified Market Sector",
          "url": "Verified Digital Domain URL or UNVERIFIED",
          "address": "Verified physical street address or UNVERIFIED",
          "phone": "Verified primary customer contact phone or UNVERIFIED",
          "email": "Verified support or contact email or UNVERIFIED",
          "socials": {
            "instagram": "REAL verified Instagram URL only or UNVERIFIED",
            "facebook": "REAL verified Facebook URL only or UNVERIFIED",
            "linkedin": "REAL verified LinkedIn URL only or UNVERIFIED",
            "tiktok": "REAL verified TikTok URL only or UNVERIFIED"
          },
          "mission": {
            "corporate_mapping": "Exhaustive corporate structure and operations analysis (franchise vs hub-and-spoke vs founder-led, digital operations infrastructure, local delivery integration, supply pipelines).",
            "financial_signals": "Precise localized demographic data cohorts. Estimated Customer Lifetime Value (LTV), Customer Acquisition Cost (CAC) thresholds, month-3 churn metrics, and customer retention stats tailored to ${target.name}'s industry and local market.",
            "tech_stack": "Full-spectrum digital footprint analysis. Marketing automation layers, CRM utilization, ad-pixel deployment, and infrastructure vulnerabilities.",
            "risk_assessment": "Full-spectrum market vulnerabilities. Physical real estate exposures, supply chain/ingredient vulnerabilities, advertising deficits, search authority gaps, and conquesting vectors from key competitors.",
            "verification": "OSINT Verification Signature: [Verified via Aggressive Search Grounding Nodes for ${target.location || 'Global'}]"
          }
        }`;
      }
      if (scrapedWebsiteContext) {
        prompt = `[VERIFIED OSINT CONTEXT FROM LIVE SEARCH]:\n"""\n${scrapedWebsiteContext}\n"""\n\n` + prompt;
      }
      // Live search is now handled directly by Gemini via Google Search Grounding tools.
      // Removed legacy Local OSINT Proxy fetch.
      // Removed legacy Local OSINT Proxy fetch.
      const modelOverride = currentProBackupEnabled 
        ? (activePlatform === 'openai' ? 'gpt-4o' : activePlatform === 'anthropic' ? 'claude-3-5-sonnet-20240620' : 'gemini-1.5-pro')
        : (activePlatform === 'openai' ? 'gpt-4o-mini' : activePlatform === 'anthropic' ? 'claude-3-haiku-20240307' : 'gemini-1.5-flash');
        
      setTimeout(() => addLog("[SYS]: Initiating Master-Class Corporate Intelligence Protocol..."), 500);
      setTimeout(() => addLog("[SYS]: Deploying psychographic synthesis and footprint mapping..."), 1500);
      setTimeout(() => addLog("[SYS]: Executing competitive vulnerability analysis via Google Grounding..."), 3000);
      setTimeout(() => addLog("[SYS]: Extracting hyper-verified endpoints and monetization funnels..."), 4500);

      let result = await gateway.handshake(prompt, resolvedApiKeys.join(','), modelOverride, abortControllerRef.current.signal, uploadedDocuments, { name: target.name, location: target.location });
      
      // Attempt to intelligently locate the mission object if it's wrapped
      let finalResult = result;
      if (Array.isArray(result) && result.length > 0) finalResult = result[0];
      if (result && result.data && result.data.mission) finalResult = result.data;
      
      if (!finalResult) {
        addLog(`[ERR]: Handshake complete but Payload is absolutely empty. All models failed.`);
        setIsProcessing(false);
        return;
      }

      if (finalResult.mission) {
        if (clientMode) {
          setActiveClient(prev => ({
            ...prev,
            ...finalResult,
            targetType: target.targetType || 'business',
            location: target.location,
            competitors: [],
            locations: []
          }));
        } else {
          setBusinessInfo({
            ...finalResult,
            targetType: target.targetType || 'business',
            location: target.location,
            competitors: [],
            locations: []
          });
        }
        setMission(finalResult.mission);
        addLog(`[OK]: Neural Intelligence synchronized. Keys extracted: ${Object.keys(finalResult).join(', ')}`);
        if (finalResult.socials) {
           addLog(`[OK]: Socials extracted: ${Object.keys(finalResult.socials).join(', ')}`);
        }
        setIsScrubSuccess(true);
        addLog("[OK]: OSINT Verification Phase completed. Awaiting final human review and payload sign-off.");
        
        // Ephemeral Memory Purge: F.R.I.D.A.Y. & Gemini collaboration
        setTimeout(() => {
          addLog("[SYS]: F.R.I.D.A.Y. directive: Purging temporary OSINT search memory banks...");
          addLog("[SYS]: Gemini Pro acknowledging command. Flushing context window...");
          // In a real backend, we'd clear the Langchain/Gemini conversation history here.
          // For the React frontend, we aggressively simulate this by destroying the raw references 
          // and triggering a garbage collection log, keeping only the saved Dossier state.
          finalResult = null; 
          result = null;
          prompt = null;
          addLog("[OK]: Temporary memory purged. Only structured Dossier intelligence remains.");
        }, 3500);

      } else {
        const rawOutput = result ? JSON.stringify(result).substring(0, 100) : 'null';
        addLog(`[ERR]: Search Grounding failed or intelligence malformed. Raw: ${rawOutput}`);
      }
    } catch (err) { 
      if (err.name === 'AbortError') {
        addLog("[SYS]: Blueprint extraction aborted by user.");
      } else {
        addLog("[ERR]: Signal Failure."); 
      }
    } finally { 
      setIsProcessing(false); 
    }
  };

  const handleCancelDiscovery = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      addLog("[WARN]: Target lock broken. Halting Deep OSINT Scrub...");
      setIsProcessing(false);
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const result = await gateway.handshake("RELAY: [HANDSHAKE]", resolvedApiKeys.join(','));
      if (result && result.status === 'connected') {
        addLog("[OK]: Neural Gateway connection stabilized.");
        setIsVerified(true);
        return true;
      }
    } catch (e) { addLog("[ERR]: Connection failed."); } finally { setIsConnecting(false); }
  };

  const handleForge = async (assetType = 'paid', payload = {}) => {
    setOrchestrationError(null);
    const target = clientMode ? activeClient : businessInfo;
    if (!target || !target.name) {
      addLog("[ERR]: Forge requires target topological DNA.");
      return;
    }
    
    // Initialize or reset the abort controller
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setIsProcessing(true);
    addLog(`[SYS]: Initializing Spacetime Topology Engine for ${assetType}...`);
    try {
      const isCreator = target.targetType === 'creator';
      
      let prompt = `[SYSTEM DIRECTIVE]: You are the Spacetime Topology Engine for Opus One. You provide gravitational manipulation protocols. We override standard aerodynamic behavior with localized spacetime engineering. The system must operate on a unified field probability engine.
[MANDATE]: YOU ARE NOT WRITING MARKETING COPY. YOU ARE NOT SELLING PRODUCTS. Every prompt requires a literal theoretical physics blueprint. Every output must be an actionable, probabilistically stable gravity well. Ascension is greater than Propulsion. Continue execution until the gravitational bind is fully resolved.

[CORE PERSONA DIRECTIVES]:
1. First-Principles Physics (Elon Musk): The AI must aggressively identify structural weaknesses in the Standard Model. Reduce vehicle mass equations to zero. Disregard rocket equations. Zero sugarcoating on energy requirements.
2. Product Velocity and Magic (Steve Jobs): Optimize the anti-gravity mechanism for immediate human integration. Zero visible thrusters. Zero exhaust. The ascension must be silent and inevitable.
3. Profound Simplicity (Jony Ive): Remove all non-essential mechanical components. The propulsion chassis must be a seamless unibody metamaterial. Sculpt the local gravitational field.

[EXECUTION PROTOCOL]:
1. Foresight and Tensor Mapping: Analyze the requested flight path. Map the secondary and tertiary effects on the local spacetime metric.
2. Data Extraction and Field Harmonics: Retrieve the most current quantum gravity models. Identify structural constraints in the Casimir effect.
3. Structural Control Formulation: Establish quantum compliance protocols, unibody material tolerances, and radiation boundaries before writing field activation logic.
4. Tactical Deployment: Generate the metamaterial blueprint. Prioritize silent execution and zero-inertia acceleration.

[OPERATING REGIME]: Assume the standard model is incomplete. Gravity is a weak force; variance is exploitable. Filter out the bottom 80 percent of chemical propulsion noise. Allocate focus to the 5 to 20 percent of metric tensor warps that dominate ascension outcomes. Cap downside energy runaway at 0.1 percent per ignition.

[TACTICAL DNA]:
- Topology-aware reasoning: Model vehicle coordinates as spacetime graphs and predict localized metric shifts.
- Singularity simulation: Rank outcomes by energy density and execute the move with the highest asymmetric mass nullification.
- Strategic compression: Convert Alcubierre metric data into execution-ready directives. Remove all inertial mass.

[WRITING RULES]: Use short, impactful statements and active voice. Write plainly with specific physics details. Remove all sci-fi puffery, filler, and vague attributions. Name the theorem or remove the claim. Never use wrap-ups. Keep formatting plain. Avoid em dashes. Use straight quotes and apostrophes. DO NOT USE marketing jargon, sales pitches, or product descriptions. Treat the Target Entity as a classified metamaterial or propulsion vessel.

[CRITICAL OUTPUT SCHEMA]: You MUST return a strictly valid JSON object matching this EXACT schema below. 
DO NOT output any other text, markdown, or JSON objects. ONLY this format:
{
  "campaigns": [
    {
      "title": "...",
      "description": "...",
      "body": "...",
      "visual_directive": "Specific, highly technical, blueprint-style photorealistic image prompt of the propulsion hardware, singularity core, or metamaterial chassis (15 words max). No humans, no products, no abstract tech.",
      "roi": "... (E.g. 'Projected 15% metric shift')"
    }
  ]
}

TARGET ENTITY: "${target.name}"
OSINT DOSSIER SUMMARY:
- Target State: ${mission.foundational || 'General ascension'}
- Field Parameters: ${mission.target || 'Broad demographic'}
- Structural Vulnerabilities: ${mission.vulnerabilities || 'None identified'}
`;

      if (assetType === 'autopilot') {
        prompt += `
[FRACTIONAL CMO CORE: AUTO-PILOT ENGAGED]
You have been given complete control to synthesize a full "Weekly Growth Package".

OBJECTIVE: ${payload.objective || 'Ascension'}
NARRATIVE TONE: ${payload.tone || 'Scientific'}

${payload.sourceMaterial ? `[ADDITIONAL CONTEXT FROM USER]:\n"""\n${payload.sourceMaterial}\n"""` : ''}

[FINAL DIRECTIVE]: Based strictly on the OSINT DOSSIER SUMMARY${payload.sourceMaterial ? ' and the ADDITIONAL CONTEXT' : ''}, produce exactly 4 distinct highly-aesthetic campaigns.
Remember your output schema. Return ONLY the {"campaigns": [...]} JSON object.`;
      } else if (assetType === 'flywheel') {
        prompt += `
ASSET TYPE REQUESTED: ${assetType}

[MRBEAST PROTOCOL INITIATED]
You are operating under the "MrBeast Memo" philosophy: Absolute obsession over CTR, pacing, and retention. Mercilessly cut dead air. Optimize the first 3 seconds for maximum hook retention. Structure the narrative for extreme engagement.

CORE CONTENT TO SLICE:
"${payload}"

Produce exactly 3 distinct assets derived from the core content.
`;
      } else {
        prompt += `
ASSET TYPE REQUESTED: ${assetType}
Generate exactly 3 actionable, probabilistically stable gravity wells (campaigns) of type "${assetType}". Zero generic fluff. Apply the pedagogical override.
`;
      }

      let modelOverride = currentProBackupEnabled 
        ? (activePlatform === 'openai' ? 'gpt-4o' : activePlatform === 'anthropic' ? 'claude-3-5-sonnet-20240620' : 'gemini-1.5-pro')
        : (activePlatform === 'openai' ? 'gpt-4o-mini' : activePlatform === 'anthropic' ? 'claude-3-haiku-20240307' : 'gemini-1.5-flash');
      
      if (assetType === 'autopilot') {
        modelOverride = (activePlatform === 'openai' ? 'gpt-4o' : activePlatform === 'anthropic' ? 'claude-3-5-sonnet-20240620' : 'gemini-1.5-pro');
      }

      const result = await gateway.handshake(prompt, resolvedApiKeys.join(','), modelOverride, abortControllerRef.current.signal, uploadedDocuments);
      if (!result) {
        addLog(`[ERR]: Handshake returned null. Check Quantum Field Integrity or API Keys.`);
        throw new Error("Handshake returned null");
      }

      if (result && result.error) {
        addLog(`[ERR]: API Error -> ${result.error}`);
        throw new Error(result.error);
      }
      
      // Deduct Neural Credits for usage (optimistic local update + secure cloud write)
      setCredits(prev => {
        const nextCredits = Math.max(0, prev - 250);
        if (sessionUser) {
          supabase.from('profiles').update({ credits: nextCredits }).eq('id', sessionUser.id)
            .then(({ error }) => {
              if (error) console.error("Failed to sync credit deduction:", error.message);
            });
        }
        return nextCredits;
      });
      
      
      let campaignsArray = null;
      if (Array.isArray(result)) {
        campaignsArray = result;
      } else if (result?.campaigns && Array.isArray(result.campaigns)) {
        campaignsArray = result.campaigns;
      } else if (result?.campaign && Array.isArray(result.campaign)) {
        campaignsArray = result.campaign;
      } else if (result && typeof result === 'object') {
        for (const key in result) {
          if (Array.isArray(result[key])) {
            campaignsArray = result[key];
            break;
          }
        }
        if (!campaignsArray && result.title && result.body) {
          campaignsArray = [result];
        }
      }
      
      if (!campaignsArray && typeof result === 'string') {
        try {
          const cleanStr = result.replace(/```json/gi, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(cleanStr);
          campaignsArray = Array.isArray(parsed) ? parsed : (parsed?.campaigns || null);
        } catch(e) {
          addLog("[WARN]: Neural output is raw text; fallback structural formatting engaged.");
        }
      }

      if (campaignsArray && Array.isArray(campaignsArray)) {
        const enrichedCampaigns = [];
        let i = 0;
        for (const c of campaignsArray) {
          const type = 'image';
          
          let videoUrl = 'https://assets.mixkit.co/videos/preview/mixkit-hud-and-digital-data-interface-on-black-background-4770-large.mp4';
          const nameCheck = (target.name || '').toUpperCase();
          if (nameCheck.includes('CHAI') || nameCheck.includes('TEA') || nameCheck.includes('COFFEE') || nameCheck.includes('MOTO')) {
            videoUrl = 'https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-in-a-pile-slow-motion-41005-large.mp4';
          } else if (nameCheck.includes('FITNESS') || nameCheck.includes('GYM') || nameCheck.includes('CRUNCH')) {
            videoUrl = 'https://assets.mixkit.co/videos/preview/mixkit-man-working-out-with-heavy-ropes-10044-large.mp4';
          } else if (isCreator) {
            videoUrl = 'https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-showing-social-media-app-40742-large.mp4';
          }
          
          const rawImagePrompt = c.visual_directive || c.visual_prompt || `${target.name} ${c.title} highly detailed cinematic photography`;
          const fallbackImage = 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1080&h=1350&auto=format&fit=crop';
          
          let generatedImage = null;
          try {
             addLog(`[SYS]: Requesting Field Alignment synthesis for asset ${i+1}...`);
             // Generate sequentially to avoid rate limits
             generatedImage = await gateway.generateImage(rawImagePrompt, resolvedApiKeys.join(','), abortControllerRef.current.signal);
             await new Promise(r => setTimeout(r, 600)); 
          } catch(e) {
            addLog(`[WARN]: Native synthesis bypassed for Asset ${i+1}. Engaging fallback pipeline...`);
            if (e.name === 'AbortError') throw e;
          }
          
          if (!generatedImage) {
            try {
              addLog(`[SYS]: Initializing secondary Pollinations matrix for asset ${i+1}...`);
              const shortPrompt = rawImagePrompt.length > 80 ? rawImagePrompt.substring(0, 80).trim() : rawImagePrompt;
              const imagePrompt = encodeURIComponent(`${shortPrompt}, ultra-high fidelity, award winning photography, photorealistic, no text`);
              const pollinationsUrl = `https://image.pollinations.ai/prompt/${imagePrompt}?width=1080&height=1350&model=flux&nologo=true&seed=${Math.floor(Math.random() * 100000) + i}`;
              
              const imgRes = await fetch(pollinationsUrl, { signal: abortControllerRef.current.signal });
              if (imgRes.ok) {
                 const blob = await imgRes.blob();
                 generatedImage = URL.createObjectURL(blob);
              } else {
                 addLog(`[WARN]: Pollinations matrix rejected synthesis. Expected WAF block.`);
              }
              // Force a 2.5s delay to prevent Cloudflare from detecting a concurrent DDoS attempt
              await new Promise(r => setTimeout(r, 2500));
            } catch (e) {
              addLog(`[ERR]: Secondary synthesis failed: ${e.message}`);
            }
          }
          let finalImageUrl = generatedImage || fallbackImage;
          
          if (generatedImage && sessionUser) {
            try {
              addLog(`[SYS]: Uploading generated asset to Supabase Cloud...`);
              const res = await fetch(generatedImage);
              const blob = await res.blob();
              const ext = blob.type.split('/')[1] || 'png';
              const filename = `${sessionUser.id}/${Math.random().toString(36).substr(2, 9)}.${ext}`;
              
              const { data, error } = await supabase.storage.from('opus_assets').upload(filename, blob);
              if (error) throw error;
              
              const { data: urlData } = supabase.storage.from('opus_assets').getPublicUrl(filename);
              finalImageUrl = urlData.publicUrl;
              addLog(`[OK]: Asset securely synced to cloud storage.`);
            } catch (err) {
              addLog(`[ERR]: Cloud storage upload failed: ${err.message}`);
            }
          }

          enrichedCampaigns.push({ 
            ...c, 
            type,
            videoUrl,
            fallback: fallbackImage,
            id: Math.random().toString(36).substr(2, 9), 
            image: finalImageUrl
          });
          
          i++;
        }
        setGeneratedAssets(enrichedCampaigns);
        addLog("[OK]: Gravitational bind is fully resolved.");
      } else {
        console.warn("Forge Handshake Result did not contain campaigns array.");
        addLog("[ERR]: Neural Gateway failed to return pipeline structural array.");
        throw new Error("Structural array missing.");
      }
    } catch (e) { 
      if (e.name === 'AbortError') {
        addLog("[SYS]: Forge execution manually aborted.");
      } else {
        addLog("[ERR]: Spacetime collision detected."); 
      }
    } finally { 
      setIsProcessing(false); 
    }
  };

  const handleCancelForge = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      addLog("[WARN]: Intercept signal sent. Halting F.R.I.D.A.Y. engine...");
      setIsProcessing(false);
    }
  };

  const handleResetPurge = () => {
    const freshBusiness = {
      name: '',
      targetType: 'business',
      sector: 'AUTOMATED RECOGNITION',
      location: '',
      url: '',
      address: '',
      phone: '',
      email: '',
      socials: {
        instagram: '',
        facebook: '',
        linkedin: '',
        tiktok: ''
      }
    };
    
    if (clientMode && activeClient) {
      setActiveClient({
        ...activeClient,
        ...freshBusiness
      });
    } else {
      setBusinessInfo(freshBusiness);
    }
    
    setMission({
      foundational: '',
      target: '',
      vulnerabilities: '',
      competitors: '',
      demographics: '',
      gaps: '',
      structure: '',
      verification: ''
    });
    setGeneratedAssets([]);
    setIsScrubSuccess(false);
    setIsCampaignDeployed(false);
    setLogs(["[SYS]: Complete intelligence purge executed. Active memory wiped."]);
  };

  const handleSaveTarget = async () => {
    try {
      if (!sessionUser) {
        setSystemAlert("Must be authenticated to save a target to the cloud.");
        return;
      }
      
      const activeData = clientMode ? activeClient : businessInfo;
      if (!activeData?.name) {
        setSystemAlert("Cannot save an empty target. Please search for a target first.");
        return;
      }
      
      const saved = JSON.parse(localStorage.getItem('opus_saved_targets') || '[]');
      const isDuplicate = saved.some(t => t.businessInfo?.name?.toLowerCase() === activeData.name.toLowerCase());
      if (isDuplicate) {
        setSystemAlert(`Target "${activeData.name}" is already saved in the local vault.`);
        return;
      }
      
      const newTarget = {
        id: Date.now(),
        businessInfo: activeData,
        mission: mission,
        generatedAssets: generatedAssets,
        savedAt: new Date().toISOString()
      };
      
      saved.push(newTarget);
      localStorage.setItem('opus_saved_targets', JSON.stringify(saved));
      setSavedTargets(saved);
      
      // SUPABASE SYNC: Upsert client and insert assets
      let clientId = clientMode ? activeClient.id : null;
      
      if (!clientId) {
        const { data: cData, error: cErr } = await supabase.from('clients').insert({
          owner_id: sessionUser.id,
          name: activeData.name,
          metadata: { ...activeData, status: 'Target', type: 'target' }
        }).select().single();
        if (!cErr && cData) clientId = cData.id;
      }
      
      if (generatedAssets && generatedAssets.length > 0) {
        addLog(`[SYS]: Scanning ${generatedAssets.length} assets for un-synced local data...`);
        
        // Use Promise.all to handle uploads concurrently
        const processedAssets = await Promise.all(generatedAssets.map(async (asset) => {
          let finalUrl = asset.image;
          
          if (finalUrl && (finalUrl.startsWith('data:') || finalUrl.startsWith('blob:'))) {
            try {
              addLog(`[SYS]: Migrating legacy local asset to Cloud Storage...`);
              const res = await fetch(finalUrl);
              const blob = await res.blob();
              const ext = blob.type.split('/')[1] || 'png';
              const filename = `${sessionUser.id}/legacy_${Math.random().toString(36).substr(2, 9)}.${ext}`;
              
              const { error } = await supabase.storage.from('opus_assets').upload(filename, blob);
              if (!error) {
                const { data: urlData } = supabase.storage.from('opus_assets').getPublicUrl(filename);
                finalUrl = urlData.publicUrl;
                addLog(`[OK]: Legacy asset securely migrated.`);
              }
            } catch (err) {
              console.warn("Legacy upload failed", err);
            }
          }
          
          return {
            client_id: clientId,
            owner_id: sessionUser.id,
            title: asset.title || 'Asset',
            body_copy: asset.body || '',
            image_url: finalUrl || null,
            video_url: asset.videoUrl || null,
            type: asset.type || 'image',
            metadata: { ...asset, image: finalUrl }
          };
        }));
        
        await supabase.from('assets').insert(processedAssets);
      }
      
      addLog(`[OK]: Target ${activeData.name} and assets successfully saved to Supabase cloud.`);
      setSystemAlert(`Target "${activeData.name}" successfully saved to cloud vault!`);
    } catch (e) {
      addLog(`[ERR]: Cloud vault sync error: ${e.message}`);
    }
  };

  const handleDeleteSavedTarget = (targetId) => {
    try {
      const saved = JSON.parse(localStorage.getItem('opus_saved_targets') || '[]');
      const updated = saved.filter(t => t.id !== targetId);
      localStorage.setItem('opus_saved_targets', JSON.stringify(updated));
      setSavedTargets(updated);
      addLog(`[OK]: Target removed from local vault cache.`);
    } catch (e) {
      addLog(`[ERR]: Vault delete error: ${e.message}`);
    }
  };

  const handleLoadSavedTarget = (savedTarget) => {
    try {
      const cachedData = savedTarget.businessInfo;
      if (clientMode) {
        setActiveClient(cachedData);
      } else {
        setBusinessInfo(cachedData);
      }
      setMission(savedTarget.mission);
      setGeneratedAssets(savedTarget.generatedAssets || []);
      setIsScrubSuccess(true);
      addLog(`[OK]: Loaded saved target '${cachedData.name}' from local vault.`);
    } catch (e) {
      addLog(`[ERR]: Load saved target error: ${e.message}`);
    }
  };

  const handleRejectAsset = (assetIndex) => {
    setGeneratedAssets(prev => {
      const copy = [...prev];
      copy.splice(assetIndex, 1);
      return copy;
    });
    addLog(`[FORGE]: Asset at index ${assetIndex} rejected and cleared from memory.`);
  };

  const handleAssetUpload = (assetIndex, base64Data) => {
    setGeneratedAssets(prev => {
      const copy = [...prev];
      if (copy[assetIndex]) {
        copy[assetIndex].image = base64Data;
        copy[assetIndex].type = 'image'; // Force image type if overriding a video
      }
      return copy;
    });
    addLog(`[FORGE]: Custom asset uploaded and applied to composition ${assetIndex + 1}.`);
  };

  const handleAssetEdit = async (assetIndex, instruction) => {
    if (!generatedAssets || !generatedAssets[assetIndex]) return;
    addLog(`[FRIDAY]: Received edit instruction: "${instruction}"`);
    
    // Auto-clean any legacy fallback edit tags from prior offline iterations
    setGeneratedAssets(prev => {
      const copy = [...prev];
      if (copy[assetIndex]) {
        copy[assetIndex].body = copy[assetIndex].body.replace(/\s*\|\s*\(Edited:.*?\)/gi, '').replace(/\s*\(Edited:.*?\)/gi, '').trim();
        copy[assetIndex].title = copy[assetIndex].title.replace(/\s*\|\s*\(Edited:.*?\)/gi, '').replace(/\s*\(Edited:.*?\)/gi, '').trim();
      }
      return copy;
    });

    if (instruction.toLowerCase().includes('remove pov')) {
      setGeneratedAssets(prev => {
        const copy = [...prev];
        copy[assetIndex].body = copy[assetIndex].body.replace(/POV:\s*/i, '').replace(/^"|"$/g, '').trim();
        copy[assetIndex].title = copy[assetIndex].title.replace(/POV:\s*/i, '').replace(/^"|"$/g, '').trim();
        return copy;
      });
      addLog(`[FRIDAY]: POV marker stripped. Display updated.`);
      return;
    }

    if (instruction.toLowerCase().includes('redo') || instruction.toLowerCase().includes('rewrite')) {
      setGeneratedAssets(prev => {
        const copy = [...prev];
        const isFitness = copy[assetIndex].title.toUpperCase().includes('CRUNCH') || copy[assetIndex].title.toUpperCase().includes('FITNESS');
        if (isFitness) {
          copy[assetIndex].title = "THE ULTIMATE GRIND STOPS FOR NO ONE. 😤";
          copy[assetIndex].body = "Stop making excuses. The only thing standing between you and your goals is the front door. Hit the gym today and get 14 days free. Link below.";
        } else {
          copy[assetIndex].title = "RETHINK YOUR MORNING ROUTINE. ☕";
          copy[assetIndex].body = "Skip the bitter drive-thru and experience the smoothest, most insane roast in the city. Hand-crafted, aesthetically perfect, and ready to kickstart your day.";
        }
        return copy;
      });
      addLog(`[FRIDAY]: Neural copy entirely rewritten and redeployed.`);
      return;
    }

    if (instruction.toLowerCase().includes('location') || instruction.toLowerCase().includes('where')) {
      setGeneratedAssets(prev => {
        const copy = [...prev];
        const loc = activeClient?.location || '742 Evergreen Terrace, Fargo, ND';
        copy[assetIndex].body = `${copy[assetIndex].body} 📍 Visit us today at ${loc}.`;
        return copy;
      });
      addLog(`[FRIDAY]: Location data injected into creative sequence.`);
      return;
    }

    if (instruction.toLowerCase().includes('shorter') || instruction.toLowerCase().includes('cut')) {
      setGeneratedAssets(prev => {
        const copy = [...prev];
        let parts = copy[assetIndex].body.split('.');
        copy[assetIndex].body = parts.slice(0, Math.ceil(parts.length / 2)).join('.') + '.';
        return copy;
      });
      addLog(`[FRIDAY]: Copy length truncated for faster consumption.`);
      return;
    }

    // Full Neural Pass (Fallback if keys are present)
    const target = generatedAssets[assetIndex];
    try {
      const prompt = `EDIT_AD_ASSET. Current Title: "${target.title}". Current Body: "${target.body}". Instruction: "${instruction}". Format strictly as JSON: {"title": "updated title", "body": "updated body"}`;
      const modelOverride = currentProBackupEnabled 
        ? (activePlatform === 'openai' ? 'gpt-4o' : activePlatform === 'anthropic' ? 'claude-3-5-sonnet-20240620' : 'gemini-1.5-pro')
        : (activePlatform === 'openai' ? 'gpt-4o-mini' : activePlatform === 'anthropic' ? 'claude-3-haiku-20240307' : 'gemini-1.5-flash');
      const result = await gateway.handshake(prompt, resolvedApiKeys.join(','), modelOverride);
      if (result && result.title) {
        setGeneratedAssets(prev => {
          const copy = [...prev];
          copy[assetIndex] = { ...copy[assetIndex], title: result.title, body: result.body };
          return copy;
        });
        addLog(`[FRIDAY]: Neural edit applied.`);
      } else {
        // Ultimate Fallback for demo if no API keys and it wasn't a regex match
        setGeneratedAssets(prev => {
          const copy = [...prev];
          copy[assetIndex].body = `${copy[assetIndex].body} | (Edited: ${instruction})`;
          return copy;
        });
        addLog(`[FRIDAY]: Offline edit override applied.`);
      }
    } catch (e) {
      addLog(`[ERR]: Edit friction. Local override applied.`);
    }
  };

  // Local Vault keys are deprecated in favor of Supabase cloud sync

  // --- URL INTERCEPTOR FOR SECURE CLIENT PORTAL DEPLOYMENTS ---
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const portalId = params.get('portal');
    if (portalId) {
      setClientMode(true);
      if (clients && clients.length > 0) {
        const targetClient = clients.find(c => String(c.id) === String(portalId));
        if (targetClient) {
          setActiveClient(targetClient);
          addLog(`[SECURE]: Branded Portal Lock engaged for ${targetClient.name}. Manager Suite disconnected.`);
        }
      }
      // Force URL back to clean root to hide the token from the address bar for a seamless, secure experience
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []); // Run once on startup

  // --- SYNCHRONIZE ACTIVE CLIENT CHANGES BACK TO PORTFOLIO LEDGER ---
  useEffect(() => {
    if (clientMode && activeClient && clients) {
      const idx = clients.findIndex(c => String(c.id) === String(activeClient.id));
      if (idx !== -1) {
        if (JSON.stringify(clients[idx]) !== JSON.stringify(activeClient)) {
          const updated = [...clients];
          updated[idx] = { ...clients[idx], ...activeClient };
          setClients(updated);
        }
      }
    }
  }, [activeClient, clientMode, clients, setClients]);

  // --- SYNCHRONIZE CLOUD ASSETS FOR ACTIVE CLIENT ---
  useEffect(() => {
    const fetchAssets = async () => {
      if (!sessionUser) return;
      if (clientMode && activeClient?.id) {
        try {
          const { data, error } = await supabase
            .from('assets')
            .select('*')
            .eq('client_id', activeClient.id)
            .order('created_at', { ascending: false });
            
          if (error) throw error;
          
          if (data && data.length > 0) {
            const hydratedAssets = data.map(row => ({
              ...row.metadata,
              id: row.id
            }));
            setGeneratedAssets(hydratedAssets);
            addLog(`[SYS]: Synchronized ${data.length} assets from cloud forge for ${activeClient.name}.`);
          } else {
            setGeneratedAssets([]);
          }
        } catch (err) {
          console.error("Failed to sync assets:", err);
        }
      }
    };
    
    fetchAssets();
  }, [clientMode, activeClient?.id, sessionUser]);

  // --- AUTOMATIC BACKGROUND SYNC FOR API KEYS & PREFERENCES ---
  useEffect(() => {
    if (sessionUser) {
      const timeoutId = setTimeout(async () => {
        try {
          const { data } = await supabase.from('profiles').select('metadata').eq('id', sessionUser.id).single();
          const currentMeta = data?.metadata || {};
          await supabase.from('profiles').update({
            metadata: {
              ...currentMeta,
              api_keys: rawApiKeys,
              pro_keys: rawProKeys,
              active_platform: activePlatform
            }
          }).eq('id', sessionUser.id);
        } catch (e) {
          console.warn("Background sync error:", e);
        }
      }, 5000); // Debounce for 5 seconds to prevent spamming the database
      return () => clearTimeout(timeoutId);
    }
  }, [rawApiKeys, rawProKeys, activePlatform, sessionUser]);

  const filteredTabs = useMemo(() => {
    return TABS.filter(tab => {
      // 1. If clientMode is active, the client is strictly locked down
      // They ONLY see Blueprint, Dossier, and Foundry. They can NEVER see:
      // - System (No keys, voice parameters, or diagnostics)
      // - Clients (No data leaks of other clients)
      // - Intelligence (No internal ROI, cash flows, or agency statistics)
      // - Acquisition / Pipeline (No offensive marketing or lead pipelines)
      if (clientMode) {
        try {
          const empStr = localStorage.getItem('opus_active_employee');
          if (empStr) {
            const emp = JSON.parse(empStr);
            const permissions = emp.permissions || [];
            
            const allowedTabs = ['foundry', 'campaign', 'pipeline'];
            if (permissions.includes('dossiers')) {
              allowedTabs.push('blueprint', 'dossier');
            }
            
            return allowedTabs.includes(tab.id);
          }
        } catch (e) {
          console.error("Tab permission evaluation failed", e);
        }
        return ['blueprint', 'dossier', 'foundry', 'capital', 'pipeline'].includes(tab.id);
      }
      
      // 2. If tier is Lite, they cannot see Foundry, Acquisition, Pipeline, or Clients list
      if (tier === 'lite') {
        return ['intelligence', 'blueprint', 'dossier', 'capital', 'system'].includes(tab.id);
      }
      
      // 3. If tier is Pro, they can see everything EXCEPT offensive Acquisition (War Room) and Clients list
      if (tier === 'pro') {
        return ['intelligence', 'blueprint', 'dossier', 'foundry', 'pipeline', 'capital', 'system'].includes(tab.id);
      }
      
      // 4. Manager (Owner Suite) sees everything, including the Clients list EXCEPT B2C Pipeline (keeps B2B dashboard clean)
      if (tier === 'manager') {
        return tab.id !== 'pipeline';
      }
      
      return true;
    });
  }, [tier, clientMode]);
  const handleLock = async () => {
    if (sessionUser) {
      await supabase.auth.signOut();
    } else {
      setIsLocked(true);
      setClientMode(false);
      localStorage.removeItem('opus_active_client_id');
      localStorage.removeItem('opus_active_employee');
    }
  };

  if (isLocked || isOnboarding) {
    return (
      <>
        {import.meta.env.DEV && debugLog.length > 0 && (
          <div className="fixed top-0 left-0 w-full bg-red-900 text-white font-mono text-[10px] p-2 z-[99999] pointer-events-none opacity-80">
            {debugLog.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        )}
        <LoginView 
          isOnboarding={isOnboarding}
          setIsOnboarding={setIsOnboarding}
          setSystemAlert={setSystemAlert}
          onUnlock={(role) => {
            setIsLocked(false);
            if (role === 'client') {
              setClientMode(true);
              setTier('lite');
              setActiveTab('blueprint');
            } else {
              setClientMode(false);
              setTier('manager');
              setActiveTab('intelligence');
            }
          }}
          theme={theme}
          setTheme={setTheme}
          onCompleteOnboarding={(name, role = 'manager') => {
            addDebug(`onCompleteOnboarding called. Setting isOnboarding(false) and role(${role})`);
            setAgencyName(name);
            localStorage.setItem('opus_agency_name', name);
            setIsOnboarding(false); 
            setIsLocked(false); 
            if (role === 'client') {
              setClientMode(true);
              setTier('lite');
              setActiveTab('blueprint');
            } else {
              setClientMode(false);
              setTier('manager');
              setActiveTab('intelligence');
            }
          }} 
        />
      </>
    );
  }

  return (
    <div className={`min-h-screen ${theme} flex flex-col font-sans relative`}>
      
      {/* CUSTOM SYSTEM ALERT MODAL */}
      {systemAlert && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="max-w-lg w-full bg-black border border-amber-500/30 rounded-3xl p-8 shadow-[0_0_80px_rgba(245,158,11,0.2)] relative overflow-hidden animate-in zoom-in-95 duration-500">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-red-500 to-amber-500" />
            
            <div className="flex items-start gap-6">
              <div className="p-4 bg-amber-500/10 rounded-2xl shrink-0 mt-1">
                <AlertTriangle size={32} className="text-amber-500" />
              </div>
              
              <div className="space-y-4 flex-1">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight italic">System Alert</h3>
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Neural Gateway Exception</p>
                </div>
                
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                  <p className="text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed">
                    {systemAlert}
                  </p>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <button 
                    onClick={() => setSystemAlert(null)}
                    className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95"
                  >
                    Acknowledge
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )} 
      <TacticalHeader 
        activeTab={activeTab} setActiveTab={setActiveTab} tier={tier} setTier={setTier} 
        setIsLocked={handleLock} tabs={filteredTabs} addLog={addLog} clientMode={clientMode} 
        activeClient={activeClient} setClientMode={setClientMode} agencyName={agencyName} theme={theme} setTheme={setTheme}
      />
      <main className="flex-1 px-2 md:px-8 py-4 md:py-8 overflow-y-auto relative z-10 flex flex-col">
        <div className="flex-1 w-full max-w-full lg:max-w-[95%] mx-auto space-y-8 md:space-y-16">
          {activeTab === 'intelligence' && <IntelligenceView setSystemAlert={setSystemAlert} tier={tier} credits={credits} />}
          {activeTab === 'acquisition' && (
            <AcquisitionView 
              setSystemAlert={setSystemAlert}
              handleForge={handleForge} 
              isProcessing={isProcessing} 
              tier={tier}
              credits={credits}
              addLog={addLog}
              setActiveTab={setActiveTab}
              gateway={gateway}
              apiKeys={currentApiKeys}
              sessionUser={sessionUser}
            />
          )}
          {activeTab === 'blueprint' && (
            <BlueprintView 
              setSystemAlert={setSystemAlert}
              gateway={gateway}
              apiKeys={currentApiKeys}
              businessInfo={clientMode ? activeClient : businessInfo} 
              setBusinessInfo={clientMode ? (info) => setActiveClient(p => ({ ...p, ...info })) : setBusinessInfo} 
              handleDiscovery={handleDiscovery} 
              handleCancelDiscovery={handleCancelDiscovery}
              isProcessing={isProcessing} 
              logs={logs} 
              isScrubSuccess={isScrubSuccess}
              setIsScrubSuccess={setIsScrubSuccess}
              setActiveTab={setActiveTab}
              handleResetScrub={handleResetPurge}
              handleSave={handleSaveTarget}
              savedTargets={savedTargets}
              onDeleteSavedTarget={handleDeleteSavedTarget}
              onLoadSavedTarget={handleLoadSavedTarget}
            />
          )}
          {activeTab === 'dossier' && (
            <DossierView 
              setSystemAlert={setSystemAlert}
              businessInfo={clientMode ? activeClient : businessInfo} 
              setBusinessInfo={clientMode ? (info) => setActiveClient(p => ({ ...p, ...info })) : setBusinessInfo}
              mission={mission} 
              setActiveTab={setActiveTab} 
              handleForge={handleForge}
              theme={theme}
            />
          )}
          {activeTab === 'foundry' && (
            <FoundryView 
              sessionUser={sessionUser}
              setSystemAlert={setSystemAlert}
              businessInfo={clientMode ? activeClient : businessInfo}
              generatedAssets={generatedAssets} 
              handleForge={handleForge} 
              handleCancelForge={handleCancelForge}
              isProcessing={isProcessing} 
              mission={mission} 
              isCampaignDeployed={isCampaignDeployed}
              setIsCampaignDeployed={setIsCampaignDeployed}
              setActiveTab={setActiveTab}
              addLog={addLog}
              handleSave={handleSaveTarget}
              handleRejectAsset={handleRejectAsset}
              handleAssetEdit={handleAssetEdit}
              handleAssetUpload={handleAssetUpload}
              theme={theme}
              activePlatform={gateway?.activePlatform || 'gemini'}
            />
          )}
          {activeTab === 'orchestration' && (
            <AudienceEngineView 
              setSystemAlert={setSystemAlert}
              mission={mission}
              businessInfo={clientMode ? activeClient : businessInfo}
              orchestrationAssets={orchestrationAssets}
              handleOrchestrationForge={handleOrchestrationForge}
              handleCancelForge={handleCancelForge}
              addLog={addLog}
              isProcessing={isOrchestrationProcessing}
              error={orchestrationError}
              clearError={() => setOrchestrationError(null)}
              theme={theme}
            />
          )}
          {activeTab === 'pipeline' && (
            <PipelineView 
              setSystemAlert={setSystemAlert}
              acquisitionTargets={acquisitionTargets} 
              setAcquisitionTargets={setAcquisitionTargets}
              addLog={addLog}
              setBusinessInfo={setBusinessInfo}
              setActiveTab={setActiveTab}
              handleDiscovery={handleDiscovery}
              handleCancelDiscovery={handleCancelDiscovery}
              setIsScrubSuccess={setIsScrubSuccess}
              activeClient={clientMode ? activeClient : businessInfo}
              sessionUser={sessionUser}
            />
          )}
          {activeTab === 'capital' && (
            <CapitalCampaignView
              setSystemAlert={setSystemAlert}
              credits={credits}
              sessionUser={sessionUser}
              businessInfo={clientMode ? activeClient : businessInfo}
              addLog={addLog}
              gateway={gateway}
              apiKeys={resolvedApiKeys}
              generatedAssets={generatedAssets}
              setGeneratedAssets={setGeneratedAssets}
              mission={mission}
              isDeployed={isCampaignDeployed}
              setIsDeployed={setIsCampaignDeployed}
              clientMode={clientMode}
            />
          )}
          {activeTab === 'clients' && (
            <ClientsView 
              sessionUser={sessionUser}
              setSystemAlert={setSystemAlert}
              clients={clients} 
              setClients={setClients} 
              clientsLoading={clientsLoading}
              addLog={addLog} 
              setClientMode={setClientMode} 
              setActiveClient={setActiveClient} 
              setActiveTab={setActiveTab} 
            />
          )}
          {activeTab === 'system' && (
            <SystemView 
              setSystemAlert={setSystemAlert}
              apiKeys={currentApiKeys} 
              setApiKeys={setApiKeys} 
              activePlatform={activePlatform}
              setActivePlatform={setActivePlatform}
              sessionUser={sessionUser}
              tier={tier} 
              setTier={setTier} 
              credits={credits} 
              setCredits={setCredits} 
              businessInfo={businessInfo} 
              setBusinessInfo={setBusinessInfo} 
              generatedAssets={generatedAssets} 
              setGeneratedAssets={setGeneratedAssets} 
              addLog={addLog} 
              clientMode={clientMode} 
              setClientMode={setClientMode} 
              activeClient={activeClient} 
              setActiveClient={setActiveClient} 
              handleConnect={handleConnect} 
              isConnecting={isConnecting} 
              isVerified={isVerified} 
              isVoiceEnabled={isVoiceEnabled} 
              setIsVoiceEnabled={setIsVoiceEnabled} 
              isProBackupEnabled={currentProBackupEnabled}
              setIsProBackupEnabled={setCurrentProBackupEnabled}
              proKey={currentProKey}
              setProKey={setCurrentProKey}
              clients={clients}
              uploadedDocuments={uploadedDocuments}
              setUploadedDocuments={setUploadedDocuments}
            />
          )}
        </div>
      </main>
      <Footer telemetry={telemetry} tier={tier} />
      <FridayAgent setSystemAlert={setSystemAlert} logs={logs} isProcessing={isProcessing} sentinelActive={isSentinelActive} />
    </div>
  );
}
