import React, { useState } from 'react';
import { ViewMode, SessionData } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingView } from './components/LandingView';
import { NewSessionView } from './components/NewSessionView';
import { BoardCanvasView } from './components/BoardCanvasView';
import { JoinPartyView } from './components/JoinPartyView';
import { ShareModal } from './components/ShareModal';
import { DemoVideoModal } from './components/DemoVideoModal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('landing');
  const [activeSession, setActiveSession] = useState<SessionData | null>({
    id: 'session-default',
    code: 'WL2026',
    partyName: 'Q3 Planning Board',
    sessionType: 'brainstorming',
    privacy: 'open',
    maxMembers: 5,
    createdAt: new Date().toISOString()
  });

  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const [demoOpen, setDemoOpen] = useState<boolean>(false);

  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateSession = (session: SessionData) => {
    setActiveSession(session);
  };

  const handleJoinSession = (code: string) => {
    if (activeSession && activeSession.code !== code) {
      setActiveSession({
        ...activeSession,
        code,
        partyName: `Joined Session (${code})`
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-['Geist',sans-serif] selection:bg-[#D4AF37] selection:text-black">
      {/* Top Header */}
      <Header currentView={currentView} onNavigate={handleNavigate} />

      {/* Main View Area */}
      <main className="flex-1 pt-16">
        {currentView === 'landing' && (
          <LandingView 
            onNavigate={handleNavigate} 
            onOpenDemo={() => setDemoOpen(true)} 
          />
        )}

        {currentView === 'new-session' && (
          <NewSessionView 
            onNavigate={handleNavigate} 
            onCreateSession={handleCreateSession} 
          />
        )}

        {currentView === 'board' && (
          <BoardCanvasView 
            session={activeSession} 
            onNavigate={handleNavigate} 
            onOpenShare={() => setShareOpen(true)} 
          />
        )}

        {currentView === 'join-party' && (
          <JoinPartyView 
            onNavigate={handleNavigate} 
            onJoinSession={handleJoinSession} 
            activeSession={activeSession} 
          />
        )}
      </main>

      {/* Footer on non-canvas views */}
      {currentView !== 'board' && <Footer onNavigate={handleNavigate} />}

      {/* Modals */}
      {shareOpen && (
        <ShareModal 
          session={activeSession} 
          onClose={() => setShareOpen(false)} 
        />
      )}

      {demoOpen && (
        <DemoVideoModal 
          onClose={() => setDemoOpen(false)} 
          onStartCollaborating={() => handleNavigate('new-session')} 
        />
      )}
    </div>
  );
}

