import React, { useState } from 'react';
import { ViewMode, SessionData } from '../types';
import { Tldraw } from 'tldraw';
import 'tldraw/tldraw.css';

interface BoardCanvasViewProps {
  session: SessionData | null;
  onNavigate: (view: ViewMode) => void;
  onOpenShare: () => void;
}

export const BoardCanvasView: React.FC<BoardCanvasViewProps> = ({ session, onNavigate, onOpenShare }) => {
  const [boardTitle, setBoardTitle] = useState<string>(session?.partyName || 'Q3 Planning Board');
  const [isEditingTitle, setIsEditingTitle] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // Using dummy collaborators for UI matching Screen 3 (as before)
  const collaborators = [
    { id: 'user-sarah', name: 'Sarah Jenkins', initials: 'SJ', avatarBg: 'bg-[#D4AF37] text-black' },
    { id: 'user-alex', name: 'Alex K.', initials: 'AK', avatarBg: 'bg-white text-black' }
  ];

  return (
    <div className="flex flex-col w-full h-[calc(100vh-64px)] overflow-hidden relative bg-[#050505] text-white">
      {/* Top Context Bar */}
      <div className="absolute top-0 left-0 right-0 h-14 bg-[#080808]/90 backdrop-blur-md shadow-lg z-30 flex items-center justify-between px-6 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>

            {menuOpen && (
              <div className="absolute left-0 mt-2 w-56 bg-[#111111] rounded-xl shadow-2xl border border-white/10 p-2 z-50 text-xs">
                <button onClick={() => { onNavigate('landing'); setMenuOpen(false); }} className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/5 rounded-md flex items-center gap-2 cursor-pointer">
                  <span className="material-symbols-outlined text-base text-[#D4AF37]">home</span>
                  Home Landing
                </button>
                <button onClick={() => { onNavigate('new-session'); setMenuOpen(false); }} className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/5 rounded-md flex items-center gap-2 cursor-pointer">
                  <span className="material-symbols-outlined text-base text-[#D4AF37]">add_box</span>
                  New Session
                </button>
              </div>
            )}
          </div>

          <div className="h-6 w-[1px] bg-white/15"></div>

          {/* Editable Board Title */}
          {isEditingTitle ? (
            <input
              type="text"
              autoFocus
              value={boardTitle}
              onChange={(e) => setBoardTitle(e.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
              className="text-sm font-serif font-bold text-[#D4AF37] bg-[#111111] px-2 py-1 rounded outline-none border border-[#D4AF37]"
            />
          ) : (
            <div
              onClick={() => setIsEditingTitle(true)}
              className="text-sm font-serif font-bold text-white cursor-pointer hover:bg-white/5 px-2 py-1 rounded transition-colors truncate max-w-[220px]"
            >
              {boardTitle}
            </div>
          )}
        </div>

        {/* Collaborators & Share */}
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2 mr-1">
            {collaborators.map(c => (
              <div
                key={c.id}
                className={`w-8 h-8 rounded-full ${c.avatarBg} flex items-center justify-center border-2 border-[#111111] text-xs font-bold z-10 shadow-md relative`}
                title={c.name}
              >
                {c.initials}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#D4AF37] border-2 border-[#111111]"></span>
              </div>
            ))}
          </div>

          <button
            onClick={onOpenShare}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] text-black rounded text-xs uppercase tracking-[1.5px] font-semibold hover:bg-[#c29d2b] transition-all shadow-lg active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">share</span>
            Share
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas via tldraw */}
      <div className="absolute inset-0 pt-14 z-0">
        <Tldraw darkMode={true} />
      </div>
    </div>
  );
};
