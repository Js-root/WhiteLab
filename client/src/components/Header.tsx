import React from 'react';
import { ViewMode } from '../types';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [profileOpen, setProfileOpen] = React.useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#080808]/90 backdrop-blur-xl border-b border-white/10 transition-all duration-300">
      <div className="h-16 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img 
            alt="WhiteLab logo" 
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105 filter invert brightness-200 contrast-125" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLusn50DboJ_3tD4tilFw1TZPQVzhuOxGJdHBAwUMcVAodMjynNam1Uy45hoGK7oECdyL7Kwfm8Jk5cr7z6J7rPdvMxjJ0ckdNlegvOK5vfnDSkwUrQV2NFCWLoI0fowSn-EcHqPCERKzf0Lhec_329hQNN6VTq5l7uNBMxb6q85Bgyzy2s4p0Up_ZjSoHUP5X6833uD5AW1fqkYBYg9Fg-YYGcIcPCbe8okZvqcBJpQeOPyvsZlZKJVPVUD"
          />
          <span className="font-serif text-lg tracking-[3px] uppercase font-bold text-[#D4AF37]">WhiteLab</span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => onNavigate('landing')}
            className={`text-xs uppercase tracking-[2px] font-medium transition-colors ${
              currentView === 'landing' ? 'text-[#D4AF37] font-bold border-b-2 border-[#D4AF37] pb-0.5' : 'text-white/60 hover:text-white'
            }`}
          >
            Product
          </button>
          <button 
            onClick={() => onNavigate('board')}
            className={`text-xs uppercase tracking-[2px] font-medium transition-colors ${
              currentView === 'board' ? 'text-[#D4AF37] font-bold border-b-2 border-[#D4AF37] pb-0.5' : 'text-white/60 hover:text-white'
            }`}
          >
            Canvas Board
          </button>
          <button 
            onClick={() => onNavigate('new-session')}
            className={`text-xs uppercase tracking-[2px] font-medium transition-colors ${
              currentView === 'new-session' ? 'text-[#D4AF37] font-bold border-b-2 border-[#D4AF37] pb-0.5' : 'text-white/60 hover:text-white'
            }`}
          >
            New Session
          </button>
          <button 
            onClick={() => onNavigate('join-party')}
            className={`text-xs uppercase tracking-[2px] font-medium transition-colors ${
              currentView === 'join-party' ? 'text-[#D4AF37] font-bold border-b-2 border-[#D4AF37] pb-0.5' : 'text-white/60 hover:text-white'
            }`}
          >
            Join Party
          </button>
        </nav>

        {/* Actions & Profile */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('new-session')}
            className="hidden md:block bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-[2px] px-5 py-2 rounded-sm hover:bg-[#c29d2b] transition-all active:scale-[0.98] shadow-sm cursor-pointer"
          >
            START FREE
          </button>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="relative flex items-center justify-center rounded-full focus:outline-none ring-2 ring-transparent focus:ring-[#D4AF37]"
            >
              <img 
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-[#D4AF37]/50 object-cover" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLsx6UWQysdEMqLJOVQmy1eb3CS2CIAnpLNCnccACmRkuLs1W9uhtMClGDy97ygSVCPMjCXFnvoe0BmGPbchbgi0QLA1UCKGrYX-y0rqReuHwfOgBrejOCzasngskX1bFiEsa0Sp95mD1TnwGdYgrvSAggVdnQot--VPg8UJMkSda43VQQ7G03GuIT7SPrF_jCCswNT9erRAVn1KcH0GFlRejIAEAVkCPxAMm2L-JN5e09DZwSs5JvhNkPQA"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#111111] rounded-lg shadow-2xl border border-white/10 p-2 z-50 text-sm">
                <div className="px-3 py-2 border-b border-white/10">
                  <p className="font-semibold text-white">Sarah Jenkins</p>
                  <p className="text-xs text-white/50">sarah@whitelab.io</p>
                </div>
                <div className="py-1">
                  <button 
                    onClick={() => { onNavigate('board'); setProfileOpen(false); }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-white/80 hover:text-white hover:bg-white/5 rounded flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base text-[#D4AF37]">grid_view</span>
                    Open Canvas
                  </button>
                  <button 
                    onClick={() => { onNavigate('new-session'); setProfileOpen(false); }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-white/80 hover:text-white hover:bg-white/5 rounded flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base text-[#D4AF37]">add_box</span>
                    New Session
                  </button>
                  <button 
                    onClick={() => { onNavigate('join-party'); setProfileOpen(false); }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-white/80 hover:text-white hover:bg-white/5 rounded flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base text-[#D4AF37]">group_add</span>
                    Join Session Code
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
