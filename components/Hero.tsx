
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative h-screen w-full flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Burgundy gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(160deg, #3a0a12 0%, #6b1e2a 40%, #8b2535 65%, #4a0f1a 100%)',
        }}
      />
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 z-10 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 20% 50%, #c0394a 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #a02030 0%, transparent 50%)',
        }}
      />

      {/* Hero Content */}
      <div className="relative z-20 text-white fade-in space-y-6">
        <div className="inline-block border-t border-b border-white/40 py-2 px-6 mb-4 tracking-[0.2em] uppercase text-sm font-light">
          Приглашение на свадьбу
        </div>
        
        <h1 className="text-6xl md:text-9xl font-light serif leading-tight">
          Евгений <span className="text-3xl md:text-5xl italic block md:inline mx-2">&</span> Софья
        </h1>
        
        <div className="text-xl md:text-2xl tracking-[0.3em] font-light mt-8">
          1 ИЮЛЯ 2026
        </div>

        <div className="mt-12 animate-bounce">
          <svg className="w-6 h-6 mx-auto opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Hero;
