import React, { useState } from 'react';
import { CustomButton } from '../../widgets/CustomButton';

interface LoginScreenProps {
  onLogin: (phone: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 8) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(phone);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#39FF14]/5 rounded-full blur-[100px] animate-pulse delay-1000"></div>

      <div className="w-full max-w-md bg-[#0A0A0A] p-10 border border-white/5 border-t-2 border-t-[#D4AF37] gold-glow animate-fade-in relative z-10 shadow-2xl">
        <div className="mb-10 text-center">
          <div className="inline-block p-4 border border-[#D4AF37]/30 bg-black gold-glow mb-6 rotate-45 group hover:rotate-90 transition-all duration-500">
             <div className="w-10 h-10 border border-[#D4AF37]/50 flex items-center justify-center -rotate-45">
               <span className="text-[#D4AF37] font-oswald text-2xl font-bold">X</span>
             </div>
          </div>
          <h2 className="font-oswald text-4xl font-bold uppercase text-white tracking-tighter gold-text-gradient">Access Terminal</h2>
          <p className="text-gray-500 mt-2 text-[10px] uppercase tracking-[0.4em] font-light">Biological Identity Required</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="relative group">
            <label className="block text-[#D4AF37] text-[10px] font-black uppercase mb-3 tracking-[0.3em]">Network Identification</label>
            <div className="relative">
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (---) --- ----"
                className="w-full bg-black border border-white/10 p-5 text-white focus:outline-none focus:border-[#D4AF37] transition-all font-mono text-lg tracking-widest placeholder:text-gray-800"
                required
              />
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#D4AF37] group-focus-within:w-full transition-all duration-500"></div>
            </div>
          </div>

          <CustomButton 
            label="Establish Link" 
            onClick={() => {}} 
            loading={loading}
            className="w-full h-16 shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
          />

          <div className="flex items-center space-x-6 my-8">
            <div className="flex-1 h-px bg-white/5"></div>
            <span className="text-gray-700 text-[8px] font-bold uppercase tracking-widest">Secondary Route</span>
            <div className="flex-1 h-px bg-white/5"></div>
          </div>

          <button 
            type="button"
            className="w-full bg-black border border-white/5 p-5 text-gray-400 hover:text-white hover:border-white/20 transition-all flex items-center justify-center space-x-3 group"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5.02,16.25 5.02,12C5.02,7.75 8.36,4.73 12.19,4.73C15.19,4.73 17.1,6.74 17.1,6.74L19,4.73C19,4.73 16.7,2.3 12.19,2.3C6.58,2.3 2.3,6.85 2.3,12C2.3,17.15 6.58,21.7 12.19,21.7C17.41,21.7 21.5,18.12 21.5,12.44C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Connect via Global Auth</span>
          </button>
        </form>

        <div className="mt-12 flex flex-col items-center space-y-4">
           <div className="flex space-x-1">
             {[...Array(5)].map((_, i) => (
               <div key={i} className="w-1.5 h-1.5 bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></div>
             ))}
           </div>
           <p className="text-center text-[8px] text-gray-700 font-mono uppercase tracking-[0.5em] leading-relaxed">
             Secure Multi-Channel Tunnel Active.<br/>Biometric Verification Sequence Ready.
           </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;