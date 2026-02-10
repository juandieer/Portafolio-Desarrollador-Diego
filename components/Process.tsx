import React, { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: "01",
    title: "Diagnóstico de Negocio",
    description: "Analizamos tu situación actual para encontrar las fugas de dinero y las oportunidades de crecimiento tecnológico.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    number: "02",
    title: "Diseño de la Solución",
    description: "Trazamos el plan técnico orientado a tus objetivos comerciales, asegurando que cada inversión tenga un propósito.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    )
  },
  {
    number: "03",
    title: "Ejecución y Desarrollo",
    description: "Construimos tu herramienta bajo los más altos estándares de calidad, manteniéndote informado de cada avance.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    number: "04",
    title: "Lanzamiento y Soporte",
    description: "Entregamos la solución lista para operar y te acompañamos en su evolución constante para garantizar el éxito.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  }
];

export const Process: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(null);

  useEffect(() => {
    const updateProgress = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (rect.height + windowHeight)));
      setScrollProgress(progress);
      
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          rafRef.current = requestAnimationFrame(updateProgress);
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
    <section id="proceso" ref={sectionRef} className="py-24 md:py-32 bg-[#010101] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/20 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className={`mb-24 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <span className="text-blue-500 font-black uppercase tracking-[0.5em] text-[10px] block mb-6">Tu Proyecto en Buenas Manos</span>
          <h2 className="text-6xl md:text-[7vw] font-black tracking-tighter leading-[0.85] uppercase mb-10">
            UN MÉTODO CLARO <br /> <span className="text-blue-600 italic font-serif lowercase tracking-normal">para tu tranquilidad.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] h-[2px] bg-zinc-900 overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-transform duration-100 ease-out will-change-transform" 
              style={{ transform: `scaleX(${scrollProgress * 1.5})`, transformOrigin: 'left' }}
            ></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`group flex flex-col items-start reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 relative z-20">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 text-[10px] font-black font-mono-logo text-blue-600 bg-zinc-950 px-2 py-1 rounded border border-zinc-800 z-30">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-xl font-black mb-4 uppercase tracking-tight group-hover:text-blue-500 transition-colors">
                  {step.title}
                </h3>
                <p className="text-zinc-500 text-sm font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className={`mt-32 grid md:grid-cols-3 gap-8 reveal-hidden reveal-delay-2 ${isVisible ? 'reveal-visible' : ''}`}>
           {[
             { title: "Garantía de Calidad", desc: "Soluciones estables y seguras.", icon: "01", color: "from-blue-600/20 to-indigo-600/10" },
             { title: "Enfoque Práctico", desc: "Orientado 100% a resultados.", icon: "02", color: "from-zinc-900 to-zinc-950" },
             { title: "Cero Tecnicismos", desc: "Hablamos tu mismo idioma.", icon: "03", color: "from-zinc-900 to-zinc-950" }
           ].map((cat, i) => (
             <div key={i} className={`relative p-10 rounded-[2rem] bg-gradient-to-br ${cat.color} border border-white/5 overflow-hidden group hover:scale-[1.02] transition-all duration-500`}>
                <div className="relative z-10">
                  <h4 className="text-xl font-black mb-2 uppercase tracking-tight">{cat.title}</h4>
                  <p className="text-white/50 text-xs font-light mb-8">{cat.desc}</p>
                  
                  <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-blue-500 group-hover:text-white transition-colors">
                    Proyecto Real en Funcionamiento
                  </span>
                </div>
                <div className="absolute -bottom-4 -right-2 text-7xl font-black text-white/5 select-none font-mono-logo">
                  {cat.icon}
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};