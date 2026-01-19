import React, { useState, useEffect } from 'react';
import { UnitType } from '../../types';
import { CONVERSION_FACTORS } from '../../core/constants';
import { CustomButton } from '../../widgets/CustomButton';

const ConverterScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [unit, setUnit] = useState<UnitType>(UnitType.METRIC);
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  
  const [convertedWeight, setConvertedWeight] = useState<string>('0');
  const [convertedHeight, setConvertedHeight] = useState<string>('0');

  useEffect(() => {
    if (!weight) setConvertedWeight('0');
    else {
      const val = parseFloat(weight);
      if (unit === UnitType.METRIC) {
        setConvertedWeight((val * CONVERSION_FACTORS.KG_TO_LBS).toFixed(1));
      } else {
        setConvertedWeight((val / CONVERSION_FACTORS.KG_TO_LBS).toFixed(1));
      }
    }
  }, [weight, unit]);

  useEffect(() => {
    if (!height) setConvertedHeight('0');
    else {
      const val = parseFloat(height);
      if (unit === UnitType.METRIC) {
        setConvertedHeight((val * CONVERSION_FACTORS.CM_TO_INCH).toFixed(1));
      } else {
        setConvertedHeight((val / CONVERSION_FACTORS.CM_TO_INCH).toFixed(1));
      }
    }
  }, [height, unit]);

  return (
    <div className="min-h-screen bg-[#050505] p-6 animate-fade-in pb-32">
      <header className="flex items-center mb-12 pt-8">
        <button onClick={onBack} className="p-3 border border-[#D4AF37]/30 mr-6 bg-[#0A0A0A] gold-glow hover:bg-[#D4AF37] hover:text-black transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="font-oswald text-4xl font-black uppercase tracking-tighter gold-text-gradient">Bio Scaler</h1>
          <p className="text-[8px] font-mono text-gray-600 uppercase tracking-[0.4em]">Protocol: Unit_Conversion_v4</p>
        </div>
      </header>

      <div className="bg-[#0A0A0A] p-8 border border-white/5 border-t-2 border-t-[#D4AF37] gold-glow mb-10 shadow-2xl relative overflow-hidden">
        {/* Shimmer decoration */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <svg className="w-20 h-20 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path d="M12 3v1m0 16v1m9-9h-1M4 12H3" strokeWidth="0.5" />
           </svg>
        </div>

        <div className="flex flex-col mb-10">
          <span className="text-[#D4AF37] font-black uppercase text-[10px] tracking-[0.4em] mb-4">Measurement System</span>
          <div className="flex bg-black p-1.5 border border-white/5 w-full">
            <button 
              onClick={() => setUnit(UnitType.METRIC)}
              className={`flex-1 py-4 text-xs font-black uppercase transition-all tracking-[0.2em] ${unit === UnitType.METRIC ? 'bg-[#D4AF37] text-black shadow-lg' : 'text-gray-600 hover:text-gray-400'}`}
            >
              Metric
            </button>
            <button 
              onClick={() => setUnit(UnitType.IMPERIAL)}
              className={`flex-1 py-4 text-xs font-black uppercase transition-all tracking-[0.2em] ${unit === UnitType.IMPERIAL ? 'bg-[#D4AF37] text-black shadow-lg' : 'text-gray-600 hover:text-gray-400'}`}
            >
              Imperial
            </button>
          </div>
        </div>

        <div className="space-y-12 relative z-10">
          {/* Weight */}
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-white/5 pb-2">
              <label className="text-white text-xs font-black uppercase tracking-[0.2em]">Body Mass ({unit === UnitType.METRIC ? 'kg' : 'lbs'})</label>
              <span className="text-gray-700 text-[8px] font-mono uppercase tracking-widest">Biological Factor</span>
            </div>
            <div className="relative group">
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="00.0"
                className="w-full bg-black border border-white/5 p-6 text-white focus:outline-none focus:border-[#D4AF37] text-4xl font-oswald tracking-tight transition-all placeholder:text-gray-900"
              />
              <div className="absolute top-0 right-0 h-full flex items-center pr-6 pointer-events-none opacity-20 group-focus-within:opacity-100 transition-opacity">
                 <span className="text-[#D4AF37] font-mono font-bold">{unit === UnitType.METRIC ? 'KG' : 'LBS'}</span>
              </div>
            </div>
            <div className="bg-black border border-[#39FF14]/20 p-5 border-l-4 border-l-[#39FF14] flex justify-between items-center neon-border group">
              <span className="text-gray-500 text-[9px] uppercase font-bold tracking-widest group-hover:text-[#39FF14] transition-colors">Scaled Result</span>
              <span className="text-[#39FF14] font-oswald text-2xl font-bold tracking-tighter neon-green-text">{convertedWeight} {unit === UnitType.METRIC ? 'LBS' : 'KG'}</span>
            </div>
          </div>

          {/* Height */}
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-white/5 pb-2">
              <label className="text-white text-xs font-black uppercase tracking-[0.2em]">Stature ({unit === UnitType.METRIC ? 'cm' : 'inches'})</label>
              <span className="text-gray-700 text-[8px] font-mono uppercase tracking-widest">Anatomic Scale</span>
            </div>
            <div className="relative group">
              <input 
                type="number" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="00.0"
                className="w-full bg-black border border-white/5 p-6 text-white focus:outline-none focus:border-[#D4AF37] text-4xl font-oswald tracking-tight transition-all placeholder:text-gray-900"
              />
              <div className="absolute top-0 right-0 h-full flex items-center pr-6 pointer-events-none opacity-20 group-focus-within:opacity-100 transition-opacity">
                 <span className="text-[#D4AF37] font-mono font-bold">{unit === UnitType.METRIC ? 'CM' : 'IN'}</span>
              </div>
            </div>
            <div className="bg-black border border-[#39FF14]/20 p-5 border-l-4 border-l-[#39FF14] flex justify-between items-center neon-border group">
              <span className="text-gray-500 text-[9px] uppercase font-bold tracking-widest group-hover:text-[#39FF14] transition-colors">Scaled Result</span>
              <span className="text-[#39FF14] font-oswald text-2xl font-bold tracking-tighter neon-green-text">{convertedHeight} {unit === UnitType.METRIC ? 'INCHES' : 'CM'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 bg-[#0A0A0A] border border-white/5 relative group">
        <div className="absolute left-0 top-0 h-full w-1 bg-[#D4AF37] opacity-20 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex items-start space-x-4">
           <svg className="w-5 h-5 text-[#D4AF37] mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <p className="text-[9px] text-gray-500 font-mono uppercase leading-relaxed tracking-widest italic">
            Computational precision based on human anatomical indexing. Scaled values are provided for biological context and longitudinal tracking within the Mr. X ecosystem.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConverterScreen;