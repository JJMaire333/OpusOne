import React, { useState } from 'react';
import { Crosshair, Lock, Sun, Moon, Menu, X } from 'lucide-react';

export default function TacticalHeader({ 
  activeTab, 
  setActiveTab, 
  tier, 
  setTier, 
  setIsLocked, 
  tabs, 
  addLog,
  clientMode,
  activeClient,
  setClientMode,
  theme,
  setTheme
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className={`mt-6 mx-4 xl:mx-auto w-auto xl:w-max max-w-[98%] min-h-[4.5rem] py-3 px-4 lg:px-6 flex items-center justify-between gap-6 relative z-50 transition-colors duration-1000 backdrop-blur-3xl rounded-[2.5rem] border shadow-2xl ${
        theme === 'light' 
          ? 'bg-white/70 border-black/5 shadow-black/[0.04]' 
          : 'bg-[#0a0a0a]/70 border-white/10 shadow-black/50'
      }`}>
        
        {/* LEFT: LOGO */}
        <div className="flex items-center gap-4 group cursor-pointer shrink-0" onClick={() => !clientMode && setActiveTab('blueprint')}>
          <div className={`w-10 h-10 rounded-full border flex items-center justify-center relative overflow-hidden transition-all duration-700 shadow-inner ${
            theme === 'light' ? 'bg-[#e8e8ed] border-black/10' : 'bg-white/[0.02] border-white/10'
          } ${clientMode ? '' : 'border-amber-500/30'}`} style={{ borderColor: clientMode ? 'var(--client-primary)' : '' }}>
            {clientMode && activeClient ? (
              <div className="text-xs font-black italic text-white" style={{ color: 'var(--client-primary)' }}>{activeClient.logo}</div>
            ) : (
              <Crosshair size={18} strokeWidth={1.5} className="text-amber-500 transition-transform duration-1000 group-hover:rotate-90" />
            )}
          </div>
          <div className="space-y-0.5 hidden sm:block">
            <h1 className={`text-lg font-black uppercase tracking-tighter leading-none italic transition-colors ${
              theme === 'light' ? 'text-zinc-950' : 'text-white'
            }`}>
              {clientMode && activeClient ? activeClient.name : 'Opus One'}
            </h1>
            <p className="flex text-[7px] text-zinc-500 font-bold uppercase tracking-[0.4em] leading-none items-center gap-2">
              <span>{clientMode ? 'Branded Portal' : 'Black Swan BSM'}</span>
            </p>
          </div>
        </div>

        {/* CENTER: SCROLLABLE TABS */}
        <div 
          className="hidden xl:flex items-center justify-center gap-0.5 lg:gap-1 px-2 flex-1"
        >
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-2 lg:px-3 2xl:px-4 py-2 rounded-full text-[7.5px] 2xl:text-[9px] font-black uppercase tracking-widest transition-all duration-500 whitespace-nowrap shrink-0 z-10 ${
                activeTab === tab.id 
                  ? (theme === 'light' ? 'text-white' : 'text-black') 
                  : (theme === 'light' ? 'text-zinc-500 hover:text-zinc-900' : 'text-zinc-500 hover:text-white')
              }`}
            >
              {activeTab === tab.id && (
                <div 
                  className="absolute inset-0 rounded-full -z-10 shadow-lg transition-all duration-500"
                  style={{ 
                    backgroundColor: clientMode ? 'var(--client-primary)' : (theme === 'light' ? '#f59e0b' : '#fbbf24'),
                    boxShadow: clientMode ? '0 4px 14px 0 rgba(0,0,0,0.1)' : '0 4px 14px 0 rgba(245, 158, 11, 0.2)'
                  }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          className={`xl:hidden p-2 rounded-full transition-colors ${theme === 'light' ? 'text-zinc-600 hover:bg-black/5' : 'text-white hover:bg-white/5'}`}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* RIGHT: CONTROLS */}
        <div className="hidden xl:flex items-center gap-4 shrink-0">
          {clientMode ? (
            <button 
              onClick={() => setClientMode(false)}
              className={`px-5 py-2 border rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${
                theme === 'light'
                  ? 'bg-black/5 border-black/10 text-zinc-600 hover:bg-black/10 hover:text-black'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              Return to Manager Suite
            </button>
          ) : (
            <div className={`flex rounded-full p-1 border shadow-inner ${
              theme === 'light' ? 'bg-black/[0.03] border-black/10' : 'bg-black/50 border-white/5'
            }`}>
              {['lite', 'pro', 'manager'].map(t => (
                <button
                  key={t}
                  onClick={() => {
                    setTier(t);
                    addLog(`[SYS]: Transitioning to ${t.toUpperCase()} mode...`);
                  }}
                  className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest transition-all ${
                    tier === t 
                      ? (t === 'manager' ? 'bg-amber-400 text-black shadow-md' : (theme === 'light' ? 'bg-white text-zinc-900 shadow-sm border border-black/5' : 'bg-white/10 text-white shadow-md border border-white/5')) 
                      : (theme === 'light' ? 'text-zinc-400 hover:text-zinc-800' : 'text-zinc-600 hover:text-zinc-300')
                  }`}
                >
                  {t === 'manager' ? 'Suite' : t}
                </button>
              ))}
            </div>
          )}

          <div className="w-px h-6 bg-zinc-500/20" />

          <button 
            onClick={() => {
              const nextTheme = theme === 'dark' ? 'light' : 'dark';
              setTheme(nextTheme);
              addLog(`[SYS]: Theme set to ${nextTheme.toUpperCase()} mode.`);
            }}
            className={`p-2 rounded-full transition-all duration-500 active:scale-95 border ${
              theme === 'light' 
                ? 'bg-white border-black/10 hover:bg-zinc-50 text-zinc-800' 
                : 'bg-white/[0.02] border-white/5 hover:bg-white/5 text-zinc-400'
            }`}
          >
            {theme === 'dark' ? <Sun size={14} strokeWidth={2} /> : <Moon size={14} strokeWidth={2} />}
          </button>

          <button onClick={() => setIsLocked(true)} className={`p-2 transition-all active:scale-90 ${
            theme === 'light' ? 'text-zinc-400 hover:text-red-500' : 'text-zinc-600 hover:text-red-500'
          }`}>
            <Lock size={16} strokeWidth={1} />
          </button>
        </div>
      </nav>

      {/* MOBILE FULLSCREEN MENU */}
      {isMobileMenuOpen && (
        <div className={`xl:hidden fixed inset-0 z-40 pt-32 px-6 flex flex-col backdrop-blur-3xl overflow-y-auto ${theme === 'light' ? 'bg-white/95' : 'bg-[#0a0a0a]/95'}`}>
          <div className="flex flex-col gap-2 py-8 border-b border-zinc-500/20">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`px-6 py-4 rounded-2xl text-[12px] font-black uppercase tracking-widest text-left transition-all ${
                  activeTab === tab.id 
                    ? (theme === 'light' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' : 'bg-amber-400 text-black shadow-lg shadow-amber-400/20') 
                    : (theme === 'light' ? 'text-zinc-500' : 'text-zinc-500')
                }`}
                style={{ backgroundColor: activeTab === tab.id && clientMode ? 'var(--client-primary)' : '' }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Theme</span>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`p-3 rounded-xl border ${theme === 'light' ? 'border-black/10 text-zinc-800' : 'border-white/10 text-white'}`}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            
            {!clientMode && (
              <div className="space-y-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block">License Tier</span>
                <div className={`flex flex-col gap-2 p-2 rounded-2xl border ${theme === 'light' ? 'border-black/10' : 'border-white/10'}`}>
                  {['lite', 'pro', 'manager'].map(t => (
                    <button
                      key={t}
                      onClick={() => {
                        setTier(t);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        tier === t 
                          ? (theme === 'light' ? 'bg-amber-500 text-white' : 'bg-amber-400 text-black') 
                          : (theme === 'light' ? 'text-zinc-500' : 'text-zinc-500')
                      }`}
                    >
                      {t === 'manager' ? 'Owner Suite' : `${t} Mode`}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <button 
              onClick={() => { setIsLocked(true); setIsMobileMenuOpen(false); }} 
              className="w-full py-4 mt-4 rounded-xl border border-red-500/30 text-red-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Lock size={14} /> Lock Terminal
            </button>
          </div>
        </div>
      )}
    </>
  );
}
