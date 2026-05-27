import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { 
  TrendingUp, Zap, Shield, DollarSign, 
  Activity, ArrowUpRight, Target, Cpu, X 
} from 'lucide-react';

const historicalData = [
  { name: 'Jan', revenue: 45000, roi: 3.2, actions: 1200 },
  { name: 'Feb', revenue: 52000, roi: 3.8, actions: 1500 },
  { name: 'Mar', revenue: 48000, roi: 3.5, actions: 1800 },
  { name: 'Apr', revenue: 61000, roi: 4.2, actions: 2200 },
  { name: 'May', revenue: 75000, roi: 5.1, actions: 2800 },
];

const creatorHistoricalData = [
  { name: 'Jan', fans: 12000, engagement: 5.2, earnings: 8000 },
  { name: 'Feb', fans: 15000, engagement: 5.8, earnings: 9500 },
  { name: 'Mar', fans: 17000, engagement: 6.1, earnings: 11000 },
  { name: 'Apr', fans: 20000, engagement: 6.5, earnings: 13000 },
  { name: 'May', fans: 24000, engagement: 7.0, earnings: 16000 },
];

export default function IntelligenceView({ setSystemAlert = () => {}, tier, credits }) {
  const isLite = tier === 'lite';
  const isPro = tier === 'pro';
  const isManager = tier === 'manager';
  const [segment, setSegment] = React.useState('enterprise'); // 'enterprise' | 'creator'

  const creditCapacity = tier === 'lite' ? 5000 : (tier === 'pro' ? 15000 : 50000);
  const creditPercent = Math.round((credits / creditCapacity) * 100);

  const [showTreasury, setShowTreasury] = React.useState(false);
  const [treasuryView, setTreasuryView] = React.useState('ledger');
  const [selectedMonth, setSelectedMonth] = React.useState('Apr');
  const [showForecast, setShowForecast] = React.useState(false);
  const [scheduledDisbursements, setScheduledDisbursements] = React.useState([
    { id: 1, desc: 'Sarah J. (Partner Draw)', amount: '$10,000.00', freq: 'Weekly', days: 'Mon, Thu', time: '09:00', nextDate: 'May 22' },
    { id: 2, desc: 'GCP Compute Invoice', amount: '$1,800.00', freq: 'Monthly', days: '1st', time: '08:00', nextDate: 'Jun 01' },
  ]);
  const [showAddTransfer, setShowAddTransfer] = React.useState(false);
  const [tf, setTf] = React.useState({ name: '', amount: '', freq: 'Weekly', days: [], time: '09:00', startDate: '' });
  const toggleDay = (day) => setTf(p => ({ ...p, days: p.days.includes(day) ? p.days.filter(d => d !== day) : [...p.days, day] }));
  const resetTf = () => setTf({ name: '', amount: '', freq: 'Weekly', days: [], time: '09:00', startDate: '' });
  const [showSweepConfig, setShowSweepConfig] = React.useState(false);
  const [sweepRules, setSweepRules] = React.useState({
    freq: 'Every 24 Hours (Daily)',
    account: 'Chase Operating (****9821)',
    minRetention: '5000',
    enabled: true,
  });
  const [sweepDraft, setSweepDraft] = React.useState(null);

  const confirmTransfer = () => {
    if (!tf.name.trim() || !tf.amount) return;
    const dayLabel = tf.days.length > 0 ? tf.days.join(', ') : tf.freq;
    const start = tf.startDate || new Date().toISOString().split('T')[0];
    const dateStr = new Date(start + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const amt = parseFloat(tf.amount);
    setScheduledDisbursements(prev => [...prev, {
      id: Date.now(), desc: tf.name,
      amount: isNaN(amt) ? tf.amount : `$${amt.toLocaleString(undefined, {minimumFractionDigits:2,maximumFractionDigits:2})}`,
      freq: tf.freq, days: dayLabel, time: tf.time, nextDate: dateStr
    }]);
    resetTf();
    setShowAddTransfer(false);
  };

  const forecastData = [
    ...historicalData,
    { name: 'Jun (Proj)', revenue: 95000, roi: 5.8, actions: 3400 },
    { name: 'Jul (Proj)', revenue: 120000, roi: 6.4, actions: 4100 },
  ];

  const creatorForecastData = [
    ...creatorHistoricalData,
    { name: 'Jun (Proj)', fans: 28000, engagement: 7.3, earnings: 19000 },
    { name: 'Jul (Proj)', fans: 32000, engagement: 7.8, earnings: 21000 },
  ];

  const chartData = showForecast
    ? (segment === 'creator' ? creatorForecastData : forecastData)
    : (segment === 'creator' ? creatorHistoricalData : historicalData);

  return (
    <div className="space-y-16 ive-reveal">
      {/* SEGMENT SWITCHER */}
      <div className="flex justify-center mb-4 space-x-4">
        <button
          onClick={() => setSegment('enterprise')}
          className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${segment === 'enterprise' ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-white hover:bg-zinc-700'}`}
        >
          Enterprise
        </button>
        <button
          onClick={() => setSegment('creator')}
          className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${segment === 'creator' ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-white hover:bg-zinc-700'}`}
        >
          Creator & Influencer
        </button>
      </div>

      {/* HEADER */}
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Intelligence.</h2>
          <div className="flex items-center gap-6 text-[10px] mono text-zinc-500 font-bold uppercase tracking-[0.5em]">
            <span>Cognitive Core v1.0</span>
            <span>{segment === 'creator' ? 'Creator Influence Suite' : 'Enterprise Intelligence Suite'}</span>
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
      <div className={`grid grid-cols-1 md:grid-cols-2 ${isLite ? 'lg:grid-cols-2' : 'lg:grid-cols-4'} gap-8`}>
        <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-amber-500/20 transition-all overflow-hidden min-w-0">
          <div className="flex justify-between items-center">
            <TrendingUp size={20} className="text-amber-500" />
            <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">{segment === 'creator' ? 'Avg Engagement Rate' : 'Global ROI'}</span>
          </div>
          <div className="space-y-1 min-w-0">
            <div className="text-4xl font-black text-white italic tracking-tighter truncate">{segment === 'creator' ? '7.0x' : '4.8x'}</div>
            <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest truncate">{segment === 'creator' ? '+0.5pts vs last month' : '+12% vs last month'}</div>
          </div>
        </div>

        <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-cyan-500/20 transition-all overflow-hidden min-w-0">
          <div className="flex justify-between items-center">
            <Zap size={20} className="text-cyan-500" />
            <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Neural Credits</span>
          </div>
          <div className="space-y-1 min-w-0">
            <div className="text-4xl font-black text-white italic tracking-tighter truncate">{credits.toLocaleString()}</div>
            <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest truncate">{creditPercent}% Capacity Remaining</div>
          </div>
        </div>

        {!isLite && (
          <>
            <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-emerald-500/20 transition-all overflow-hidden min-w-0">
              <div className="flex justify-between items-center">
                <DollarSign size={20} className="text-emerald-500" />
                <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">{segment === 'creator' ? 'Booking Earnings' : 'Monthly Retainer'}</span>
              </div>
              <div className="space-y-1 min-w-0">
                <div className="text-4xl font-black text-white italic tracking-tighter truncate">{segment === 'creator' ? '$16K' : '$42.5K'}</div>
                <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest truncate">{segment === 'creator' ? 'Creator Revenue (May)' : 'Active Cashflow'}</div>
              </div>
            </div>

            <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6 group hover:border-white/20 transition-all overflow-hidden min-w-0">
              <div className="flex justify-between items-center">
                <Activity size={20} className="text-white" />
                <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">{segment === 'creator' ? 'Fanbase Growth' : 'Signal Health'}</span>
              </div>
              <div className="space-y-1 min-w-0">
                <div className="text-4xl font-black text-white italic tracking-tighter truncate">{segment === 'creator' ? '24K' : '98.4%'}</div>
                <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest truncate">{segment === 'creator' ? '+4K Followers (May)' : 'High Integrity'}</div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* MAIN INTELLIGENCE MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="col-span-1 lg:col-span-8 space-y-8">
          <div className="hud-panel p-12 bg-black/40 border-white/5 rounded-[48px] space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-[0.02] text-amber-500 pointer-events-none">
              <Target size={240} strokeWidth={1} />
            </div>
            
            <div className="flex justify-between items-center relative z-10">
              <div className="space-y-2">
                 <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">{segment === 'creator' ? 'Creator Velocity' : 'Performance Velocity'}</h3>
                 <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">{segment === 'creator' ? 'Mapping Fanbase Growth vs Engagement Rate (Click Nodes to Select Month)' : 'Mapping Agency Revenue vs Neural Efficiency (Click Nodes to Select Month)'}</p>
              </div>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">{segment === 'creator' ? 'Fans' : 'Revenue'}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                    <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">{segment === 'creator' ? 'Engagement' : 'ROI'}</span>
                 </div>
              </div>
            </div>

            {/* MONTH SELECTOR BAR */}
            <div className="flex justify-between items-center bg-white/[0.01] border border-white/5 rounded-2xl p-2 relative z-10">
               <div className="flex gap-2">
                  {(showForecast ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun (Proj)', 'Jul (Proj)'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May']).map(m => (
                     <button
                        key={m}
                        onClick={() => setSelectedMonth(m)}
                        className={`px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${selectedMonth === m ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-zinc-500 hover:text-white'}`}
                     >
                        {m}
                     </button>
                  ))}
               </div>
               
               <button 
                  onClick={() => {
                     setShowForecast(!showForecast);
                     if (!showForecast) setSelectedMonth('Jun (Proj)');
                     else setSelectedMonth('May');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${showForecast ? 'border-cyan-500/40 text-cyan-400 bg-cyan-500/5' : 'border-white/10 text-zinc-400 hover:border-white/20'}`}
               >
                  {showForecast ? '🔮 Deactivate Projections' : (segment === 'creator' ? '🔮 Activate Creator Projections' : '🔮 Activate B2B Projections')}
               </button>
            </div>

            <div className="h-[320px] w-full relative z-10">
              <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
                <AreaChart 
                  data={chartData}
                  onClick={(state) => {
                     if (state && state.activeLabel) {
                        setSelectedMonth(state.activeLabel);
                     }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.1)" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" stroke="rgba(255,255,255,0.1)" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.1)" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '10px' }}
                    itemStyle={{ fontWeight: 'black', textTransform: 'uppercase' }}
                  />
                  <Area yAxisId="left" type="monotone" dataKey={segment === 'creator' ? 'fans' : 'revenue'} stroke="#fbbf24" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                  <Area yAxisId="right" type="monotone" dataKey={segment === 'creator' ? 'engagement' : 'roi'} stroke="#06b6d4" fill="transparent" strokeWidth={3} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* DYNAMIC MONTH DETAIL LEDGER */}
          <div className="hud-panel p-10 bg-black/40 border border-white/5 rounded-[40px] relative z-10 space-y-8 animate-fadeIn">
             <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-[10px] font-black uppercase text-amber-500 tracking-wider">
                   {selectedMonth} Performance Report
                </span>
                <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">
                   {segment === 'creator' ? 'Creator Analytics' : 'Operational Analytics'}
                </span>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white/[0.01] border border-white/5 rounded-3xl">
                   <p className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">{segment === 'creator' ? 'Monthly Earnings' : 'Retainer Revenue'}</p>
                   <p className="text-2xl font-black text-white italic pt-2">
                      {segment === 'creator'
                        ? `$${(selectedMonth.startsWith('Jun') ? 19000 : selectedMonth.startsWith('Jul') ? 21000 : selectedMonth === 'Jan' ? 8000 : selectedMonth === 'Feb' ? 9500 : selectedMonth === 'Mar' ? 11000 : selectedMonth === 'Apr' ? 13000 : 16000).toLocaleString()}`
                        : `$${(selectedMonth.startsWith('Jun') ? 95000 : selectedMonth.startsWith('Jul') ? 120000 : selectedMonth === 'Jan' ? 45000 : selectedMonth === 'Feb' ? 52000 : selectedMonth === 'Mar' ? 48000 : selectedMonth === 'Apr' ? 61000 : 75000).toLocaleString()}`}
                   </p>
                </div>
                <div className="p-6 bg-white/[0.01] border border-white/5 rounded-3xl">
                   <p className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">{segment === 'creator' ? 'Engagement Rate' : 'Average Client ROI'}</p>
                   <p className="text-2xl font-black text-cyan-400 italic pt-2">
                      {segment === 'creator'
                        ? `${(selectedMonth.startsWith('Jun') ? 7.3 : selectedMonth.startsWith('Jul') ? 7.8 : selectedMonth === 'Jan' ? 5.2 : selectedMonth === 'Feb' ? 5.8 : selectedMonth === 'Mar' ? 6.1 : selectedMonth === 'Apr' ? 6.5 : 7.0)}x`
                        : `${(selectedMonth.startsWith('Jun') ? 5.8 : selectedMonth.startsWith('Jul') ? 6.4 : selectedMonth === 'Jan' ? 3.2 : selectedMonth === 'Feb' ? 3.8 : selectedMonth === 'Mar' ? 3.5 : selectedMonth === 'Apr' ? 4.2 : 5.1)}x`}
                   </p>
                </div>
                <div className="p-6 bg-white/[0.01] border border-white/5 rounded-3xl">
                   <p className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">{segment === 'creator' ? 'Fanbase (Total)' : 'Neural Signals'}</p>
                   <p className="text-2xl font-black text-emerald-400 italic pt-2">
                      {segment === 'creator'
                        ? `${(selectedMonth.startsWith('Jun') ? 28000 : selectedMonth.startsWith('Jul') ? 32000 : selectedMonth === 'Jan' ? 12000 : selectedMonth === 'Feb' ? 15000 : selectedMonth === 'Mar' ? 17000 : selectedMonth === 'Apr' ? 20000 : 24000).toLocaleString()}`
                        : (selectedMonth.startsWith('Jun') ? 3400 : selectedMonth.startsWith('Jul') ? 4100 : selectedMonth === 'Jan' ? 1200 : selectedMonth === 'Feb' ? 1500 : selectedMonth === 'Mar' ? 1800 : selectedMonth === 'Apr' ? 2200 : 2800).toLocaleString()}
                   </p>
                </div>
             </div>

             <div className="space-y-6">
                <div className="space-y-2">
                   <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">{segment === 'creator' ? 'Creator Roster Milestones' : 'Key Accounts Status & Milestones'}</p>
                   <p className="text-[11px] font-bold text-white uppercase tracking-wider leading-relaxed">
                      {segment === 'creator' ? (
                        <>
                          {selectedMonth === 'Jan' && 'Sasha Gray onboarded. Platform audit complete. First brand deal pipeline activated.'}
                          {selectedMonth === 'Feb' && 'Dr. Evelyn Vance keynote series booked. Speaking fee optimized to $28K/event.'}
                          {selectedMonth === 'Mar' && 'Marcus Brodie Tech-Line podcast hit 15K subs. First CPM-optimized ad block live.'}
                          {selectedMonth === 'Apr' && 'Luna Wild TikTok fanbase breach 20K. Direct fan monetization channel launched.'}
                          {selectedMonth === 'May' && 'Full roster active. Collective booking revenue hits $16K/mo. OSINT fandom drift nominal.'}
                          {selectedMonth.startsWith('Jun') && '🔮 PROJECTED: Sasha Gray electronic set licensing deal closes. Roster earnings +19K/mo.'}
                          {selectedMonth.startsWith('Jul') && '🔮 PROJECTED: Dr. Vance global keynote deal. Collective audience surpasses 32K total fans.'}
                        </>
                      ) : (
                        <>
                          {selectedMonth === 'Jan' && 'Vantage Real Estate onboarded. Automated valuation sweeps active.'}
                          {selectedMonth === 'Feb' && 'Crunch Fitness setup completed. First B2C member funnel deployed with 32% growth.'}
                          {selectedMonth === 'Mar' && 'Sequoia Capital B2B channel initialized. Temporary API Key rotation implemented.'}
                          {selectedMonth === 'Apr' && 'Morgan Stanley LOI delivered. Retainer arbitrage hit target margins.'}
                          {selectedMonth === 'May' && 'Blackstone Group target structural audit completed. 5,000 Monte Carlo sims active.'}
                          {selectedMonth.startsWith('Jun') && '🔮 PROJECTED CLOSE: Blackstone Group contract signing ($850K). Retainer cash flow sweeps to $95K/mo.'}
                          {selectedMonth.startsWith('Jul') && '🔮 PROJECTED SCALE: Aramco Sovereign Cloud pilot deployment ($2.5M). Agency treasury reaches major milestone.'}
                        </>
                      )}
                   </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/5">
                   <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">F.R.I.D.A.Y. Strategic Reflection</p>
                   <p className="text-[11px] text-zinc-400 leading-relaxed uppercase tracking-wider italic">
                      {segment === 'creator' ? (
                        <>
                          {selectedMonth === 'Jan' && '"Creator roster baseline established. Platform signal acquisition confirmed across Instagram, TikTok & Spotify nodes."'}
                          {selectedMonth === 'Feb' && '"Dr. Vance speaking fee arbitrage optimized. Keynote audience NPS scores trending elite tier."'}
                          {selectedMonth === 'Mar' && '"Marcus Brodie CPM trajectory exceeds benchmark. Recommend expanding brand partner outreach across 3 verticals."'}
                          {selectedMonth === 'Apr' && '"Luna Wild fan engagement density anomaly detected — direct monetization channel conversion rate 2.4x above norm."'}
                          {selectedMonth === 'May' && '"Creator collective reach milestone. Audience superfan density modeled at 18% — above monetization threshold."'}
                          {selectedMonth.startsWith('Jun') && '"Sasha Gray streaming licensing window optimal. Recommend aggressive deal push before summer festival season closes."'}
                          {selectedMonth.startsWith('Jul') && '"Full roster projected at peak monetized patron state. Zero-churn infrastructure holds. Maximum influence velocity reached."'}
                        </>
                      ) : (
                        <>
                          {selectedMonth === 'Jan' && '"Initial deployment. Hardware telemetry was operating within stable thresholds. Established baseline signals."'}
                          {selectedMonth === 'Feb' && '"Crunch Fitness launch generated massive operational momentum. B2C automated responses achieved zero latency."'}
                          {selectedMonth === 'Mar' && '"API quota bottlenecks were successfully bypassed using our advanced key rotation matrix, protecting system uptime."'}
                          {selectedMonth === 'Apr' && '"Outstanding financial health. Net intelligence profits scaled, showing a massive 4.2x efficiency return."'}
                          {selectedMonth === 'May' && '"Blackstone expected value modeled at 84% close rate. Signal Gain dial-in suggests maximum margin compression."'}
                          {selectedMonth.startsWith('Jun') && '"Projections suggest a massive B2B corporate intake cycle. Recommended actions: Expand high-performance computing nodes."'}
                          {selectedMonth.startsWith('Jul') && '"Maximum scale reached. Sovereign-tier deployments are fully prepared. Zero-failure infrastructure active."'}
                        </>
                      )}
                   </p>
                </div>
             </div>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-4 space-y-8">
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
                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center justify-between">
                   <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Institution_Linked</span>
                   <div className="flex gap-1">
                      {[1,2,3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-emerald-500" />)}
                   </div>
                </div>
                <button 
                  onClick={() => setShowTreasury(true)}
                  className="w-full py-4 bg-emerald-500 text-black font-black uppercase tracking-widest text-[9px] rounded-xl shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                >
                  <ArrowUpRight size={14} />
                  <span>Manage Treasury & Transfers</span>
                </button>
             </div>
           )}

           {/* FULL SCREEN TREASURY MODAL */}
           {showTreasury && isManager && (
             <div 
               onClick={() => setShowTreasury(false)}
               className="fixed inset-0 z-[2000] flex items-center justify-center p-12 bg-black/80 backdrop-blur-md ive-reveal"
             >
                <div 
                  onClick={(e) => e.stopPropagation()}
                  className="hud-panel max-w-4xl w-full p-12 rounded-[48px] border-emerald-500/20 bg-zinc-950 space-y-10 relative overflow-hidden flex flex-col max-h-[90vh]"
                >
                   <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-[120px] -z-10" />
                   
                                      <div className="flex justify-between items-start border-b border-white/5 pb-8 shrink-0">
                       <div className="space-y-2">
                          <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.5em]">Intuit-Class Financial Engine</h4>
                          <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter">Treasury Command</h3>
                       </div>
                       <button onClick={() => setShowTreasury(false)} className="p-3 bg-white/5 rounded-full text-zinc-500 hover:text-white transition-colors">
                          <X size={20} />
                       </button>
                    </div>

                    {/* FULL WIDTH TAB SELECTOR */}
                    <div className="flex gap-2 p-1.5 bg-white/[0.02] border border-white/5 rounded-full w-full shrink-0 justify-between">
                       {[
                         { id: 'ledger', label: 'Ledger' },
                         { id: 'invoicing', label: 'Receivables' },
                         { id: 'pnl', label: 'P&L / Tax' },
                         { id: 'recon', label: 'Reconcile' },
                         { id: 'utilization', label: 'Neural Burn' },
                         { id: 'integrations', label: 'Bank Sync' }
                       ].map(v => (
                          <button 
                            key={v.id}
                            onClick={() => setTreasuryView(v.id)}
                            className={`flex-1 text-center py-3.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${treasuryView === v.id ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-zinc-500 hover:text-white hover:bg-white/[0.02]'}`}
                          >
                            {v.label}
                          </button>
                       ))}
                    </div>

                    {treasuryView === 'ledger' && (
                      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden">

                        {/* ── LEFT: TRANSACTIONS ── */}
                        <div className="flex flex-col gap-6 overflow-y-auto pr-2 scrollbar-hide">

                          {/* KPI STRIP */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
                            {[
                              { label: 'Gross Intake (MTD)', value: '$84,250', sub: '+12% vs Last Mo.', color: 'text-white', accent: 'text-emerald-500' },
                              { label: 'Pending Payouts', value: '$12,400', sub: 'Clearing in 48h', color: 'text-white', accent: 'text-amber-500' },
                              { label: 'Available Liquid', value: '$142,500', sub: 'Ready to Transfer', color: 'text-emerald-400', accent: 'text-emerald-500' },
                            ].map((k, i) => (
                              <div key={i} className={`p-4 rounded-2xl border min-w-0 overflow-hidden ${i === 2 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-white/[0.02] border-white/5'} space-y-1.5`}>
                                <p className="text-[6.5px] font-black text-zinc-500 uppercase tracking-widest leading-tight">{k.label}</p>
                                <p className={`text-[15px] font-black italic leading-none truncate ${k.color}`}>{k.value}</p>
                                <p className={`text-[6.5px] font-black uppercase tracking-widest leading-tight ${k.accent}`}>{k.sub}</p>
                              </div>
                            ))}
                          </div>

                          {/* STRIPE INTAKES */}
                          <div className="space-y-3 shrink-0">
                            <p className="text-[9px] font-black text-white uppercase tracking-widest">Recent Stripe Intakes</p>
                            {[
                              { client: 'Crunch Fitness', amount: '+$5,000', status: 'Cleared', date: 'Today, 09:42 AM', dot: 'bg-emerald-500' },
                              { client: 'Chai Moto', amount: '+$2,500', status: 'Processing', date: 'Yesterday, 14:15 PM', dot: 'bg-amber-500' },
                              { client: 'Agency Neural Top-up', amount: '+$1,200', status: 'Cleared', date: 'May 14, 08:30 AM', dot: 'bg-emerald-500' },
                            ].map((tx, i) => (
                              <div key={i} className="flex justify-between items-center p-4 bg-white/[0.01] border border-white/5 rounded-xl">
                                <div className="flex items-center gap-3">
                                  <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${tx.dot}`} />
                                  <div>
                                    <p className="text-[9px] font-black text-white uppercase tracking-widest">{tx.client}</p>
                                    <p className="text-[7px] text-zinc-500 uppercase tracking-wider mt-0.5">{tx.date}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-[10px] font-black text-emerald-400 italic">{tx.amount}</p>
                                  <p className="text-[7px] text-zinc-500 uppercase tracking-wider mt-0.5">{tx.status}</p>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* OUTBOUND */}
                          <div className="space-y-3">
                            <p className="text-[9px] font-black text-white uppercase tracking-widest">Outbound (Settled)</p>
                            {[
                              { desc: 'Weekly Partner Draw', amount: '-$10,000', status: 'Settled', date: 'May 12, 09:00 AM' },
                              { desc: 'Gemini API Overage', amount: '-$420', status: 'Settled', date: 'May 10, 11:45 AM' },
                            ].map((tx, i) => (
                              <div key={i} className="flex justify-between items-center p-4 bg-black/30 border border-white/5 rounded-xl">
                                <div>
                                  <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">{tx.desc}</p>
                                  <p className="text-[7px] text-zinc-600 uppercase tracking-wider mt-0.5">{tx.date}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-[10px] font-black text-white italic">{tx.amount}</p>
                                  <p className="text-[7px] text-emerald-500 uppercase tracking-wider mt-0.5">{tx.status}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* ── RIGHT: AUTOMATION CONTROLS ── */}
                        <div className="flex flex-col gap-6 overflow-y-auto pr-1 scrollbar-hide">

                          {/* AUTO-SWEEP CARD */}
                          <div className="p-6 bg-emerald-500/[0.03] border border-emerald-500/20 rounded-2xl space-y-4 shrink-0">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-[9px] font-black text-white uppercase tracking-widest">Liquidity Auto-Sweeps</p>
                                <p className="text-[7px] text-zinc-500 uppercase tracking-widest mt-0.5">Automated gateway profit withdrawals</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${sweepRules.enabled ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
                                <span className={`text-[7px] font-black uppercase tracking-widest ${sweepRules.enabled ? 'text-emerald-400' : 'text-zinc-500'}`}>
                                  {sweepRules.enabled ? 'Active' : 'Paused'}
                                </span>
                              </div>
                            </div>

                            {/* LIVE DISPLAY (collapsed) */}
                            {!showSweepConfig && (
                              <div className="space-y-2">
                                {[
                                  { label: 'Frequency',    value: sweepRules.freq },
                                  { label: 'Target Account', value: sweepRules.account },
                                  { label: 'Min Retention', value: `$${parseFloat(sweepRules.minRetention || 0).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}` },
                                ].map((row, i) => (
                                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/[0.04] last:border-0">
                                    <span className="text-[8px] font-black text-zinc-500 uppercase tracking-wider">{row.label}</span>
                                    <span className="text-[8px] font-black text-white uppercase tracking-wider">{row.value}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* EDITABLE CONFIG PANEL (expanded) */}
                            {showSweepConfig && sweepDraft && (
                              <div className="space-y-3 pt-1">
                                <div className="space-y-1">
                                  <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Sweep Frequency</label>
                                  <select
                                    value={sweepDraft.freq}
                                    onChange={e => setSweepDraft(p => ({...p, freq: e.target.value}))}
                                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors"
                                  >
                                    <option>Every 6 Hours</option>
                                    <option>Every 12 Hours</option>
                                    <option>Every 24 Hours (Daily)</option>
                                    <option>Every 48 Hours</option>
                                    <option>Weekly</option>
                                  </select>
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Target Bank Account</label>
                                  <select
                                    value={sweepDraft.account}
                                    onChange={e => setSweepDraft(p => ({...p, account: e.target.value}))}
                                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors"
                                  >
                                    <option>Chase Operating (****9821)</option>
                                    <option>Chase Savings (****4402)</option>
                                    <option>Mercury Business (****3817)</option>
                                    <option>Add New Account…</option>
                                  </select>
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Minimum Retention Balance ($)</label>
                                  <input
                                    type="number"
                                    min="0"
                                    value={sweepDraft.minRetention}
                                    onChange={e => setSweepDraft(p => ({...p, minRetention: e.target.value}))}
                                    placeholder="5000"
                                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors"
                                  />
                                  <p className="text-[7px] text-zinc-600 uppercase tracking-widest">Funds above this amount will be swept</p>
                                </div>

                                <div className="flex justify-between items-center py-2">
                                  <span className="text-[8px] font-black text-zinc-500 uppercase tracking-wider">Auto-Sweep Enabled</span>
                                  <button
                                    onClick={() => setSweepDraft(p => ({...p, enabled: !p.enabled}))}
                                    className={`w-10 h-5 rounded-full transition-colors relative ${sweepDraft.enabled ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                                  >
                                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${sweepDraft.enabled ? 'left-5' : 'left-0.5'}`} />
                                  </button>
                                </div>

                                <div className="flex gap-2 pt-1">
                                  <button
                                    onClick={() => { setSweepRules(sweepDraft); setShowSweepConfig(false); }}
                                    className="flex-1 py-2.5 bg-emerald-500 text-black font-black uppercase tracking-widest text-[8px] rounded-xl hover:scale-[1.01] transition-all shadow-lg shadow-emerald-500/20"
                                  >
                                    Save Rules
                                  </button>
                                  <button
                                    onClick={() => setShowSweepConfig(false)}
                                    className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-zinc-400 font-black uppercase tracking-widest text-[8px] rounded-xl transition-all"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            )}

                            {!showSweepConfig && (
                              <button
                                onClick={() => { setSweepDraft({...sweepRules}); setShowSweepConfig(true); }}
                                className="w-full py-3 bg-emerald-500 text-black font-black uppercase tracking-widest text-[8px] rounded-xl hover:scale-[1.02] transition-all shadow-lg shadow-emerald-500/20"
                              >
                                Configure Sweep Rules
                              </button>
                            )}
                          </div>

                          {/* SCHEDULED DISBURSEMENTS */}

                          <div className="flex-1 flex flex-col gap-4 min-h-0">
                            <div className="flex justify-between items-center shrink-0">
                              <p className="text-[9px] font-black text-white uppercase tracking-widest">Scheduled Disbursements</p>
                              <span className="text-[7px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-black uppercase tracking-widest border border-emerald-500/20">
                                {scheduledDisbursements.length} Active
                              </span>
                            </div>

                            {/* SCHEDULE LIST */}
                            <div className="space-y-2 overflow-y-auto scrollbar-hide">
                              {scheduledDisbursements.map((sch) => (
                                <div key={sch.id} className="flex justify-between items-center p-4 bg-white/[0.02] border border-white/5 rounded-xl group">
                                  <div>
                                    <p className="text-[9px] font-black text-white uppercase tracking-widest">{sch.desc}</p>
                                    <p className="text-[7px] text-zinc-500 uppercase tracking-wider mt-0.5">
                                      {sch.freq} · {sch.days} · {sch.time} · Next: {sch.nextDate}
                                    </p>
                                  </div>
                                  <div className="text-right flex items-center gap-3">
                                    <span className="text-[10px] font-black text-white font-mono">{sch.amount}</span>
                                    <button
                                      onClick={() => setScheduledDisbursements(prev => prev.filter(s => s.id !== sch.id))}
                                      className="text-zinc-700 hover:text-red-400 transition-colors text-[10px] opacity-0 group-hover:opacity-100"
                                    >✕</button>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* ADD FORM TOGGLE */}
                            {!showAddTransfer ? (
                              <button
                                onClick={() => setShowAddTransfer(true)}
                                className="shrink-0 w-full py-3.5 bg-white/[0.03] hover:bg-white/[0.06] text-white border border-white/10 font-black uppercase tracking-widest text-[8px] rounded-xl hover:scale-[1.01] transition-all"
                              >
                                + Schedule New Transfer
                              </button>
                            ) : (
                              <div className="shrink-0 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
                                {/* FORM HEADER */}
                                <div className="flex justify-between items-center px-5 py-3.5 border-b border-white/5 bg-white/[0.02]">
                                  <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">New Transfer Schedule</p>
                                  <button onClick={() => { setShowAddTransfer(false); resetTf(); }} className="text-zinc-600 hover:text-white text-xs transition-colors">✕</button>
                                </div>

                                <div className="p-5 space-y-4">
                                  {/* ROW 1: Name + Amount */}
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                      <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Recipient</label>
                                      <input
                                        value={tf.name}
                                        onChange={e => setTf(p => ({...p, name: e.target.value}))}
                                        placeholder="e.g. Sarah J."
                                        className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors placeholder-zinc-600"
                                      />
                                    </div>
                                    <div className="space-y-1">
                                      <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Amount ($)</label>
                                      <input
                                        value={tf.amount}
                                        onChange={e => setTf(p => ({...p, amount: e.target.value}))}
                                        placeholder="0.00"
                                        type="number"
                                        min="0"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors placeholder-zinc-600"
                                      />
                                    </div>
                                  </div>

                                  {/* ROW 2: Frequency + Time */}
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                      <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Frequency</label>
                                      <select
                                        value={tf.freq}
                                        onChange={e => setTf(p => ({...p, freq: e.target.value, days: []}))}
                                        className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors"
                                      >
                                        <option>Daily</option>
                                        <option>Weekly</option>
                                        <option>Bi-Weekly</option>
                                        <option>Monthly</option>
                                      </select>
                                    </div>
                                    <div className="space-y-1">
                                      <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Time</label>
                                      <input
                                        type="time"
                                        value={tf.time}
                                        onChange={e => setTf(p => ({...p, time: e.target.value}))}
                                        className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors"
                                      />
                                    </div>
                                  </div>

                                  {/* DAY OF WEEK PICKER */}
                                  {(tf.freq === 'Weekly' || tf.freq === 'Bi-Weekly') && (
                                    <div className="space-y-1.5">
                                      <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Day(s) of Week</label>
                                      <div className="grid grid-cols-7 gap-1">
                                        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => (
                                          <button
                                            key={day}
                                            type="button"
                                            onClick={() => toggleDay(day)}
                                            className={`py-2 rounded-lg text-[7px] font-black uppercase transition-all ${
                                              tf.days.includes(day)
                                                ? 'bg-emerald-500 text-black'
                                                : 'bg-zinc-800 text-zinc-500 hover:text-white border border-white/5'
                                            }`}
                                          >{day}</button>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {/* DAY OF MONTH PICKER */}
                                  {tf.freq === 'Monthly' && (
                                    <div className="space-y-1.5">
                                      <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Day of Month</label>
                                      <div className="grid grid-cols-7 gap-1">
                                        {Array.from({length: 28}, (_, i) => i + 1).map(d => (
                                          <button
                                            key={d}
                                            type="button"
                                            onClick={() => setTf(p => ({...p, days: [String(d)]}))}
                                            className={`h-7 rounded-lg text-[7px] font-black transition-all ${
                                              tf.days.includes(String(d))
                                                ? 'bg-emerald-500 text-black'
                                                : 'bg-zinc-800 text-zinc-500 hover:text-white border border-white/5'
                                            }`}
                                          >{d}</button>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {/* START DATE */}
                                  <div className="space-y-1">
                                    <label className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">Start Date <span className="text-zinc-600">(optional — defaults to today)</span></label>
                                    <input
                                      type="date"
                                      value={tf.startDate}
                                      onChange={e => setTf(p => ({...p, startDate: e.target.value}))}
                                      className="w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2.5 text-[9px] text-white outline-none focus:border-emerald-500/50 transition-colors"
                                    />
                                  </div>

                                  {/* VALIDATION HINT */}
                                  {(!tf.name.trim() || !tf.amount) && (
                                    <p className="text-[7px] text-amber-500/80 uppercase tracking-widest">* Recipient and Amount are required</p>
                                  )}

                                  {/* CONFIRM / CANCEL */}
                                  <div className="flex gap-2 pt-1">
                                    <button
                                      type="button"
                                      onClick={confirmTransfer}
                                      disabled={!tf.name.trim() || !tf.amount}
                                      className="flex-1 py-3 bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-black font-black uppercase tracking-widest text-[8px] rounded-xl hover:scale-[1.01] transition-all shadow-lg shadow-emerald-500/20"
                                    >
                                      Confirm Schedule
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => { setShowAddTransfer(false); resetTf(); }}
                                      className="px-4 py-3 bg-white/5 hover:bg-white/10 text-zinc-400 font-black uppercase tracking-widest text-[8px] rounded-xl transition-all"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

{treasuryView === 'invoicing' && (
                     <div className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-hide ive-reveal">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-[32px] space-y-4">
                              <h4 className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Create New Invoice</h4>
                              <p className="text-[10px] text-zinc-400 italic">Generate a secure Stripe payment link for client retainers.</p>
                              <div className="space-y-4 pt-4">
                                 <input placeholder="Client Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-[10px] font-black text-white outline-none focus:border-emerald-500/40" />
                                 <input placeholder="Amount ($)" type="number" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-[10px] font-black text-white outline-none focus:border-emerald-500/40" />
                                 <button className="w-full py-4 bg-emerald-500 text-black font-black uppercase tracking-widest text-[9px] rounded-xl shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all">
                                    Generate Payment Link
                                 </button>
                              </div>
                           </div>
                           <div className="space-y-4">
                              <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Accounts Receivable</h4>
                              <div className="space-y-2">
                                 {[
                                   { client: 'Acme Corp', amount: '$12,500', status: 'Overdue 4 Days', color: 'text-red-500' },
                                   { client: 'Stark Industries', amount: '$45,000', status: 'Sent (Viewed)', color: 'text-amber-500' },
                                   { client: 'Wayne Ent', amount: '$8,000', status: 'Draft', color: 'text-zinc-500' }
                                 ].map((inv, i) => (
                                   <div key={i} className="flex justify-between items-center p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                                      <div>
                                         <p className="text-[10px] font-black text-white uppercase tracking-widest">{inv.client}</p>
                                         <p className={`text-[8px] uppercase tracking-widest mt-1 ${inv.color}`}>{inv.status}</p>
                                      </div>
                                      <p className="text-[11px] font-black text-white italic">{inv.amount}</p>
                                   </div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     </div>
                   )}

                   {treasuryView === 'pnl' && (
                     <div className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-hide ive-reveal">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 shrink-0 mb-8">
                           <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] space-y-4">
                              <h4 className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Gross Revenue (YTD)</h4>
                              <p className="text-3xl font-black text-white italic">$412,000</p>
                           </div>
                           <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] space-y-4">
                              <h4 className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Operating Expenses</h4>
                              <p className="text-3xl font-black text-red-500 italic">$68,400</p>
                           </div>
                           <div className="p-8 bg-amber-500/5 border border-amber-500/20 rounded-[32px] space-y-4">
                              <h4 className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Estimated Tax Holdback</h4>
                              <p className="text-3xl font-black text-amber-500 italic">$103,080</p>
                              <p className="text-[8px] text-zinc-500 uppercase tracking-widest">Assuming 30% Blended Rate</p>
                           </div>
                        </div>
                        <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Automated Expense Categorization</h4>
                        <div className="space-y-2">
                           {[
                             { cat: 'Software & API Infrastructure', amount: '$4,200', pct: '6%' },
                             { cat: 'Contractors & Payroll', amount: '$42,000', pct: '61%' },
                             { cat: 'Marketing & Acquisition', amount: '$22,200', pct: '33%' }
                           ].map((exp, i) => (
                             <div key={i} className="space-y-2">
                               <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                                  <span className="text-zinc-400">{exp.cat}</span>
                                  <span className="text-white">{exp.amount} <span className="text-zinc-600">({exp.pct})</span></span>
                               </div>
                               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                  <div className="h-full bg-red-500" style={{ width: exp.pct }} />
                               </div>
                             </div>
                           ))}
                        </div>
                     </div>
                   )}

                   {treasuryView === 'integrations' && (
                      <div className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-hide ive-reveal">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* PLAID COLUMN */}
                            <div className="p-10 border border-dashed border-white/10 rounded-[36px] bg-white/[0.01] flex flex-col justify-between items-center text-center space-y-6">
                               <div className="space-y-4">
                                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                                     <Activity size={24} className="text-zinc-500" />
                                  </div>
                                  <div className="space-y-1">
                                     <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Plaid Bank Sync</h4>
                                     <span className="text-[7px] px-2 py-0.5 rounded bg-zinc-500/10 text-zinc-500 font-black uppercase tracking-widest">
                                        Disconnected
                                     </span>
                                  </div>
                                  <p className="text-[10px] text-zinc-500 italic leading-relaxed max-w-xs">
                                     Connect external checking, savings, or corporate credit card accounts to automatically sweep expenditures.
                                  </p>
                               </div>
                               <button 
                                  onClick={() => setSystemAlert('Launching secure Plaid Link flow...')}
                                  className="w-full py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-black uppercase tracking-widest text-[9px] rounded-xl hover:scale-[1.02] transition-all"
                               >
                                  Link Bank Account
                               </button>
                            </div>

                            {/* STRIPE COLUMN */}
                            <div className="p-10 border border-emerald-500/20 rounded-[36px] bg-emerald-500/[0.02] flex flex-col justify-between items-center text-center space-y-6">
                               <div className="space-y-4">
                                  <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 relative">
                                     <DollarSign size={24} className="text-emerald-500" />
                                     <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-zinc-950 rounded-full animate-pulse" />
                                  </div>
                                  <div className="space-y-1">
                                     <h4 className="text-xs font-black text-white uppercase tracking-[0.2em]">Stripe Core Gateway</h4>
                                     <span className="text-[7px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-black uppercase tracking-widest">
                                        Connected & Operational
                                     </span>
                                  </div>
                                  <p className="text-[10px] text-zinc-400 italic leading-relaxed max-w-xs">
                                     Connected to live Stripe gateway. Direct-polling active client retainers, accrual payouts, and subscription tiers.
                                  </p>
                               </div>
                               <div className="w-full flex gap-3">
                                  <button 
                                     onClick={() => setSystemAlert('Stripe API Key configuration: Live keys active and encrypted.')}
                                     className="flex-1 py-4 bg-white text-black font-black uppercase tracking-widest text-[9px] rounded-xl hover:scale-[1.02] transition-all"
                                  >
                                     Manage Credentials
                                  </button>
                                  <button 
                                     onClick={() => setSystemAlert('Triggering instant Stripe ledger sync check... Payouts updated!')}
                                     className="px-4 py-4 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 font-black uppercase text-[9px] rounded-xl transition-all"
                                  >
                                     Sync Now
                                  </button>
                               </div>
                            </div>
                         </div>
                      </div>
                    )}

                                        {treasuryView === 'recon' && (
                      <div className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-hide ive-reveal">
                         <div className="space-y-6">
                            <div className="flex justify-between items-center">
                               <div>
                                  <h4 className="text-[10px] font-black text-white uppercase tracking-widest">QuickBooks Automated Ledger Reconciliation</h4>
                                  <p className="text-[9px] text-zinc-500 italic">Review transactions pulled via Plaid and verify standard B2B tax categories.</p>
                               </div>
                               <button 
                                  onClick={() => setSystemAlert('General Ledger audited! 100% compliant with standard accrual principles.')}
                                  className="px-6 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all"
                               >
                                  Audit General Ledger
                               </button>
                            </div>

                            <div className="space-y-4">
                               {[
                                 { desc: 'Stripe Payout - Retainer (Crunch Fitness)', type: 'Income', category: 'Accrual Revenue (Sub-B2C)', amount: '+$5,000.00', status: 'Pending Verification' },
                                 { desc: 'Google Cloud Platform (Gemini Pro Compute)', type: 'Expense', category: 'Cost of Goods Sold (AP)', amount: '-$420.00', status: 'Unmatched' },
                                 { desc: 'Stripe Payout - Retainer (Vantage Real Estate)', type: 'Income', category: 'Accrual Revenue (Sub-B2C)', amount: '+$3,500.00', status: 'Pending Verification' },
                                 { desc: 'Contractor Payroll (Neural Forge Lead Engineer)', type: 'Expense', category: 'W2/1099 Labor Hours', amount: '-$4,500.00', status: 'Unmatched' }
                               ].map((tx, i) => (
                                 <div key={i} className="flex justify-between items-center p-6 bg-white/[0.01] border border-white/5 rounded-2xl">
                                    <div className="space-y-2">
                                       <div className="flex items-center gap-3">
                                          <span className="text-[10px] font-black text-white uppercase tracking-widest">{tx.desc}</span>
                                          <span className={`px-2 py-0.5 rounded text-[7px] font-black uppercase ${tx.type === 'Income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                             {tx.type}
                                          </span>
                                       </div>
                                       <div className="flex gap-4 text-[8px] font-bold text-zinc-500 uppercase tracking-widest">
                                          <span>Suggested: <strong className="text-zinc-300">{tx.category}</strong></span>
                                          <span>•</span>
                                          <span className="text-amber-500">{tx.status}</span>
                                       </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                       <span className="text-xs font-mono font-black text-white">{tx.amount}</span>
                                       <button 
                                          onClick={(e) => {
                                             e.currentTarget.innerText = 'MATCHED ✓';
                                             e.currentTarget.className = 'px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-black uppercase tracking-widest rounded-xl';
                                          }}
                                          className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-[8px] font-black uppercase tracking-widest rounded-xl transition-all"
                                       >
                                          Match Transaction
                                       </button>
                                    </div>
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>
                    )}

                    {treasuryView === 'utilization' && (
                      <div className="flex-1 overflow-y-auto pr-4 space-y-8 scrollbar-hide ive-reveal">
                         <div className="space-y-6">
                            <div>
                               <h4 className="text-[10px] font-black text-white uppercase tracking-widest">B2B Contract Burn Rate & Compute Margins</h4>
                               <p className="text-[9px] text-zinc-500 italic">Compare client credit utilization against monthly retainer revenue to secure profit margins.</p>
                            </div>

                            <div className="space-y-4">
                               {[
                                 { client: 'Crunch Fitness', retainer: '$5,000/mo', spent: 4800, limit: 5000, margin: '94%', cost: '$312.00', health: 'Healthy' },
                                 { client: 'Vantage Real Estate', retainer: '$3,500/mo', spent: 3900, limit: 3000, margin: '130%', cost: '$285.00', health: 'Critical Overage' },
                                 { client: 'Blackstone Group (Mock Proj)', retainer: '$15,000/mo', spent: 0, limit: 15000, margin: '0%', cost: '$0.00', health: 'Awaiting Setup' }
                               ].map((client, i) => (
                                 <div key={i} className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl space-y-4">
                                    <div className="flex justify-between items-center">
                                       <div>
                                          <p className="text-[10px] font-black text-white uppercase tracking-widest">{client.client}</p>
                                          <p className="text-[8px] text-zinc-500 uppercase tracking-widest mt-1">Retainer Tier: <strong className="text-zinc-300">{client.retainer}</strong></p>
                                       </div>
                                       <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${client.health === 'Healthy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : client.health === 'Critical Overage' ? 'bg-red-500/10 text-red-500 border border-red-500/20 animate-pulse' : 'bg-zinc-500/10 text-zinc-500 border border-zinc-500/20'}`}>
                                          {client.health}
                                       </span>
                                    </div>

                                    <div className="space-y-2">
                                       <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-zinc-500">
                                          <span>Neural Credit Consumption</span>
                                          <span>{client.spent.toLocaleString()} / {client.limit.toLocaleString()} ({client.margin})</span>
                                       </div>
                                       <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                          <div className={`h-full ${client.spent > client.limit ? 'bg-red-500' : 'bg-amber-500'}`} style={{ width: `${Math.min((client.spent/client.limit)*100, 100)}%` }} />
                                       </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-2 text-[9px] font-black uppercase tracking-widest border-t border-white/5">
                                       <div className="flex gap-6 text-zinc-500">
                                          <span>Internal Raw Compute Cost: <strong className="text-zinc-300">{client.cost}</strong></span>
                                          <span>Gross Margin: <strong className="text-emerald-400">{client.spent > 0 ? (client.client === 'Crunch Fitness' ? '93.7%' : '91.8%') : '100%'}</strong></span>
                                       </div>
                                       {client.spent > client.limit && (
                                          <button 
                                             onClick={(e) => {
                                                setSystemAlert('Dynamic billing link issued via Stripe to Vantage Real Estate to scale active limits!');
                                                e.currentTarget.innerText = 'LINK SENT ✓';
                                                e.currentTarget.className = 'px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[8px] font-black uppercase tracking-widest rounded-xl';
                                             }}
                                             className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-[8px] font-black uppercase tracking-widest rounded-xl transition-all"
                                          >
                                             Auto-Scale Billing
                                          </button>
                                       )}
                                    </div>
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>
                    )}

                </div>
             </div>
           )}

           {/* STRATEGIC OVERLAY (MANAGER ONLY) */}
           {isManager ? (
             <div className="hud-panel p-10 bg-amber-500/5 border border-amber-500/20 rounded-[48px] space-y-8">
                <div className="flex items-center gap-4 border-b border-amber-500/10 pb-6">
                  <Shield size={20} className="text-amber-500" />
                  <h3 className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Neural Arbitrage</h3>
                </div>
                <div className="space-y-6">
                   <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Internal Gemini Cost</span>
                      <span className="text-sm font-black text-white italic">$2,142.00</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Client Credit Revenue</span>
                      <span className="text-sm font-black text-emerald-500 italic">$8,450.00</span>
                   </div>
                   <div className="pt-6 border-t border-amber-500/10">
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Net Intelligence Profit</span>
                         <span className="text-xl font-black text-white italic">+$6,308.00</span>
                      </div>
                   </div>
                </div>
                <button className="w-full py-4 bg-white text-black font-black uppercase tracking-[0.3em] text-[9px] rounded-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                   <ArrowUpRight size={14} />
                   <span>Optimize Neural Spend</span>
                </button>
             </div>
           ) : (
             <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[48px] space-y-8">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <Cpu size={20} className="text-zinc-500" />
                  <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em]">System Alpha</h3>
                </div>
                <div className="space-y-8">
                   {[
                     { label: 'Uptime', val: '99.98%' },
                     { label: 'Latency', val: '0.12ms' },
                     { label: 'Discovery Load', val: '42%' }
                   ].map((s, i) => (
                     <div key={i} className="flex justify-between items-center">
                        <span className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">{s.label}</span>
                        <span className="text-sm font-black text-white italic">{s.val}</span>
                     </div>
                   ))}
                </div>
             </div>
           )}

            <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[48px] space-y-8">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Friday Execution Engine</h4>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                   <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest">Active</span>
                </div>
              </div>
              <div className="space-y-4">
                 {[
                   { action: 'Budget Drift: +14% to Google Search', reason: 'High Intent Spike' },
                   { action: 'Ad Copy Update: Meta_Set_04', reason: 'Fatigue Detected' },
                   { action: 'LinkedIn Pulse: Scale Outreach', reason: 'Sentiment 0.9+' }
                 ].map((log, i) => (
                   <div key={i} className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-1">
                      <p className="text-[9px] font-black text-white uppercase tracking-tight">{log.action}</p>
                      <p className="text-[7px] font-bold text-zinc-400 uppercase tracking-widest">{log.reason}</p>
                   </div>
                 ))}
              </div>
            </div>

            <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[48px] space-y-6">
              <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Strategic Briefing</h4>
              <p className="text-[11px] font-bold text-zinc-400 leading-relaxed uppercase tracking-widest italic">
                "Agency trajectory remains positive. Neutral efficiency up 14% this month. Recommendation: Scale Google Ads budget to capture Q3 demand spikes."
              </p>
            </div>
        </div>
      </div>
    </div>
  );
}
