import React from 'react';

export const AmbientOrb: React.FC = () => {
  return (
    <div
      className="absolute w-[45vw] h-[45vw] max-w-[650px] max-height-[650px] rounded-full pointer-events-none animate-pulse-glow"
      style={{
        background: 'radial-gradient(circle, #24130d 0%, #100a07 35%, transparent 68%)',
        filter: 'blur(4px)',
      }}
      aria-hidden="true"
    />
  );
};
