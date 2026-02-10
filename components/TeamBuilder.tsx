
import React, { useState, useMemo } from 'react';
import { ServiceProvider, Coupon, QuoteRequirements } from '../types';

interface Props {
  providers: ServiceProvider[];
  coupons: Coupon[];
  onBack: () => void;
  onSuccess: () => void;
}

// --- Stepper Icons ---
const IconSpecs = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
);
const IconEditor = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"/>
  </svg>
);
const IconCamera = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>
);
const IconSEO = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
  </svg>
);
const IconReview = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
);

const TeamBuilder: React.FC<Props> = ({ providers, coupons, onBack, onSuccess }) => {
  const [step, setStep] = useState(0); 
  const [selectedTeam, setSelectedTeam] = useState<Partial<Record<string, ServiceProvider>>>({});
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  
  const [specs, setSpecs] = useState<QuoteRequirements>({
    videoLength: '5-10m',
    needPromo: false,
    promoLength: '30s',
    shortsPerDay: 1,
    postingPreference: 'we_post'
  });

  const steps = [
    { title: 'Project Specs', category: 'Specs' as const, icon: <IconSpecs /> },
    { title: 'Chief Editor', category: 'Editor' as const, icon: <IconEditor /> },
    { title: 'Production Specialist', category: 'Camera' as const, icon: <IconCamera /> },
    { title: 'SEO Strategist', category: 'SEO' as const, icon: <IconSEO /> }
  ];

  const subtotal = useMemo(() => {
    let base = Object.values(selectedTeam).reduce((acc, p) => acc + (p?.pricing.baseRate || 0), 0);
    // Add logic for shorts or promo handling fee if needed, for now just base providers
    return base;
  }, [selectedTeam]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    return subtotal * (appliedCoupon.discountPercentage / 100);
  }, [subtotal, appliedCoupon]);

  const finalTotal = subtotal - discountAmount;

  const applyCoupon = () => {
    if (!couponCode) return;
    const found = coupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase());
    if (found) {
      setAppliedCoupon(found);
      setCouponError(null);
    } else {
      setAppliedCoupon(null);
      setCouponError('not valid');
    }
  };

  const currentStepData = steps[step];

  const filteredProviders = providers.filter(p => {
    if (!p.isApproved || !currentStepData) return false;
    if (currentStepData.category === 'SEO') {
      return p.category === 'SEO' || p.category === 'Social Media Handler';
    }
    return p.category === currentStepData.category;
  });

  const handleSelect = (p: ServiceProvider) => {
    setSelectedTeam({ ...selectedTeam, [currentStepData.category]: p });
    setStep(step + 1);
  };

  const handleSkip = () => {
    const newTeam = { ...selectedTeam };
    delete newTeam[currentStepData.category as string];
    setSelectedTeam(newTeam);
    setStep(step + 1);
  };

  // --- PROJECT SPECS STEP ---
  if (step === 0) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-8 animate-fadeIn">
        <div className="mb-16">
          <h4 className="text-red-500 font-black text-xs uppercase tracking-[0.5em] mb-4">Phase 01</h4>
          <h2 className="text-7xl font-black uppercase italic tracking-tighter gradient-text leading-tight pb-2 pr-12">Mission Specs</h2>
          <p className="text-neutral-500 mt-4 text-xl font-medium">Define your content requirements before squadron deployment.</p>
        </div>

        <div className="glass p-12 rounded-[3.5rem] border border-white/10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Target Video Length</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 focus:border-red-500 outline-none text-white font-bold appearance-none cursor-pointer"
                value={specs.videoLength}
                onChange={(e) => setSpecs({...specs, videoLength: e.target.value})}
              >
                <option value="1-3m">1 - 3 Minutes (High Impact)</option>
                <option value="5-10m">5 - 10 Minutes (Standard)</option>
                <option value="10-30m">10 - 30 Minutes (Deep Dive)</option>
                <option value="30-60m">30 - 60 Minutes (Premium)</option>
              </select>
            </div>
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Shorts Frequency (Per Day)</label>
              <input 
                type="number" min="0" max="10" 
                className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 focus:border-red-500 outline-none text-white font-bold"
                value={specs.shortsPerDay}
                onChange={(e) => setSpecs({...specs, shortsPerDay: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Promotional Assets</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSpecs({...specs, needPromo: true})}
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${specs.needPromo ? 'bg-red-600 text-white' : 'glass text-neutral-500'}`}
                >Need Promo</button>
                <button 
                  onClick={() => setSpecs({...specs, needPromo: false})}
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${!specs.needPromo ? 'bg-neutral-800 text-white' : 'glass text-neutral-500'}`}
                >No Promo</button>
              </div>
            </div>
            {specs.needPromo && (
              <div className="space-y-4 animate-fadeIn">
                <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Promo Duration</label>
                <select 
                  className="w-full bg-black/40 border border-white/10 rounded-[1.5rem] p-5 focus:border-red-500 outline-none text-white font-bold appearance-none cursor-pointer"
                  value={specs.promoLength}
                  onChange={(e) => setSpecs({...specs, promoLength: e.target.value})}
                >
                  <option value="15s">15 Seconds (Teaser)</option>
                  <option value="30s">30 Seconds (Standard)</option>
                  <option value="60s">60 Seconds (Full Promo)</option>
                </select>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <label className="block text-[10px] font-black uppercase text-neutral-500 tracking-[0.3em] ml-1">Operational Posting</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => setSpecs({...specs, postingPreference: 'we_post'})}
                className={`p-6 rounded-[1.5rem] border transition-all text-left ${specs.postingPreference === 'we_post' ? 'bg-red-600/10 border-red-500' : 'bg-black/40 border-white/10'}`}
              >
                <h5 className={`font-black uppercase italic tracking-tighter ${specs.postingPreference === 'we_post' ? 'text-white' : 'text-neutral-500'}`}>We Handle Posting</h5>
                <p className="text-xs text-neutral-500 mt-1">Full management: We post & optimize.</p>
              </button>
              <button 
                onClick={() => setSpecs({...specs, postingPreference: 'you_post'})}
                className={`p-6 rounded-[1.5rem] border transition-all text-left ${specs.postingPreference === 'you_post' ? 'bg-red-600/10 border-red-500' : 'bg-black/40 border-white/10'}`}
              >
                <h5 className={`font-black uppercase italic tracking-tighter ${specs.postingPreference === 'you_post' ? 'text-white' : 'text-neutral-500'}`}>You Handle Posting</h5>
                <p className="text-xs text-neutral-500 mt-1">We deliver the final assets to you.</p>
              </button>
            </div>
          </div>

          <button 
            onClick={() => setStep(1)}
            className="w-full py-8 bg-white text-black font-black rounded-[1.5rem] hover:bg-neutral-200 transition-all text-2xl uppercase italic tracking-tighter shadow-2xl active:scale-95"
          >
            Configure Squadron Units
          </button>
        </div>
      </div>
    );
  }

  // --- REVIEW VIEW ---
  if (step >= steps.length) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-8 animate-fadeIn">
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-6xl font-black uppercase italic tracking-tighter gradient-text leading-tight pb-2 pr-12">Squadron Review</h2>
          <button onClick={() => setStep(0)} className="text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-white border border-white/10 px-6 py-2 rounded-full transition-all">Modify Mission</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="glass p-6 rounded-3xl border border-white/10">
            <p className="text-[10px] font-black uppercase text-neutral-500 tracking-widest mb-1">Video Length</p>
            <p className="text-lg font-bold text-white italic">{specs.videoLength}</p>
          </div>
          <div className="glass p-6 rounded-3xl border border-white/10">
            <p className="text-[10px] font-black uppercase text-neutral-500 tracking-widest mb-1">Daily Shorts</p>
            <p className="text-lg font-bold text-white italic">{specs.shortsPerDay} Units</p>
          </div>
          <div className="glass p-6 rounded-3xl border border-white/10">
            <p className="text-[10px] font-black uppercase text-neutral-500 tracking-widest mb-1">Promo Assets</p>
            <p className="text-lg font-bold text-white italic">{specs.needPromo ? specs.promoLength : 'Disabled'}</p>
          </div>
        </div>

        <div className="space-y-6 mb-16">
          {Object.entries(selectedTeam).map(([role, p]) => (
            p && (
              <div key={role} className="glass p-10 rounded-[2.5rem] border border-white/10 flex justify-between items-center relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-600 opacity-50"></div>
                <div>
                  <p className="text-red-500 font-black text-[10px] uppercase tracking-[0.3em] mb-4">{role}</p>
                  <h4 className="text-3xl font-bold italic">{p.name}</h4>
                  <div className="flex gap-4 mt-2">
                    <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest">{p.yearsExperience} yrs experience</span>
                    <span className="text-white/20">•</span>
                    <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest">{p.softwareKnowledge || p.applicationKnowledge}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest mb-1">Base Rate</p>
                  <p className="text-3xl font-black text-white italic">₹{p.pricing.baseRate.toLocaleString()}</p>
                </div>
              </div>
            )
          ))}
          {Object.keys(selectedTeam).length === 0 && (
            <div className="glass p-20 rounded-[3rem] border-dashed border-2 border-white/5 text-center">
              <p className="text-neutral-500 italic text-lg">No specialists were deployed to this mission.</p>
              <button onClick={() => setStep(1)} className="mt-8 bg-white text-black font-black px-10 py-4 rounded-full uppercase tracking-widest text-xs italic">Build Squad</button>
            </div>
          )}
        </div>

        {Object.keys(selectedTeam).length > 0 && (
          <div className="glass glass-gold p-12 rounded-[3.5rem] border-2 border-amber-400/20 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/5 blur-[60px] rounded-full"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-end gap-12">
              <div className="flex-1 w-full">
                 <p className="text-amber-400 uppercase font-black text-[10px] tracking-[0.5em] mb-4 italic">Apply Credentials</p>
                 <div className="flex gap-2 w-full max-w-sm relative">
                   <input 
                    type="text" 
                    className={`flex-1 bg-black/40 border ${couponError ? 'border-red-500' : 'border-white/10'} rounded-2xl px-6 py-4 outline-none focus:border-amber-400 text-sm font-bold placeholder:text-neutral-700`}
                    placeholder="Coupon code..."
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                   />
                   <button onClick={applyCoupon} className="bg-amber-400 text-black font-black px-8 py-4 rounded-2xl text-xs hover:bg-amber-300 transition-all uppercase tracking-widest shadow-lg shadow-amber-400/20">Apply</button>
                 </div>
                 {appliedCoupon && (
                   <p className="text-green-500 text-[10px] font-black uppercase tracking-widest mt-4 flex items-center gap-2">
                     <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                     Applied {appliedCoupon.discountPercentage}% discount
                   </p>
                 )}
                 {couponError && (
                   <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mt-4 flex items-center gap-2 animate-pulse">
                     <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                     {couponError}
                   </p>
                 )}
              </div>
              
              <div className="text-right">
                <p className="text-neutral-500 uppercase font-black text-[10px] tracking-[0.4em] mb-4">Total Squad Investment</p>
                <div className="flex flex-col items-end">
                  {appliedCoupon && (
                    <p className="text-neutral-600 line-through text-2xl font-black opacity-50 mb-1">₹{subtotal.toLocaleString()}</p>
                  )}
                  <h3 className="text-8xl font-black text-white italic tracking-tighter leading-none pb-1 pr-4">₹{finalTotal.toLocaleString()}</h3>
                </div>
              </div>
            </div>
            
            <button onClick={onSuccess} className="w-full mt-12 bg-white text-black font-black py-8 rounded-[1.5rem] hover:bg-neutral-200 transition-all text-2xl uppercase italic tracking-tighter shadow-2xl transform active:scale-95">
              Secure Deployment
            </button>
          </div>
        )}
      </div>
    );
  }

  // --- STEPPER VIEW ---
  return (
    <div className="max-w-7xl mx-auto pt-24 pb-48 px-8 animate-fadeIn relative">
      {/* Sticky Running Total */}
      <div className="fixed bottom-0 left-0 w-full z-40 px-8 py-6 pointer-events-none">
        <div className="max-w-7xl mx-auto w-full pointer-events-auto">
          <div className="glass p-6 md:p-8 rounded-[2rem] border-t-2 border-red-500/30 flex justify-between items-center shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center gap-8">
              <div className="hidden md:block">
                <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest mb-1">Mission Budget</p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black italic">₹{subtotal.toLocaleString()}</span>
                  <span className="text-neutral-700 text-xs font-bold uppercase tracking-widest">Running Subtotal</span>
                </div>
              </div>
              <div className="h-10 w-[1px] bg-white/5 hidden md:block"></div>
              <div>
                <p className="text-[10px] text-red-500 font-black uppercase tracking-widest mb-1">Squad Deployment</p>
                <p className="text-xs text-neutral-400 font-medium">
                  {Object.keys(selectedTeam).length} of {steps.length - 1} units secured
                </p>
              </div>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest mb-1">Current Evaluation</p>
               <p className="text-4xl md:text-5xl font-black italic tracking-tighter text-white pr-4">₹{subtotal.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
        <div className="flex-1">
          <div className="flex gap-4 mb-8">
            {steps.map((s, i) => (
              <div key={i} className={`flex items-center gap-2 ${i > step ? 'opacity-20' : 'opacity-100'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${i === step ? 'bg-red-600 border-red-600 shadow-lg shadow-red-600/20' : 'border-white/20'}`}>
                   {i < step ? <IconReview /> : s.icon}
                </div>
                {i < steps.length - 1 && <div className="w-8 h-[1px] bg-white/10"></div>}
              </div>
            ))}
          </div>
          <h4 className="text-red-500 font-black text-xs uppercase tracking-[0.5em] mb-4">Assignment 0{step + 1}</h4>
          <h2 className="text-7xl font-black uppercase italic tracking-tighter gradient-text leading-tight pb-2 pr-12">{currentStepData.title}</h2>
        </div>
        <div className="flex gap-4">
          <button onClick={handleSkip} className="bg-neutral-900 border border-white/10 text-neutral-500 px-10 py-4 rounded-2xl font-black text-xs hover:border-red-500 hover:text-white transition-all uppercase tracking-widest italic">
            Skip Component →
          </button>
          <button onClick={onBack} className="bg-black border border-white/5 text-neutral-600 px-6 py-4 rounded-2xl font-black text-xs hover:text-white transition-all uppercase tracking-widest italic">
            Cancel
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {filteredProviders.map(p => (
          <div key={p.id} className="glass p-10 rounded-[3rem] border border-white/10 hover:border-red-500/50 transition-all group flex flex-col h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
              {currentStepData.icon}
            </div>
            
            <div className="flex justify-between items-start mb-8">
               <span className="text-[10px] font-black text-red-500 uppercase tracking-widest px-3 py-1 bg-red-600/10 rounded-full border border-red-500/20">{p.category}</span>
               <p className="text-3xl font-black italic tracking-tighter pr-4">₹{p.pricing.baseRate.toLocaleString()}</p>
            </div>

            <h3 className="text-4xl font-black italic mb-2 tracking-tight pb-1 pr-6">{p.name}</h3>
            <p className="text-neutral-600 font-black uppercase text-[10px] tracking-widest mb-6">Expertise Level: {p.yearsExperience} Years</p>
            
            <p className="text-neutral-400 text-sm mb-10 flex-grow leading-relaxed font-medium">{p.details}</p>
            
            <div className="mb-10 p-6 bg-white/5 rounded-3xl border border-white/10">
               <p className="text-[10px] text-neutral-500 font-black uppercase mb-3 tracking-widest">Mastery Tools</p>
               <p className="text-sm text-white font-bold">{p.softwareKnowledge || p.applicationKnowledge}</p>
            </div>

            <button onClick={() => handleSelect(p)} className="w-full py-5 bg-red-600 text-white font-black rounded-2xl hover:bg-red-700 transition-all transform group-hover:scale-[1.02] shadow-xl shadow-red-600/20 uppercase tracking-widest italic text-xs">
              Deploy {p.name.split(' ')[0]}
            </button>
          </div>
        ))}
        {filteredProviders.length === 0 && (
          <div className="col-span-full py-40 text-center glass rounded-[4rem] border-dashed border-2 border-white/5 bg-black/40">
            <p className="text-neutral-700 font-black uppercase tracking-[0.5em] text-sm">No specialized units currently available</p>
            <p className="text-neutral-500 mt-4 font-medium italic">Our scouts are enlisting new eagles as we speak.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamBuilder;
