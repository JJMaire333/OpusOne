import React, { useState } from 'react';
import { 
  Users, TrendingUp, DollarSign, Activity, ShieldCheck, 
  ChevronRight, ExternalLink, MessageSquare, BarChart3, 
  Zap, Briefcase, Star, LayoutGrid, List, Search, Globe,
  ArrowUpRight, Heart, AlertCircle, FileText, Mail, Link2, UserPlus, X,
  Lock, Unlock, Settings, Terminal, Copy, RotateCcw, Trash2, Check, Loader2
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const getSignalIcon = (iconName) => {
  switch (iconName) {
    case 'linkedin':
    case 'link':
      return <Link2 size={14} />;
    case 'instagram':
    case 'activity':
      return <Activity size={14} />;
    case 'meta':
    case 'shield':
      return <ShieldCheck size={14} />;
    case 'google':
    case 'globe':
      return <Globe size={14} />;
    case 'search':
      return <Search size={14} />;
    default:
      return <Link2 size={14} />;
  }
};

export default function ClientsView({ 
  sessionUser,
  setSystemAlert = () => {}, 
  clients = [],
  clientsLoading = false,
  setClients,
  addLog, 
  setClientMode, 
  setActiveClient, 
  setActiveTab 
}) {
  const [selectedClientId, setSelectedClientId] = useState(() => clients[0]?.id || '');
  const [viewMode, setViewMode] = useState('grid');
  const [isAutonomous, setIsAutonomous] = useState(true);
  const [activeSignals, setActiveSignals] = useState(['linkedin', 'google']);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState('all');
  
  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    tier: 'Elite',
    retainer: '',
    contactName: '',
    contactEmail: '',
    fridayTask: '',
    targetType: 'business'
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [clientToDelete, setClientToDelete] = useState(null);

  // --- EMPLOYEE ACCESS AND AUDIT TRAIL STATES ---
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = localStorage.getItem('opus_client_employees');
      return saved ? JSON.parse(saved) : {
        '1': [
          { id: 'emp_1', name: 'Sarah Jenkins', role: 'Campaign Architect', pin: '482910', status: 'Active', permissions: ['dossiers', 'campaigns'], logs: [
            { id: 'l1', time: '2026-05-18 00:41 AM', action: 'Modified Creative Campaign Blueprint', ip: '192.168.1.105' },
            { id: 'l2', time: '2026-05-16 02:30 PM', action: 'Linked Instagram Signal Bridge', ip: '192.168.1.105' },
            { id: 'l3', time: '2026-05-15 09:12 AM', action: 'Authenticated Client Portal', ip: '192.168.1.92' }
          ]},
          { id: 'emp_2', name: 'David Miller', role: 'Data Analyst', pin: '192837', status: 'Active', permissions: ['dossiers'], logs: [
            { id: 'l4', time: '2026-05-17 11:22 AM', action: 'Exported OSINT Competitive Briefing', ip: '172.56.21.4' },
            { id: 'l5', time: '2026-05-14 04:15 PM', action: 'Authenticated Client Portal', ip: '172.56.21.4' }
          ]}
        ],
        '2': [
          { id: 'emp_3', name: 'Rebecca Vance', role: 'Studio Director', pin: '582910', status: 'Active', permissions: ['dossiers', 'campaigns', 'billing'], logs: [
            { id: 'l6', time: '2026-05-18 00:30 AM', action: 'Initiated Treasury Credit Refuel', ip: '68.42.190.11' },
            { id: 'l7', time: '2026-05-15 10:00 AM', action: 'Authenticated Client Portal', ip: '68.42.190.11' }
          ]}
        ]
      };
    } catch {
      return {};
    }
  });

  const [showAddEmpForm, setShowAddEmpForm] = useState(false);
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpRole, setNewEmpRole] = useState('Campaign Architect');
  const [newEmpPermissions, setNewEmpPermissions] = useState(['dossiers', 'campaigns']);
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);

  const selectedClient = clients.find(c => c.id === selectedClientId) || clients[0];

  const handleAddClientSubmit = async (e) => {
    e.preventDefault();
    if (!sessionUser) {
      setSystemAlert("Must be authenticated to deploy a client node.");
      return;
    }
    
    setIsSaving(true);
    const initials = newClient.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    
    const nodeMeta = {
      logo: initials || 'CL',
      tier: newClient.tier,
      targetType: newClient.targetType || 'business',
      ltv: '$0',
      retainer: newClient.retainer.startsWith('$') ? `${newClient.retainer}/mo` : `$${newClient.retainer}/mo`,
      health: 100,
      status: 'Active',
      sentiment: 'Very Positive',
      fridayTask: newClient.fridayTask || 'Initializing neural channels...',
      lastReport: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      roi: '1.0x',
      contact: {
        primary: newClient.contactName,
        title: 'Principal Liaison',
        email: newClient.contactEmail,
        phone: '+1 (555) 012-0000',
        alt: 'None',
        social: 'LinkedIn: /in/'
      },
      specialOccasions: [
        { date: 'June 01', label: 'Onboarding Anniversary' }
      ],
      socialSignals: [
        { id: 'linkedin', label: 'LinkedIn', status: 'Synced', icon: 'linkedin' },
        { id: 'instagram', label: 'Instagram', status: 'Synced', icon: 'instagram' },
        { id: 'meta', label: 'Meta Business', status: 'Link Required', icon: 'meta' },
        { id: 'google', label: 'Google Ads', status: 'Synced', icon: 'google' }
      ]
    };
    
    const dbPayload = {
      owner_id: sessionUser.id,
      name: newClient.name,
      metadata: nodeMeta
    };

    try {
      console.log("Attempting insert with payload:", dbPayload, "Session User:", sessionUser);
      const { data, error } = await supabase.from('clients').insert(dbPayload).select().single();
      if (error) throw error;
      
      const hydratedNode = { id: data.id, name: data.name, ...data.metadata };
      const updated = [...clients, hydratedNode];
      setClients(updated);
      setSelectedClientId(hydratedNode.id);
      addLog(`[PORTAL]: Successfully deployed new client portfolio node: ${hydratedNode.name} to Database.`);
      setIsAddModalOpen(false);
      
      // Reset form
      setNewClient({
        name: '',
        tier: 'Elite',
        retainer: '',
        contactName: '',
        contactEmail: '',
        fridayTask: '',
        targetType: 'business'
      });
    } catch (err) {
      setSystemAlert(`Database sync failed: ${err.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditClientSubmit = async (e) => {
    e.preventDefault();
    if (!editingClient?.name) return;
    
    if (!sessionUser) {
      setSystemAlert("Must be authenticated.");
      return;
    }
    
    setIsSaving(true);
    try {
      const nodeMeta = {
        archetype: editingClient.sector ? `Sector: ${editingClient.sector}` : "Unclassified",
        signalStrength: editingClient.signalStrength || (Math.floor(Math.random() * 20) + 80),
        encryptionState: editingClient.encryptionState || "AES-256",
        quantumAlignment: editingClient.quantumAlignment || "Stable",
        retainer: editingClient.retainer?.toString().startsWith('$') ? editingClient.retainer : `$${editingClient.retainer}/mo`,
        health: editingClient.health || 100,
        status: editingClient.status || 'Active',
        sentiment: editingClient.sentiment || 'Very Positive',
        fridayTask: editingClient.fridayTask || 'Optimizing channels...',
        lastReport: editingClient.lastReport || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        roi: editingClient.roi || '1.0x',
        ltv: editingClient.ltv || '$0.00',
        contact: {
          primary: editingClient.contactName || editingClient.contact?.primary,
          title: 'Principal Liaison',
          email: editingClient.contactEmail || editingClient.contact?.email,
          phone: '+1 (555) 012-0000',
          alt: 'None',
          social: 'LinkedIn: /in/'
        },
        specialOccasions: editingClient.specialOccasions || [{ date: 'June 01', label: 'Onboarding Anniversary' }],
        socialSignals: editingClient.socialSignals || [
          { id: 'linkedin', label: 'LinkedIn', status: 'Synced', icon: 'linkedin' },
          { id: 'instagram', label: 'Instagram', status: 'Synced', icon: 'instagram' },
          { id: 'meta', label: 'Meta Business', status: 'Link Required', icon: 'meta' },
          { id: 'google', label: 'Google Ads', status: 'Synced', icon: 'google' }
        ]
      };
      
      const dbPayload = {
        name: editingClient.name,
        metadata: nodeMeta
      };
      
      const { data, error } = await supabase.from('clients').update(dbPayload).eq('id', editingClient.id).select().single();
      if (error) throw error;
      
      const hydratedNode = { id: data.id, name: data.name, ...data.metadata };
      setClients(prev => prev.map(c => c.id === hydratedNode.id ? hydratedNode : c));
      addLog(`[PORTAL]: Successfully updated client node: ${hydratedNode.name}.`);
      setIsEditModalOpen(false);
      setSystemAlert(`Client Node "${hydratedNode.name}" Updated`);
    } catch (err) {
      setSystemAlert(`Update failed: ${err.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDeleteClient = async () => {
    if (!clientToDelete) return;
    const { id, name } = clientToDelete;
    
    setIsDeleting(true);
    try {
      const { error } = await supabase.from('clients').delete().eq('id', id);
      if (error) throw error;
      
      const updatedClients = clients.filter(c => c.id !== id);
      setClients(updatedClients);
      if (selectedClientId === id) {
        setSelectedClientId(updatedClients[0]?.id || '');
      }
      addLog(`[SYSTEM]: Client node "${name}" has been permanently deleted from the grid.`);
      setSystemAlert(`Client Node "${name}" Deleted`);
    } catch (err) {
      setSystemAlert(`Delete failed: ${err.message}`);
    } finally {
      setIsDeleting(false);
      setClientToDelete(null);
    }
  };

  const handleDeleteClient = (id, name) => {
    setClientToDelete({ id, name });
  };

  // Filter clients based on selectedSegment and search query
  const filteredClients = clients.filter(client => {
    const matchesSegment = selectedSegment === 'all'
      || (selectedSegment === 'business' && (client.targetType || 'business') === 'business')
      || (selectedSegment === 'creator' && client.targetType === 'creator');
    
    if (!matchesSegment) return false;

    return (
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.tier.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Dynamic header stats based on active segment filter
  const segmentClients = clients.filter(client => 
    selectedSegment === 'all'
    || (selectedSegment === 'business' && (client.targetType || 'business') === 'business')
    || (selectedSegment === 'creator' && client.targetType === 'creator')
  );

  const totalRevenue = segmentClients.reduce((acc, c) => {
    const val = parseFloat((c.retainer || '').replace(/[^0-9.]/g, '')) || 0;
    return acc + val;
  }, 0);
  
  const avgHealth = segmentClients.length 
    ? Math.round(segmentClients.reduce((acc, c) => acc + (c.health || 0), 0) / segmentClients.length) 
    : 0;

  return (
    <div className="space-y-12 ive-reveal">
      {/* HEADER: PORTFOLIO HUB */}
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div className="space-y-6">
          <h2 className="text-8xl font-black typography-sculpted text-white uppercase italic tracking-tighter leading-none">Clients.</h2>
          <div className="flex items-center gap-6 text-[10px] mono text-zinc-500 font-bold uppercase tracking-[0.5em]">
            <span>Active Segment: {segmentClients.length} Nodes</span>
            <div className="w-1 h-1 rounded-full bg-zinc-800" />
            <span>MRR Revenue: ${totalRevenue.toLocaleString()}/mo</span>
            <div className="w-1 h-1 rounded-full bg-zinc-800" />
            <span>Avg. Health: {avgHealth}%</span>
          </div>

          {/* Segment Selector Tab Bar */}
          <div className="flex gap-2 p-1.5 bg-zinc-950 border border-white/5 rounded-2xl w-fit">
            {[
              { id: 'all', label: 'All Accounts', icon: '🌐' },
              { id: 'business', label: 'Corporate Clients', icon: '🏢' },
              { id: 'creator', label: 'Influencers & Creators', icon: '👑' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedSegment(tab.id)}
                className={`px-5 py-2.5 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer ${
                  selectedSegment === tab.id
                    ? 'bg-amber-500 text-black font-extrabold shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-6 py-3 bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 shadow-lg cursor-pointer"
          >
            <UserPlus size={14} />
            <span>Add Client Node</span>
          </button>
          
          <div className="flex gap-4 p-1 bg-white/[0.03] border border-white/5 rounded-2xl">
             <button 
               onClick={() => setViewMode('grid')}
               className={`p-3 rounded-xl transition-all cursor-pointer ${viewMode === 'grid' ? 'bg-white text-black shadow-xl' : 'text-zinc-600 hover:text-zinc-400'}`}
             >
               <LayoutGrid size={16} />
             </button>
             <button 
               onClick={() => setViewMode('list')}
               className={`p-3 rounded-xl transition-all cursor-pointer ${viewMode === 'list' ? 'bg-white text-black shadow-xl' : 'text-zinc-600 hover:text-zinc-400'}`}
             >
               <List size={16} />
             </button>
          </div>
        </div>
      </div>

      {clientsLoading ? (
        /* PREMIUM FUTURISTIC SKELETON LOADER GRID */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-pulse">
          {/* LEFT: SKELETON CLIENT MATRIX */}
          <div className="col-span-7 space-y-8">
            <div className="w-full bg-white/[0.02] border border-white/5 rounded-[32px] py-6 pl-16 pr-8 h-20" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="hud-panel p-8 rounded-[40px] bg-white/[0.02] border border-white/5 space-y-8 relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10" />
                    <div className="space-y-2 text-right w-16">
                      <div className="h-2 bg-zinc-800 rounded w-full" />
                      <div className="h-3 bg-zinc-800 rounded w-10 ml-auto" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-6 bg-zinc-850 rounded w-3/4" />
                    <div className="h-3 bg-zinc-800 rounded w-1/2" />
                  </div>
                  <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                    <div className="space-y-1.5 w-16">
                      <div className="h-2 bg-zinc-800 rounded w-2/3" />
                      <div className="h-3 bg-zinc-850 rounded w-full" />
                    </div>
                    <div className="space-y-1.5 w-12 text-right">
                      <div className="h-2 bg-zinc-800 rounded w-2/3 ml-auto" />
                      <div className="h-3 bg-zinc-850 rounded w-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* RIGHT: SKELETON DETAILS */}
          <div className="col-span-5 space-y-8">
            <div className="hud-panel p-10 bg-white/[0.02] border border-white/5 rounded-[48px] space-y-10">
              <div className="flex justify-between items-center border-b border-white/5 pb-8">
                <div className="flex items-center gap-4 w-1/2">
                  <div className="w-12 h-12 rounded-full bg-white/5" />
                  <div className="space-y-2 flex-1">
                    <div className="h-2.5 bg-zinc-800 rounded w-full" />
                    <div className="h-3 bg-zinc-850 rounded w-2/3" />
                  </div>
                </div>
                <div className="flex gap-3 w-1/3">
                  <div className="h-8 bg-zinc-800 rounded-full flex-1" />
                  <div className="h-8 bg-zinc-800 rounded-full flex-1" />
                </div>
              </div>
              <div className="space-y-8">
                <div className="p-8 bg-white/[0.01] border border-white/5 rounded-[32px] space-y-4">
                  <div className="h-2 bg-zinc-800 rounded w-1/4" />
                  <div className="h-6 bg-zinc-850 rounded w-full" />
                  <div className="h-6 bg-zinc-850 rounded w-5/6" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2"><div className="h-2 bg-zinc-800 rounded w-1/2" /><div className="h-4 bg-zinc-850 rounded w-2/3" /></div>
                  <div className="space-y-2 text-right"><div className="h-2 bg-zinc-800 rounded w-1/2 ml-auto" /><div className="h-4 bg-zinc-850 rounded w-2/3 ml-auto" /></div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="hud-panel p-10 bg-white/[0.02] border border-white/5 rounded-[40px] h-32" />
              <div className="hud-panel p-10 bg-white/[0.02] border border-white/5 rounded-[40px] h-32" />
            </div>
          </div>
        </div>
      ) : clients.length === 0 ? (
        /* PREMIUM EMPTY STATE FOR ZERO-PARTITIONED CLIET TIERS */
        <div className="hud-panel min-h-[550px] flex flex-col items-center justify-center space-y-8 bg-white/[0.02] border-dashed border-white/10 rounded-[48px] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.02)_0%,transparent_60%)] pointer-events-none" />
          <Users size={64} strokeWidth={1} className="text-zinc-700 animate-pulse relative z-10" />
          <div className="text-center space-y-2 relative z-10 max-w-md">
            <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">No Client Nodes Active</h3>
            <p className="text-[10px] mono text-zinc-500 uppercase tracking-[0.4em] leading-relaxed">
              Deploy your first strategic client node to initialize portfolio tracking, neural telemetry, and autonomous signal bridges.
            </p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-8 py-4.5 bg-white text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-3xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 shadow-2xl relative z-10"
          >
            <UserPlus size={14} />
            <span>Deploy First Client Node</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: CLIENT MATRIX */}
          <div className="col-span-7 space-y-8">
             <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-700" size={16} />
                <input 
                  placeholder="SEARCH PORTFOLIO..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-[32px] py-6 pl-16 pr-8 text-[11px] font-black uppercase tracking-[0.3em] text-white outline-none focus:border-amber-500/30 transition-all"
                />
             </div>

             <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
                {filteredClients.map((client) => {
                  const isCreator = client.targetType === 'creator';
                  return (
                    <div 
                      key={client.id}
                      onClick={() => setSelectedClientId(client.id)}
                      className={`hud-panel p-8 rounded-[40px] cursor-pointer transition-all duration-700 relative overflow-hidden group ${
                        selectedClient?.id === client.id 
                          ? 'bg-white/[0.05] border-amber-500/30 shadow-[0_0_50px_rgba(251,191,36,0.02)]' 
                          : 'hover:border-white/10'
                      }`}
                    >
                      {/* Custom decorative background glow for creators */}
                      {isCreator && (
                        <div className="absolute -top-12 -right-12 w-24 h-24 bg-amber-500/5 blur-xl rounded-full pointer-events-none group-hover:bg-amber-500/10 transition-all duration-750" />
                      )}
                      
                      <div className="flex justify-between items-start mb-8 relative z-10">
                        {isCreator ? (
                          <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center text-xl font-black italic shadow-[0_0_15px_rgba(245,158,11,0.15)] transition-all ${
                            selectedClient?.id === client.id 
                              ? 'bg-amber-500/15 border-amber-500 text-amber-400' 
                              : 'bg-white/5 border-white/20 text-zinc-400 group-hover:border-amber-500/50'
                          }`}>
                            {client.logo}
                          </div>
                        ) : (
                          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-xl font-black italic transition-colors ${
                            selectedClient?.id === client.id 
                              ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                              : 'bg-white/5 border-white/10 text-zinc-400'
                          }`}>
                            {client.logo}
                          </div>
                        )}
                        
                        <div className="text-right">
                          <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Status</div>
                          <div className={`text-[10px] font-black uppercase tracking-widest ${client.status === 'At Risk' ? 'text-red-500' : 'text-emerald-500'}`}>
                            {client.status}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-1 relative z-10">
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-black text-white uppercase tracking-tight italic">{client.name}</h3>
                          <span className="text-[7px] font-bold px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-500 uppercase">
                            {isCreator ? "👑 Creator" : "🏢 Corp"}
                          </span>
                        </div>
                        <p className="text-[10px] font-bold text-zinc-700 uppercase tracking-widest">{client.tier} Account</p>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center relative z-10">
                        <div>
                          <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Retainer</div>
                          <div className="text-sm font-black text-white italic">{client.retainer}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Health</div>
                          <div className={`text-sm font-black italic ${client.health < 90 ? 'text-amber-500' : 'text-emerald-400'}`}>
                            {client.health}%
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
             </div>
          </div>

          {/* RIGHT: ACCOUNT INTELLIGENCE & SCALE MATRIX */}
          <div className="col-span-5 space-y-8">
             {selectedClient ? (
               <>
                 {/* RETENTION PULSE PANEL */}
                 <div className="hud-panel p-10 bg-black/40 border-amber-500/10 rounded-[48px] space-y-10 ive-reveal ive-stagger-1 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-amber-500">
                      <Heart size={180} strokeWidth={1} />
                    </div>

                    <div className="flex justify-between items-center border-b border-white/5 pb-8 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                          <Activity size={24} className="text-amber-500" />
                        </div>
                        <div>
                          <h3 className="text-xs font-black uppercase tracking-[0.5em] text-zinc-500">Neural Retention</h3>
                          <p className="text-[10px] font-bold text-white uppercase tracking-widest">{selectedClient.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => {
                            setEditingClient({
                              ...selectedClient,
                              contactName: selectedClient.contact?.primary || '',
                              contactEmail: selectedClient.contact?.email || ''
                            });
                            setIsEditModalOpen(true);
                          }}
                          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[8px] font-black text-white uppercase tracking-widest transition-all"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteClient(selectedClient.id, selectedClient.name)}
                          className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-full text-[8px] font-black text-red-500 uppercase tracking-widest transition-all"
                        >
                          Delete
                        </button>
                        <div className="px-5 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Active Service</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-8 relative z-10">
                      <div className="p-8 bg-white/[0.03] border border-white/5 rounded-[32px] space-y-6">
                         <div className="flex justify-between items-center">
                            <div className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Current F.R.I.D.A.Y. Action</div>
                            <Zap size={14} className="text-amber-500" />
                         </div>
                         <p className="text-2xl font-black text-white italic tracking-tighter leading-tight">
                            {selectedClient.fridayTask}
                         </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Sentiment Analysis</div>
                            <div className="text-sm font-bold text-white uppercase tracking-widest">{selectedClient.sentiment}</div>
                         </div>
                         <div className="space-y-2 text-right">
                            <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Last Performance Report</div>
                            <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{selectedClient.lastReport}</div>
                         </div>
                      </div>
                    </div>
                 </div>

                 {/* FINANCIAL PERFORMANCE MATRIX */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ive-reveal ive-stagger-2">
                    <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6">
                      <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                        <DollarSign size={18} className="text-emerald-500" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Lifetime Value</h3>
                      </div>
                      <div className="text-3xl font-black text-white italic tracking-tighter">{selectedClient.ltv}</div>
                    </div>

                    <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-6">
                      <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                        <TrendingUp size={18} className="text-amber-500" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Actual ROI</h3>
                      </div>
                      <div className="text-3xl font-black italic tracking-tighter text-amber-500">{selectedClient.roi}</div>
                    </div>
                 </div>

                 {/* LIAISON INTELLIGENCE & OCCASIONS */}
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 ive-reveal ive-stagger-3">
                    <div className="col-span-7 hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8">
                       <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                         <Users size={18} className="text-cyan-500" />
                         <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Contact Matrix</h3>
                       </div>
                       <div className="space-y-6">
                          <div className="flex justify-between items-start">
                             <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Primary Contact</div>
                                <div className="text-sm font-black text-white uppercase italic">{selectedClient.contact?.primary}</div>
                                <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">{selectedClient.contact?.title}</div>
                             </div>
                             <div className="flex gap-2">
                                <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-zinc-500 hover:text-white"><Mail size={14} /></button>
                                <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-zinc-500 hover:text-white"><MessageSquare size={14} /></button>
                                <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors text-zinc-500 hover:text-white"><Link2 size={14} /></button>
                             </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-white/5">
                             <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Direct Line</div>
                                <div className="text-[10px] font-bold text-white tracking-widest">{selectedClient.contact?.phone}</div>
                             </div>
                             <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Secondary/Alt</div>
                                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{selectedClient.contact?.alt}</div>
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="col-span-5 hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8">
                       <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                         <Star size={18} className="text-amber-500" />
                         <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Milestones</h3>
                       </div>
                       <div className="space-y-4">
                          {(selectedClient.specialOccasions || []).map((occ, i) => (
                             <div key={i} className="flex justify-between items-center p-4 bg-white/[0.02] rounded-2xl border border-white/5">
                                <div className="text-[9px] font-black text-white uppercase tracking-widest">{occ.label}</div>
                                <div className="text-[9px] font-black italic text-amber-500">{occ.date}</div>
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 {/* SIGNAL BRIDGE: AUTHORIZATION MATRIX */}
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 ive-reveal ive-stagger-3">
                    <div className="col-span-12 hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8">
                       <div className="flex justify-between items-center border-b border-white/5 pb-6">
                          <div className="flex items-center gap-4">
                             <Zap size={18} className="text-amber-500" />
                             <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Signal Bridge</h3>
                          </div>
                          <div className="flex items-center gap-6">
                             <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Autonomous Takeover</span>
                             <button 
                                onClick={() => {
                                  setIsAutonomous(!isAutonomous);
                                  addLog(`[SYS]: Autonomous Takeover ${!isAutonomous ? 'ENABLED' : 'DISABLED'} for ${selectedClient.name}`);
                                }}
                                className={`w-10 h-5 rounded-full relative transition-all ${isAutonomous ? 'bg-emerald-500/20' : 'bg-zinc-800'}`}
                             >
                                <div className={`absolute top-1 w-3 h-3 rounded-full shadow-[0_0_8px_#10b981] transition-all ${isAutonomous ? 'left-6 bg-emerald-500' : 'left-1 bg-zinc-600'}`} />
                             </button>
                          </div>
                       </div>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {(selectedClient.socialSignals || []).map((sig) => (
                             <div key={sig.id} className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-4 group hover:border-white/10 transition-all">
                                <div className="flex justify-between items-center">
                                   <div className="p-3 bg-white/5 rounded-xl text-zinc-500 group-hover:text-white transition-colors">
                                      {getSignalIcon(sig.icon)}
                                   </div>
                                   <div 
                                     className="text-[8px] font-black uppercase tracking-widest" 
                                     style={{ color: sig.status === 'Synced' ? 'var(--client-primary)' : 'var(--client-accent)' }}
                                   >
                                      {sig.status}
                                   </div>
                                </div>
                                <div>
                                   <div className="text-[10px] font-black text-white uppercase tracking-widest">{sig.label}</div>
                                   <div className="text-[8px] text-zinc-600 uppercase tracking-widest mt-1">
                                      {sig.status === 'Synced' ? 'Secure Handshake Active' : 'Auth Required'}
                                   </div>
                                </div>
                                <button 
                                  onClick={() => {
                                    if (activeSignals.includes(sig.id)) {
                                      setActiveSignals(activeSignals.filter(id => id !== sig.id));
                                      addLog(`[SIG]: Decoupled ${sig.label} from neural pulse.`);
                                    } else {
                                      setActiveSignals([...activeSignals, sig.id]);
                                      addLog(`[SIG]: ${sig.label} handshake established.`);
                                    }
                                  }}
                                  className={`w-full py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all ${activeSignals.includes(sig.id) ? 'bg-zinc-800 text-zinc-500' : 'bg-white text-black'}`}
                                >
                                   {activeSignals.includes(sig.id) ? 'Signal Active' : 'Connect Signal'}
                                </button>
                             </div>
                          ))}
                           <div className="p-6 bg-white/[0.01] border border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-3 text-zinc-800 hover:text-zinc-500 cursor-pointer transition-colors">
                              <UserPlus size={18} />
                              <span className="text-[8px] font-black uppercase tracking-widest">Add Channel</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* EMPLOYEE ACCESS & NETWORK AUDIT SYSTEM */}
                  <div className="hud-panel p-10 bg-black/40 border-white/5 rounded-[40px] space-y-8 ive-reveal">
                     <div className="flex justify-between items-center border-b border-white/5 pb-6">
                        <div className="flex items-center gap-4">
                           <ShieldCheck size={18} className="text-amber-500" />
                           <div>
                              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Employee Access Matrix</h3>
                              <p className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest mt-0.5">Configure access segments, credentials, and network logs</p>
                           </div>
                        </div>
                        <button
                          onClick={() => setShowAddEmpForm(!showAddEmpForm)}
                          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[8px] font-black uppercase tracking-widest text-white transition-all flex items-center gap-1.5"
                        >
                          <UserPlus size={10} />
                          <span>{showAddEmpForm ? 'Close Portal' : 'Add Employee'}</span>
                        </button>
                     </div>

                     {/* ADD EMPLOYEE INLINE FORM */}
                     {showAddEmpForm && (
                       <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-6 ive-reveal">
                         <div className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Register New Client Employee Node</div>
                         
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                             <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Employee Full Name</label>
                             <input
                               type="text"
                               placeholder="Sarah Jenkins"
                               value={newEmpName}
                               onChange={(e) => setNewEmpName(e.target.value)}
                               className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-xl text-[10px] font-bold text-white placeholder-zinc-700 focus:border-amber-500/50 outline-none"
                             />
                           </div>

                           <div className="space-y-2">
                             <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Designated Access Role</label>
                             <select
                               value={newEmpRole}
                               onChange={(e) => setNewEmpRole(e.target.value)}
                               className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-xl text-[10px] font-black uppercase text-white focus:border-amber-500/50 outline-none cursor-pointer"
                             >
                               <option value="Campaign Architect" className="bg-zinc-950 text-white font-bold">Campaign Architect</option>
                               <option value="Data Analyst" className="bg-zinc-950 text-white font-bold">Data Analyst</option>
                               <option value="Billing Coordinator" className="bg-zinc-950 text-white font-bold">Billing Coordinator</option>
                               <option value="Sovereign Executive" className="bg-zinc-950 text-white font-bold">Sovereign Executive</option>
                             </select>
                           </div>
                         </div>

                         {/* PERMISSIONS SWITCHES */}
                         <div className="space-y-3 pt-2">
                           <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest block">Configure System Access Segments</label>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             {[
                               { id: 'dossiers', label: 'View OSINT Dossiers' },
                               { id: 'campaigns', label: 'Access Campaign Console' },
                               { id: 'budgets', label: 'Modify Campaign Budgets' },
                               { id: 'billing', label: 'Access Treasury Ledger' }
                             ].map(perm => {
                               const active = newEmpPermissions.includes(perm.id);
                               return (
                                 <button
                                   key={perm.id}
                                   onClick={() => {
                                     if (active) {
                                       setNewEmpPermissions(newEmpPermissions.filter(id => id !== perm.id));
                                     } else {
                                       setNewEmpPermissions([...newEmpPermissions, perm.id]);
                                     }
                                   }}
                                   className={`py-3 px-4 rounded-xl border text-[8px] font-black uppercase tracking-wider transition-all flex items-center justify-between ${active ? 'bg-white/[0.02] border-white/20 text-white' : 'bg-white/5 border-white/10 text-zinc-500 hover:bg-white/10'}`}
                                 >
                                   <span>{perm.label}</span>
                                   <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${active ? 'bg-amber-500 border-amber-500 text-black' : 'border-white/10'}`}>
                                     {active && <Check size={8} strokeWidth={4} />}
                                   </div>
                                 </button>
                               );
                             })}
                           </div>
                         </div>

                         <div className="flex gap-4 pt-2">
                           <button
                             onClick={() => {
                               if (!newEmpName.trim()) {
                                 setSystemAlert("CRITICAL WARNING: Please input employee name to create credential portal.");
                                 return;
                               }

                               // Generate a 6-digit access code
                               const generatedPin = Math.floor(100000 + Math.random() * 900000).toString();

                               const newEmployee = {
                                 id: 'emp_' + Date.now(),
                                 name: newEmpName,
                                 role: newEmpRole,
                                 pin: generatedPin,
                                 status: 'Active',
                                 permissions: newEmpPermissions,
                                 logs: [
                                   {
                                     id: 'l_' + Date.now(),
                                     time: new Date().toLocaleString(),
                                     action: 'Account Created & Sovereign Credentials Dispatched',
                                     ip: '127.0.0.1 (Local Interface)'
                                   }
                                 ]
                               };

                               const clientEmps = employees[selectedClient?.id] || [];
                               const updatedEmps = {
                                 ...employees,
                                 [selectedClient?.id]: [...clientEmps, newEmployee]
                               };

                               setEmployees(updatedEmps);
                               localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                               
                               addLog?.(`[PORTAL]: Created access profile for ${newEmpName} with role: ${newEmpRole}`);
                               
                               // Reset Form
                               setNewEmpName('');
                               setNewEmpRole('Campaign Architect');
                               setNewEmpPermissions(['dossiers', 'campaigns']);
                               setShowAddEmpForm(false);
                             }}
                             className="px-6 py-3.5 bg-white text-black text-[9px] font-black uppercase tracking-wider rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                           >
                             Provision System Credentials
                           </button>
                           <button
                             onClick={() => setShowAddEmpForm(false)}
                             className="px-6 py-3.5 bg-white/5 border border-white/10 text-white text-[9px] font-black uppercase tracking-wider rounded-xl hover:bg-white/10 transition-all"
                           >
                             Cancel
                           </button>
                         </div>
                       </div>
                     )}

                     {/* ACTIVE EMPLOYEE REGISTRY GRID */}
                     <div className="space-y-4">
                       <div className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Active Credentials Registry</div>
                       
{((employees[selectedClient?.id] || []).length === 0) ? (
                         <div className="text-center py-8 bg-white/[0.01] border border-dashed border-white/5 rounded-3xl text-[9px] font-black text-zinc-600 uppercase tracking-widest">
                           No auxiliary employee accounts active for this client
                         </div>
                       ) : (
                          <div className="space-y-3.5">
                            {(employees[selectedClient?.id] || []).map(emp => (
                              <div key={emp.id} className="bg-white/[0.01] border border-white/5 rounded-2xl transition-all hover:border-white/10 overflow-hidden">
                                <div className="p-4 flex justify-between items-center cursor-pointer select-none" onClick={() => setEditingEmployeeId(editingEmployeeId === emp.id ? null : emp.id)}>
                                  <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black italic text-zinc-400 text-sm uppercase">
                                      {emp.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                                    </div>
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black text-white uppercase tracking-wider">{emp.name}</span>
                                        <span className="text-[6px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400 font-bold uppercase">{emp.role}</span>
                                        <ChevronRight size={10} className={`text-zinc-500 transition-all duration-300 ${editingEmployeeId === emp.id ? 'rotate-90 text-amber-500' : ''}`} />
                                      </div>
                                      
                                      {/* Access permissions badges */}
                                      <div className="flex flex-wrap gap-1.5">
                                        {emp.permissions.includes('dossiers') && (
                                          <span className="text-[6px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/10 px-1.5 py-0.5 rounded uppercase">Dossiers</span>
                                        )}
                                        {emp.permissions.includes('campaigns') && (
                                          <span className="text-[6px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/10 px-1.5 py-0.5 rounded uppercase">Console</span>
                                        )}
                                        {emp.permissions.includes('budgets') && (
                                          <span className="text-[6px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/10 px-1.5 py-0.5 rounded uppercase">Budgets</span>
                                        )}
                                        {emp.permissions.includes('billing') && (
                                          <span className="text-[6px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 px-1.5 py-0.5 rounded uppercase">Ledger</span>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-6" onClick={(e) => e.stopPropagation()}>
                                    {/* 6-DIGIT PASSCODE CONTAINER */}
                                    <div className="text-right space-y-0.5">
                                      <span className="text-[7px] font-black text-zinc-600 uppercase tracking-widest block">Access Passcode</span>
                                      <span className="text-[10px] font-mono font-black text-amber-500 bg-black/40 border border-white/5 px-2.5 py-1 rounded-lg select-all cursor-pointer">
                                        {emp.pin}
                                      </span>
                                    </div>

                                    {/* STATUS SWITCH */}
                                    <button
                                      onClick={() => {
                                        const updatedList = (employees[selectedClient?.id] || []).map(e => {
                                          if (e.id === emp.id) {
                                            const nextStatus = e.status === 'Active' ? 'Locked' : 'Active';
                                            addLog?.(`[PORTAL]: ${emp.name} access privilege status updated to ${nextStatus}`);
                                            return { ...e, status: nextStatus };
                                          }
                                          return e;
                                        });
                                        const updatedEmps = {
                                          ...employees,
                                          [selectedClient?.id]: updatedList
                                        };
                                        setEmployees(updatedEmps);
                                        localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                                      }}
                                      className={`px-3 py-1.5 rounded-full border text-[7px] font-black uppercase tracking-widest transition-all ${emp.status === 'Active' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}
                                    >
                                      {emp.status}
                                    </button>

                                    {/* REVOKE BUTTON */}
                                    <button
                                      onClick={() => {
                                        const updatedList = (employees[selectedClient?.id] || []).filter(e => e.id !== emp.id);
                                        const updatedEmps = {
                                          ...employees,
                                          [selectedClient?.id]: updatedList
                                        };
                                        setEmployees(updatedEmps);
                                        localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                                        addLog?.(`[PORTAL]: Revoked all access permissions for ${emp.name}`);
                                      }}
                                      className="p-2 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  </div>
                                </div>

                                {/* INLINE EDIT PANEL */}
                                {editingEmployeeId === emp.id && (
                                  <div className="px-6 pb-6 pt-2 border-t border-white/5 bg-white/[0.005] space-y-4" onClick={(e) => e.stopPropagation()}>
                                    <div className="flex items-center justify-between">
                                      <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest">Edit Access Profile Settings</span>
                                      <span className="text-[6.5px] font-mono text-zinc-600 uppercase">Interactive Node Override</span>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div className="space-y-1.5">
                                        <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-widest block">Override Title Role</label>
                                        <select
                                          value={emp.role}
                                          onChange={(e) => {
                                            const updatedList = (employees[selectedClient?.id] || []).map(eNode => {
                                              if (eNode.id === emp.id) {
                                                return { ...eNode, role: e.target.value };
                                              }
                                              return eNode;
                                            });
                                            const updatedEmps = {
                                              ...employees,
                                              [selectedClient?.id]: updatedList
                                            };
                                            setEmployees(updatedEmps);
                                            localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                                            addLog?.(`[PORTAL]: ${emp.name} role updated to ${e.target.value}`);
                                          }}
                                          className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-lg text-[8.5px] font-black uppercase text-white focus:border-amber-500/50 outline-none cursor-pointer"
                                        >
                                          <option value="Campaign Architect" className="bg-zinc-950 text-white font-bold">Campaign Architect</option>
                                          <option value="Data Analyst" className="bg-zinc-950 text-white font-bold">Data Analyst</option>
                                          <option value="Billing Coordinator" className="bg-zinc-950 text-white font-bold">Billing Coordinator</option>
                                          <option value="Sovereign Executive" className="bg-zinc-950 text-white font-bold">Sovereign Executive</option>
                                        </select>
                                      </div>

                                      <div className="space-y-1.5">
                                        <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-widest block">Active PIN Sync Code</label>
                                        <input
                                          type="text"
                                          value={emp.pin}
                                          onChange={(e) => {
                                            const cleaned = e.target.value.replace(/\D/g, '').slice(0, 6);
                                            const updatedList = (employees[selectedClient?.id] || []).map(eNode => {
                                              if (eNode.id === emp.id) {
                                                return { ...eNode, pin: cleaned };
                                              }
                                              return eNode;
                                            });
                                            const updatedEmps = {
                                              ...employees,
                                              [selectedClient?.id]: updatedList
                                            };
                                            setEmployees(updatedEmps);
                                            localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                                          }}
                                          className="w-full px-3 py-2 bg-black/60 border border-white/10 rounded-lg text-[8.5px] font-mono text-amber-500 focus:border-amber-500/50 outline-none"
                                        />
                                      </div>
                                    </div>

                                    <div className="space-y-2">
                                      <label className="text-[7.5px] font-black text-zinc-500 uppercase tracking-widest block">Permissions Matrix Override</label>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {[
                                          { id: 'dossiers', label: 'View OSINT Dossiers' },
                                          { id: 'campaigns', label: 'Access Campaign Console' },
                                          { id: 'budgets', label: 'Modify Campaign Budgets' },
                                          { id: 'billing', label: 'Access Treasury Ledger' }
                                        ].map(perm => {
                                          const active = emp.permissions.includes(perm.id);
                                          return (
                                            <button
                                              key={perm.id}
                                              onClick={() => {
                                                const nextPerms = active
                                                  ? emp.permissions.filter(id => id !== perm.id)
                                                  : [...emp.permissions, perm.id];
                                                
                                                const updatedList = (employees[selectedClient?.id] || []).map(eNode => {
                                                  if (eNode.id === emp.id) {
                                                    return { ...eNode, permissions: nextPerms };
                                                  }
                                                  return eNode;
                                                });
                                                const updatedEmps = {
                                                  ...employees,
                                                  [selectedClient?.id]: updatedList
                                                };
                                                setEmployees(updatedEmps);
                                                localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                                                addLog?.(`[PORTAL]: Adjusted segment permissions for ${emp.name}`);
                                              }}
                                              className={`py-2 px-3 rounded-lg border text-[7.5px] font-black uppercase tracking-wider transition-all flex items-center justify-between ${active ? 'bg-white/[0.02] border-white/20 text-white' : 'bg-white/5 border-white/10 text-zinc-500 hover:bg-white/10'}`}
                                            >
                                              <span>{perm.label}</span>
                                              <div className={`w-3 h-3 rounded border flex items-center justify-center transition-all ${active ? 'bg-amber-500 border-amber-500 text-black' : 'border-white/10'}`}>
                                                {active && <Check size={6} strokeWidth={4} />}
                                              </div>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                       )}
                     </div>

                     {/* NETWORK USAGE AUDIT TRAIL LEDGER */}
                     <div className="space-y-4 pt-6 border-t border-white/5">
                       <div className="flex justify-between items-center">
                         <div className="flex items-center gap-2">
                           <Terminal size={12} className="text-amber-500" />
                           <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Network Access Audit Trail</span>
                         </div>
                         
                         {/* SIMULATE EVENT LOGGER BUTTON */}
                         <button
                           onClick={() => {
                             const clientEmps = employees[selectedClient?.id] || [];
                             if (clientEmps.length === 0) {
                               setSystemAlert("CRITICAL WARNING: Please create at least one employee node to simulate network telemetry.");
                               return;
                             }

                             // Pick random employee
                             const randEmpIndex = Math.floor(Math.random() * clientEmps.length);
                             const emp = clientEmps[randEmpIndex];

                             // Pick random action
                             const actions = [
                               'Authenticated Client Portal Session',
                               'Modified Creative Campaign Blueprint',
                               'Exported OSINT Competitive Briefing',
                               'Updated Account Profile Identifiers',
                               'Viewed Sovereign Treasury Ledger',
                               'Triggered Signal Bridge Handshake'
                             ];
                             const randAction = actions[Math.floor(Math.random() * actions.length)];

                             // Pick random IP
                             const ips = [
                               '192.168.1.105 (Phoenix, AZ)',
                               '172.56.21.4 (Dallas, TX)',
                               '68.42.190.11 (Miami, FL)',
                               '98.114.22.98 (New York, NY)',
                               '108.52.201.3 (San Jose, CA)'
                             ];
                             const randIp = ips[Math.floor(Math.random() * ips.length)];

                             const newLog = {
                               id: 'l_' + Date.now(),
                               time: new Date().toLocaleString(),
                               action: randAction,
                               ip: randIp
                             };

                             const updatedEmps = {
                               ...employees,
                               [selectedClient?.id]: clientEmps.map((e, index) => {
                                 if (index === randEmpIndex) {
                                   return { ...e, logs: [newLog, ...(e.logs || [])].slice(0, 10) }; // limit to last 10 logs
                                 }
                                 return e;
                               })
                             };

                             setEmployees(updatedEmps);
                             localStorage.setItem('opus_client_employees', JSON.stringify(updatedEmps));
                             addLog?.(`[TELEMETRY]: Intercepted ${emp.name} activity: ${randAction}`);
                           }}
                           className="px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg text-[7px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all"
                         >
                           Simulate Access Event
                         </button>
                       </div>

                       <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                         {(() => {
                           // Collect all logs for this client's employees
                           const clientEmps = employees[selectedClient?.id] || [];
                           const allLogs = [];
                           clientEmps.forEach(e => {
                             (e.logs || []).forEach(l => {
                               allLogs.push({
                                 ...l,
                                 empName: e.name,
                                 empRole: e.role
                               });
                             });
                           });

                           // Sort logs by time (newest first)
                           allLogs.sort((a, b) => new Date(b.time) - new Date(a.time));

                           if (allLogs.length === 0) {
                             return (
                               <div className="text-center py-6 text-[8px] font-black text-zinc-700 uppercase tracking-widest">
                                 No network activities recorded
                               </div>
                             );
                           }

                           return allLogs.map(log => (
                             <div key={log.id} className="p-3 bg-black/60 border border-white/5 rounded-xl font-mono text-[8px] text-zinc-300 flex justify-between items-start hover:border-white/10 transition-all">
                               <div className="space-y-1">
                                 <div className="flex items-center gap-2">
                                   <span className="text-emerald-400 font-black uppercase">[{log.empName}]</span>
                                   <span className="text-zinc-500 font-semibold">{log.time}</span>
                                 </div>
                                 <div className="text-white font-bold">{log.action}</div>
                               </div>
                               <div className="text-right space-y-0.5 text-zinc-500">
                                 <span className="block font-semibold">IP Origin</span>
                                 <span className="block font-black text-[7px] text-zinc-400 uppercase tracking-wider">{log.ip}</span>
                               </div>
                             </div>
                           ));
                         })()}
                       </div>
                     </div>
                  </div>

                  <div className="flex gap-6 ive-reveal">
                    <button 
                      onClick={() => {
                        setActiveClient(selectedClient);
                        setClientMode(true);
                        setActiveTab('dossier');
                        addLog(`[PORTAL]: Launching branded interface for ${selectedClient.name}...`);
                      }}
                      className="flex-1 py-6 bg-white text-black font-black uppercase tracking-[0.4em] text-[11px] rounded-3xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4"
                    >
                      <ArrowUpRight size={18} />
                      <span>Launch Branded Portal</span>
                    </button>
                    <button className="p-6 bg-white/5 border border-white/10 rounded-3xl text-zinc-500 hover:text-white transition-all">
                      <FileText size={20} />
                    </button>
                 </div>
               </>
             ) : (
               <div className="hud-panel h-full flex flex-col items-center justify-center space-y-8 bg-white/[0.02] border-dashed border-white/10 rounded-[48px]">
                  <Users size={48} strokeWidth={1} className="text-zinc-800 animate-pulse" />
                  <p className="text-[10px] mono text-zinc-600 uppercase tracking-[0.8em]">Select Portfolio Node for Deep-Dive</p>
               </div>
             )}
          </div>
        </div>
      )}

      {/* PREMIUM ADD CLIENT MODAL FORM */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[6000] flex items-center justify-center p-8 ive-reveal">
          <div className="max-w-lg w-full p-12 rounded-[48px] border border-white/10 bg-zinc-950/95 space-y-8 relative shadow-2xl">
            <button 
              onClick={() => { if (!isSaving) setIsAddModalOpen(false); }}
              disabled={isSaving}
              className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <X size={18} />
            </button>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tight">Deploy Strategic Node</h3>
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Configure dynamic agency portfolio client</p>
            </div>
            
            <form onSubmit={handleAddClientSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Client Name</label>
                  <input 
                    required
                    placeholder="e.g. THUNDER ENERGY"
                    value={newClient.name}
                    onChange={e => setNewClient({...newClient, name: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Classification</label>
                    <select 
                      value={newClient.targetType}
                      onChange={e => setNewClient({...newClient, targetType: e.target.value})}
                      className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all cursor-pointer"
                    >
                      <option value="business">🏢 Corporate Entity</option>
                      <option value="creator">👑 Influencer / Creator</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Tier</label>
                    <select 
                      value={newClient.tier}
                      onChange={e => setNewClient({...newClient, tier: e.target.value})}
                      className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all cursor-pointer"
                    >
                      <option value="Elite">Elite</option>
                      <option value="Pro">Pro</option>
                      <option value="Basic">Basic</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Retainer (/mo)</label>
                  <input 
                    required
                    placeholder="e.g. $8,500"
                    value={newClient.retainer}
                    onChange={e => setNewClient({...newClient, retainer: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Contact Name</label>
                    <input 
                      required
                      placeholder="e.g. Marcus V."
                      value={newClient.contactName}
                      onChange={e => setNewClient({...newClient, contactName: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Contact Email</label>
                    <input 
                      required
                      type="email"
                      placeholder="e.g. marcus@thunder.com"
                      value={newClient.contactEmail}
                      onChange={e => setNewClient({...newClient, contactEmail: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Current Action Focus</label>
                  <input 
                    required
                    placeholder="e.g. Optimizing Q3 Retargeting Clusters..."
                    value={newClient.fridayTask}
                    onChange={e => setNewClient({...newClient, fridayTask: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                disabled={isSaving}
                className="w-full py-5 bg-amber-500 text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="animate-spin text-black" size={14} />
                    <span>DEPLOYING NODE TO SECURE CLOUD...</span>
                  </>
                ) : (
                  <span>Deploy Client Node</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PREMIUM EDIT CLIENT MODAL FORM */}
      {isEditModalOpen && editingClient && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[6000] flex items-center justify-center p-8 ive-reveal">
          <div className="max-w-lg w-full p-12 rounded-[48px] border border-white/10 bg-zinc-950/95 space-y-8 relative shadow-2xl">
            <button 
              onClick={() => { if (!isSaving) setIsEditModalOpen(false); }}
              disabled={isSaving}
              className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <X size={18} />
            </button>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tight">Modify Strategic Node</h3>
              <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Update dynamic agency portfolio client</p>
            </div>
            
            <form onSubmit={handleEditClientSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Client Name</label>
                  <input 
                    required
                    placeholder="e.g. THUNDER ENERGY"
                    value={editingClient.name}
                    onChange={e => setEditingClient({...editingClient, name: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Classification</label>
                    <select 
                      value={editingClient.targetType || 'business'}
                      onChange={e => setEditingClient({...editingClient, targetType: e.target.value})}
                      className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all cursor-pointer"
                    >
                      <option value="business">🏢 Corporate Entity</option>
                      <option value="creator">👑 Influencer / Creator</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Tier</label>
                    <select 
                      value={editingClient.tier || 'Elite'}
                      onChange={e => setEditingClient({...editingClient, tier: e.target.value})}
                      className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all cursor-pointer"
                    >
                      <option value="Elite">Elite</option>
                      <option value="Pro">Pro</option>
                      <option value="Basic">Basic</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Retainer (/mo)</label>
                  <input 
                    required
                    placeholder="e.g. $8,500"
                    value={editingClient.retainer || ''}
                    onChange={e => setEditingClient({...editingClient, retainer: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Contact Name</label>
                    <input 
                      required
                      placeholder="e.g. Marcus V."
                      value={editingClient.contactName || ''}
                      onChange={e => setEditingClient({...editingClient, contactName: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Contact Email</label>
                    <input 
                      required
                      type="email"
                      placeholder="e.g. marcus@thunder.com"
                      value={editingClient.contactEmail || ''}
                      onChange={e => setEditingClient({...editingClient, contactEmail: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Current Action Focus</label>
                  <input 
                    required
                    placeholder="e.g. Optimizing Q3 Retargeting Clusters..."
                    value={editingClient.fridayTask || ''}
                    onChange={e => setEditingClient({...editingClient, fridayTask: e.target.value})}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-amber-500/40 transition-all"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                disabled={isSaving}
                className="w-full py-5 bg-amber-500 text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="animate-spin text-black" size={14} />
                    <span>SYNCHRONIZING CONFIGURATION...</span>
                  </>
                ) : (
                  <span>SAVE NODE CONFIGURATION</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* PREMIUM DELETE CONFIRMATION MODAL */}
      {clientToDelete && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[7000] flex items-center justify-center p-8 ive-reveal">
          <div className="max-w-md w-full p-10 rounded-[40px] border border-red-500/20 bg-zinc-950/95 space-y-8 relative shadow-[0_0_80px_rgba(239,68,68,0.15)] text-center">
            <div className="w-20 h-20 bg-red-500/10 rounded-full mx-auto flex items-center justify-center">
              <AlertCircle size={32} className="text-red-500" />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Destructive Action</h3>
              <p className="text-[10px] font-bold text-zinc-400 leading-relaxed uppercase tracking-widest">
                Are you absolutely sure you want to permanently delete <br/><span className="text-white">"{clientToDelete.name}"</span>?
              </p>
              <p className="text-[9px] font-black text-red-500 uppercase tracking-widest pt-2">This action cannot be undone.</p>
            </div>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setClientToDelete(null)}
                disabled={isDeleting}
                className="flex-1 py-4 bg-white/5 text-white font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDeleteClient}
                disabled={isDeleting}
                className="flex-1 py-4 bg-red-500 text-black font-black uppercase tracking-widest text-[10px] rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="animate-spin text-black" size={14} />
                    <span>PURGING NODE FROM MATRIX...</span>
                  </>
                ) : (
                  <span>Confirm Delete</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
