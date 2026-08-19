import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroCore } from './components/HeroCore';
import { AutomationCanvas } from './components/AutomationCanvas';
import { SkillGauges } from './components/SkillGauges';
import { ProjectShowcase } from './components/ProjectShowcase';
import { HardwareExperience } from './components/HardwareExperience';
import { ContactTerminal } from './components/ContactTerminal';
import { Footer } from './components/Footer';
import { NeuralTerminal } from './components/NeuralTerminal';
import { Terminal } from 'lucide-react';
import { playTactileClick } from './utils/audio';

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const handleOpenTerminal = () => {
    setIsTerminalOpen(true);
  };

  const handleCloseTerminal = () => {
    setIsTerminalOpen(false);
  };

  const handleTriggerDemoPipeline = () => {
    const archSection = document.getElementById('architecture');
    if (archSection) {
      archSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 relative selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background Ambience Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-cyan-600/5 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[180px]" />
      </div>

      {/* Main App Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Tactical Header */}
        <Header onOpenTerminal={handleOpenTerminal} />

        {/* Main Content Sections */}
        <main className="flex-grow space-y-8 sm:space-y-16">
          <HeroCore
            onOpenTerminal={handleOpenTerminal}
            onTriggerDemoPipeline={handleTriggerDemoPipeline}
          />

          <AutomationCanvas />

          <SkillGauges />

          <ProjectShowcase />

          <HardwareExperience />

          <ContactTerminal />
        </main>

        {/* Cybernetic Footer */}
        <Footer onOpenTerminal={handleOpenTerminal} />
      </div>

      {/* Persistent Floating AI Shell Trigger Button in bottom right */}
      <button
        onClick={() => {
          playTactileClick();
          handleOpenTerminal();
        }}
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.65)] hover:scale-105 active:scale-95 transition-all flex items-center space-x-2.5 font-mono text-xs font-bold border border-cyan-300/40 cursor-pointer"
        title="Open Himanshu's AI Agent Terminal"
      >
        <Terminal className="w-5 h-5 animate-pulse" />
        <span className="hidden sm:inline">ASK AI AGENT</span>
      </button>

      {/* Neural AI Conversation Shell Modal */}
      <NeuralTerminal
        isOpen={isTerminalOpen}
        onClose={handleCloseTerminal}
      />
    </div>
  );
}
