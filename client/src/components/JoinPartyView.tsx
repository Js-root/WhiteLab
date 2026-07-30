import React, { useState } from 'react';
import { ViewMode, SessionData } from '../types';

interface JoinPartyViewProps {
  onNavigate: (view: ViewMode) => void;
  onJoinSession: (sessionCode: string) => void;
  activeSession?: SessionData | null;
}

export const JoinPartyView: React.FC<JoinPartyViewProps> = ({ onNavigate, onJoinSession, activeSession }) => {
  const [code, setCode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [scanning, setScanning] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (val.length <= 6) {
      setCode(val);
      setErrorMsg('');
    }
  };

  const handleJoin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (code.length !== 6) {
      setErrorMsg('Please enter a valid 6-digit code');
      return;
    }

    onJoinSession(code);
    onNavigate('board');
  };

  const handleSimulateQrScan = () => {
    setScanning(true);
    setTimeout(() => {
      const mockCode = activeSession?.code || 'WL2026';
      setCode(mockCode);
      setScanning(false);
      setShowQrModal(false);
      onJoinSession(mockCode);
      onNavigate('board');
    }, 2000);
  };

  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-64px)] items-center justify-center p-6 relative overflow-hidden bg-[#050505] text-white">
      {/* Ambient Background Elements */}
      <div className="absolute -top-1/4 -right-1/4 w-3/4 h-3/4 bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-3/4 h-3/4 bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative w-full max-w-md z-10">
        {/* Floating Card */}
        <div className="bg-[#111111] rounded-2xl shadow-2xl p-8 flex flex-col gap-6 border border-white/10 transform transition-transform hover:scale-[1.005] duration-500">
          {/* Header section */}
          <div className="flex flex-col items-center text-center gap-2 mb-2">
            <div className="w-16 h-16 rounded-full bg-[#080808] border border-[#D4AF37]/40 flex items-center justify-center mb-2 shadow-lg ring-4 ring-[#111111] relative">
              <span className="material-symbols-outlined text-[#D4AF37] text-2xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                group_add
              </span>
              {/* Decorative micro pulse */}
              <div className="absolute inset-0 rounded-full border border-[#D4AF37]/30 animate-ping"></div>
            </div>
            <h1 className="text-3xl font-serif text-white tracking-tight">Join Party</h1>
            <p className="text-xs text-white/60 max-w-[280px]">
              Enter the 6-digit invite code from your host to enter the workspace.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleJoin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 relative group">
              <div className="relative w-full overflow-hidden rounded-xl bg-[#080808] border border-white/20 focus-within:border-[#D4AF37] focus-within:ring-1 focus-within:ring-[#D4AF37] transition-all duration-300">
                <input
                  id="invite-code-input"
                  type="text"
                  maxLength={6}
                  value={code}
                  onChange={handleInputChange}
                  placeholder="000000"
                  autoComplete="off"
                  className="w-full bg-transparent font-semibold text-3xl text-center text-white placeholder:text-white/20 py-4 outline-none tracking-[0.4em] focus:tracking-[0.4em] transition-all duration-300 uppercase"
                />
              </div>

              {/* Feedback message */}
              <div className={`h-6 flex items-center justify-center transition-opacity duration-200 ${errorMsg ? 'opacity-100' : 'opacity-0'}`}>
                <span className="material-symbols-outlined text-red-400 text-sm mr-1">error</span>
                <span className="text-xs text-red-400 font-medium">{errorMsg}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <button
                type="submit"
                disabled={code.length !== 6}
                className="w-full bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-[2px] py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] hover:bg-[#c29d2b] shadow-xl disabled:opacity-40 disabled:cursor-not-allowed group overflow-hidden relative cursor-pointer"
              >
                <span>JOIN NOW</span>
                <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform duration-300">
                  arrow_forward
                </span>
              </button>

              <div className="flex items-center justify-center gap-4 my-2">
                <div className="h-px bg-white/10 flex-1"></div>
                <span className="text-xs text-white/40 uppercase tracking-widest font-semibold">or</span>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>

              <button
                type="button"
                onClick={() => setShowQrModal(true)}
                className="w-full bg-[#080808] text-white text-xs font-semibold uppercase tracking-[1.5px] py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] hover:bg-white/10 border border-white/20 group cursor-pointer"
              >
                <span className="material-symbols-outlined text-[#D4AF37] group-hover:scale-110 transition-transform">
                  qr_code_scanner
                </span>
                <span>Scan QR Code</span>
              </button>
            </div>
          </form>

          {/* Quick Preset Host Helper */}
          <div className="text-center pt-2">
            <button
              onClick={() => {
                const sampleCode = activeSession?.code || 'WL2026';
                setCode(sampleCode);
              }}
              className="text-xs text-[#D4AF37] hover:underline underline-offset-4 cursor-pointer"
            >
              Autofill host code ({activeSession?.code || 'WL2026'})
            </button>
          </div>
        </div>
      </div>

      {/* QR Code Scanner Simulation Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-white/10 rounded-2xl max-w-sm w-full p-6 shadow-2xl flex flex-col items-center gap-4 text-center">
            <div className="flex justify-between items-center w-full">
              <h3 className="font-serif text-lg text-white">Scan QR Code</h3>
              <button onClick={() => setShowQrModal(false)} className="text-white/60 hover:text-white cursor-pointer">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <p className="text-xs text-white/60">
              Point your camera at the WhiteLab session QR code.
            </p>

            {/* Viewfinder box */}
            <div className="w-56 h-56 bg-[#080808] rounded-xl relative flex items-center justify-center overflow-hidden border-2 border-dashed border-[#D4AF37]/60">
              {scanning ? (
                <div className="flex flex-col items-center gap-2 text-[#D4AF37]">
                  <span className="material-symbols-outlined text-4xl animate-spin">sync</span>
                  <span className="text-xs font-semibold tracking-wider">Verifying Session Code...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 text-white">
                  <span className="material-symbols-outlined text-5xl text-[#D4AF37]">qr_code_2</span>
                  <button
                    onClick={handleSimulateQrScan}
                    className="bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded hover:bg-[#c29d2b] cursor-pointer"
                  >
                    Simulate Camera Capture
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
