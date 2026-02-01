
import React from 'react';

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children, subtitle }) => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-4">
        <span className="text-gradient">{children}</span>
        <div className="h-[1px] flex-grow bg-gradient-to-r from-blue-500/50 to-transparent"></div>
      </h2>
      {subtitle && <p className="text-zinc-400 max-w-2xl">{subtitle}</p>}
    </div>
  );
};
