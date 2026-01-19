import React, { useState } from 'react';

const InjectionMapScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const zones = [
    { id: 'delt_l', name: 'Left Deltoid', type: 'IM', status: 'Resting', level: 0.2, pos: 'top-1/4 left-1/4' },
    { id: 'delt_r', name: 'Right Deltoid', type: 'IM', status: 'Ready', level: 1.0, pos: 'top-1/4 right-1/4' },
    { id: 'glute_l', name: 'Left Glute', type: 'IM', status: 'Last Used', level: 0.4, pos: 'bottom-1/3 left-[30%]' },
    { id: 'glute_r', name: 'Right Glute', type: 'IM', status: 'Ready', level: 1.0, pos: 'bottom-1/3 right-[30%]' },
    { id: 'quad_l', name: 'Left Quad', type: 'IM', status: 'Inflamed', level: 0.1, pos: 'bottom-1/4 left-1/3' },
    { id: 'quad_r', name: 'Right Quad', type: 'IM', status: 'Ready', level: 1.0, pos: 'bottom-1/4 right-1/3' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready': return '#39FF14';
      case 'Inflamed': return '#ef4444';
      default: return '#D4AF37';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] p-6 animate-fade-in pb-40">
      <header className="flex items-center mb-10 pt-8">
        <button 
          onClick={onBack} 
          className="p-3 border border-[#D4AF37]/30 mr-6 bg-[#0A0A0A] gold-glow hover:bg-[#D4AF37] hover:text-black transition-all group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="font-oswald text-4xl font-black uppercase tracking-tighter gold-text-gradient">Injection Grid</h1>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse shadow-[0_0_8px_#39FF14]"></div>
            <p className="text-[8px] font-mono text-gray-500 uppercase tracking-[0.5em]">System: ROTATION_MATRIX_V3</p>
          </div>
        </div>
      </header>

      {/* Visual Anatomical Wireframe (Interactive Map) */}
      <div className="relative aspect-[3/4] w-full bg-[#0A0A0A] border border-white/5 mb-8 gold-glow flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#39FF14 1px, transparent 1px)', backgroundSize: '15px 15px' }}>
        </div>
        
        {/* Minimalist Body Outline SVG */}
        <svg viewBox="0 0 100 140" className="h-[85%] opacity-20 stroke-white fill-none" strokeWidth="0.5">
          <path d="M50,10 c5,0 8,5 8,10 c0,10 -16,10 -16,0 c0-5 3-10 8-10 M35,25 q15,-5 30,0 l5,35 q-10,5 -20,5 q-10,0 -20,-5 Z M35,65 l-5,45 M65,65 l5,45 M30,110 l5,25 M70,110 l-5,25" />
          <circle cx="50" cy="20" r="8" opacity="0.5" />
        </svg>

        {/* Floating Zone Markers */}
        {zones.map((zone) => (
          <button
            key={`marker-${zone.id}`}
            onClick={() => setSelectedZone(zone.id)}
            className={`absolute w-4 h-4 rounded-full border-2 transition-all duration-500 ${zone.pos} ${
              selectedZone === zone.id 
                ? 'scale-150 border-white bg-white shadow-[0_0_20px_white]' 
                : 'border-white/20 bg-black'
            }`}
          >
            <div className={`absolute inset-0 rounded-full animate-ping opacity-20`} style={{ backgroundColor: getStatusColor(zone.status) }}></div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[6px] font-mono text-white/40 uppercase whitespace-nowrap">
              {zone.name.split(' ')[0]}
            </div>
          </button>
        ))}
      </div>

      {/* Grid Selection */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {zones.map((zone) => (
          <div 
            key={zone.id}
            onClick={() => setSelectedZone(zone.id)}
            className={`p-5 border transition-all duration-500 cursor-pointer relative overflow-hidden group ${
              selectedZone === zone.id 
                ? 'border-[#39FF14] bg-[#39FF14]/5 shadow-[0_0_30px_rgba(57,255,20,0.1)]' 
                : 'border-white/5 bg-black hover:border-white/20'
            }`}
          >
            <div className="absolute right-0 top-0 p-2 opacity-10">
              <span className="font-oswald text-[10px]">{zone.type}</span>
            </div>
            
            <div className="mb-4">
               <div className="w-full bg-white/5 h-[1px] mb-2 relative overflow-hidden">
                 <div 
                    className="absolute top-0 left-0 h-full transition-all duration-1000" 
                    style={{ width: `${zone.level * 100}%`, backgroundColor: getStatusColor(zone.status) }}
                 />
               </div>
               <span className="text-[7px] font-mono text-gray-700 uppercase tracking-widest">Site Recovery</span>
            </div>

            <h3 className={`font-oswald text-xs font-black uppercase tracking-tight transition-colors ${
              selectedZone === zone.id ? 'text-[#39FF14]' : 'text-gray-400'
            }`}>
              {zone.name}
            </h3>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[8px] font-mono uppercase tracking-widest text-gray-600 italic">
                {zone.status}
              </span>
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getStatusColor(zone.status) }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Protocol Summary Card */}
      <div className="bg-[#0A0A0A] border-l-4 border-l-[#D4AF37] p-8 gold-glow group mb-10">
        <h4 className="text-[#D4AF37] font-oswald text-sm font-black uppercase tracking-[0.4em] mb-6 flex items-center">
          <svg className="w-4 h-4 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944" />
          </svg>
          SOP: ASEPTIC_ROTATION
        </h4>
        <div className="space-y-4 text-[10px] font-mono text-gray-500 uppercase leading-relaxed tracking-wider">
          <p className="flex items-start">
            <span className="text-[#39FF14] font-bold mr-4">SEC_01</span>
            <span>Initialize 70% IPA sterilization. Inner-to-outer spiraled sweep.</span>
          </p>
          <p className="flex items-start">
            <span className="text-[#39FF14] font-bold mr-4">SEC_02</span>
            <span>Apply Z-Track technique for intramuscular retention optimization.</span>
          </p>
        </div>
      </div>

      <button className="w-full py-5 bg-[#39FF14] text-black font-oswald font-black uppercase tracking-[0.6em] text-sm shadow-[0_0_40px_rgba(57,255,20,0.3)] hover:brightness-110 active:scale-95 transition-all relative overflow-hidden">
        Commit Administration
      </button>
    </div>
  );
};

export default InjectionMapScreen;