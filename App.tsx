
import React, { useState, useMemo } from 'react';
import { Page } from './types';
import { RULES, HIGHLIGHTS } from './constants';
import Navbar from './Navbar';
import PazAssistant from './PazAssistant';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showBird, setShowBird] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const changePage = (page: Page) => {
    if (page === currentPage || isTransitioning) return;
    setIsTransitioning(true);
    setShowBird(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
    }, 600);
    setTimeout(() => {
      setIsTransitioning(false);
      setShowBird(false);
    }, 1200);
  };

  const filteredRules = useMemo(() => {
    return RULES.filter(cat => {
      const matchesCategory = selectedCategory ? cat.title === selectedCategory : true;
      const matchesSearch = searchQuery 
        ? cat.rules.some(r => r.toLowerCase().includes(searchQuery.toLowerCase())) || 
          cat.title.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    }).map(cat => ({
      ...cat,
      rules: searchQuery 
        ? cat.rules.filter(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
        : cat.rules
    }));
  }, [searchQuery, selectedCategory]);

  const renderHome = () => (
    <div className="animate-fadeIn">
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
          <img src="https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover opacity-30 grayscale" alt="City" />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-600 text-black font-black text-[10px] uppercase rounded mb-6 tracking-widest">ESTADO DE PAZ</div>
          <h1 className="text-6xl md:text-[8rem] font-oswald font-bold leading-[0.85] mb-8 text-white uppercase">A PAZ QUE VOCÊ <br/><span className="text-orange-600">MERECE.</span></h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-md mb-10 leading-relaxed border-l-4 border-orange-600 pl-6">O melhor servidor de Roleplay do Brasil. Viva sua história com propósito na PAZ CITY.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => changePage(Page.Store)} className="bg-orange-600 hover:bg-orange-500 text-black px-10 py-4 rounded-xl font-oswald font-bold text-xl transition-all active:scale-95">LOJA VIRTUAL</button>
            <button onClick={() => changePage(Page.Rules)} className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 px-10 py-4 rounded-xl font-oswald font-bold text-xl transition-all active:scale-95">REGRAS</button>
          </div>
        </div>
      </section>
      <section className="py-20 bg-black/80 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {HIGHLIGHTS.map((s, i) => (
            <div key={i} className="text-center group">
               <div className="text-orange-600 font-oswald text-5xl md:text-6xl font-black mb-2 tracking-tighter transition-all group-hover:text-white group-hover:scale-110">{s.value}</div>
               <div className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderRules = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fadeIn">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-oswald font-bold mb-4 uppercase">CENTRAL DE <span className="text-orange-600">LEIS</span></h1>
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mb-12">Última atualização: 12/01/2026</p>
        
        <div className="max-w-2xl mx-auto relative mb-12">
          <input 
            type="text" 
            placeholder="Pesquisar regra (ex: RDM, Assalto, Polícia)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-5 px-8 text-white focus:outline-none focus:border-orange-600 transition-all font-medium shadow-2xl"
          />
          <i className="fa-solid fa-magnifying-glass absolute right-8 top-1/2 -translate-y-1/2 text-zinc-500"></i>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          <button 
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${!selectedCategory ? 'bg-orange-600 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'}`}
          >
            Todas
          </button>
          {RULES.map(cat => (
            <button 
              key={cat.title}
              onClick={() => setSelectedCategory(cat.title)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${selectedCategory === cat.title ? 'bg-orange-600 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'}`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredRules.map((cat, i) => (
          <div key={i} className="bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800 hover:border-orange-600/30 transition-all group flex flex-col">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-black transition-all">
                  <i className={`fa-solid ${cat.icon} text-xl`}></i>
               </div>
               <h3 className="text-xl font-oswald font-bold uppercase tracking-widest">{cat.title}</h3>
            </div>
            <ul className="space-y-4 flex-1">
              {cat.rules.map((r, ri) => (
                <li key={ri} className="flex gap-4 text-zinc-400 text-sm leading-relaxed border-b border-zinc-800/50 pb-4 last:border-0">
                  <span className="text-orange-600 font-black">•</span> {r}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStore = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fadeIn">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-oswald font-bold mb-4 uppercase tracking-tighter">LOJA <span className="text-orange-600">VIP</span></h1>
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">TRANSFORME SUA JORNADA NA CIDADE DA PAZ</p>
      </div>

      <div className="mb-24 flex justify-center">
        <div 
          className="relative group cursor-pointer w-full max-w-4xl"
          onClick={() => { navigator.clipboard.writeText('PAZ50'); alert('CUPOM PAZ50 COPIADO COM SUCESSO!'); }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600 rounded-[3rem] blur opacity-40 group-hover:opacity-100 transition duration-500"></div>
          
          <div className="relative bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 md:p-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1 text-center md:text-left z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-600 text-black font-black text-[11px] uppercase rounded-full mb-6 tracking-[0.2em] animate-pulse">
                OFERTA EXCLUSIVA
              </div>
              <h2 className="text-5xl md:text-7xl font-oswald font-black text-white uppercase mb-4 leading-none">
                CUPOM: <span className="text-orange-600">PAZ50</span>
              </h2>
              <p className="text-zinc-400 text-xl font-bold uppercase tracking-widest leading-relaxed">
                APROVEITE <span className="text-white">50% DE DESCONTO</span> <br/>
                EM TODOS OS NOSSOS PRODUTOS VIP.
              </p>
              <div className="mt-8 flex items-center gap-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                <i className="fa-solid fa-clock"></i> VÁLIDO POR TEMPO LIMITADO
              </div>
            </div>

            <div className="relative z-10 shrink-0">
              <div className="w-56 h-56 md:w-72 md:h-72 bg-black/50 backdrop-blur-xl rounded-full border-2 border-orange-600 flex flex-col items-center justify-center group-hover:scale-105 transition-transform">
                 <div className="text-orange-600 font-oswald text-8xl font-black">50%</div>
                 <div className="text-[12px] font-black uppercase text-white tracking-[0.4em]">OFF</div>
                 <div className="absolute -bottom-4 bg-orange-600 text-black px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest group-hover:bg-white transition-colors">COPIAR</div>
              </div>
            </div>
            <div className="absolute -bottom-10 -left-10 opacity-5 text-[15rem] font-black pointer-events-none text-white select-none">PAZ</div>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <div className="flex items-center gap-6 mb-12">
          <h3 className="text-3xl font-oswald font-bold uppercase tracking-tighter text-white">PRODUTOS <span className="text-orange-600">EM DESTAQUE</span></h3>
          <div className="h-px flex-1 bg-gradient-to-r from-zinc-800 to-transparent"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-zinc-900/40 rounded-[2.5rem] border border-zinc-800 overflow-hidden relative flex items-center justify-center border-dashed group-hover:border-orange-600/30 transition-all duration-500">
                <div className="flex flex-col items-center gap-5 transform group-hover:scale-110 transition-transform duration-500">
                  <div className="w-20 h-20 rounded-3xl bg-zinc-800/50 flex items-center justify-center group-hover:bg-orange-600/10">
                    <i className="fa-solid fa-gem text-3xl text-zinc-700 group-hover:text-orange-600"></i>
                  </div>
                  <div className="text-center">
                    <p className="text-[11px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-1">PRODUTO VIP</p>
                    <p className="text-zinc-500 font-bold text-sm tracking-tight">LANÇAMENTO EM BREVE</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  <span className="bg-orange-600 text-black px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">SAIBA MAIS</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderInfo = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 animate-fadeIn">
      <div className="text-center mb-16">
        <h1 className="text-6xl md:text-7xl font-oswald font-bold text-white mb-6 uppercase tracking-tighter">A CIDADE DA <span className="text-orange-600">PAZ</span></h1>
        <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full mb-20"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <div className="bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800 hover:border-orange-600/20 transition-all group">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-black"><i className="fa-solid fa-dove text-2xl"></i></div>
            <h2 className="text-3xl font-oswald font-bold text-white uppercase">🕊️ PROPÓSITO</h2>
          </div>
          <p className="text-zinc-400 text-lg leading-relaxed font-medium">
            Criar uma cidade de GTA RP onde o entretenimento caminhe junto com o propósito, promovendo um roleplay imersivo, respeitoso e transformador. 
            <br/><br/>
            <span className="text-orange-600 font-bold italic">Na Paz City, o jogo é diversão, mas os valores são reais.</span>
          </p>
        </div>
        <div className="bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800 hover:border-orange-600/20 transition-all group">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center text-black"><i className="fa-solid fa-earth-americas text-2xl"></i></div>
            <h2 className="text-3xl font-oswald font-bold text-white uppercase">🌍 VISÃO</h2>
          </div>
          <p className="text-zinc-400 text-lg leading-relaxed font-medium">
            Ser reconhecida como uma cidade referência em GTA RP, destacando-se pela qualidade do roleplay e pela organização sólida.
            <br/><br/>
            <span className="text-white font-bold italic">Unir RP sério e princípios sólidos é a nossa missão.</span>
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-grunge">
      <div className={`transition-overlay ${isTransitioning ? 'active' : ''}`}></div>
      {showBird && <div className="dove-flyer"><i className="fa-solid fa-dove"></i></div>}
      <Navbar currentPage={currentPage} setCurrentPage={changePage} />
      <main className="min-h-screen">
        {currentPage === Page.Home && renderHome()}
        {currentPage === Page.Rules && renderRules()}
        {currentPage === Page.Store && renderStore()}
        {currentPage === Page.Info && renderInfo()}
      </main>
      <footer className="py-20 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
           <div className="flex items-center justify-center gap-2 mb-8 text-orange-600">
              <div className="bg-orange-600/10 h-10 w-10 rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-dove text-orange-600 text-xl"></i>
              </div>
              <span className="font-oswald text-2xl font-bold tracking-tighter text-white">PAZ <span className="text-orange-600">CITY</span></span>
           </div>
           <p className="text-zinc-700 text-[10px] font-black tracking-[0.6em] uppercase">© 2026 • O JOGO É DIVERSÃO, MAS OS VALORES SÃO REAIS</p>
        </div>
      </footer>
      <PazAssistant />
    </div>
  );
};

export default App;
