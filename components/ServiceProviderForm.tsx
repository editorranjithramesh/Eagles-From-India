
import React, { useState } from 'react';
import { ServiceCategory, ServiceProvider, Platform } from '../types';

interface Props {
  onRegister: (provider: ServiceProvider) => void;
  onBack: () => void;
}

// --- Input Icons ---
const IconUser = () => (
  <svg className="w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
  </svg>
);
const IconEmail = () => (
  <svg className="w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>
);
const IconPhone = () => (
  <svg className="w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
  </svg>
);
const IconExp = () => (
  <svg className="w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
);
const IconPrice = () => (
  <svg className="w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
  </svg>
);

const ServiceProviderForm: React.FC<Props> = ({ onRegister, onBack }) => {
  const [category, setCategory] = useState<ServiceCategory>('Editor');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [details, setDetails] = useState('');
  const [platforms, setPlatforms] = useState<Platform[]>(['youtube']);
  const [exp, setExp] = useState(0);
  const [specialKnowledge, setSpecialKnowledge] = useState('');
  const [basePrice, setBasePrice] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (basePrice <= 0) {
      alert("Please set a valid base price.");
      return;
    }
    onRegister({
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      whatsapp,
      category,
      platforms,
      yearsExperience: exp,
      softwareKnowledge: category === 'Editor' ? specialKnowledge : undefined,
      applicationKnowledge: category !== 'Editor' ? specialKnowledge : undefined,
      details,
      isApproved: false,
      pricing: {
        baseRate: basePrice,
        cameraPerHour: category === 'Camera' ? basePrice : undefined,
        seoPerContent: category === 'SEO' ? basePrice : undefined,
        socialHandlingPerMonth: category === 'Social Media Handler' ? basePrice : undefined,
        editRates: category === 'Editor' ? { shortest: basePrice } : undefined
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-24 px-8 animate-fadeIn">
      <button onClick={onBack} className="group text-neutral-500 hover:text-white mb-16 flex items-center gap-4 transition-all font-black text-xs uppercase tracking-[0.4em] italic">
        <span className="w-10 h-10 glass rounded-full flex items-center justify-center group-hover:bg-red-600/20 group-hover:text-red-500 transition-all">←</span> Exit to Hub
      </button>
      
      <div className="glass p-16 rounded-[4rem] border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
           <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L9 9H2L7 14L5 21L12 17L19 21L17 14L22 9H15L12 2Z"/></svg>
        </div>

        <h2 className="text-7xl font-black mb-4 uppercase italic tracking-tighter gradient-text leading-tight">Enlist as Eagle</h2>
        <p className="text-neutral-500 mb-16 text-xl font-medium max-w-xl">Register your operational metrics and set your baseline investment requirements.</p>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Dept & Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Assigned Department</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 focus:border-red-500 outline-none text-white font-bold appearance-none cursor-pointer"
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceCategory)}
              >
                <option value="Editor">Video Editorial</option>
                <option value="Camera">Field Production</option>
                <option value="SEO">Growth & SEO</option>
                <option value="Social Media Handler">Platform Management</option>
              </select>
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Full Callsign</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2"><IconUser /></span>
                <input type="text" required className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 pl-14 focus:border-red-500 outline-none text-white font-bold" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Secure Email</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2"><IconEmail /></span>
                <input type="email" required className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 pl-14 focus:border-red-500 outline-none text-white font-bold" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="eagle@ops.com" />
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Direct Comms (WhatsApp)</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2"><IconPhone /></span>
                <input type="tel" required className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 pl-14 focus:border-red-500 outline-none text-white font-bold" placeholder="919876543210" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Exp & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Service Longevity (Years)</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2"><IconExp /></span>
                <input type="number" required className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 pl-14 focus:border-red-500 outline-none text-white font-bold" value={exp} onChange={(e) => setExp(Number(e.target.value))} />
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Baseline Rate (INR)</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2"><IconPrice /></span>
                <input type="number" required className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 pl-14 focus:border-red-500 outline-none text-white font-bold" placeholder="0.00" value={basePrice} onChange={(e) => setBasePrice(Number(e.target.value))} />
              </div>
            </div>
          </div>

          {/* Knowledge */}
          <div className="space-y-4">
            <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">
              {category === 'Editor' ? 'Primary Editorial Suite' : 'Analytical Arsenal'}
            </label>
            <input type="text" required className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-6 focus:border-red-500 outline-none text-white font-bold" placeholder={category === 'Editor' ? 'Premiere Pro, After Effects, Davinci...' : 'VidIQ, TubeBuddy, SEO Tools...'} value={specialKnowledge} onChange={(e) => setSpecialKnowledge(e.target.value)} />
          </div>

          {/* Details */}
          <div className="space-y-4">
            <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Operational Dossier (About You)</label>
            <textarea className="w-full bg-black/40 border border-white/10 rounded-[2rem] p-8 h-40 focus:border-red-500 outline-none text-white font-medium leading-relaxed" placeholder="Describe your creative process and technical capabilities..." value={details} onChange={(e) => setDetails(e.target.value)}></textarea>
          </div>

          <button type="submit" className="w-full bg-white text-black font-black py-8 rounded-[2rem] hover:bg-neutral-200 transition-all shadow-2xl uppercase tracking-[0.3em] italic text-2xl active:scale-95">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ServiceProviderForm;
