
import React from 'react';
import { Page } from './types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: Page.Home, label: 'Início' },
    { id: Page.Rules, label: 'Regras' },
    { id: Page.Store, label: 'Loja' },
    { id: Page.Info, label: 'Informações' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-orange-600/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setCurrentPage(Page.Home)}
        >
          <div className="bg-orange-600 h-10 w-10 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
            <i className="fa-solid fa-dove text-black text-xl"></i>
          </div>
          <span className="font-oswald text-2xl font-bold tracking-tighter text-white">
            PAZ <span className="text-orange-600">CITY</span>
          </span>
        </div>

        <div className="flex gap-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                currentPage === item.id 
                  ? 'bg-orange-600/10 text-orange-600 border border-orange-600/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
