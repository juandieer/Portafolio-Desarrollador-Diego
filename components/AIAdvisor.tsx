
import { GoogleGenAI } from "@google/genai";
import React, { useState, useRef, useEffect } from 'react';

const QUICK_TOPICS = [
  { label: "ROI de Software", query: "¿Cómo calculas el ROI de tus desarrollos?" },
  { label: "Automatización", query: "¿Qué procesos puedo automatizar en mi empresa?" },
  { label: "Presupuestos", query: "¿Cómo funcionan tus presupuestos a medida?" },
  { label: "Tiempos", query: "¿Cuánto tarda típicamente un proyecto SaaS?" }
];

export const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [needsKey, setNeedsKey] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Consultor estratégico de Diego listo. ¿Qué objetivo de negocio buscamos hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  // Verificación de salud de la conexión
  useEffect(() => {
    const checkKeyStatus = async () => {
      if (typeof window !== 'undefined' && (window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        // Si no hay clave en el sistema y no hay clave en variables de entorno, marcar como necesario
        if (!hasKey && !process.env.API_KEY) {
          setNeedsKey(true);
        }
      } else if (!process.env.API_KEY) {
        setNeedsKey(true);
      }
    };
    checkKeyStatus();
  }, []);

  useEffect(() => {
    if (scrollAnchorRef.current && isOpen) {
      scrollAnchorRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [messages, isTyping, isOpen]);

  const handleOpenSelectKey = async () => {
    if (typeof window !== 'undefined' && (window as any).aistudio) {
      await (window as any).aistudio.openSelectKey();
      // Tras abrir el selector, intentamos desbloquear el UI inmediatamente
      setNeedsKey(false);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: '¡Conexión de Nivel 1 detectada! Ya puedes realizar tus consultas estratégicas.' 
      }]);
    }
  };

  const handleSend = async (forcedQuery?: string) => {
    const messageToSend = forcedQuery || input.trim();
    if (!messageToSend || isTyping) return;

    // Si aún no tenemos clave, forzamos la configuración
    if (!process.env.API_KEY && needsKey) {
      handleOpenSelectKey();
      return;
    }

    const userMessage = { role: 'user' as const, text: messageToSend };
    setInput('');
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Creamos la instancia con la clave actual (sea de Vercel o del Selector)
      const apiKey = process.env.API_KEY;
      if (!apiKey) throw new Error("API key is still missing");

      const ai = new GoogleGenAI({ apiKey });
      
      const history = messages
        .filter((m, idx) => !(idx === 0 && m.role === 'ai'))
        .map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        }));

      history.push({
        role: 'user',
        parts: [{ text: userMessage.text }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: history,
        config: {
          systemInstruction: "Eres el Consultor Ejecutivo de JDie (Diego). Tu tono es serio, profesional y enfocado a resultados de negocio. Sé breve. Si preguntan costes, diles que Diego dará presupuesto exacto tras una breve auditoría por WhatsApp.",
          temperature: 0.6,
        }
      });

      const aiText = response.text || "Diego puede darte una respuesta técnica más profunda por WhatsApp.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      
      if (error.message?.includes("entity was not found") || error.message?.includes("API key")) {
        setNeedsKey(true);
        setMessages(prev => [...prev, { 
          role: 'ai', 
          text: "Parece que la clave no se ha propagado correctamente. Por favor, pulsa el botón 'RECONECTAR' arriba para refrescar la sesión." 
        }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'ai', 
          text: "Hubo un pequeño retraso en la red. Inténtalo de nuevo en unos segundos o escríbenos directamente." 
        }]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end">
      <div className={`mb-4 w-[320px] md:w-[380px] h-[520px] bg-white rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.25)] border border-zinc-100 flex flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-8 pointer-events-none'}`}>
        
        {/* Header Pro */}
        <div className="p-6 bg-zinc-950 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={`w-2 h-2 ${needsKey ? 'bg-amber-500' : 'bg-blue-500 animate-ping'} rounded-full absolute inset-0`}></div>
              <div className={`w-2 h-2 ${needsKey ? 'bg-amber-500' : 'bg-blue-500'} rounded-full relative`}></div>
            </div>
            <div className="flex flex-col">
              <h4 className="text-[9px] font-black uppercase tracking-[0.2em] leading-none">Intelligence Hub</h4>
              <span className="text-[7px] text-zinc-500 font-bold uppercase tracking-widest mt-1">
                {needsKey ? 'Pending Auth' : 'JDie Engine v2.0'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleOpenSelectKey}
              className={`text-[8px] font-black px-3 py-1.5 rounded-full transition-all uppercase tracking-widest border ${needsKey ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:bg-white/10'}`}
            >
              {needsKey ? 'Conectar' : 'Reconectar'}
            </button>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {/* Chat Feed */}
        <div className="flex-grow overflow-y-auto p-6 space-y-5 bg-zinc-50/50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div ref={i === messages.length - 1 ? scrollAnchorRef : null} className="absolute -mt-24" />
              <div className={`max-w-[85%] p-4 rounded-2xl text-[12px] leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-[#0038FF] text-white' : 'bg-white text-zinc-800 border border-zinc-100 font-medium'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-zinc-100 px-4 py-3 rounded-2xl flex gap-1.5 items-center shadow-sm">
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white p-5 border-t border-zinc-100 shrink-0">
          {messages.length < 3 && !isTyping && (
            <div className="flex flex-wrap gap-2 mb-4">
              {QUICK_TOPICS.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(topic.query)}
                  className="text-[8px] font-black uppercase tracking-widest px-3 py-2 bg-white border border-zinc-200 rounded-full text-zinc-500 hover:border-blue-600 hover:text-blue-600 transition-all"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          )}
          
          <div className="flex gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={needsKey ? "Pulsa Conectar arriba..." : "Consulta estratégica..."}
              className="flex-grow bg-zinc-100 rounded-2xl px-5 py-3.5 text-xs outline-none focus:ring-1 focus:ring-blue-600/30 transition-all font-medium"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="w-12 h-12 rounded-2xl bg-zinc-950 text-white flex items-center justify-center hover:bg-blue-600 transition-all disabled:opacity-10"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Pulsador Principal */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 ${isOpen ? 'bg-zinc-950 text-white rotate-180' : 'bg-[#0038FF] text-white'}`}
      >
        {isOpen ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
        ) : (
          <div className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            {needsKey && <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white animate-pulse"></div>}
          </div>
        )}
      </button>
    </div>
  );
};