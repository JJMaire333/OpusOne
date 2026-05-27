import React, { useState, useEffect } from 'react';
import { 
  Crosshair, Shield, Zap, 
  ChevronRight, ArrowRight, 
  Phone, Mail, Fingerprint,
  Users, BarChart3, Settings,
  Link2, Activity, ShieldCheck,
  CreditCard, Globe, Lock, CheckCircle2,
  Sparkles
} from 'lucide-react';

const NeuralWaveform = () => (
  <div className="relative w-40 h-40 flex items-center justify-center">
    {/* OUTER RADIANCE */}
    <div className="absolute inset-0 bg-amber-500/5 blur-[40px] rounded-full animate-pulse" />
    
    {/* THE OBSIDIAN LENS */}
    <div className="w-24 h-24 rounded-full bg-black border border-white/10 shadow-[inset_0_2px_10px_rgba(255,255,255,0.1),0_10px_40px_rgba(0,0,0,0.8)] relative overflow-hidden flex items-center justify-center group">
       {/* INNER LIGHT FIELD */}
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.2)_0%,transparent_60%)]" />
       
       {/* THE PULSE (AAF CORE) */}
       <div className="w-1.5 h-1.5 bg-amber-500 rounded-full shadow-[0_0_20px_#fbbf24] relative z-20" />
       
       {/* RIPPLE LAYERS */}
       <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 border border-amber-500/20 rounded-full animate-[ping_3s_linear_infinite]" />
          <div className="w-16 h-16 border border-amber-500/10 rounded-full animate-[ping_5s_linear_infinite] delay-700" />
       </div>

       {/* GLASS GLINT */}
       <div className="absolute top-2 left-4 w-8 h-4 bg-white/10 blur-md rotate-[-45deg] rounded-full" />
    </div>

    {/* ORBITAL DATA RINGS */}
    <div className="absolute inset-0 border border-white/[0.03] rounded-full animate-[spin_15s_linear_infinite]" />
    <div className="absolute inset-4 border border-white/[0.02] rounded-full animate-[spin_25s_linear_reverse_infinite]" />
  </div>
);

export default function OnboardingView({ onComplete, onReturn }) {
  const [step, setStep] = useState(1);
  const [identity, setIdentity] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [createdPin, setCreatedPin] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [linkedSignals, setLinkedSignals] = useState([]);
  const [billingInfo, setBillingInfo] = useState({ card: '', expiry: '', cvc: '' });
  const [displayText, setDisplayText] = useState("");
  
  const fridayMessages = [
    "",
    "Greeting, Principal. I am F.R.I.D.A.Y. To begin our partnership, I require a neural anchor—your professional email or phone.",
    "Excellent. I have transmitted a high-security handshake. Please verify the 6-digit synchronization code to stabilize our link.",
    "Perimeter security is paramount. Define a 6-digit tactical PIN. This will be the only key to our shared vault.",
    "I need to know the name of the entity we are scaling. How shall the world know your agency?",
    "Autonomy requires access. Plug in at least two social signals so I can begin monitoring your target markets.",
    "Final phase: Treasury Sync. We must fuel the neural engine with credits to initiate OSINT and Forging operations. Provide your billing coordinates."
  ];

  useEffect(() => {
    let i = 0;
    const msg = fridayMessages[step];
    setDisplayText("");
    const timer = setInterval(() => {
      setDisplayText(prev => msg.slice(0, prev.length + 1));
      if (displayText.length >= msg.length) clearInterval(timer);
    }, 15).toString();
    return () => clearInterval(Number(timer));
  }, [step]);

  const handleNext = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(prev => prev + 1);
    }, 1200);
  };

  const toggleSignal = (id) => {
    setLinkedSignals(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const isBillingComplete = billingInfo.card.length === 16 && billingInfo.expiry && billingInfo.cvc.length === 3;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-8 overflow-hidden font-sans">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.03)_0%,transparent_70%)]" />

      {/* ENTRY PROTOCOL TOGGLE */}
      {step === 1 && (
        <div className="flex justify-center mb-16 ive-reveal z-10">
          <div className="bg-white/5 border border-white/10 p-1.5 rounded-[30px] flex gap-2">
            <button 
              onClick={onReturn} 
              className="px-6 py-2.5 rounded-[24px] text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-all"
            >
              Existing Principal
            </button>
            <button 
              onClick={() => {}} 
              className="px-6 py-2.5 rounded-[24px] text-[10px] font-black uppercase tracking-widest bg-white text-black shadow-sm"
            >
              New Agency
            </button>
          </div>
        </div>
      )}

      {/* JONY IVE INSPIRED NEURAL CORE */}
      <div className="mb-20 ive-reveal">
        <NeuralWaveform />
      </div>

      {/* FRIDAY DIALOGUE */}
      <div className="max-w-2xl text-center space-y-4 mb-16 h-24">
        <div className="flex items-center justify-center gap-4 mb-2">
           <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_10px_#fbbf24]" />
           <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.5em]">F.R.I.D.A.Y. Liaison</span>
        </div>
        <p className="text-xl font-black text-white italic leading-tight tracking-tight px-12">
          "{displayText}"
        </p>
      </div>

      <div className="w-full max-w-2xl hud-panel p-16 rounded-[72px] relative z-10 space-y-12 ive-reveal overflow-y-auto scrollbar-hide">
        
        {/* PHASE HEADER */}
        <div className="flex justify-between items-center px-4 mb-8">
          <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Readiness Phase 0{step}</span>
          <div className="flex gap-2">
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className={`w-10 h-1 rounded-full transition-all duration-700 ${step >= i ? 'bg-amber-500' : 'bg-zinc-900'}`} />
             ))}
          </div>
        </div>

        {/* STEP 1: IDENTITY */}
        {step === 1 && (
          <div className="space-y-10">
            <div className="relative group">
              <Mail className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={20} />
              <input 
                placeholder="AGENCY EMAIL OR PHONE"
                className="w-full h-24 bg-white/[0.01] border border-white/5 rounded-[32px] pl-20 pr-8 text-[11px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all shadow-inner"
                value={identity}
                onChange={(e) => setIdentity(e.target.value)}
              />
            </div>
            <button 
              onClick={handleNext}
              disabled={!identity}
              className="w-full h-24 bg-white text-black font-black uppercase tracking-[0.5em] text-[10px] rounded-[32px] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              {isProcessing ? 'Syncing...' : 'Initiate Handshake'}
            </button>
          </div>
        )}

        {/* STEP 2: CODE VERIFICATION */}
        {step === 2 && (
          <div className="space-y-10">
            <input 
              placeholder="0 0 0 0 0 0"
              className="w-full h-32 bg-white/[0.01] border border-white/5 rounded-[40px] text-center text-5xl font-black tracking-[0.5em] text-amber-500 outline-none focus:border-amber-500/40 transition-all shadow-inner"
              maxLength={6}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
            <button 
              onClick={handleNext}
              disabled={verificationCode.length !== 6}
              className="w-full h-24 bg-white text-black font-black uppercase tracking-[0.5em] text-[10px] rounded-[32px] hover:scale-[1.02] transition-all disabled:opacity-10"
            >
              Confirm Handshake
            </button>
          </div>
        )}

        {/* STEP 3: SECURITY PIN */}
        {step === 3 && (
          <div className="space-y-10">
            <input 
              type="password"
              placeholder="● ● ● ● ● ●"
              className="w-full h-32 bg-white/[0.01] border border-white/5 rounded-[40px] text-center text-5xl font-black tracking-[0.5em] text-white outline-none focus:border-amber-500/40 transition-all shadow-inner"
              maxLength={6}
              value={createdPin}
              onChange={(e) => setCreatedPin(e.target.value.replace(/[^0-9]/g, ''))}
            />
            <button 
              onClick={handleNext}
              disabled={createdPin.length !== 6}
              className="w-full h-24 bg-white text-black font-black uppercase tracking-[0.5em] text-[10px] rounded-[32px] hover:scale-[1.02] transition-all disabled:opacity-10"
            >
              Vault Security Key
            </button>
          </div>
        )}

        {/* STEP 4: AGENCY BRAND NAME */}
        {step === 4 && (
          <div className="space-y-10">
            <div className="relative group">
              <Globe className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={20} />
              <input 
                placeholder="AGENCY TACTICAL NAME"
                className="w-full h-24 bg-white/[0.01] border border-white/5 rounded-[32px] pl-20 pr-8 text-[11px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all shadow-inner"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
              />
            </div>
            <button 
              onClick={handleNext}
              disabled={!agencyName}
              className="w-full h-24 bg-white text-black font-black uppercase tracking-[0.5em] text-[10px] rounded-[32px] hover:scale-[1.02] transition-all"
            >
              Stabilize Brand Identity
            </button>
          </div>
        )}

        {/* STEP 5: SOCIAL CHANNELS */}
        {step === 5 && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {[
                 { id: 'li', label: 'LinkedIn', icon: <Link2 /> },
                 { id: 'ig', label: 'Instagram', icon: <Activity /> },
                 { id: 'fb', label: 'Meta Business', icon: <ShieldCheck /> },
                 { id: 'x', label: 'X (Twitter)', icon: <Globe /> }
               ].map(sig => (
                 <button 
                   key={sig.id}
                   onClick={() => toggleSignal(sig.id)}
                   className={`p-10 rounded-[32px] border transition-all duration-700 flex flex-col items-center gap-4 ${linkedSignals.includes(sig.id) ? 'bg-amber-500/10 border-amber-500/40 text-white shadow-2xl shadow-amber-500/10' : 'bg-white/[0.01] border-white/5 text-zinc-700 hover:border-white/10'}`}
                 >
                   <div className={linkedSignals.includes(sig.id) ? 'text-amber-500' : ''}>{sig.icon}</div>
                   <span className="text-[10px] font-black uppercase tracking-widest">{sig.label}</span>
                 </button>
               ))}
            </div>
            <button 
              onClick={handleNext}
              disabled={linkedSignals.length < 2}
              className="w-full h-24 bg-white text-black font-black uppercase tracking-[0.5em] text-[10px] rounded-[32px] hover:scale-[1.02] transition-all disabled:opacity-10"
            >
              Link Neural Signals
            </button>
          </div>
        )}

        {/* STEP 6: FUNDING */}
        {step === 6 && (
          <div className="space-y-10">
            <div className="space-y-6">
               <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 shadow-inner">
                  <div className="relative group">
                    <CreditCard className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-700" size={20} />
                    <input 
                      placeholder="CARD NUMBER (16 DIGITS)"
                      className="w-full h-20 bg-white/[0.01] border border-white/5 rounded-2xl pl-20 pr-8 text-[10px] font-black tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                      maxLength={16}
                      value={billingInfo.card}
                      onChange={(e) => setBillingInfo({...billingInfo, card: e.target.value.replace(/[^0-9]/g, '')})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input 
                      placeholder="MM/YY"
                      className="h-20 bg-white/[0.01] border border-white/5 rounded-2xl px-8 text-[10px] font-black tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                      value={billingInfo.expiry}
                      onChange={(e) => setBillingInfo({...billingInfo, expiry: e.target.value})}
                    />
                    <input 
                      placeholder="CVC"
                      className="h-20 bg-white/[0.01] border border-white/5 rounded-2xl px-8 text-[10px] font-black tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                      maxLength={3}
                      value={billingInfo.cvc}
                      onChange={(e) => setBillingInfo({...billingInfo, cvc: e.target.value.replace(/[^0-9]/g, '')})}
                    />
                  </div>
               </div>

               <div className="p-8 bg-amber-500/5 border border-amber-500/20 rounded-3xl flex justify-between items-center">
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Tactical Funding</h4>
                    <p className="text-xl font-black text-white italic tracking-tighter">5,000 NEURAL CREDITS</p>
                  </div>
                  <div className="text-right font-black text-white">$500.00</div>
               </div>

               <button 
                onClick={() => {
                  localStorage.setItem('opus_auth_pin', createdPin);
                  localStorage.setItem('opus_identity', identity);
                  localStorage.setItem('opus_agency_name', agencyName);
                  onComplete(agencyName);
                }}
                disabled={!isBillingComplete}
                className="w-full h-24 bg-amber-500 text-black font-black uppercase tracking-[0.5em] text-[11px] rounded-[32px] hover:scale-[1.02] shadow-2xl shadow-amber-500/20"
              >
                Launch Tactical HUD
              </button>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER METADATA */}
      <div className="mt-12 flex flex-col items-center gap-6 opacity-40">
         <div className="flex items-center gap-4">
            <Shield size={14} className="text-zinc-600" />
            <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Secure Neural Environment Active</span>
         </div>
      </div>
    </div>
  );
}
