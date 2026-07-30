import React from 'react';

interface DemoVideoModalProps {
  onClose: () => void;
  onStartCollaborating: () => void;
}

export const DemoVideoModal: React.FC<DemoVideoModalProps> = ({ onClose, onStartCollaborating }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#111111] text-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-white/10 flex flex-col gap-4 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping"></span>
            <h3 className="font-serif text-lg text-white">WhiteLab 2.0 Product Tour</h3>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white cursor-pointer">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Video simulation preview */}
        <div className="relative aspect-video bg-[#080808] rounded-xl overflow-hidden flex flex-col items-center justify-center text-white p-6 shadow-inner border border-white/10">
          <div className="absolute inset-0 opacity-30 bg-dot-grid"></div>
          
          <div className="z-10 text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37] text-black shadow-xl hover:scale-110 transition-transform cursor-pointer flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl ml-1">play_arrow</span>
            </div>
            <div>
              <p className="font-serif text-base text-white">Interactive Visual Collaboration Engine</p>
              <p className="text-xs text-white/50 mt-1">120fps WebGL canvas, multi-cursor presence, and vector precision</p>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[11px] text-white/50 bg-black/80 px-3 py-1.5 rounded-md backdrop-blur-md border border-white/10">
            <span>01:24 / 02:30</span>
            <span className="text-[#D4AF37]">HD 1080p WebGL</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <p className="text-xs text-white/60">Ready to try it yourself?</p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-white/60 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onStartCollaborating();
              }}
              className="px-5 py-2 bg-[#D4AF37] text-black text-xs font-semibold uppercase tracking-[1.5px] rounded-lg hover:bg-[#c29d2b] transition-colors cursor-pointer"
            >
              Start Collaborating
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
