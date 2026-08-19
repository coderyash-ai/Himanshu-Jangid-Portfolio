import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Volume2,
  VolumeX,
  Github,
  Linkedin,
  Mail,
  Activity,
  Cpu,
  Server,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { isAudioMuted, toggleAudioMute, playSwitchToggle, playTactileClick } from '../utils/audio';

interface HeaderProps {
  onOpenTerminal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTerminal }) => {
  const [muted, setMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pulseLed, setPulseLed] = useState(true);

  useEffect(() => {
    setMuted(isAudioMuted());
    const interval = setInterval(() => {
      setPulseLed((prev) => !prev);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const handleAudioToggle = () => {
    playSwitchToggle();
    const newMuteState = toggleAudioMute();
    setMuted(newMuteState);
  };

  const navLinks = [
    { label: 'ARCHITECTURE', href: '#architecture' },
    { label: 'SKILL MATRIX', href: '#skills' },
    { label: 'DEPLOYMENTS', href: '#projects' },
    { label: 'SYSTEM LOGS', href: '#experience' },
    { label: 'TRANSMIT', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyan-500/20 bg-[#07090E]/85 backdrop-blur-xl transition-all">
      {/* Top Telemetry Micro-Bar */}
      <div className="hidden lg:flex items-center justify-between px-6 py-1.5 bg-[#0a0f1d] border-b border-slate-800/80 text-[11px] font-mono text-slate-400">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${
                  pulseLed ? 'scale-100' : 'scale-50'
                }`}
              />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-emerald-400 font-semibold tracking-wider">NODE STATUS: OPTIMAL</span>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-300">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Pipeline Uptime: <strong className="text-white">{PERSONAL_INFO.stats.pipelineUptime}</strong></span>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-violet-400" />
            <span>Active Models: <strong className="text-white">{PERSONAL_INFO.stats.activeModels}</strong></span>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Avg Inference: <strong className="text-white">{PERSONAL_INFO.stats.avgInferenceLatency}</strong></span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-slate-400">HOST: <strong className="text-cyan-300">coderyash-ai.edge</strong></span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">CLUSTER: <strong className="text-violet-300">4x H100 SXM5</strong></span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Identity */}
        <a
          href="#"
          onClick={() => playTactileClick()}
          className="flex items-center space-x-3 group"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-600/30 border border-cyan-500/40 p-1 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.2)] group-hover:shadow-[0_0_22px_rgba(0,240,255,0.45)] transition-all">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse absolute -top-0.5 -right-0.5" />
            <Server className="w-5 h-5 text-cyan-300 group-hover:text-white transition-colors" />
          </div>
          <div>
            <div className="font-display font-bold text-lg tracking-wider text-white flex items-center space-x-1.5">
              <span>HIMANSHU JANGID</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 font-mono">
                AI / ML
              </span>
            </div>
            <div className="text-[11px] font-mono text-cyan-400/80 tracking-widest uppercase">
              @{PERSONAL_INFO.alias}
            </div>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => playTactileClick()}
              className="px-3 py-1.5 text-xs font-mono font-medium text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-md border border-transparent hover:border-cyan-500/30 transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action Controls: Audio Toggle, Neural Terminal, Socials */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Audio Synthesizer Toggle */}
          <button
            onClick={handleAudioToggle}
            title={muted ? 'Enable Cybernetic Audio Cues' : 'Mute UI Audio'}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all tactile-button"
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />}
          </button>

          {/* Neural Terminal Trigger */}
          <button
            onClick={() => {
              playTactileClick();
              onOpenTerminal();
            }}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-950/90 to-slate-900 border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 transition-all tactile-button text-xs font-mono"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">AI TERMINAL</span>
          </button>

          {/* GitHub Profile */}
          <a
            href={PERSONAL_INFO.githubRepositories}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTactileClick()}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all"
            title="Himanshu's GitHub Repositories"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* LinkedIn Profile */}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTactileClick()}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:text-[#0077B5] hover:border-cyan-500/40 transition-all"
            title="Himanshu's LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          {/* Email Transmission */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            onClick={() => playTactileClick()}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all hidden sm:flex"
            title="Direct Email Conduit"
          >
            <Mail className="w-4 h-4" />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden rounded-lg bg-slate-900 border border-slate-700 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-cyan-500/20 bg-[#07090E]/95 px-4 pt-3 pb-5 space-y-2 font-mono text-sm">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                playTactileClick();
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/40"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Uptime: {PERSONAL_INFO.stats.pipelineUptime}</span>
            <span>Latency: {PERSONAL_INFO.stats.avgInferenceLatency}</span>
          </div>
        </div>
      )}
    </header>
  );
};
