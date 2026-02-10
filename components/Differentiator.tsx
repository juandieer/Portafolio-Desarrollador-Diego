import React, { useEffect, useRef, useState } from 'react';

const valueProps = [
  {
    title: "Hablo de Negocio, no de Código",
    desc: "Entiendo tus objetivos comerciales. Mi prioridad es que el software que construyamos te ayude a vender más o gastar menos."
  },
  {
    title: "Trato Directo y Sin Intermediarios",
    desc: "Hablamos de tú a tú. Sin gestores de proyectos ni malentendidos. Comunicación fluida y honesta en todo momento."
  },
  {
    title: "Enfoque en el Retorno (ROI)",
    desc: "No desarrollo funcionalidades por rellenar. Analizamos juntos qué es lo que realmente aportará valor a tu balance de resultados."
  },
  {
    title: "Soluciones Pensadas para Escalar",
    desc: "Creamos herramientas que crecen con tu negocio. No tendrás que tirar todo a la basura cuando tu volumen de clientes aumente."
  },
  {
    title: "Compromiso a Largo Plazo",
    desc: "No entrego el proyecto y desaparezco. Me convierto en tu socio tecnológico para que tu empresa siga evolucionando."
  }
];

export const Differentiator: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const bgCircleRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (!sectionRef.current || !bgCircleRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollPercent = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
      
      const move = scrollPercent * 100;
      bgCircleRef.current.style.transform = `translate3d(calc(50% + ${move}px), calc(-50% + ${move}px), 0)`;
      
      rafRef.current = requestAnimationFrame(handleParallax);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          rafRef.current = requestAnimationFrame(handleParallax);
        } else {
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-zinc-950 text-white relative overflow-hidden">
      <div 
        ref={bgCircleRef}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[200px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-out will-change-transform"
      ></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
          <div className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
            <span className="inline-block text-blue-500 font-black uppercase tracking-[0.5em] text-[10px] mb-8">
              Tu Ventaja Competitiva
            </span>
            <h2 className="text-5xl md:text-7xl font-[950] tracking-tighter leading-[0.95] mb-10 uppercase">
              Por qué <br /> <span className="text-blue-600 italic font-serif normal-case tracking-normal">trabajar conmigo</span>
            </h2>
            <div className="p-8 md:p-10 border-l-2 border-blue-600 bg-white/5 backdrop-blur-sm rounded-r-[2rem]">
              <p className="text-2xl md:text-3xl font-light leading-snug text-zinc-300">
                La mayoría de los desarrolladores se enfocan en el código. <span className="text-white font-bold">Yo me enfoco en que tu negocio sea más rentable</span> mediante soluciones tecnológicas prácticas y directas.
              </p>
            </div>
          </div>

          <div className="space-y-10">
            {valueProps.map((item, idx) => (
              <div 
                key={idx} 
                className={`group flex gap-8 reveal-hidden reveal-delay-${Math.min(idx + 1, 4)} ${isVisible ? 'reveal-visible' : ''}`}
              >
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center text-blue-500 font-black text-xs group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-500">
                    0{idx + 1}
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-black mb-3 text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight duration-300">
                    {item.title}
                  </h4>
                  <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-md">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};