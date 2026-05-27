import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Share2, Download, Zap, ShieldCheck, Cpu, Network, FileCode2, Image as ImageIcon, Film, Layers, Scissors, Music, Wand2, Activity, MonitorPlay, Type, MessageSquare, ChevronRight } from 'lucide-react';

export default function FoundryView({ 
  businessInfo, generatedAssets, handleForge, handleCancelForge, isProcessing, logs,
  isCampaignDeployed, setIsCampaignDeployed, setActiveTab, addLog,
  handleRejectAsset, handleAssetEdit, handleAssetUpload, theme, activePlatform, handleSave
}) {
  const info = businessInfo || {};
  const triggeredRef = React.useRef(null);
  const fileInputRef = React.useRef(null);
  const [activeAssetIndex, setActiveAssetIndex] = useState(0);
  const [processingStep, setProcessingStep] = useState(0);
  const [chatInput, setChatInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Unified Hub State
  const [forgeMode, setForgeMode] = useState('paid');
  const [objective, setObjective] = useState('Ascension');
  const [tone, setTone] = useState('Scientific / First Principles');
  const [sourceMaterial, setSourceMaterial] = useState('');

  const executeEngine = () => {
    handleForge(forgeMode, { objective, tone, sourceMaterial });
  };

  // Countdown timer logic
  useEffect(() => {
    if (isProcessing) {
      setTimeLeft(25); // ~25 seconds average for Gemini 2.5 Flash + Image Generation
      const timer = setInterval(() => {
        setTimeLeft(prev => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setTimeLeft(0);
    }
  }, [isProcessing]);

  // Automatic asset generation on landing
  useEffect(() => {
    if (info.name && (!generatedAssets || generatedAssets.length === 0) && !isProcessing) {
      if (triggeredRef.current !== info.name) {
        triggeredRef.current = info.name;
        executeEngine();
      }
    }
  }, [info.name, generatedAssets, isProcessing]);

  // Simulate F.R.I.D.A.Y processing steps
  useEffect(() => {
    if (isProcessing) {
      const interval = setInterval(() => {
        setProcessingStep(prev => (prev + 1) % 5);
      }, 800);
      return () => clearInterval(interval);
    } else {
      setProcessingStep(4);
    }
  }, [isProcessing]);

  const activeAsset = generatedAssets && generatedAssets.length > 0 ? generatedAssets[activeAssetIndex] : null;

  const isLight = theme === 'light';
  
  // Dynamic Jony Ive Light/Dark classes
  const bgMain = isLight ? 'bg-zinc-100 border-zinc-200/80 shadow-[0_30px_70px_rgba(0,0,0,0.1)]' : 'bg-black/60 border-white/5 shadow-2xl';
  const bgSidebarLeft = isLight ? 'bg-zinc-200/80 border-r border-zinc-200' : 'bg-black/80 border-r border-white/5';
  const bgWorkspace = isLight ? 'bg-zinc-100/50' : 'bg-zinc-950';
  const bgToolbar = isLight ? 'bg-zinc-200/50 border-b border-zinc-200/80' : 'bg-black/60 border-b border-white/5';
  const bgSidebarRight = isLight ? 'bg-zinc-200/80 border-l border-zinc-200' : 'bg-black/80 border-l border-white/5';
  const textColor = isLight ? 'text-zinc-800' : 'text-white';
  const textMuted = isLight ? 'text-zinc-500' : 'text-zinc-400';
  const borderCol = isLight ? 'border-zinc-200' : 'border-white/5';

  return (
    <div className={`flex flex-col lg:flex-row h-auto lg:h-[80vh] min-h-[80vh] overflow-hidden rounded-[40px] backdrop-blur-2xl relative ${bgMain}`}>
      
      {/* LEFT SIDEBAR - NEURAL NODES */}
      <div className={`w-full lg:w-24 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible items-center py-4 lg:py-8 px-6 lg:px-0 space-x-6 lg:space-x-0 lg:space-y-8 relative z-20 shrink-0 ${bgSidebarLeft}`}>
        <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center transition-all duration-500 ${isProcessing ? 'bg-amber-500/20 text-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.5)] animate-pulse' : isLight ? 'bg-zinc-300/50 text-zinc-500' : 'bg-white/5 text-zinc-500'}`}>
          <Sparkles size={20} />
        </div>
        {[
          { icon: <Cpu size={20} />, label: "Dossier" },
          { icon: <Network size={20} />, label: "Mapping" },
          { icon: <FileCode2 size={20} />, label: "Copy_AI" },
          { icon: <ImageIcon size={20} />, label: "Vis_Gen" },
          { icon: <Film size={20} />, label: "Timeline" }
        ].map((tool, i) => (
          <div key={i} className={`flex flex-col items-center gap-2 shrink-0 transition-all duration-500 ${isProcessing && processingStep >= i ? 'text-amber-500' : isLight ? 'text-zinc-400 hover:text-zinc-700' : 'text-zinc-600 hover:text-zinc-300'}`}>
            <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center transition-all ${isProcessing && processingStep === i ? 'bg-amber-500/20 scale-110 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : isProcessing && processingStep > i ? 'bg-emerald-500/10 text-emerald-500' : isLight ? 'bg-zinc-300/40 text-zinc-400' : 'bg-transparent text-zinc-600'}`}>
              {tool.icon}
            </div>
            <span className="text-[8px] font-black uppercase tracking-widest">{tool.label}</span>
          </div>
        ))}
      </div>

      {/* CENTER WORKSPACE - F.R.I.D.A.Y. ASSEMBLY MATRIX */}
      <div className={`flex-1 flex flex-col relative overflow-hidden min-h-[500px] lg:min-h-0 ${bgWorkspace}`}>
        {/* Top toolbar */}
        <div className={`h-auto lg:h-20 flex flex-col lg:flex-row items-center justify-between p-4 lg:px-10 gap-4 backdrop-blur-md z-20 shrink-0 ${bgToolbar}`}>
           <div className={`flex flex-wrap items-center justify-center lg:justify-start gap-4 text-[10px] font-black uppercase tracking-[0.2em] ${textMuted}`}>
             <span className={`${isLight ? 'text-zinc-700 bg-zinc-200/80 border-zinc-300/80' : 'text-white bg-white/5 border border-white/10'} px-3 py-1.5 rounded-full font-mono text-[9px] border`}>1080 x 1350</span>
             <span className={`font-mono text-[9px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'} ${isProcessing && timeLeft <= 5 ? 'text-red-500 animate-pulse' : ''}`}>
               00:00:{timeLeft.toString().padStart(2, '0')}:00
             </span>
             <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-zinc-400' : 'bg-zinc-700'}`} />
             {isProcessing ? (
               <span className="flex items-center gap-2 text-amber-400 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/20 animate-pulse"><Activity size={12}/> Auto-Assembly Active</span>
             ) : (
               <span className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 font-bold"><Zap size={12}/> System Synced</span>
             )}
             
             {/* Platform Connection Indicator */}
             {activePlatform ? (
                <div className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full border bg-black/40 shadow-inner ml-2 transition-colors ${
                  activePlatform === 'openai' ? 'border-emerald-500/30' : 
                  activePlatform === 'anthropic' ? 'border-amber-500/30' : 
                  'border-cyan-500/30'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                    activePlatform === 'openai' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 
                    activePlatform === 'anthropic' ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' : 
                    'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                  }`} />
                  <div className="flex flex-col -gap-0.5">
                    <span className={`text-[7px] font-black uppercase tracking-widest leading-[8px] ${
                      activePlatform === 'openai' ? 'text-emerald-400' : 
                      activePlatform === 'anthropic' ? 'text-amber-400' : 
                      'text-cyan-400'
                    }`}>
                      {activePlatform === 'openai' ? 'OPENAI' : activePlatform === 'anthropic' ? 'ANTHROPIC' : 'GEMINI'}
                    </span>
                    <span className="text-[5.5px] font-black uppercase tracking-[0.2em] text-zinc-500 leading-[8px]">
                      CONNECTED
                    </span>
                  </div>
                </div>
             ) : (
               <button 
                 onClick={() => setActiveTab('system')}
                 className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all cursor-pointer ml-2"
               >
                 <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                 <span>Neural Link Disconnected — Click to Reconnect</span>
               </button>
             )}
           </div>
           
           <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
             {activeAsset && (
               <div className="flex items-center gap-2">
                 <input 
                   type="file" 
                   ref={fileInputRef} 
                   className="hidden" 
                   accept="image/*,video/*"
                   onChange={(e) => {
                     const file = e.target.files?.[0];
                     if (file && handleAssetUpload) {
                       const reader = new FileReader();
                       reader.onload = (event) => {
                         handleAssetUpload(activeAssetIndex, event.target.result);
                       };
                       reader.readAsDataURL(file);
                     }
                   }}
                 />
                 <button 
                   onClick={() => fileInputRef.current?.click()}
                   disabled={isProcessing}
                   className={`px-5 py-2.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-full transition-all border ${isLight ? 'border-amber-300 text-amber-600 hover:bg-amber-50' : 'border-amber-500/20 text-amber-400/90 hover:bg-amber-500/10 hover:border-amber-500/50 hover:text-amber-300'}`}
                 >
                   Upload Custom Asset
                 </button>
                 <button 
                   onClick={() => {
                     handleRejectAsset?.(activeAssetIndex);
                     setActiveAssetIndex(0);
                   }}
                   disabled={isProcessing}
                   className={`px-5 py-2.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-full transition-all border ${isLight ? 'border-red-300 text-red-600 hover:bg-red-50' : 'border-red-500/20 text-red-400/90 hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-300'}`}
                 >
                   Reject Composition
                 </button>
                 {handleSave && (
                   <button 
                     onClick={() => handleSave()}
                     disabled={isProcessing}
                     className={`px-5 py-2.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-full transition-all border ${isLight ? 'border-emerald-300 text-emerald-600 hover:bg-emerald-50' : 'border-emerald-500/20 text-emerald-400/90 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-300'}`}
                   >
                     Save to Vault
                   </button>
                 )}
               </div>
             )}
             <div className={`h-6 w-[1px] mx-1 ${isLight ? 'bg-zinc-300' : 'bg-white/10'}`} />
             <button className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${isLight ? 'bg-zinc-200/50 border-zinc-300/80 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200' : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'}`}><Share2 size={14}/></button>
             <button className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${isLight ? 'bg-zinc-200/50 border-zinc-300/80 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200' : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'}`}><Download size={14}/></button>

           </div>
        </div>

        {/* Main Canvas Area */}
        <div className={`flex-1 p-4 lg:p-8 flex items-center justify-center relative min-h-[500px] lg:min-h-0 ${isLight ? 'bg-zinc-200/30' : 'bg-gradient-to-br from-zinc-900 to-black'}`}>
          <div className={`absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] ${isLight ? 'opacity-[0.04]' : 'opacity-20'} mix-blend-overlay pointer-events-none`} />
          
          {isProcessing ? (
            <div className="relative aspect-[4/5] h-[85%] max-h-[660px] min-h-[480px] w-auto rounded-[32px] overflow-hidden border border-amber-500/20 bg-black/40 flex flex-col items-center justify-center space-y-6 shadow-2xl backdrop-blur-sm">
               <div className="absolute inset-0 bg-amber-500/5 animate-pulse" />
               <div className="w-full absolute top-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-[scan_2s_ease-in-out_infinite]" />
               
               <Sparkles size={48} className="text-amber-500 animate-spin-slow mb-4" />
               <div className="text-center z-10 space-y-2">
                 <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.3em]">F.R.I.D.A.Y. Engine Active</p>
                 <p className="text-white text-xl font-bold italic tracking-wider">
                    {info.targetType === 'creator' ? (
                      <>
                        {processingStep === 0 && "Extracting organic fanbase cohort data..."}
                        {processingStep === 1 && "Analyzing creative competitor overlaps..."}
                        {processingStep === 2 && "Synthesizing native conversational hook scripts..."}
                        {processingStep === 3 && "Generating authentic visual creator assets..."}
                        {processingStep === 4 && "Assembling sponsorship & direct-to-fan deliverables..."}
                      </>
                    ) : (
                      <>
                        {processingStep === 0 && "Ingesting target demographics..."}
                        {processingStep === 1 && "Mapping competitor geo-voids..."}
                        {processingStep === 2 && "Synthesizing psychological copy..."}
                        {processingStep === 3 && "Rendering cinematic pixel layers..."}
                        {processingStep === 4 && "Finalizing timeline sequences..."}
                      </>
                    )}
                 </p>
               </div>
               
               <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mt-8">
                 <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${(processingStep + 1) * 20}%` }} />
               </div>
            </div>
          ) : activeAsset ? (
            <div 
              onClick={() => setIsPreviewMode(true)}
              className="relative aspect-[4/5] h-[85%] max-h-[660px] min-h-[480px] w-auto rounded-[32px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)] border border-white/10 group cursor-pointer hover:border-white/20 transition-all duration-700 bg-zinc-950"
            >
                {activeAsset.type === 'video' ? (
                  <div className="w-full h-full relative">
                    <video key={`vid-${activeAsset.videoUrl || activeAsset.id}`} autoPlay loop muted playsInline poster={activeAsset.fallback || ''} className="w-full h-full object-cover">
                      <source src={activeAsset.videoUrl || `https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-in-a-pile-slow-motion-41005-large.mp4`} type="video/mp4" />
                    </video>
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                    <div className="absolute bottom-10 left-8 right-8 z-10 pointer-events-none">
                      <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">{activeAsset.title}</h3>
                      <p className="text-xs font-medium text-zinc-300 leading-relaxed drop-shadow-sm">{activeAsset.body}</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full relative">
                    {/* Loading shimmer shown while AI image generates */}
                    {!activeAsset.image?.startsWith('data:') && (
                      <div className="absolute inset-0 bg-zinc-900 animate-pulse z-0" />
                    )}
                    <img 
                      key={`img-${activeAsset.image || activeAsset.id}`}
                      src={activeAsset.image || activeAsset.fallback || ''}
                      onLoad={(e) => { e.target.style.opacity = '1'; }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1080&h=1350&auto=format&fit=crop';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[8000ms] relative z-10"
                      alt="Creative Asset"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-20" />
                    <div className="absolute bottom-10 left-8 right-8 z-30 pointer-events-none">
                      <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">{activeAsset.title}</h3>
                      <p className="text-xs font-medium text-zinc-300 leading-relaxed drop-shadow-sm">{activeAsset.body}</p>
                    </div>
                  </div>
                )}
                
                {/* Navigation Arrows */}
                {generatedAssets && generatedAssets.length > 1 && (
                  <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveAssetIndex(prev => (prev === 0 ? generatedAssets.length - 1 : prev - 1)); }}
                      className="w-10 h-10 rounded-full bg-black/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                    >
                      ←
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveAssetIndex(prev => (prev === generatedAssets.length - 1 ? 0 : prev + 1)); }}
                      className="w-10 h-10 rounded-full bg-black/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                    >
                      →
                    </button>
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 pointer-events-none">
                   <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-500 border border-white/30">
                      <Play size={32} className="text-white ml-2" fill="currentColor" />
                   </div>
                </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-8 opacity-40">
              <div className="w-32 h-32 rounded-full border border-zinc-700 border-dashed flex items-center justify-center">
                <Layers size={40} className="text-zinc-500" />
              </div>
              <p className="text-xl font-mono text-zinc-500 uppercase tracking-widest">Canvas Awaiting Synthesis</p>
            </div>
          )}
        </div>

        {/* Timeline Area (Auto-Assembled) */}
        <div className={`h-56 border-t flex flex-col z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] ${isLight ? 'border-zinc-200/80 bg-zinc-100' : 'border-white/5 bg-black/90'}`}>
           <div className={`h-10 border-b flex items-center px-6 gap-6 text-[9px] font-bold uppercase tracking-[0.2em] ${isLight ? 'border-zinc-200/80 bg-zinc-200/30 text-zinc-500' : 'border-white/5 bg-zinc-900/50 text-zinc-600'}`}>
             <span className={`${isLight ? 'text-zinc-700' : 'text-white'} flex items-center gap-2`}><Scissors size={12}/> Auto-Sequence</span>
             <div className="flex-1 flex justify-between px-4">
               <span>00:00:00</span>
               <span>00:00:05</span>
               <span>00:00:10</span>
               <span className={isProcessing ? "text-amber-500 animate-pulse" : "text-emerald-500"}>00:00:15</span>
             </div>
           </div>
           <div className="flex-1 p-4 space-y-3 overflow-y-auto scrollbar-hide">
              {/* Media Track */}
              <div className="flex items-center gap-6">
                <div className={`w-24 text-[9px] font-black uppercase ${isLight ? 'text-zinc-500 border-zinc-200' : 'text-zinc-500 border-white/10'} flex items-center justify-end gap-2 pr-4 border-r`}>
                   <MonitorPlay size={12}/> {info.targetType === 'creator' ? 'B-Roll / Assets' : 'Ad Media'}
                </div>
                <div className={`flex-1 h-10 border rounded-xl relative overflow-hidden transition-all ${isProcessing ? 'bg-amber-500/5 border-amber-500/20' : isLight ? 'bg-blue-50/50 border-blue-200 hover:border-blue-400' : 'bg-blue-500/10 border-blue-500/30 group hover:border-blue-500/60'}`}>
                  {isProcessing ? (
                    <div className="absolute inset-y-0 left-0 bg-amber-500/20 w-1/4 border-r border-amber-500 animate-[pulse_1s_ease-in-out_infinite]" style={{ width: `${(processingStep + 1) * 20}%` }} />
                  ) : activeAsset && (
                    <div className={`absolute inset-y-0 left-0 ${isLight ? 'bg-blue-500/15' : 'bg-blue-500/30'} w-full border-r-2 ${isLight ? 'border-blue-500' : 'border-blue-400'}`} />
                  )}
                  <span className={`absolute inset-0 flex items-center px-4 text-[10px] font-black tracking-wider ${isProcessing ? (isLight ? 'text-amber-600/55' : 'text-amber-500/55') : isLight ? 'text-blue-700' : 'text-blue-100'}`}>
                    {isProcessing 
                      ? (info.targetType === 'creator' ? 'CREATOR_MEDIA_LAYER...' : 'SYNTHESIZING_MEDIA_LAYER...') 
                      : activeAsset?.type === 'video' ? 'Dynamic_Video_Sequence.mp4' : 'High_Fidelity_Render.png'}
                  </span>
                </div>
              </div>
              {/* Text Track */}
              <div className="flex items-center gap-6">
                <div className={`w-24 text-[9px] font-black uppercase ${isLight ? 'text-zinc-500 border-zinc-200' : 'text-zinc-500 border-white/10'} flex items-center justify-end gap-2 pr-4 border-r`}>
                   <Type size={12}/> {info.targetType === 'creator' ? 'Hook / Pitch' : 'Ad Headline'}
                </div>
                <div className={`w-3/4 h-10 border rounded-xl relative flex items-center px-4 ml-12 transition-all ${isProcessing ? 'bg-amber-500/5 border-amber-500/20' : isLight ? 'bg-amber-50/50 border-amber-200 hover:border-amber-400' : 'bg-amber-500/10 border-amber-500/30 group hover:border-amber-500/60'}`}>
                  <span className={`text-[10px] font-black truncate tracking-wider ${isProcessing ? (isLight ? 'text-amber-600/50' : 'text-amber-500/50') : isLight ? 'text-amber-800' : 'text-amber-200'}`}>
                    {isProcessing 
                      ? (info.targetType === 'creator' ? 'SYNTHESIZING_CREATOR_HOOK...' : 'INJECTING_PSYCHOLOGICAL_COPY...') 
                      : activeAsset?.title || "Awaiting Title Generation"}
                  </span>
                </div>
              </div>
              {/* Audio Track */}
              <div className="flex items-center gap-6">
                <div className={`w-24 text-[9px] font-black uppercase ${isLight ? 'text-zinc-500 border-zinc-200' : 'text-zinc-500 border-white/10'} flex items-center justify-end gap-2 pr-4 border-r`}><Music size={12}/> Audio</div>
                <div className={`flex-1 h-10 border rounded-xl relative flex items-center px-4 overflow-hidden transition-all ${isProcessing ? 'bg-amber-500/5 border-amber-500/20' : isLight ? 'bg-emerald-50/50 border-emerald-200' : 'bg-emerald-500/10 border-emerald-500/30'}`}>
                   <div className={`w-full flex items-center gap-1.5 ${isProcessing ? 'opacity-20' : 'opacity-60'}`}>
                     {[...Array(40)].map((_, i) => (
                       <div key={i} className={`w-1.5 rounded-full ${isProcessing ? 'bg-amber-500 animate-pulse' : isLight ? 'bg-emerald-500' : 'bg-emerald-500'}`} style={{ height: isProcessing ? '4px' : `${Math.max(20, Math.random() * 100)}%` }} />
                     ))}
                   </div>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR - F.R.I.D.A.Y. TELEMETRY & INSPECTOR */}
      <div className={`w-full lg:w-[340px] flex flex-col z-20 shrink-0 border-t lg:border-t-0 lg:border-l ${bgSidebarRight}`}>
        <div className={`p-6 border-b shrink-0 ${isLight ? 'border-zinc-200 bg-zinc-200/30' : 'border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent'}`}>
          {isProcessing ? (
            <button 
              onClick={handleCancelForge}
              className={`w-full py-5 font-black uppercase tracking-widest text-[10px] rounded-2xl transition-all flex items-center justify-center gap-3 bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/40 hover:text-white shadow-[0_0_30px_rgba(239,68,68,0.2)] animate-pulse`}
            >
              <Activity size={16} className="animate-spin" /> Abort F.R.I.D.A.Y. Protocol
            </button>
          ) : (
            <button 
              onClick={executeEngine}
              disabled={!info.name}
              className={`w-full py-5 font-black uppercase tracking-widest text-[10px] rounded-2xl transition-all flex items-center justify-center gap-3 bg-amber-500 text-black hover:bg-amber-400 hover:scale-[1.02] shadow-[0_0_20px_rgba(245,158,11,0.2)]`}
            >
              <Wand2 size={16} /> Execute Gravitational Bind
            </button>
          )}
        </div>

        <div className={`flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide ${isLight ? 'bg-zinc-100/30' : 'bg-zinc-950/30'}`}>
           
           {/* UNIFIED HUB: ENGINE MODE SELECTOR */}
           <div className="space-y-4">
              <h4 className={`text-[9px] font-black uppercase text-amber-500 tracking-[0.2em] flex items-center gap-2`}><Activity size={12} /> Operating Regime</h4>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'paid', label: 'Tactical (Paid)' },
                  { id: 'flywheel', label: 'Flywheel' },
                  { id: 'autopilot', label: 'Auto-Pilot' }
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setForgeMode(mode.id)}
                    className={`py-3 px-2 text-[8px] font-black uppercase tracking-widest rounded-xl transition-all border ${
                      forgeMode === mode.id 
                        ? 'bg-amber-500 text-black border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                        : isLight ? 'bg-zinc-200/50 text-zinc-500 border-zinc-300 hover:bg-zinc-200' : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
           </div>

           {/* AUTOPILOT / FLYWHEEL PAYLOAD INJECTORS */}
           {(forgeMode === 'autopilot' || forgeMode === 'flywheel') && (
             <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="space-y-2">
                  <label className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest">Field Objective</label>
                  <select 
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className={`w-full p-3 rounded-xl text-[10px] font-bold uppercase tracking-wider outline-none appearance-none cursor-pointer border ${isLight ? 'bg-zinc-200/50 border-zinc-300 text-zinc-800' : 'bg-black/40 border-white/10 text-white hover:border-amber-500/30'}`}
                  >
                    <option>Mass Nullification</option>
                    <option>Ascension</option>
                    <option>Gravitational Domination</option>
                    <option>Sovereign Capture</option>
                  </select>
                </div>
                
                {forgeMode === 'flywheel' && (
                  <div className="space-y-2">
                    <label className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest">Core Content Source</label>
                    <textarea 
                      value={sourceMaterial}
                      onChange={(e) => setSourceMaterial(e.target.value)}
                      placeholder="Paste raw data / text to slice into a flywheel..."
                      className={`w-full p-4 rounded-xl text-xs font-mono outline-none resize-none h-24 border ${isLight ? 'bg-zinc-200/50 border-zinc-300 text-zinc-800' : 'bg-black/40 border-white/10 text-white focus:border-amber-500/50'}`}
                    />
                  </div>
                )}
             </div>
           )}

           {/* Live Dossier Ingestion feed */}
           <div className="space-y-4">
              <h4 className="text-[9px] font-black uppercase text-amber-500 tracking-[0.2em] flex items-center gap-2"><Cpu size={12} /> F.R.I.D.A.Y. Neural Stream</h4>
              <div className={`p-4 rounded-2xl space-y-3 relative overflow-hidden border ${isLight ? 'bg-amber-500/5 border-amber-500/30' : 'bg-amber-500/5 border-amber-500/20'}`}>
                 {isProcessing && <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 to-transparent animate-[scan_1s_ease-in-out_infinite]" />}
                 
                 <div className="space-y-1 relative z-10">
                   <label className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest">Parsing DNA Entity</label>
                   <div className={`text-xs font-bold uppercase italic tracking-wider ${isLight ? 'text-zinc-800' : 'text-white'}`}>{info.name || "AWAITING"}</div>
                 </div>
                 <div className="space-y-1 relative z-10">
                   <label className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest">Sector Extrapolation</label>
                   <div className={`text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-amber-800' : 'text-amber-200'}`}>{info.sector || "AWAITING"}</div>
                 </div>
                 <div className="space-y-1 relative z-10">
                   <label className="text-[8px] font-black uppercase text-amber-500/60 tracking-widest">Directive</label>
                   <div className={`text-[9px] font-mono leading-relaxed uppercase ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                     {isProcessing ? "> Calculating metric tensor warps...\n> Resolving Casimir boundaries...\n> Generating field harmonics..." : "> Standing by. Ready to execute neural synthesis."}
                   </div>
                 </div>
              </div>
           </div>

           {/* Asset Switcher (Only visible when not processing and assets exist) */}
           {!isProcessing && generatedAssets && generatedAssets.length > 0 && (
             <div className="space-y-4">
               <h4 className="text-[9px] font-black uppercase ${isLight ? 'text-zinc-500' : 'text-zinc-500'} tracking-[0.2em] flex items-center gap-2"><Layers size={12}/> Output Compositions</h4>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                 {generatedAssets.map((asset, i) => (
                   <button 
                     key={i} 
                     onClick={() => setActiveAssetIndex(i)}
                     className={`relative aspect-[4/5] rounded-xl overflow-hidden border-2 transition-all ${activeAssetIndex === i ? 'border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)] z-10' : `border-transparent opacity-40 hover:opacity-100 ${isLight ? 'hover:border-zinc-300' : 'hover:border-white/20'}`}`}
                   >
                     <img 
                        src={asset.image || asset.fallback || ''} 
                        onError={(e) => {
                          if (asset.fallback) e.target.src = asset.fallback;
                        }}
                        className="w-full h-full object-cover" 
                        alt="" 
                      />
                     <div className={`absolute top-2 left-2 ${isLight ? 'bg-zinc-100/90 text-amber-700 font-bold border border-zinc-200/80 shadow-sm' : 'bg-black/80 text-amber-500'} px-2 py-1 rounded text-[8px] font-black uppercase tracking-wider backdrop-blur-md`}>
                        AI_SEQ_{i+1}
                     </div>
                   </button>
                 ))}
               </div>
             </div>
           )}

           {/* Active Inspector & Neural Edit */}
           <div className="space-y-4">
              <h4 className={`text-[9px] font-black uppercase ${isLight ? 'text-zinc-500' : 'text-zinc-500'} tracking-[0.2em] flex items-center gap-2`}><Type size={12}/> Neural Copy Lock</h4>
              {activeAsset && !isProcessing ? (
                <div className="space-y-5">
                  <div className="space-y-2 relative">
                    <label className="text-[8px] font-black uppercase text-emerald-500 tracking-widest flex items-center gap-2">
                       Primary Headline <ShieldCheck size={10} />
                    </label>
                    <textarea readOnly value={activeAsset.title} className={`w-full ${isLight ? 'bg-zinc-200/40 border border-zinc-300/80 text-zinc-800 shadow-sm' : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-100 shadow-inner'} rounded-xl p-4 text-xs font-bold h-24 resize-none outline-none leading-relaxed`} />
                  </div>
                  <div className="space-y-2 relative">
                    <label className="text-[8px] font-black uppercase text-emerald-500 tracking-widest flex items-center gap-2">
                       Body Copy Track <ShieldCheck size={10} />
                    </label>
                    <textarea readOnly value={activeAsset.body} className={`w-full ${isLight ? 'bg-zinc-200/40 border border-zinc-300/80 text-zinc-700 shadow-sm' : 'bg-emerald-500/5 border-emerald-500/20 text-zinc-300 shadow-inner'} rounded-xl p-4 text-[10px] h-36 resize-none outline-none leading-relaxed`} />
                  </div>
                  
                  {/* F.R.I.D.A.Y. Dynamic Edit Input */}
                  <div className={`pt-2 border-t space-y-3 ${isLight ? 'border-zinc-200' : 'border-white/10'}`}>
                     <label className="text-[8px] font-black uppercase text-amber-500 tracking-[0.2em] flex items-center gap-2">
                       <MessageSquare size={10} /> F.R.I.D.A.Y. Neural Chat
                     </label>
                     <form 
                       onSubmit={(e) => {
                         e.preventDefault();
                         if (chatInput.trim() && handleAssetEdit) {
                           handleAssetEdit(activeAssetIndex, chatInput);
                           setChatInput("");
                         }
                       }}
                       className="relative flex items-center"
                     >
                       <input 
                         type="text" 
                         placeholder="e.g. 'Remove the word POV from the ad'"
                         value={chatInput}
                         onChange={(e) => setChatInput(e.target.value)}
                         className={`w-full ${isLight ? 'bg-zinc-200/60 border border-zinc-300/80 text-zinc-900 placeholder-zinc-400 focus:bg-white focus:border-amber-500/50' : 'bg-black/50 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/50'} rounded-full py-3 pl-4 pr-12 text-[10px] font-medium transition-colors`}
                       />
                       <button 
                         type="submit"
                         disabled={!chatInput.trim()}
                         className={`absolute right-1.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${chatInput.trim() ? 'bg-amber-500 text-black hover:bg-amber-400' : isLight ? 'bg-zinc-300/50 text-zinc-400' : 'bg-white/5 text-zinc-600'}`}
                       >
                         <ChevronRight size={14} />
                       </button>
                     </form>
                  </div>
                </div>
              ) : (
                <div className={`h-32 flex flex-col items-center justify-center border border-dashed rounded-2xl gap-2 ${isLight ? 'border-zinc-300 bg-zinc-200/20' : 'border-white/5 bg-white/[0.01]'}`}>
                   {isProcessing ? <Sparkles size={16} className="text-amber-500 animate-spin" /> : <ShieldCheck size={16} className="text-zinc-600" />}
                   <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-500">{isProcessing ? "Awaiting Synthesis" : "Layers Locked"}</span>
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Fullscreen Cinematic Preview Overlay */}
      {isPreviewMode && activeAsset && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl cursor-zoom-out"
          onClick={() => setIsPreviewMode(false)}
        >
          <div className="relative aspect-[4/5] h-[90vh] max-h-[1000px] rounded-[24px] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(245,158,11,0.15)]">
            {activeAsset.type === 'video' ? (
              <video autoPlay loop muted playsInline poster={activeAsset.fallback || ''} className="w-full h-full object-cover">
                <source src={activeAsset.videoUrl || `https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-in-a-pile-slow-motion-41005-large.mp4`} type="video/mp4" />
              </video>
            ) : (
              <img 
                src={activeAsset.image || activeAsset.fallback || ''}
                className="w-full h-full object-cover"
                alt="Fullscreen Preview"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />
            <div className="absolute bottom-12 left-12 right-12 z-30 pointer-events-none">
              <h3 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-4">{activeAsset.title}</h3>
              <p className="text-lg font-medium text-zinc-300 leading-relaxed drop-shadow-md">{activeAsset.body}</p>
            </div>
            
            {/* Dismiss Hint */}
            <div className="absolute top-6 right-6 text-white/50 text-xs font-black uppercase tracking-widest bg-black/50 px-4 py-2 rounded-full border border-white/10">
              Click anywhere to close
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
