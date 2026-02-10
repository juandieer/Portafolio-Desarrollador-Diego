
import React, { useState, useRef, useEffect } from 'react';

const ServiceCard: React.FC<{ 
  category: string; 
  description: string;
  benefit: string;
  idealFor: string;
  ctaText: string;
  icon: React.ReactNode;
  mousePos: { x: number, y: number };
  index: number;
  isVisible: boolean;
}> = ({ category, description, benefit, idealFor, ctaText, icon, mousePos, index, isVisible }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!cardRef.current || !isHovered) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = mousePos.x - rect.left;
    const y = mousePos.y - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 25;
    const rotateY = (centerX - x) / 25;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  }, [mousePos, isHovered]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative group bg-zinc-950/60 border border-zinc-800/30 p-8 md:p-12 rounded-[3.5rem] overflow-hidden transition-all duration-700 ease-out flex flex-col h-full shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
      style={{ 
        transformStyle: 'preserve-3d',
        transitionDelay: `${index * 0.15}s`
      }}
    >
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0"
        style={{
          background: `radial-gradient(500px circle at var(--mouse-x) var(--mouse-y), rgba(37, 99, 235, 0.08), transparent 40%)`
        }}
      />
      
      <div className="relative z-10 flex flex-col h-full" style={{ transform: 'translateZ(20px)' }}>
        <div className="mb-8 w-16 h-16 flex items-center justify-center bg-zinc-900/50 backdrop-blur-md rounded-2xl border border-zinc-800/80 group-hover:border-blue-500/40 transition-all duration-700 ease-out">
          <div className="group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700">
            {icon}
          </div>
        </div>
        
        <h3 className="text-2xl md:text-3xl font-black mb-4 text-white tracking-tighter group-hover:text-blue-400 transition-colors duration-500 leading-tight">
          {category}
        </h3>

        <p className="text-zinc-500 text-base font-light mb-6 leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">
          {description}
        </p>
        
        <div className="space-y-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">Beneficio clave</span>
            <p className="text-zinc-300 text-sm italic">{benefit}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Ideal para</span>
            <p className="text-zinc-400 text-sm">{idealFor}</p>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-zinc-800/50">
          <a href="https://wa.link/uu1x7b" target="_blank" className="text-[11px] font-black uppercase tracking-[0.3em] text-white hover:text-blue-500 transition-colors flex items-center gap-2">
            {ctaText}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export const Services: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const servicesData = [
    {
      category: "Desarrollo de Software a Medida",
      description: "Creamos herramientas robustas y automatizaciones que optimizan el ROI de tu operación. Especialistas en desarrollo de software a medida para empresas que buscan escala sin fricción.",
      benefit: "Reducción drástica de costes operativos y fallos humanos.",
      idealFor: "Negocios con flujos complejos que requieren digitalización total.",
      ctaText: "Optimizar mi operación",
      icon: (
        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      category: "Desarrollo Web Profesional",
      description: "Si buscas desarrollo web en Bilbao o soluciones de alto impacto en España, diseñamos portales que proyectan autoridad máxima y están optimizados para convertir tráfico en clientes.",
      benefit: "Autoridad de marca inmediata y flujo de leads cualificados.",
      idealFor: "Empresas B2B y corporaciones que necesitan profesionalidad.",
      ctaText: "Captar clientes ahora",
      icon: (
        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9" />
        </svg>
      )
    },
    {
      category: "Plataformas SaaS para Empresas",
      description: "Lideramos el desarrollo web y apps en España para startups y compañías. Construimos plataformas SaaS escalables con arquitectura moderna, listas para dominar el mercado.",
      benefit: "Nueva línea de ingresos recurrentes y escalabilidad técnica.",
      idealFor: "Emprendedores con visión SaaS y empresas en expansión.",
      ctaText: "Lanzar mi plataforma",
      icon: (
        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <section id="servicios" ref={containerRef} className="py-12 md:py-16 bg-[#010101] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-16 gap-10 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <div className="max-w-4xl">
            <h2 className="text-6xl md:text-[6.2vw] font-[950] mb-8 tracking-[-0.04em] leading-[0.85] uppercase">
              ACTIVOS <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-700 to-zinc-800 italic font-serif normal-case tracking-normal">de alto rendimiento</span>
            </h2>
            <p className="text-zinc-500 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              Fusionamos <strong>desarrollo web profesional</strong> con visión de negocio para entregar soluciones que no solo funcionan, sino que escalan y rentabilizan tu inversión desde el primer día.
            </p>
          </div>

          <div className="relative group">
            <a 
              href="https://wa.link/uu1x7b"
              target="_blank" 
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-8 px-10 py-6 bg-blue-600 rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:scale-105 active:scale-95 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_2.5s_infinite]"></div>
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white relative z-10">AUDITORÍA SIN COMPROMISO</span>
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {servicesData.map((service, index) => (
            <ServiceCard 
              key={index} 
              {...service} 
              index={index}
              mousePos={mousePos} 
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
