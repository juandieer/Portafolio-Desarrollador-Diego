
import React from 'react';

export const AnnouncementBar: React.FC = () => {
  const tickerText = "ABIERTO PARA NUEVOS PROYECTOS Y DISPONIBLE • INGENIERÍA DE VANGUARDIA • ESTRATEGIA SaaS • MODO CRECIMIENTO ACTIVADO • DISPONIBLE PARA COLABORAR • ";

  return (
    <div className="relative w-full bg-blue-600 overflow-hidden py-2 border-b border-blue-700/20 z-[60]">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        <div className="flex items-center">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/90 px-4 flex items-center">
              <span className="mr-6">{tickerText}</span>
              <div className="w-1 h-1 bg-white rounded-full animate-pulse mr-6"></div>
            </span>
          ))}
        </div>
        <div className="flex items-center">
          {[...Array(4)].map((_, i) => (
            <span key={i+4} className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/90 px-4 flex items-center">
              <span className="mr-6">{tickerText}</span>
              <div className="w-1 h-1 bg-white rounded-full animate-pulse mr-6"></div>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
