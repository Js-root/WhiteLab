import React from 'react';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate?: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#080808] border-t border-white/10 py-12 mt-12 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <img 
                alt="WhiteLab logo" 
                className="h-6 w-fit object-contain filter invert brightness-200" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLusn50DboJ_3tD4tilFw1TZPQVzhuOxGJdHBAwUMcVAodMjynNam1Uy45hoGK7oECdyL7Kwfm8Jk5cr7z6J7rPdvMxjJ0ckdNlegvOK5vfnDSkwUrQV2NFCWLoI0fowSn-EcHqPCERKzf0Lhec_329hQNN6VTq5l7uNBMxb6q85Bgyzy2s4p0Up_ZjSoHUP5X6833uD5AW1fqkYBYg9Fg-YYGcIcPCbe8okZvqcBJpQeOPyvsZlZKJVPVUD"
              />
              <span className="font-serif tracking-[2px] text-sm text-[#D4AF37] font-bold uppercase">WhiteLab</span>
            </div>
            <p className="text-xs text-white/50 max-w-[200px] leading-relaxed">
              Precision-engineered visual collaboration tools for high-performance teams.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xs text-[#D4AF37] font-semibold uppercase tracking-[2px] mb-1">Product</h4>
            <button onClick={() => onNavigate?.('landing')} className="text-xs text-white/60 hover:text-white transition-colors text-left cursor-pointer">Product Overview</button>
            <button onClick={() => onNavigate?.('board')} className="text-xs text-white/60 hover:text-white transition-colors text-left cursor-pointer">Interactive Canvas</button>
            <button onClick={() => onNavigate?.('new-session')} className="text-xs text-white/60 hover:text-white transition-colors text-left cursor-pointer">Create Workspace</button>
            <button onClick={() => onNavigate?.('join-party')} className="text-xs text-white/60 hover:text-white transition-colors text-left cursor-pointer">Join Session</button>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xs text-[#D4AF37] font-semibold uppercase tracking-[2px] mb-1">Resources</h4>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Documentation</a>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Guides</a>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Community</a>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xs text-[#D4AF37] font-semibold uppercase tracking-[2px] mb-1">Company</h4>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">About</a>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Careers</a>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Blog</a>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xs text-[#D4AF37] font-semibold uppercase tracking-[2px] mb-1">Legal</h4>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Terms</a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40">
          <p className="text-xs">© 2026 WhiteLab. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-lg cursor-pointer hover:text-[#D4AF37] transition-colors" title="Language">language</span>
            <span className="material-symbols-outlined text-lg cursor-pointer hover:text-[#D4AF37] transition-colors" title="Network">hub</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
