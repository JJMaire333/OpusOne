import React from 'react';

export default function SignalBridge({ size = 'md' }) {
  const sizeClasses = {
    period: 'w-10 h-10',
    sm: 'w-24 h-24',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  };

  return (
    <div className={`relative ${sizeClasses[size]} group`}>
       {/* RADAR RINGS - IVE PRECISION */}
       <div className="absolute inset-0 border-[0.5px] border-white/20 rounded-full animate-[spin_30s_linear_infinite]" />
       <div className="absolute inset-8 border-[0.5px] border-white/10 rounded-full animate-[spin_15s_linear_reverse_infinite]" />
       <div className="absolute inset-16 border-[0.5px] border-white/10 rounded-full" />
       
       <div className="absolute inset-0 flex items-center justify-center">
          {/* CENTER POINT */}
          <div className="w-1 h-1 bg-amber-500 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.4)] z-20" />
          
          {/* SWEEPING BEAM - HAIRLINE */}
          <div className="w-1/2 h-[0.5px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent absolute origin-left rotate-[45deg] animate-[spin_8s_linear_infinite]" 
               style={{ left: '50%' }} />
          
          {/* TARGET BLIPS - SHARP */}
          <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
          <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse delay-500 shadow-[0_0_10px_#fbbf24]" />
          <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse delay-1000" />
       </div>
       
       {/* SCANLINE OVERLAY */}
       <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_60%,rgba(0,0,0,0.6)_100%)] pointer-events-none" />
    </div>
  );
}
