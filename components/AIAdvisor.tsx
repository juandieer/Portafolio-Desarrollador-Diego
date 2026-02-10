
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const QUICK_TOPICS = [
  { label: "ROI de Software", query: "¿Cómo calculas el ROI de tus desarrollos?" },
  { label: "Automatización", query: "¿Qué procesos puedo automatizar en mi empresa?" },
  { label: "Presupuestos", query: "¿Cómo funcionan tus presupuestos a medida?" },
  { label: "Tiempos", query: "¿Cuánto tarda típicamente un proyecto SaaS?" }
];

export const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Consultor estratégico listo. ¿Qué objetivo de negocio buscamos hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  // Efecto para scroll al inicio del último mensaje
  useEffect(() => {
    if (scrollAnchorRef.current && isOpen) {
      scrollAnchorRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = async (forcedQuery?: string) => {
    const messageToSend = forcedQuery || input.trim();
    if (!messageToSend || isTyping) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: messageToSend }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, { role: 'user', text: messageToSend }].map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: `Eres el Consultor Ejecutivo de Diego. 
          REGLAS DE ORO:
          1. Sé EXTREMADAMENTE CONCISO. Máximo 35 palabras.
          2. Ve directo al valor de negocio (ROI, tiempos, escala).
          3. Si preguntan por costos, menciona que son soluciones a medida y sugiere WhatsApp.
          4. Al final de cada respuesta relevante, invita sutilmente a agendar vía WhatsApp.
          5. Tono: Ejecutivo, experto, cortante pero educado.`,
          temperature: 0.4,
        }
      });

      const aiText = response.text || "Error de red. Contacta a Diego vía WhatsApp.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "Servicio interrumpido. Consulta directa disponible en WhatsApp." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end">
      <div className={`mb-4 w-[320px] md:w-[380px] h-[500px] bg-white rounded-[2rem] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.2)] border border-zinc-100 flex flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-8 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="p-5 bg-zinc-950 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em]">Asesor IA</h4>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            aria-label="Cerrar asesor de IA"
            className="opacity-50 hover:opacity-100 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Chat Feed */}
        <div className="flex-grow overflow-y-auto p-5 space-y-4 bg-zinc-50/30">
          {messages.map((m, i) => (
            <div 
              key={i} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {/* Anchor para el scroll al inicio del mensaje */}
              <div ref={i === messages.length - 1 ? scrollAnchorRef : null} className="absolute -mt-20" />
              
              <div className={`max-w-[90%] p-3.5 rounded-2xl text-[13px] leading-tight ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-zinc-800 border border-zinc-100 shadow-sm'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-zinc-100 p-3 rounded-2xl flex gap-1">
                <div className="w-1 h-1 bg-zinc-300 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-zinc-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-zinc-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* Quick Topics & Input */}
        <div className="bg-white border-t border-zinc-50 p-4">
          {!isTyping && messages.length < 5 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {QUICK_TOPICS.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(topic.query)}
                  aria-label={`Preguntar sobre ${topic.label}`}
                  className="text-[9px] font-black uppercase tracking-widest px-3 py-2 bg-zinc-50 border border-zinc-100 rounded-full text-zinc-500 hover:border-blue-500 hover:text-blue-600 transition-all active:scale-95"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          )}
          
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Consulta estratégica..."
              aria-label="Escribe tu consulta"
              className="flex-grow bg-zinc-100 rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-1 focus:ring-zinc-200 transition-all"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              aria-label="Enviar mensaje"
              className="w-9 h-9 rounded-xl bg-zinc-950 text-white flex items-center justify-center transition-transform active:scale-90 disabled:opacity-20"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* FAB Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Cerrar chat de IA" : "Abrir asesor de IA estratégico"}
        className="w-14 h-14 rounded-full bg-zinc-950 text-white flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-90"
      >
        {isOpen ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
        ) : (
          <div className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
          </div>
        )}
      </button>
    </div>
  );
};
