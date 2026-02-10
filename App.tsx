
import React, { useState, useEffect } from 'react';
import { ServiceProvider, UserRole, ClientView, Coupon } from './types';
import ServiceProviderForm from './components/ServiceProviderForm';
import TeamBuilder from './components/TeamBuilder';
import AdminPanel from './components/AdminPanel';

// --- Icons ---
const IconEagle = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L9 9H2L7 14L5 21L12 17L19 21L17 14L22 9H15L12 2Z" />
    <path d="M12 2L1 10L4 12L12 8L20 12L23 10L12 2ZM12 22L15 15H9L12 22Z" fillOpacity="0.5"/>
  </svg>
);

const IconAdmin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
  </svg>
);

const IconJoin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
  </svg>
);

const IconHire = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
  </svg>
);

const FloatingParticles: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
       {[...Array(30)].map((_, i) => (
         <div 
           key={i}
           className="absolute bg-white/10 rounded-full blur-[1px]"
           style={{
             width: Math.random() * 3 + 'px',
             height: Math.random() * 3 + 'px',
             top: Math.random() * 100 + '%',
             left: Math.random() * 100 + '%',
             animation: `float ${Math.random() * 15 + 10}s linear infinite`,
             animationDelay: `-${Math.random() * 10}s`
           }}
         ></div>
       ))}
       <style>{`
         @keyframes float {
           0% { transform: translateY(0); opacity: 0; }
           20% { opacity: 0.4; }
           80% { opacity: 0.4; }
           100% { transform: translateY(-100vh); opacity: 0; }
         }
       `}</style>
    </div>
  );
};

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(null);
  const [clientView, setClientView] = useState<ClientView>('landing');
  const [providers, setProviders] = useState<ServiceProvider[]>([
    { id: '1', name: 'Arjun Visuals', email: 'arjun@eagle.com', whatsapp: '919876543210', category: 'Camera', platforms: ['youtube'], yearsExperience: 5, details: 'Sony A7SIII master.', pricing: { baseRate: 3500 }, isApproved: true },
    { id: '2', name: 'Elite SEO Bharat', email: 'seo@eagle.com', whatsapp: '919876543210', category: 'SEO', platforms: ['youtube'], yearsExperience: 3, details: 'CTR King.', pricing: { baseRate: 1500 }, isApproved: true },
    { id: '3', name: 'Edit Mastery', email: 'edit@eagle.com', whatsapp: '919876543210', category: 'Editor', platforms: ['youtube'], yearsExperience: 6, details: 'Retention focused.', pricing: { baseRate: 5000 }, softwareKnowledge: 'Premiere Pro', isApproved: true }
  ]);
  const [coupons, setCoupons] = useState<Coupon[]>([{ code: 'EAGLE10', discountPercentage: 10 }]);
  
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === 'Ranjith' && adminPass === 'Nilasno1') {
      setRole('admin');
    } else {
      alert('Unauthorized access.');
    }
  };

  // --- RENDERING ---

  if (role === 'admin') {
    return (
      <div className="min-h-screen relative">
        <FloatingParticles />
        <AdminPanel 
          providers={providers} 
          coupons={coupons} 
          onUpdateProviders={setProviders} 
          onAddCoupon={(c) => setCoupons([...coupons, c])}
          onLogout={() => setRole(null)}
        />
      </div>
    );
  }

  if (role === 'provider') {
    return (
      <div className="min-h-screen relative">
        <FloatingParticles />
        <ServiceProviderForm 
          onBack={() => setRole(null)} 
          onRegister={(p) => { 
            setProviders([p, ...providers]); 
            alert("Enlisted! Admin will verify your squadron soon."); 
            setRole(null); 
          }} 
        />
      </div>
    );
  }

  if (role === 'client' && clientView === 'team_builder') {
    return (
      <div className="min-h-screen relative">
        <FloatingParticles />
        <TeamBuilder 
          providers={providers} 
          coupons={coupons}
          onBack={() => setClientView('landing')} 
          onSuccess={() => {
            setClientView('success');
          }}
        />
      </div>
    );
  }

  if (role === 'client' && clientView === 'success') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        <FloatingParticles />
        <IconEagle className="eagle-silhouette eagle-1 opacity-20" />
        <div className="glass p-16 md:p-24 rounded-[4rem] border border-green-500/30 max-w-3xl animate-fadeIn relative overflow-hidden">
          <div className="absolute inset-0 bg-green-500/5 -z-10 blur-[100px]"></div>
          <div className="w-28 h-28 bg-green-600 rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-[0_20px_80px_rgba(34,197,94,0.4)] rotate-12">
            <svg className="w-14 h-14 text-white -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-6xl font-black mb-8 uppercase italic tracking-tighter gradient-text pb-2 pr-12 leading-normal">Squadron Deployed</h2>
          <p className="text-3xl text-white font-bold mb-6 italic tracking-tight leading-relaxed">your team built successfully kindly wait for response</p>
          <p className="text-neutral-500 text-xl mb-16 max-w-lg mx-auto font-medium leading-relaxed">
            Our elite command center is reviewing your deployment request and will contact you shortly to finalize mission details.
          </p>
          <button 
            onClick={() => { setRole(null); setClientView('landing'); }}
            className="px-16 py-6 bg-white text-black font-black rounded-2xl hover:bg-neutral-200 transition-all uppercase tracking-[0.2em] italic text-sm transform hover:scale-105 active:scale-95"
          >
            Return to Base Hub
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      <FloatingParticles />
      <IconEagle className="eagle-silhouette eagle-1" />
      <IconEagle className="eagle-silhouette eagle-2" />

      <nav className="sticky top-0 z-50 glass border-b border-white/5 px-8 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setRole(null); setClientView('landing'); }}>
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center font-black text-2xl group-hover:rotate-12 transition-transform shadow-lg shadow-red-600/30">E</div>
            <span className="text-xl font-bold tracking-tighter uppercase italic">Eagles From India</span>
          </div>
          <div className="flex gap-6">
            <a href="#admin-gate" className="text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-white transition-colors">Admin Portal</a>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
        <div className="absolute w-[800px] h-[800px] bg-red-600/5 blur-[150px] -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
        
        <div className="max-w-5xl animate-fadeIn">
          <p className="text-red-500 font-black tracking-[0.6em] uppercase text-xs mb-6 opacity-80">Forging Digital Empires</p>
          <h1 className="text-7xl md:text-9xl font-black mb-16 tracking-tighter uppercase italic gradient-text leading-[1.1] pb-4 pr-12">
            The Eagle <br/> Squadron
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            <button 
              onClick={() => setRole('provider')}
              className="glass p-12 rounded-[2.5rem] border border-white/10 hover:border-red-500/50 transition-all group relative overflow-hidden btn-premium text-left"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <IconJoin className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <IconJoin className="w-10 h-10 text-red-500 mb-6" />
                <h3 className="text-3xl font-black mb-2 uppercase italic tracking-tighter pb-1 pr-6">Join as an Eagle</h3>
                <p className="text-neutral-500 text-sm font-medium max-w-[240px]">Enlist your services in our elite global talent pool.</p>
              </div>
            </button>

            <button 
              onClick={() => { setRole('client'); setClientView('team_builder'); }}
              className="glass p-12 rounded-[2.5rem] border border-white/10 hover:border-amber-400/50 transition-all group relative overflow-hidden btn-premium text-left"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <IconHire className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <IconHire className="w-10 h-10 text-amber-400 mb-6" />
                <h3 className="text-3xl font-black mb-2 uppercase italic tracking-tighter pb-1 pr-6">Hire an Eagle</h3>
                <p className="text-neutral-500 text-sm font-medium max-w-[240px]">Deploy a customized team of experts to scale your channel.</p>
              </div>
            </button>
          </div>
        </div>
      </main>

      <footer id="admin-gate" className="py-32 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="text-left">
            <div className="flex items-center gap-4 mb-8">
              <IconAdmin className="w-8 h-8 text-neutral-600" />
              <h4 className="text-sm font-black text-neutral-500 uppercase tracking-[0.5em] italic">Command center</h4>
            </div>
            <h2 className="text-5xl font-black mb-6 uppercase italic tracking-tighter leading-tight pb-2 pr-10">
              Elite Access Only
            </h2>
            <p className="text-neutral-500 max-w-md font-medium text-lg">
              The admin portal is restricted to the Chief Operations Officer. Unauthorized access attempts are monitored and logged.
            </p>
          </div>

          <div className="glass p-10 rounded-[2.5rem] border border-white/5 w-full max-w-md ml-auto shadow-2xl relative">
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center animate-bounce shadow-xl shadow-red-600/20">
              <IconAdmin className="w-6 h-6 text-white" />
            </div>
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-widest ml-1">Callsign</label>
                <input type="text" placeholder="USER ID" className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm font-bold outline-none focus:border-red-500 placeholder:text-neutral-800" value={adminUser} onChange={(e) => setAdminUser(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-widest ml-1">Authorization</label>
                <input type="password" placeholder="PASSWORD" className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm font-bold outline-none focus:border-red-500 placeholder:text-neutral-800" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} />
              </div>
              <button type="submit" className="w-full py-5 bg-white text-black font-black text-xs rounded-xl hover:bg-neutral-200 transition-all uppercase tracking-[0.2em] italic">Authenticate mission</button>
            </form>
          </div>
        </div>
        <div className="mt-32 pt-12 border-t border-white/5 text-center">
          <p className="text-neutral-700 text-[10px] uppercase font-bold tracking-[0.8em]">© {new Date().getFullYear()} Eagles From India • Global Operational Superiority</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
