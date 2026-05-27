import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, Fingerprint, Lock, Cpu, Mail, ArrowRight, RefreshCcw, 
  ChevronLeft, Sun, Moon, Link2, Activity, ShieldCheck, 
  CreditCard, Globe, CheckCircle2, Crosshair, Zap, ChevronRight,
  Users, BarChart3, Settings, Sparkles
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const AppleOrb = ({ setSystemAlert = () => {}, theme }) => (
  <div className="relative w-32 h-32 flex items-center justify-center pointer-events-none select-none">
    {/* SOFT AMBIENT LIGHT AURA */}
    <div className={`absolute inset-0 blur-[30px] rounded-full transition-colors duration-1000 ${
      theme === 'light' ? 'bg-black/[0.02]' : 'bg-white/[0.02]'
    }`} />
    
    {/* THE CHAMFERED MATTE EMBLEM */}
    <div className={`w-18 h-18 rounded-full border transition-all duration-1000 relative overflow-hidden flex items-center justify-center ${
      theme === 'light'
        ? 'bg-[#e8e8ed] border-white shadow-[inset_0_1.5px_4px_rgba(255,255,255,1),0_10px_25px_rgba(0,0,0,0.05)]'
        : 'bg-[#111115] border-white/10 shadow-[inset_0_1.5px_4px_rgba(255,255,255,0.08),0_10px_25px_rgba(0,0,0,0.6)]'
    }`}>
       {/* SATIN REFLECTION */}
       <div className={`absolute inset-0 transition-colors duration-1000 ${
         theme === 'light' 
           ? 'bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.6)_0%,transparent_50%)]' 
           : 'bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1)_0%,transparent_50%)]'
       }`} />
       
       {/* PRECISION CENTER DOT */}
       <div className={`w-1 h-1 rounded-full relative z-20 transition-all duration-1000 ${
         theme === 'light'
           ? 'bg-black/80 shadow-[0_0_8px_rgba(0,0,0,0.2)]'
           : 'bg-white/90 shadow-[0_0_8px_rgba(255,255,255,0.8)]'
       }`} />
       
       {/* CLASSIC GLASS RINGS */}
       <div className={`absolute inset-2 border rounded-full transition-colors duration-1000 ${
         theme === 'light' ? 'border-black/[0.03]' : 'border-white/5'
       }`} />
       <div className={`absolute inset-4 border rounded-full transition-colors duration-1000 ${
         theme === 'light' ? 'border-black/[0.01]' : 'border-white/[0.02]'
       }`} />
    </div>

    {/* DIAMOND-CUT SHADOW RING */}
    <div className={`absolute inset-0 border rounded-full animate-[spin_20s_linear_infinite] transition-colors duration-1000 ${
      theme === 'light' ? 'border-black/[0.02]' : 'border-white/[0.02]'
    }`} />
  </div>
);

export default function LoginView({ setSystemAlert = () => {}, onUnlock, isOnboarding, setIsOnboarding, theme, setTheme, onCompleteOnboarding }) {
  // --- LOGIN STATES ---
  const [mode, setMode] = useState('email'); 
  const [loginEmail, setLoginEmail] = useState('');
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const [twoFactor, setTwoFactor] = useState(['', '', '', '', '', '']);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isAuthProcessing, setIsAuthProcessing] = useState(false);
  const [unlockedRole, setUnlockedRole] = useState('manager');
  
  // React-standard singular ref arrays for stable re-rendering focus
  const inputRefs = useRef([]);
  const twoFactorRefs = useRef([]);

  const savedPin = localStorage.getItem('opus_auth_pin') || '111111';
  const savedEmail = localStorage.getItem('opus_identity') || 'admin@opus.one';

  // --- ONBOARDING STATES ---
  const [onboardingType, setOnboardingType] = useState('client');
  const [step, setStep] = useState(1);
  const [identity, setIdentity] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [createdPin, setCreatedPin] = useState('');
  const [onboardAgencyName, setOnboardAgencyName] = useState('');
  const [isOnboardingProcessing, setIsOnboardingProcessing] = useState(false);
  const [linkedSignals, setLinkedSignals] = useState([]);
  const [billingInfo, setBillingInfo] = useState({ card: '', expiry: '', cvc: '' });
  const [displayText, setDisplayText] = useState("");

  // F.R.I.D.A.Y. mission statement — typewriter on lock screen
  const MISSION_STATEMENT = "Opus One is the intelligence platform built to outmaneuver competitors, capture markets, and compound brand dominance. Precision digital marketing and strategy. Pure signal. Zero noise.";
  const [missionText, setMissionText] = useState("");
  const [missionDone, setMissionDone] = useState(false);

  useEffect(() => {
    if (isOnboarding) return;
    setMissionText("");
    setMissionDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setMissionText(MISSION_STATEMENT.slice(0, i));
      if (i >= MISSION_STATEMENT.length) {
        clearInterval(timer);
        setMissionDone(true);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [isOnboarding]);

  const clientMessages = [
    "",
    "Greeting, Client. Let's configure your campaign node. Please anchor your identity with an email or phone.",
    "A secure synchronization handshake has been transmitted. Provide the 6-digit confirmation to lock the link.",
    "Perimeter security is paramount. Define your unique 6-digit PIN. This is the exclusive key to your vault.",
    "Identity stabilization. Choose the designation under which your brand will operate.",
    "Signal Bridge activation. Bind at least two primary social coordinates to verify telemetry.",
    "Treasury Sync complete. Fuel your neural core with initial operational credits to deploy signal nodes."
  ];

  const executiveMessages = [
    "",
    "Authentication sequence initiated. Verify master email identity.",
    "A secure synchronization handshake has been transmitted. Provide the 6-digit confirmation to lock the link.",
    "Perimeter security is paramount. Define your unique 6-digit PIN. This is the exclusive key to your vault.",
    "Identity stabilization. Enter the Conglomerate or Holding Company designation."
  ];

  // Typing effect for FRIDAY dialogue
  useEffect(() => {
    if (!isOnboarding) return;
    let i = 0;
    const msgArray = onboardingType === 'executive' ? executiveMessages : clientMessages;
    const msg = msgArray[step] || "";
    setDisplayText("");
    const timer = setInterval(() => {
      setDisplayText(prev => msg.slice(0, prev.length + 1));
      if (displayText.length >= msg.length) clearInterval(timer);
    }, 12).toString();
    return () => clearInterval(Number(timer));
  }, [step, isOnboarding, onboardingType]);

  const handleOnboardingNext = () => {
    setIsOnboardingProcessing(true);
    setTimeout(() => {
      setIsOnboardingProcessing(false);
      setStep(prev => prev + 1);
    }, 1000);
  };

  const handleFinalizeAuth = async () => {
    try {
      try {
        let sessionResponse = await supabase.auth.signUp({
          email: identity,
          password: createdPin,
        });
        
        if (sessionResponse.error && sessionResponse.error.message.includes("already registered")) {
            sessionResponse = await supabase.auth.signInWithPassword({
              email: identity,
              password: createdPin,
            });
        }
        
        if (sessionResponse.error) throw sessionResponse.error;
        
        if (!sessionResponse.data?.session) {
            setSystemAlert("Supabase Setup Notice: Email Confirmation is currently REQUIRED in your Supabase Auth settings. Please disable 'Confirm Email' in Supabase under Authentication -> Providers -> Email, or check your inbox to confirm.");
            return;
        }
      } catch (err) {
        console.warn("Supabase auth skipped or failed:", err);
        setSystemAlert("Supabase Sign Up Failed: " + err.message);
        return;
      }
      
      localStorage.setItem('opus_auth_pin', createdPin);
      localStorage.setItem('opus_identity', identity);
      localStorage.setItem('opus_agency_name', onboardAgencyName || 'Agency');
      onCompleteOnboarding(onboardAgencyName || 'Agency', onboardingType === 'executive' ? 'manager' : 'client');
    } catch (fatalErr) {
      setSystemAlert("Onboarding Error: " + fatalErr.message);
    }
  };

  const toggleSignal = (id) => {
    setLinkedSignals(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const isBillingComplete = billingInfo.card.length === 16 && billingInfo.expiry && billingInfo.cvc.length === 3;

  // Active sync loop to dynamically regain focus when user shifts between views/modes
  useEffect(() => {
    if (!isOnboarding) {
      if (mode === 'pin') {
        setTimeout(() => {
          if (inputRefs.current && inputRefs.current[0]) {
            inputRefs.current[0].focus();
          }
        }, 200);
      } else if (mode === '2fa') {
        setTimeout(() => {
          if (twoFactorRefs.current && twoFactorRefs.current[0]) {
            twoFactorRefs.current[0].focus();
          }
        }, 200);
      }
    }
  }, [isOnboarding, mode]);

  // Click chassis to focus first empty input
  const focusFirstEmptyInput = () => {
    if (isOnboarding) return; // Prevent stealing focus from onboarding inputs
    if (mode === 'pin') {
      const emptyIdx = pin.findIndex(val => val === '');
      const targetIdx = emptyIdx === -1 ? 5 : emptyIdx;
      if (inputRefs.current[targetIdx]) inputRefs.current[targetIdx].focus();
    } else if (mode === '2fa') {
      const emptyIdx = twoFactor.findIndex(val => val === '');
      const targetIdx = emptyIdx === -1 ? 5 : emptyIdx;
      if (twoFactorRefs.current[targetIdx]) twoFactorRefs.current[targetIdx].focus();
    }
  };

  // Keyboard and focus management for PIN (Fluid backward deletion fallback)
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const newPinState = [...pin];
      if (pin[index]) {
        newPinState[index] = '';
        setPin(newPinState);
      } else if (index > 0 && inputRefs.current[index - 1]) {
        newPinState[index - 1] = '';
        setPin(newPinState);
        inputRefs.current[index - 1].focus();
      }
    }
  };

  // Bulletproof input capturing (virtual & physical keypads)
  const handleChange = (e, index) => {
    const rawValue = e.target.value;
    const value = rawValue.replace(/[^0-9]/g, '');
    const newPinState = [...pin];

    // Handle backspace/cleared event on virtual keyboards
    if (rawValue === '') {
      newPinState[index] = '';
      setPin(newPinState);
      if (index > 0 && inputRefs.current[index - 1]) {
        inputRefs.current[index - 1].focus();
      }
      return;
    }

    if (!value) return;
    newPinState[index] = value.slice(-1);
    setPin(newPinState);
    if (index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Keyboard and focus management for 2FA (Fluid backward deletion fallback)
  const handle2FAKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const new2FAState = [...twoFactor];
      if (twoFactor[index]) {
        new2FAState[index] = '';
        setTwoFactor(new2FAState);
      } else if (index > 0 && twoFactorRefs.current[index - 1]) {
        new2FAState[index - 1] = '';
        setTwoFactor(new2FAState);
        twoFactorRefs.current[index - 1].focus();
      }
    }
  };

  // Bulletproof 2FA input capturing (virtual & physical keypads)
  const handle2FAChange = (e, index) => {
    const rawValue = e.target.value;
    const value = rawValue.replace(/[^0-9]/g, '');
    const new2FAState = [...twoFactor];

    // Handle backspace/cleared event on virtual keyboards
    if (rawValue === '') {
      new2FAState[index] = '';
      setTwoFactor(new2FAState);
      if (index > 0 && twoFactorRefs.current[index - 1]) {
        twoFactorRefs.current[index - 1].focus();
      }
      return;
    }

    if (!value) return;
    new2FAState[index] = value.slice(-1);
    setTwoFactor(new2FAState);
    if (index < 5 && twoFactorRefs.current[index + 1]) {
      twoFactorRefs.current[index + 1].focus();
    }
  };

  // PIN auto-submit trigger - distinguishes between Owner and Client access credentials
  useEffect(() => {
    if (pin.every(digit => digit !== '') && mode === 'pin' && !isOnboarding) {
      const fullPin = pin.join('');
      setIsAuthProcessing(true);

      const authenticateUser = async () => {
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: loginEmail,
            password: fullPin
          });

          if (error) {
            console.error("Auth error:", error);
            setIsAuthProcessing(false);
            setPin(['', '', '', '', '', '']);
            if (inputRefs.current && inputRefs.current[0]) inputRefs.current[0].focus();
            
            setIsError(true);
            setSystemAlert("Authentication failed: " + error.message);
            setTimeout(() => {
              setIsError(false);
              if (inputRefs.current && inputRefs.current[0]) {
                inputRefs.current[0].focus();
              }
            }, 1000);
          } else {
            // Fetch profile to route user correctly to manager or client tiers
            const { data: profile } = await supabase
              .from('profiles')
              .select('role')
              .eq('id', data.user.id)
              .single();
              
            const userRole = profile?.role || 'manager';
            
            localStorage.removeItem('opus_active_employee');
            setUnlockedRole(userRole);
            setIsSuccess(true);
            setTimeout(() => {
              setIsSuccess(false);
              setIsAuthProcessing(false);
              setMode('2fa');
              setPin(['', '', '', '', '', '']);
            }, 800);
          }
        } catch (err) {
          console.error(err);
          setIsAuthProcessing(false);
          setIsError(true);
          setSystemAlert("Critical authentication subsystem failure.");
          setTimeout(() => {
            setPin(['', '', '', '', '', '']);
            setIsError(false);
          }, 1000);
        }
      };

      authenticateUser();
    }
  }, [pin, mode, savedPin, isOnboarding, loginEmail]);

  // 2FA auto-submit trigger - unlocks role-specific views
  useEffect(() => {
    if (twoFactor.every(digit => digit !== '') && mode === '2fa' && !isOnboarding) {
      setIsSuccess(true);
      setTimeout(() => onUnlock(unlockedRole), 800);
    }
  }, [twoFactor, mode, isOnboarding, unlockedRole]);

  const handleRecoverySubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setMode('pin');
      setRecoveryEmail('');
    }, 1500);
  };

  return (
    <div className={`fixed inset-0 z-[5000] flex flex-col items-center justify-center font-sans overflow-hidden transition-colors duration-1000 ${
      theme === 'light' ? 'bg-[#f5f5f7]' : 'bg-[#08080a]'
    }`}>
      
      {/* MINIMALIST CONTROLS - TOP BAR */}
      <div className="absolute top-8 left-8 right-8 flex justify-between items-center z-[5100]">
        <div className="flex flex-col select-none">
          <span className={`text-[9px] font-black tracking-[0.3em] uppercase leading-none transition-colors duration-1000 ${
            theme === 'light' ? 'text-[#1d1d1f]' : 'text-white'
          }`}>OPUS ONE</span>
          <span className="text-[6px] tracking-[0.25em] text-zinc-500 uppercase mt-1 leading-none">Black Swan BSM</span>
        </div>
        
        {/* LIGHT SWITCH */}
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={`p-2.5 rounded-full transition-all duration-500 active:scale-95 border ${
            theme === 'light' 
              ? 'bg-white border-black/10 hover:bg-zinc-50 text-zinc-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)]' 
              : 'bg-white/[0.02] border-white/5 hover:bg-white/5 text-zinc-400'
          }`}
        >
          {theme === 'dark' ? <Sun size={14} strokeWidth={2} /> : <Moon size={14} strokeWidth={2} />}
        </button>
      </div>

      {/* DIAMOND-CUT SHIFTING CHAMFER LIGHTS */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-all duration-1000 ${
          theme === 'light' 
            ? 'bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.01)_0%,transparent_60%)]' 
            : 'bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03)_0%,transparent_60%)]'
        }`} 
      />
      <div 
        className={`absolute inset-0 pointer-events-none transition-all duration-1000 ${
          theme === 'light' 
            ? 'bg-[radial-gradient(circle_at_50%_100%,rgba(0,0,0,0.005)_0%,transparent_50%)]' 
            : 'bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.01)_0%,transparent_50%)]'
        }`} 
      />

      {/* 1. SEAMLESS TOP SEGMENT CONTROL */}
      <div className="relative z-[5100] mb-8 flex justify-center mt-12">
        <div className={`relative p-1 rounded-full flex gap-1 w-[320px] h-11 border transition-all duration-1000 ${
          theme === 'light' ? 'bg-[#e8e8ed] border-black/10' : 'bg-white/[0.02] border-white/5'
        }`}>
          {/* iOS-Style Segment pill */}
          <div 
            className={`absolute top-1 bottom-1 rounded-full shadow-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              theme === 'light' 
                ? 'bg-white border border-black/5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]' 
                : 'bg-white/10 backdrop-blur-md border border-white/5'
            }`} 
            style={{
              left: !isOnboarding ? '4px' : (onboardingType === 'client' ? 'calc(33.33% + 1px)' : 'calc(66.66% - 2px)'),
              width: 'calc(33.33% - 2px)'
            }}
          />
          <button 
            onClick={() => setIsOnboarding(false)}
            className={`flex-1 relative z-10 text-[8.5px] font-bold tracking-[0.18em] uppercase transition-colors duration-500 ${
              !isOnboarding 
                ? (theme === 'light' ? 'text-[#1d1d1f]' : 'text-white') 
                : (theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-400 hover:text-white')
            }`}
          >
            EXISTING
          </button>
          <button 
            onClick={() => { setIsOnboarding(true); setOnboardingType('client'); }}
            className={`flex-1 relative z-10 text-[8.5px] font-bold tracking-[0.18em] uppercase transition-colors duration-500 ${
              isOnboarding && onboardingType === 'client'
                ? (theme === 'light' ? 'text-[#1d1d1f]' : 'text-white') 
                : (theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-400 hover:text-white')
            }`}
          >
            CLIENT
          </button>
          <button 
            onClick={() => { setIsOnboarding(true); setOnboardingType('executive'); setStep(1); }}
            className={`flex-1 relative z-10 text-[8.5px] font-bold tracking-[0.18em] uppercase transition-colors duration-500 ${
              isOnboarding && onboardingType === 'executive'
                ? (theme === 'light' ? 'text-[#1d1d1f]' : 'text-white') 
                : (theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-400 hover:text-white')
            }`}
          >
            C-SUITE
          </button>
        </div>
      </div>

      {/* 2. SPATIAL CENTER PIECE CROSS-FADE */}
      <div className="relative w-28 h-28 flex items-center justify-center mb-8 z-[5050]">
        
        {/* LOCK LOGO (Existing Principal) */}
        <div 
          className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            !isOnboarding 
              ? 'opacity-100 scale-100 rotate-0 blur-none' 
              : 'opacity-0 scale-75 rotate-[30deg] blur-md pointer-events-none'
          }`}
        >
          <div className="relative group">
            <div className={`w-18 h-18 rounded-full border flex items-center justify-center transition-all duration-1000 ${
              theme === 'light' 
                ? 'border-black/10 bg-[#e8e8ed] text-[#1d1d1f] shadow-[0_4px_12px_rgba(0,0,0,0.03)]' 
                : 'border-white/5 bg-white/[0.01] backdrop-blur-3xl shadow-[0_15px_35px_rgba(0,0,0,0.8)] text-white'
            } ${isError ? 'border-red-500/20' : ''}`}>
              <Lock size={18} strokeWidth={1.8} className={`transition-all duration-1000 ${isError ? 'text-red-500 animate-shake' : (theme === 'light' ? 'text-[#1d1d1f]' : 'text-white')}`} />
            </div>
            {/* BREATHING CORE GLOW */}
            <div className={`absolute inset-0 -m-4 border rounded-full pointer-events-none animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] opacity-15 ${
              theme === 'light' ? 'border-black/[0.06]' : 'border-white/[0.03]'
            }`} />
          </div>
        </div>

        {/* NEURAL WAVEFORM (New Agency Onboarding) */}
        <div 
          className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isOnboarding 
              ? 'opacity-100 scale-100 rotate-0 blur-none' 
              : 'opacity-0 scale-75 rotate-[-30deg] blur-md pointer-events-none'
          }`}
        >
          <AppleOrb theme={theme} />
        </div>
      </div>

      {/* 3. FLUID CONTEXT CHASSIS */}
      <div className="w-full px-6 z-[5050] max-w-[460px]">
        {/* locked height h-[480px] to make size completely static & uniform */}
        <div 
          onClick={focusFirstEmptyInput}
          className={`w-full h-[480px] p-12 rounded-[48px] border transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden cursor-pointer ${
            theme === 'light' 
              ? 'bg-white/80 border-white shadow-[0_30px_100px_rgba(0,0,0,0.06),inset_0_0_0_1px_rgba(255,255,255,1)] backdrop-blur-3xl' 
              : 'bg-[#0b0b0d]/40 border-white/5 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-3xl'
          }`}
        >
          
          <div className="relative w-full h-full transition-all duration-700">
            
            {/* ================= EXISTING PRINCIPAL CONTAINER ================= */}
            <div 
              className={`w-full h-full flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                !isOnboarding 
                  ? 'opacity-100 translate-x-0 blur-none relative z-10' 
                  : 'opacity-0 -translate-x-12 blur-md absolute pointer-events-none'
              }`}
            >
              <div className="text-center space-y-3 mt-6 select-none">
                <h1 className={`text-4xl font-normal tracking-[0.3em] text-center leading-none transition-colors duration-1000 ${
                  theme === 'light' ? 'text-[#1d1d1f]' : 'text-white'
                }`}>
                  OPUS ONE
                </h1>
                <p className="text-[7px] font-bold tracking-[0.2em] uppercase text-zinc-500 leading-none">Black Swan BSM</p>
              </div>

              {/* F.R.I.D.A.Y. MISSION STATEMENT */}
              <div className="px-2 mt-2 mb-1">
                <div className={`text-[7.5px] font-bold uppercase tracking-[0.22em] mb-2 flex items-center gap-2 ${
                  theme === 'light' ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  <span className="text-amber-500">F.R.I.D.A.Y.</span>
                  <span>Mission Brief</span>
                  {!missionDone && <span className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />}
                </div>
                <p className={`text-[10px] leading-relaxed font-medium transition-colors duration-1000 ${
                  theme === 'light' ? 'text-zinc-500' : 'text-zinc-400'
                }`}>
                  {missionText}{!missionDone && <span className="inline-block w-[1px] h-[10px] bg-amber-500 ml-[1px] animate-pulse align-middle" />}
                </p>
              </div>

              {/* PIN / 2FA / RECOVERY MODES */}
              {mode === 'email' && (
                <form onSubmit={(e) => { e.preventDefault(); setMode('pin'); }} className="space-y-6 mb-8">
                  <div className="relative group">
                    <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${
                      theme === 'light' ? 'text-zinc-600 group-focus-within:text-black' : 'text-zinc-500 group-focus-within:text-white'
                    }`} size={14} />
                    <input 
                      type="email"
                      required
                      placeholder="AGENCY EMAIL"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className={`w-full h-12 bg-transparent border rounded-xl pl-12 pr-4 text-[10px] font-medium tracking-[0.15em] outline-none transition-all ${
                        theme === 'light' 
                          ? 'border-black/10 text-zinc-950 placeholder:text-zinc-500 focus:border-black/25' 
                          : 'border-white/10 text-white placeholder:text-zinc-400 focus:border-white/20'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-end">
                    <button 
                      type="submit"
                      disabled={!loginEmail}
                      className={`px-6 h-12 font-bold uppercase tracking-[0.15em] text-[9px] rounded-xl hover:scale-102 active:scale-98 transition-all flex items-center gap-2 shadow-sm disabled:opacity-50 ${
                        theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                      }`}
                    >
                      CONTINUE <ArrowRight size={12} strokeWidth={2} />
                    </button>
                  </div>
                </form>
              )}

              {mode === 'pin' && (
                <div className="space-y-8 mb-8">
                  <div className="flex justify-center gap-3">
                    {pin.map((digit, i) => (
                      <div key={i} className="relative group">
                        <input
                          ref={el => inputRefs.current[i] = el}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          style={{ WebkitTextSecurity: 'disc', textSecurity: 'disc' }}
                          value={digit}
                          onChange={(e) => handleChange(e, i)}
                          onKeyDown={(e) => handleKeyDown(e, i)}
                          className={`w-11 h-16 rounded-xl text-center text-2xl font-semibold outline-none transition-all duration-500 ${
                            theme === 'light' 
                              ? 'bg-[#f5f5f7] border-black/10 text-zinc-950 hover:border-black/20 focus:border-black/30 focus:bg-white' 
                              : 'bg-white/[0.01] border-white/10 text-white hover:border-white/20 focus:border-white/35'
                          } ${digit ? (theme === 'light' ? 'bg-[#e8e8ed] border-black/20 scale-102 shadow-sm' : 'bg-white/[0.03] border-white/20 scale-102 shadow-lg') : ''} ${isError ? 'border-red-500/30 bg-red-500/[0.01]' : ''}`}
                        />
                        {digit && <div className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0.5 h-0.5 rounded-full animate-pulse ${
                          theme === 'light' ? 'bg-black/80' : 'bg-white/90'
                        }`} />}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center px-1 mt-4">
                    <button 
                      onClick={() => setMode('email')} 
                      className={`text-[7.5px] font-bold uppercase tracking-[0.2em] flex items-center gap-1 transition-colors ${
                        theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      <ChevronLeft size={10} strokeWidth={2} /> BACK
                    </button>
                    <span className={`text-[7.5px] font-bold uppercase tracking-[0.2em] select-none ${
                      theme === 'light' ? 'text-zinc-700' : 'text-zinc-300'
                    }`}>{isAuthProcessing ? 'AUTHENTICATING...' : 'ENTER PIN'}</span>
                    <button 
                      onClick={() => setMode('recovery')}
                      className={`text-[7.5px] font-bold uppercase tracking-[0.2em] flex items-center gap-1.5 transition-colors ${
                        theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      <RefreshCcw size={8} strokeWidth={2} /> RECOVER
                    </button>
                  </div>
                </div>
              )}

              {mode === '2fa' && (
                <div className="space-y-8 mb-8">
                  <div className="flex justify-center gap-3">
                    {twoFactor.map((digit, i) => (
                      <div key={i} className="relative group">
                        <input
                          ref={el => twoFactorRefs.current[i] = el}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          style={{ WebkitTextSecurity: 'disc', textSecurity: 'disc' }}
                          value={digit}
                          onChange={(e) => handle2FAChange(e, i)}
                          onKeyDown={(e) => handle2FAKeyDown(e, i)}
                          className={`w-11 h-16 rounded-xl text-center text-2xl font-semibold outline-none transition-all duration-500 ${
                            theme === 'light' 
                              ? 'bg-[#f5f5f7] border-black/10 text-zinc-950 hover:border-black/20 focus:border-black/30 focus:bg-white' 
                              : 'bg-white/[0.01] border-white/10 text-white hover:border-white/20 focus:border-white/35'
                          } ${digit ? (theme === 'light' ? 'bg-[#e8e8ed] border-black/20 scale-102 shadow-sm' : 'bg-white/[0.03] border-white/20 scale-102 shadow-lg') : ''} ${isError ? 'border-red-500/30 bg-red-500/[0.01]' : ''}`}
                        />
                        {digit && <div className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0.5 h-0.5 rounded-full animate-pulse ${
                          theme === 'light' ? 'bg-black/80' : 'bg-white/90'
                        }`} />}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center px-1">
                    <span className={`text-[7.5px] font-bold uppercase tracking-[0.2em] select-none ${
                      theme === 'light' ? 'text-zinc-700' : 'text-zinc-300'
                    }`}>NEURAL CODE</span>
                    <button 
                      onClick={() => { setMode('pin'); setTwoFactor(['','','','','','']); }} 
                      className={`text-[7.5px] font-bold uppercase tracking-[0.2em] flex items-center gap-1 transition-colors ${
                        theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      <ChevronLeft size={10} strokeWidth={2} /> BACK
                    </button>
                  </div>
                </div>
              )}

              {mode === 'recovery' && (
                <form onSubmit={handleRecoverySubmit} className="space-y-6 mb-8">
                  <div className="relative group">
                    <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${
                      theme === 'light' ? 'text-zinc-600 group-focus-within:text-black' : 'text-zinc-500 group-focus-within:text-white'
                    }`} size={14} />
                    <input 
                      type="email"
                      required
                      placeholder="RECOVERY EMAIL"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      className={`w-full h-12 bg-transparent border rounded-xl pl-12 pr-4 text-[10px] font-medium tracking-[0.15em] outline-none transition-all ${
                        theme === 'light' 
                          ? 'border-black/10 text-zinc-950 placeholder:text-zinc-500 focus:border-black/25' 
                          : 'border-white/10 text-white placeholder:text-zinc-400 focus:border-white/20'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <button 
                      type="button" 
                      onClick={() => setMode('pin')} 
                      className={`text-[7.5px] font-bold uppercase tracking-[0.2em] flex items-center gap-1 transition-colors ${
                        theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <ChevronLeft size={10} strokeWidth={2} /> BACK
                    </button>
                    <button 
                      type="submit"
                      className={`px-6 h-12 font-bold uppercase tracking-[0.15em] text-[9px] rounded-xl hover:scale-102 active:scale-98 transition-all flex items-center gap-2 shadow-sm ${
                        theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                      }`}
                    >
                      RECOVER <ArrowRight size={12} strokeWidth={2} />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* ================= NEW AGENCY ONBOARDING CONTAINER ================= */}
            <div 
              className={`w-full h-full flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOnboarding 
                  ? 'opacity-100 translate-x-0 blur-none relative z-10' 
                  : 'opacity-0 translate-x-12 blur-md absolute pointer-events-none'
              }`}
            >
              {/* FRIDAY Dialogue */}
              <div className="max-w-2xl text-center space-y-2 mt-4 h-16 flex flex-col justify-center">
                <span className={`text-[7.5px] font-bold uppercase tracking-[0.25em] leading-none select-none ${
                  theme === 'light' ? 'text-zinc-600' : 'text-zinc-400'
                }`}>F.R.I.D.A.Y. CONFIGURATION</span>
                <p className={`text-[13px] font-medium leading-relaxed tracking-wide px-4 select-none transition-colors duration-1000 ${
                  theme === 'light' ? 'text-zinc-950' : 'text-zinc-100'
                }`}>
                  "{displayText}"
                </p>
              </div>

              {/* STEP 1: IDENTITY */}
              {step === 1 && (
                <div className="space-y-4 mb-4">
                  <div className="relative group">
                    <Mail className={`absolute left-6 top-1/2 -translate-y-1/2 transition-colors ${
                      theme === 'light' ? 'text-zinc-600 group-focus-within:text-black' : 'text-zinc-400 group-focus-within:text-white'
                    }`} size={14} />
                    <input 
                      placeholder="AGENCY EMAIL OR PHONE"
                      className={`w-full h-14 rounded-xl pl-16 pr-4 text-[10px] font-medium tracking-[0.15em] outline-none transition-all shadow-inner ${
                        theme === 'light' 
                          ? 'bg-[#f5f5f7] border-black/10 text-zinc-950 placeholder:text-zinc-500 focus:border-black/20' 
                          : 'bg-white/[0.01] border-white/10 text-white placeholder:text-zinc-400 focus:border-white/20'
                      }`}
                      value={identity}
                      onChange={(e) => setIdentity(e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={handleOnboardingNext}
                    disabled={!identity}
                    className={`w-full h-14 font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 shadow-sm ${
                      theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                    }`}
                  >
                    {isOnboardingProcessing ? 'STABILIZING...' : 'START HANDSHAKE'}
                  </button>
                </div>
              )}

              {/* STEP 2: CODE VERIFICATION */}
              {step === 2 && (
                <div className="space-y-4 mb-4">
                  <input 
                    placeholder="000000"
                    className={`w-full h-16 rounded-xl text-center text-3xl font-semibold tracking-[0.4em] outline-none transition-all shadow-inner ${
                      theme === 'light' 
                        ? 'bg-[#f5f5f7] border-black/10 text-zinc-950 placeholder:text-zinc-500 focus:border-black/20' 
                        : 'bg-white/[0.01] border-white/10 text-white placeholder:text-zinc-400 focus:border-white/20'
                    }`}
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                  />
                  <button 
                    onClick={handleOnboardingNext}
                    disabled={verificationCode.length !== 6}
                    className={`w-full h-14 font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 shadow-sm ${
                      theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                    }`}
                  >
                    VERIFY CODE
                  </button>
                </div>
              )}

              {/* STEP 3: SECURITY PIN */}
              {step === 3 && (
                <div className="space-y-4 mb-4">
                  <input 
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    style={{ WebkitTextSecurity: 'disc', textSecurity: 'disc' }}
                    placeholder="••••••"
                    className={`w-full h-16 rounded-xl text-center text-2xl font-semibold tracking-[0.4em] outline-none transition-all shadow-inner ${
                      theme === 'light' 
                        ? 'bg-[#f5f5f7] border-black/10 text-zinc-950 placeholder:text-zinc-500 focus:border-black/20' 
                        : 'bg-white/[0.01] border-white/10 text-white placeholder:text-zinc-400 focus:border-white/20'
                    }`}
                    maxLength={6}
                    value={createdPin}
                    onChange={(e) => setCreatedPin(e.target.value.replace(/[^0-9]/g, ''))}
                  />
                  <button 
                    onClick={handleOnboardingNext}
                    disabled={createdPin.length !== 6}
                    className={`w-full h-14 font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 shadow-sm ${
                      theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                    }`}
                  >
                    SET SECURITY PIN
                  </button>
                </div>
              )}

              {/* STEP 4: AGENCY BRAND NAME */}
              {step === 4 && (
                <div className="space-y-4 mb-4">
                  <div className="relative group">
                    <Globe className={`absolute left-6 top-1/2 -translate-y-1/2 transition-colors ${
                      theme === 'light' ? 'text-zinc-600 group-focus-within:text-black' : 'text-zinc-400 group-focus-within:text-white'
                    }`} size={14} />
                    <input 
                      placeholder="AGENCY BRAND NAME"
                      className={`w-full h-14 rounded-xl pl-16 pr-4 text-[10px] font-medium tracking-[0.15em] outline-none transition-all shadow-inner ${
                        theme === 'light' 
                          ? 'bg-[#f5f5f7] border-black/10 text-zinc-950 placeholder:text-zinc-500 focus:border-black/20' 
                          : 'bg-white/[0.01] border-white/10 text-white placeholder:text-zinc-400 focus:border-white/20'
                      }`}
                      value={onboardAgencyName}
                      onChange={(e) => setOnboardAgencyName(e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={onboardingType === 'executive' ? handleFinalizeAuth : handleOnboardingNext}
                    disabled={!onboardAgencyName}
                    className={`w-full h-14 font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 shadow-sm ${
                      theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                    }`}
                  >
                    {onboardingType === 'executive' ? 'LAUNCH EXECUTIVE CONSOLE' : 'CONFIRM DESIGNATION'}
                  </button>
                </div>
              )}

              {/* STEP 5: SOCIAL CHANNELS */}
              {step === 5 && onboardingType !== 'executive' && (
                <div className="space-y-4 mb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                     {[
                       { id: 'li', label: 'LINKEDIN', icon: <Link2 size={12} strokeWidth={2} /> },
                       { id: 'ig', label: 'INSTAGRAM', icon: <Activity size={12} strokeWidth={2} /> },
                       { id: 'fb', label: 'BUSINESS', icon: <ShieldCheck size={12} strokeWidth={2} /> },
                       { id: 'x', label: 'TWITTER', icon: <Globe size={12} strokeWidth={2} /> }
                     ].map(sig => (
                       <button 
                         key={sig.id}
                         onClick={() => toggleSignal(sig.id)}
                         className={`p-3.5 rounded-xl border transition-all duration-500 flex flex-col items-center gap-1.5 ${
                           linkedSignals.includes(sig.id) 
                             ? (theme === 'light' ? 'bg-black/5 border-black/15 text-[#1d1d1f]' : 'bg-white/5 border-white/25 text-white') 
                             : (theme === 'light' ? 'bg-[#f5f5f7] border-black/10 text-zinc-600 hover:border-black/15' : 'bg-white/[0.01] border-white/10 text-zinc-400 hover:border-white/15')
                         }`}
                       >
                         <div>{sig.icon}</div>
                         <span className="text-[8px] font-bold tracking-[0.15em]">{sig.label}</span>
                       </button>
                     ))}
                  </div>
                  <button 
                    onClick={handleOnboardingNext}
                    disabled={linkedSignals.length < 2}
                    className={`w-full h-14 font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 shadow-sm ${
                      theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                    }`}
                  >
                    LINK SIGNAL TELEMETRY
                  </button>
                </div>
              )}

              {/* STEP 6: FUNDING */}
              {step === 6 && onboardingType !== 'executive' && (
                <div className="space-y-3 mb-4">
                  <div className="space-y-3">
                     <div className={`p-4 border rounded-2xl space-y-2 shadow-inner transition-colors duration-1000 ${
                       theme === 'light' ? 'bg-[#f5f5f7] border-black/10' : 'bg-black/40 border border-white/10'
                     }`}>
                        <div className="relative group">
                          <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
                          <input 
                            placeholder="CARD NUMBER"
                            className={`w-full h-11 rounded-lg pl-14 pr-4 text-[9px] font-bold tracking-widest outline-none transition-all ${
                              theme === 'light' 
                                ? 'bg-white border-black/15 text-zinc-950 placeholder:text-zinc-500 focus:border-black/20' 
                                : 'bg-white/[0.01] border-white/15 text-white placeholder:text-zinc-400 focus:border-white/20'
                            }`}
                            maxLength={16}
                            value={billingInfo.card}
                            onChange={(e) => setBillingInfo({...billingInfo, card: e.target.value.replace(/[^0-9]/g, '')})}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <input 
                            placeholder="MM/YY"
                            className={`h-11 rounded-lg px-4 text-[9px] font-bold tracking-widest outline-none transition-all ${
                              theme === 'light' 
                                ? 'bg-white border-black/15 text-zinc-950 placeholder:text-zinc-500 focus:border-black/20' 
                                : 'bg-white/[0.01] border-white/15 text-white placeholder:text-zinc-400 focus:border-white/20'
                            }`}
                            value={billingInfo.expiry}
                            onChange={(e) => setBillingInfo({...billingInfo, expiry: e.target.value})}
                          />
                          <input 
                            placeholder="CVC"
                            className={`h-11 rounded-lg px-4 text-[9px] font-bold tracking-widest outline-none transition-all ${
                              theme === 'light' 
                                ? 'bg-white border-black/15 text-[#1d1d1f] placeholder:text-zinc-500 focus:border-black/20' 
                                : 'bg-white/[0.01] border-white/15 text-white placeholder:text-zinc-400 focus:border-white/20'
                            }`}
                            maxLength={3}
                            value={billingInfo.cvc}
                            onChange={(e) => setBillingInfo({...billingInfo, cvc: e.target.value.replace(/[^0-9]/g, '')})}
                          />
                        </div>
                     </div>

                     <div className={`p-3.5 border rounded-xl flex justify-between items-center select-none transition-colors duration-1000 ${
                       theme === 'light' ? 'bg-[#f5f5f7] border-black/10' : 'bg-white/5 border-white/10'
                     }`}>
                        <div className="space-y-0.5">
                          <h4 className="text-[7.5px] font-bold text-zinc-500 uppercase tracking-widest">FUNDING PROTOCOL</h4>
                          <p className={`text-xs font-semibold tracking-wide transition-colors duration-1000 ${
                            theme === 'light' ? 'text-[#1d1d1f]' : 'text-white'
                          }`}>5,000 NEURAL CREDITS</p>
                        </div>
                        <div className={`text-right font-bold text-[10px] transition-colors duration-1000 ${
                          theme === 'light' ? 'text-[#1d1d1f]' : 'text-white'
                        }`}>$500.00</div>
                     </div>

                     <button 
                      onClick={handleFinalizeAuth}
                      // disabled={!isBillingComplete}
                      className={`w-full h-14 font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 shadow-sm ${
                        theme === 'light' ? 'bg-[#1d1d1f] text-white hover:bg-black' : 'bg-white text-black'
                      }`}
                    >
                      LAUNCH TACTICAL CONSOLE
                    </button>
                  </div>
                </div>
              )}

              {/* iOS-Style Micro-Pagination Dots */}
              <div className="mb-4 flex justify-center gap-1.5 select-none pointer-events-none">
                {(onboardingType === 'executive' ? [1,2,3,4] : [1,2,3,4,5,6]).map(i => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                    step === i 
                      ? (theme === 'light' ? 'bg-[#1d1d1f] scale-125' : 'bg-white scale-125') 
                      : (theme === 'light' ? (step > i ? 'bg-black/35' : 'bg-black/10') : (step > i ? 'bg-white/40' : 'bg-white/10'))
                  }`} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. FOOTER */}
      <div className="mt-8 opacity-25 select-none pointer-events-none">
         <span className="text-[6px] tracking-[0.25em] text-zinc-500 uppercase">Secure Environment Active</span>
      </div>

    </div>
  );
}
