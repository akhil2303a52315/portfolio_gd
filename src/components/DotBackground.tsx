import { type ReactNode } from 'react';

export default function DotBackground({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dot Grid Layer */}
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      
      {/* Content Layer */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
