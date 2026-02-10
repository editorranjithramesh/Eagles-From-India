
import React, { useState } from 'react';
import { ServiceProvider, Coupon } from '../types';

interface Props {
  providers: ServiceProvider[];
  coupons: Coupon[];
  onUpdateProviders: (providers: ServiceProvider[]) => void;
  onAddCoupon: (c: Coupon) => void;
  onLogout: () => void;
}

// --- Admin Icons ---
const IconUsers = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
  </svg>
);
const IconCoupon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
  </svg>
);

// Added missing IconAdmin component to fix line 110 error
const IconAdmin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
  </svg>
);

// Added missing IconPhone component to fix line 119 error
const IconPhone = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
  </svg>
);

const AdminPanel: React.FC<Props> = ({ providers, coupons, onUpdateProviders, onAddCoupon, onLogout }) => {
  const [tab, setTab] = useState<'providers' | 'coupons'>('providers');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState(0);
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState(0);

  const toggleApproval = (id: string) => {
    const updated = providers.map(p => p.id === id ? { ...p, isApproved: !p.isApproved } : p);
    onUpdateProviders(updated);
  };

  const savePrice = (id: string) => {
    const updated = providers.map(p => p.id === id ? { ...p, pricing: { ...p.pricing, baseRate: newPrice } } : p);
    onUpdateProviders(updated);
    setEditingId(null);
  };

  const handleCreateCoupon = () => {
    if (!newCode) return;
    onAddCoupon({ code: newCode.toUpperCase(), discountPercentage: newDiscount });
    setNewCode('');
    setNewDiscount(0);
  };

  return (
    <div className="max-w-7xl mx-auto py-24 px-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-10">
        <div>
          <div className="flex items-center gap-4 mb-4">
             <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/20">
                <svg className="w-7 h-7 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L9 9H2L7 14L5 21L12 17L19 21L17 14L22 9H15L12 2Z"/></svg>
             </div>
             <h2 className="text-6xl font-black uppercase italic tracking-tighter gradient-text">Command: Ranjith</h2>
          </div>
          <div className="flex gap-4 mt-10">
            <button 
              onClick={() => setTab('providers')} 
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-xs font-black transition-all uppercase tracking-widest italic ${tab === 'providers' ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' : 'glass text-neutral-500 hover:text-white'}`}
            >
              <IconUsers />
              Eagle Units
            </button>
            <button 
              onClick={() => setTab('coupons')} 
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-xs font-black transition-all uppercase tracking-widest italic ${tab === 'coupons' ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' : 'glass text-neutral-500 hover:text-white'}`}
            >
              <IconCoupon />
              Directives
            </button>
          </div>
        </div>
        <button onClick={onLogout} className="text-neutral-500 hover:text-red-500 uppercase font-black text-xs tracking-[0.4em] border border-white/5 px-8 py-4 rounded-2xl hover:bg-red-500/10 transition-all italic">Terminate Session</button>
      </div>

      {tab === 'providers' && (
        <div className="grid grid-cols-1 gap-8">
          {providers.map(p => (
            <div key={p.id} className="glass p-10 rounded-[3rem] border border-white/10 flex flex-col lg:flex-row justify-between items-center gap-12 group transition-all hover:border-white/20">
              <div className="flex-1 w-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-4 h-4 rounded-full ${p.isApproved ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]'} animate-pulse`}></div>
                  <h4 className="text-4xl font-black italic">{p.name}</h4>
                  <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] bg-red-600/10 px-4 py-1 rounded-full border border-red-500/20">{p.category}</span>
                </div>
                <div className="flex flex-wrap gap-6 text-neutral-500 font-bold text-xs uppercase tracking-widest mb-6">
                  <p className="flex items-center gap-2"><span className="text-neutral-700">@</span> {p.email}</p>
                  <p className="flex items-center gap-2"><span className="text-neutral-700">#</span> {p.whatsapp}</p>
                  <p className="flex items-center gap-2"><span className="text-neutral-700">^</span> {p.yearsExperience} yrs exp</p>
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl font-medium">{p.details}</p>
              </div>

              <div className="flex flex-col md:flex-row lg:flex-col items-center lg:items-end gap-10 w-full lg:w-auto">
                {editingId === p.id ? (
                  <div className="flex gap-2">
                    <input type="number" className="bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-sm w-40 font-bold outline-none focus:border-red-500" value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} />
                    <button onClick={() => savePrice(p.id)} className="bg-green-600 text-white px-6 py-4 rounded-xl text-xs font-black uppercase tracking-widest">Update</button>
                    <button onClick={() => setEditingId(null)} className="glass text-white px-4 py-4 rounded-xl text-xs font-black uppercase">X</button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center lg:items-end gap-2">
                    <p className="text-neutral-600 font-black uppercase text-[10px] tracking-widest">Valuation</p>
                    <div className="flex items-center gap-6">
                      <p className="text-6xl font-black italic tracking-tighter">₹{p.pricing.baseRate.toLocaleString()}</p>
                      <button onClick={() => { setEditingId(p.id); setNewPrice(p.pricing.baseRate); }} className="p-3 glass rounded-xl text-neutral-500 hover:text-white transition-all"><IconAdmin className="w-5 h-5"/></button>
                    </div>
                  </div>
                )}
                
                <div className="flex gap-4 w-full">
                  <button onClick={() => toggleApproval(p.id)} className={`flex-1 px-8 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all italic border ${p.isApproved ? 'bg-red-500/10 text-red-500 border-red-500/30' : 'bg-white text-black border-white hover:bg-neutral-200'}`}>
                    {p.isApproved ? 'Suspend Unit' : 'Authorize Deployment'}
                  </button>
                  <a href={`https://wa.me/${p.whatsapp}`} target="_blank" className="flex items-center justify-center p-5 glass rounded-2xl text-green-500 hover:bg-green-500/10 transition-all border border-green-500/20"><IconPhone /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'coupons' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="glass glass-gold p-12 rounded-[3.5rem] border-2 border-amber-400/20 sticky top-32">
              <h4 className="text-3xl font-black mb-10 italic uppercase tracking-tighter">Issue Directive</h4>
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-widest ml-1">Directive Code</label>
                  <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-white font-bold placeholder:text-neutral-800 outline-none focus:border-amber-400" value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="e.g. SQUAD25" />
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-widest ml-1">Reduction Percentage</label>
                  <input type="number" className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-white font-bold outline-none focus:border-amber-400" value={newDiscount} onChange={(e) => setNewDiscount(Number(e.target.value))} />
                </div>
                <button onClick={handleCreateCoupon} className="w-full bg-amber-400 text-black font-black py-6 rounded-[1.5rem] shadow-2xl shadow-amber-400/20 uppercase tracking-widest italic text-lg transform active:scale-95">Broadcast Directive</button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {coupons.map(c => (
              <div key={c.code} className="glass p-12 rounded-[3rem] border border-white/10 relative overflow-hidden group hover:border-amber-400/30 transition-all">
                 <div className="absolute top-0 right-0 p-8 bg-amber-400/10 text-amber-400 font-black text-4xl italic tracking-tighter">-{c.discountPercentage}%</div>
                 <p className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Active Directive</p>
                 <h4 className="text-5xl font-black text-white italic tracking-tighter leading-none">{c.code}</h4>
                 <div className="mt-8 flex gap-4">
                    <span className="w-3 h-3 bg-amber-400 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-neutral-600 font-black uppercase tracking-widest">Status: Operational</span>
                 </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
