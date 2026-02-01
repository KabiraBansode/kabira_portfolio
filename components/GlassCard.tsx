
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", hoverEffect = true }) => {
  return (
    <div className={`glass p-6 rounded-2xl transition-all duration-500 ease-out ${
      hoverEffect 
        ? 'hover:border-blue-500/40 hover:bg-white/[0.05] hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:z-10' 
        : ''
    } ${className}`}>
      {children}
    </div>
  );
};
