import React from 'react';
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Cell, ResponsiveContainer } from 'recharts';

export default function TelemetryView({ telemetry, addLog, logs }) {
  return (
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
            { label: "Neural Uptime", val: `${telemetry.health > 90 ? '99.98%' : 'Nominal'}`, sub: "Nominal" },
            { label: "Active Nodes", val: "1,248", sub: "Global Mesh" },
            { label: "Sync Latency", val: `${telemetry.latency}ms`, sub: "Ultrafast" }
          ].map((stat, i) => (
            <div key={i} className="hud-panel p-8 bg-black/40 border-white/5 rounded-3xl group hover:border-cyan-500/30 transition-all min-w-0 overflow-hidden">
              <div className="text-[9px] font-black uppercase text-zinc-700 mb-2 tracking-widest truncate">{stat.label}</div>
              <div className="text-4xl font-black text-white italic tracking-tighter truncate">{stat.val}</div>
              <div className="text-[8px] font-bold text-amber-500 uppercase tracking-widest truncate">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
