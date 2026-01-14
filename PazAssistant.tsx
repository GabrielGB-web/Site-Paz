
import React, { useState, useRef, useEffect } from 'react';
import { askPazAssistant } from './geminiService';

const PazAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: "E aí, morador! Sou o Guia da Paz. Precisa de ajuda com as leis da cidade?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { text: msg, isBot: false }]);
    setIsLoading(true);
    const res = await askPazAssistant(msg);
    setMessages(prev => [...prev, { text: res, isBot: true }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-zinc-900 border border-orange-600/30 rounded-2xl w-[320px] sm:w-[380px] flex flex-col shadow-2xl overflow-hidden animate-fadeIn" style={{ maxHeight: 'calc(100vh - 100px)', height: '480px' }}>
          <div className="bg-orange-600 p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-black p-2 rounded-full h-8 w-8 flex items-center justify-center">
                <i className="fa-solid fa-dove text-orange-600 text-xs"></i>
              </div>
              <span className="font-oswald font-bold text-black uppercase text-sm">GUIA DA PAZ</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="bg-black/10 hover:bg-black/20 text-black h-8 w-8 rounded-full flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm ${
                  m.isBot ? 'bg-zinc-800 text-zinc-200 rounded-tl-none border-l-2 border-orange-600' : 'bg-orange-600 text-black font-bold rounded-tr-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="p-3 bg-zinc-900 border-t border-zinc-800 shrink-0">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Dúvida?"
                className="flex-1 bg-black border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-600"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-orange-600 text-black px-4 rounded-lg hover:bg-orange-500"
              >
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-orange-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all orange-glow"
        >
          <i className="fa-solid fa-comment-dots text-2xl text-black"></i>
        </button>
      )}
    </div>
  );
};

export default PazAssistant;
