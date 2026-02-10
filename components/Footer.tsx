import React, { useEffect, useRef, useState } from 'react';

export const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) observer.observe(footerRef.current);

    const handleMouseMove = (e: MouseEvent) => {
      if (!footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <footer id="contacto" ref={footerRef} className="pt-20 md:pt-32 pb-16 bg-white relative overflow-hidden border-t border-zinc-50">
      <div 
        className="absolute w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transition-transform duration-700 ease-out hidden md:block"
        style={{ transform: `translate3d(${mousePos.x - 300}px, ${mousePos.y - 300}px, 0)` }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className={`text-center mb-20 md:mb-32 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <span className="inline-block text-blue-600 font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-[8px] md:text-[10px] mb-8 md:mb-12">Conversación sin compromiso</span>
          
          <h2 className="text-4xl sm:text-5xl md:text-[10vw] font-black mb-10 md:mb-12 tracking-[-0.04em] md:tracking-[-0.06em] leading-[1.1] md:leading-[0.8] uppercase text-zinc-950">
            ¿TIENES UN <br className="hidden md:block" /> 
            <span className="text-zinc-200 md:hover:text-blue-600 transition-colors duration-700 italic font-serif lowercase tracking-normal">proyecto?</span>
          </h2>
          
          <p className="max-w-2xl mx-auto text-zinc-500 text-lg md:text-xl font-light leading-relaxed mb-12">
            Cuéntame tu idea y te daré un diagnóstico real de cómo podemos ejecutarla para que impacte en tu negocio. Profesionalidad, claridad y resultados.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 md:gap-10 mt-12 md:mt-16">
            <a 
              href="https://wa.link/uu1x7b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto group relative px-10 md:px-14 py-6 md:py-8 bg-blue-600 text-white rounded-full font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[9px] md:text-[10px] transition-all duration-500 hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,56,255,0.3)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-zinc-950 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <span className="relative z-10 flex items-center justify-center gap-4">
                Reservar Sesión Estratégica
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
            </a>

            <a 
              href="https://wa.link/uu1x7b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-6 md:px-10 py-4 border-b-2 border-zinc-950 text-zinc-950 font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[9px] md:text-[10px] hover:text-blue-600 hover:border-blue-600 transition-all"
            >
              Consultoría Gratuita
              <svg className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-12 border-t border-zinc-100 pt-12 md:pt-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="font-mono-logo text-2xl md:text-3xl font-bold text-[#0038FF] tracking-tighter mb-4">
              &lt;JDie&gt;
            </div>
            <p className="text-zinc-400 text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] opacity-50">Soluciones Usadas por Negocios Reales</p>
          </div>

          <div className="flex gap-8 md:gap-12 text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-400">
             <a href="https://www.instagram.com/jdie_og/" target="_blank" className="hover:text-blue-600 transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};