
import React from 'react';

interface CustomButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'gold' | 'neon' | 'outline';
  className?: string;
  loading?: boolean;
}

export const CustomButton: React.FC<CustomButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'gold', 
  className = '', 
  loading = false 
}) => {
  const baseStyles = "px-6 py-3 rounded-none font-oswald font-bold text-lg uppercase transition-all duration-300 transform active:scale-95 flex items-center justify-center";
  
  const variants = {
    gold: "bg-[#D4AF37] text-black hover:bg-[#F9E29C] shadow-[0_0_15px_rgba(212,175,55,0.4)]",
    neon: "bg-[#39FF14] text-black hover:shadow-[0_0_20px_rgba(57,255,20,0.6)]",
    outline: "border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={loading}
      className={`${baseStyles} ${variants[variant]} ${className} ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
    >
      {loading ? (
        <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
      ) : label}
    </button>
  );
};
