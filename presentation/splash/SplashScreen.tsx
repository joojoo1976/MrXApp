
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [status, setStatus] = useState('Initializing Terminal...');
  
  useEffect(() => {
    const statuses = [
      'Initializing Terminal...',
      'Syncing Biometrics...',
      'Establishing Secure Uplink...',
      'Access Granted.'
    ];
    
    let i = 0;
    const statusInterval = setInterval(() => {
      if (i < statuses.length - 1) {
        i++;
        setStatus(statuses[i]);
      } else {
        clearInterval(statusInterval);
      }
    }, 600);

    const timer = setTimeout(onComplete, 3000);
    return () => {
      clearTimeout(timer);
      clearInterval(statusInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center z-[100] overflow-hidden">
      <div className="relative animate-fade-in text-center z-10">
        <div className="mb-12 relative flex items-center justify-center">
          {/* Outer Ring */}
          <div className="absolute w-48 h-48 border border-[#D4AF37]/10 rounded-full animate-pulse"></div>
          {/* Middle Ring */}
          <div className="absolute w-40 h-40 border-2 border-[#D4AF37]/30 rounded-full animate-spin-slow" style={{ animationDuration: '8s' }}></div>
          {/* Inner Core */}
          <div className="w-32 h-32 border-4 border-[#D4AF37] rounded-none flex items-center justify-center gold-glow rotate-45 transform hover:rotate-90 transition-transform duration-1000 bg-black/80 backdrop-blur-xl">
            <span className="text-[#D4AF37] font-oswald text-7xl font-bold -rotate-45 gold-text-gradient">X</span>
          </div>
          {/* Pulsing Aura */}
          <div className="absolute inset-0 w-full h-full border border-[#39FF14] rounded-full animate-ping opacity-10"></div>
        </div>
        
        <div className="space-y-4">
          <h1 className="font-oswald text-6xl font-black gold-text-gradient tracking-[0.2em] uppercase leading-none">
            MR. X-STEROID
          </h1>
          <div className="flex flex-col items-center">
            <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mb-4"></div>
            <p className="text-[#39FF14] font-mono text-[9px] uppercase tracking-[0.5em] h-4">
              {status}
            </p>
          </div>
        </div>
      </div>
      
      {/* Background ambient motion */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full" 
              style={{ backgroundImage: 'radial-gradient(#D4AF37 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}>
         </div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-gradient-to-tr from-[#D4AF37]/5 via-transparent to-[#39FF14]/5 animate-spin-slow" style={{ animationDuration: '30s' }}></div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
