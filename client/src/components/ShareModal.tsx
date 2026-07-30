import React, { useState } from 'react';
import { SessionData } from '../types';

interface ShareModalProps {
  session: SessionData | null;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ session, onClose }) => {
  const [copied, setCopied] = useState(false);
  const code = session?.code || 'WL2026';
  const shareUrl = `${window.location.origin}/join?code=${code}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#111111] text-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-white/10 flex flex-col gap-6 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div>
            <h3 className="font-serif text-lg text-white">Share Session</h3>
            <p className="text-xs text-white/60">Invite collaborators to "{session?.partyName || 'Q3 Planning Board'}"</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white p-1 rounded-md cursor-pointer">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* 6-Digit Code Badge */}
        <div className="flex flex-col items-center gap-2 bg-[#080808] p-4 rounded-xl border border-white/10">
          <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]">Workspace Code</span>
          <div className="text-3xl font-mono font-bold tracking-[0.3em] text-[#D4AF37] bg-[#111111] px-6 py-2 rounded-lg border border-[#D4AF37]/40 shadow-inner">
            {code}
          </div>
        </div>

        {/* Share Link Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[2px]">Direct Link</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              readOnly 
              value={shareUrl} 
              className="flex-1 bg-[#080808] text-xs px-3 py-2.5 rounded-lg border border-white/15 text-white/90 outline-none"
            />
            <button 
              onClick={handleCopy}
              className="bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-lg hover:bg-[#c29d2b] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">{copied ? 'check' : 'content_copy'}</span>
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Simulated QR Code */}
        <div className="flex items-center justify-between bg-[#080808] p-4 rounded-xl border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#111111] rounded-lg flex items-center justify-center border border-[#D4AF37]/40">
              <span className="material-symbols-outlined text-2xl text-[#D4AF37]">qr_code_2</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Scan & Join</p>
              <p className="text-[11px] text-white/50">Quick join via mobile camera</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/30">Active</span>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-[2px] py-3 rounded-lg hover:bg-[#c29d2b] cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
