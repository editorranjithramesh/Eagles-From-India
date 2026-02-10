
import React, { useState } from 'react';
import { ServiceProvider, ServiceCategory, UserRole } from '../types';

interface Props {
  providers: ServiceProvider[];
  onBack: () => void;
  role: UserRole;
}

const TalentPool: React.FC<Props> = ({ providers, onBack, role }) => {
  const [filter, setFilter] = useState<ServiceCategory | 'All'>('All');

  const filtered = filter === 'All' ? providers : providers.filter(p => p.category === filter);

  const handleHire = (whatsapp: string) => {
    if (!whatsapp) return;
    const cleanNum = whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanNum}?text=Hi, I found your profile on Eagles From India and I'm interested in hiring your services!`, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6 animate-fadeIn">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-4xl font-black gradient-text italic tracking-tighter uppercase">EAGLE TALENT POOL</h2>
          <p className="text-neutral-500 text-sm mt-2 font-medium">
            {role === 'client' ? 'Verified service providers ready to scale your channel.' : 'Viewing talent network as a Service Provider.'}
          </p>
        </div>
        <button onClick={onBack} className="text-neutral-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest border border-white/10 px-4 py-2 rounded-full">
          ← BACK TO MISSION CONTROL
        </button>
      </div>

      <div className="flex gap-4 mb-10 overflow-x-auto pb-2 no-scrollbar">
        {['All', 'Camera', 'Editor', 'SEO'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat as any)}
            className={`px-8 py-3 rounded-full text-[10px] font-black transition-all border shrink-0 ${filter === cat ? 'bg-red-600 border-red-600 text-white' : 'bg-neutral-900 border-neutral-800 text-neutral-500 hover:border-neutral-700'}`}
          >
            {cat.toUpperCase()} DEPT
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(provider => (
          <div key={provider.id} className="glass p-6 rounded-3xl border border-white/5 hover:border-red-500/30 transition-all group flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-red-500/10 text-red-500 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-red-500/20">
                {provider.category}
              </div>
              <div className="text-right">
                <p className="text-[10px] text-neutral-500 uppercase font-bold">Base Rate</p>
                <p className="text-lg font-black text-white">
                  {provider.category === 'Camera' ? provider.pricing.cameraPerHour : 
                   provider.category === 'SEO' ? provider.pricing.seoPerContent : 
                   provider.pricing.editRates?.shortest || 'Custom Quote'}
                </p>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">{provider.name}</h3>
            <p className="text-neutral-400 text-xs mb-6 flex-grow leading-relaxed">{provider.details}</p>
            
            {provider.category === 'Editor' && provider.pricing.editRates && (
              <div className="space-y-1 mb-6 p-4 bg-black/40 rounded-2xl border border-white/5">
                <p className="text-[8px] uppercase font-bold text-neutral-500 mb-2 tracking-widest">Rate Card (INR)</p>
                <div className="flex justify-between text-[11px] text-neutral-400 border-b border-white/5 py-1"><span>1-3 mins</span><span className="text-white font-bold">{provider.pricing.editRates['1-3m']}</span></div>
                <div className="flex justify-between text-[11px] text-neutral-400 border-b border-white/5 py-1"><span>5-10 mins</span><span className="text-white font-bold">{provider.pricing.editRates['5-10m']}</span></div>
                <div className="flex justify-between text-[11px] text-neutral-400 border-b border-white/5 py-1"><span>10-30 mins</span><span className="text-white font-bold">{provider.pricing.editRates['10-30m']}</span></div>
                <div className="flex justify-between text-[11px] text-neutral-400 py-1"><span>30-60 mins</span><span className="text-white font-bold">{provider.pricing.editRates['30-60m']}</span></div>
              </div>
            )}

            {role === 'client' ? (
              <button 
                onClick={() => handleHire(provider.whatsapp)}
                className="w-full py-4 bg-red-600 text-white font-black text-xs rounded-xl hover:bg-red-700 transition-all transform group-hover:scale-[1.02] shadow-lg shadow-red-600/10"
              >
                HIRE ON WHATSAPP
              </button>
            ) : (
              <div className="w-full py-4 bg-neutral-800 text-neutral-500 font-black text-xs rounded-xl text-center border border-white/5 cursor-default">
                LISTED IN NETWORK
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center glass rounded-3xl border-dashed border-2 border-neutral-800">
            <p className="text-neutral-500 italic font-medium">No specialized agents in this department yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TalentPool;
