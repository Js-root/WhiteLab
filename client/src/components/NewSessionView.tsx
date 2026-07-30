import React, { useState } from 'react';
import { ViewMode, SessionType, PrivacyType, SessionData } from '../types';

interface NewSessionViewProps {
  onNavigate: (view: ViewMode) => void;
  onCreateSession: (session: SessionData) => void;
}

export const NewSessionView: React.FC<NewSessionViewProps> = ({ onNavigate, onCreateSession }) => {
  const [partyName, setPartyName] = useState<string>('Q3 Roadmap Planning');
  const [sessionType, setSessionType] = useState<SessionType>('brainstorming');
  const [privacy, setPrivacy] = useState<PrivacyType>('open');
  const [maxMembers, setMaxMembers] = useState<number>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partyName.trim()) return;

    // Generate random 6-character party code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const newSession: SessionData = {
      id: `session-${Date.now()}`,
      code,
      partyName,
      sessionType,
      privacy,
      maxMembers,
      createdAt: new Date().toISOString()
    };

    onCreateSession(newSession);
    onNavigate('board');
  };

  const sliderPercent = ((maxMembers - 1) / 9) * 100;

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-64px)] items-center justify-center bg-[#050505] text-white px-6 py-12">
      <div className="relative w-full max-w-md">
        {/* Glow backdrop effect */}
        <div className="absolute -inset-1 bg-gradient-to-br from-[#D4AF37]/20 via-white/5 to-transparent blur-2xl opacity-50 rounded-3xl pointer-events-none"></div>

        {/* Card */}
        <div className="relative bg-[#111111] rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
          <div className="px-8 pt-8 pb-4">
            <h1 className="text-2xl font-serif text-white mb-1">New Session</h1>
            <p className="text-xs text-white/60">Initialize a new workspace for your team.</p>
          </div>

          <form onSubmit={handleSubmit} className="px-8 pb-8 flex flex-col gap-6">
            {/* Party Name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]" htmlFor="party-name">
                Party Name
              </label>
              <input
                id="party-name"
                type="text"
                value={partyName}
                onChange={(e) => setPartyName(e.target.value)}
                placeholder="e.g. Q3 Roadmap Planning"
                required
                className="w-full bg-[#080808] text-white text-sm py-3 px-4 rounded-lg border border-white/15 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all placeholder:text-white/30"
              />
            </div>

            {/* Session Type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]" htmlFor="session-type">
                Session Type
              </label>
              <div className="relative">
                <select
                  id="session-type"
                  value={sessionType}
                  onChange={(e) => setSessionType(e.target.value as SessionType)}
                  className="w-full appearance-none bg-[#080808] text-white text-sm py-3 pl-4 pr-10 rounded-lg border border-white/15 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all cursor-pointer"
                >
                  <option value="brainstorming" className="bg-[#111111] text-white">Brainstorming</option>
                  <option value="planning" className="bg-[#111111] text-white">Strategic Planning</option>
                  <option value="retrospective" className="bg-[#111111] text-white">Retrospective</option>
                  <option value="design-critique" className="bg-[#111111] text-white">Design Critique</option>
                  <option value="blank" className="bg-[#111111] text-white">Blank Canvas</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>

            {/* Privacy */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]">
                Privacy
              </span>
              <div className="flex gap-4">
                <label className="flex-1 cursor-pointer group">
                  <input
                    type="radio"
                    name="privacy"
                    value="open"
                    checked={privacy === 'open'}
                    onChange={() => setPrivacy('open')}
                    className="sr-only"
                  />
                  <div className={`w-full flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${
                    privacy === 'open' 
                      ? 'bg-[#D4AF37] border-[#D4AF37] text-black font-semibold' 
                      : 'bg-[#080808] border-white/15 text-white/60 hover:bg-white/5'
                  }`}>
                    <span className="material-symbols-outlined mb-1 text-xl">public</span>
                    <span className="text-xs text-center uppercase tracking-wider">Open</span>
                  </div>
                </label>

                <label className="flex-1 cursor-pointer group">
                  <input
                    type="radio"
                    name="privacy"
                    value="invite-only"
                    checked={privacy === 'invite-only'}
                    onChange={() => setPrivacy('invite-only')}
                    className="sr-only"
                  />
                  <div className={`w-full flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${
                    privacy === 'invite-only' 
                      ? 'bg-[#D4AF37] border-[#D4AF37] text-black font-semibold' 
                      : 'bg-[#080808] border-white/15 text-white/60 hover:bg-white/5'
                  }`}>
                    <span className="material-symbols-outlined mb-1 text-xl">lock</span>
                    <span className="text-xs text-center uppercase tracking-wider">Invite Only</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Max Members */}
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]" htmlFor="max-members">
                  Max Members
                </label>
                <span className="text-xs font-bold bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-2.5 py-0.5 rounded-full text-[#D4AF37]">
                  {maxMembers}
                </span>
              </div>
              <div className="relative w-full h-2.5 bg-[#080808] border border-white/10 rounded-full overflow-hidden shadow-inner">
                <div 
                  className="absolute top-0 left-0 h-full bg-[#D4AF37] rounded-full transition-all duration-150"
                  style={{ width: `${sliderPercent}%` }}
                ></div>
                <input
                  id="max-members"
                  type="range"
                  min="1"
                  max="10"
                  value={maxMembers}
                  onChange={(e) => setMaxMembers(parseInt(e.target.value))}
                  className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <div className="flex justify-between text-xs text-white/40">
                <span>1</span>
                <span>10</span>
              </div>
            </div>

            {/* Form Actions */}
            <div className="mt-4 pt-6 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="text-xs font-semibold text-white/60 hover:text-white transition-colors uppercase tracking-[2px] px-3 py-2 rounded hover:bg-white/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-[2px] px-6 py-3 rounded hover:bg-[#c29d2b] transition-all active:scale-[0.98] shadow-lg cursor-pointer"
              >
                <span>Create Session</span>
                <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
