import React from 'react';
import { Server, Github, Linkedin, Mail, ArrowUp, Activity, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playTactileClick } from '../utils/audio';

interface FooterProps {
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  const scrollToTop = () => {
    playTactileClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-cyan-500/20 bg-[#05070c] py-12 px-4 sm:px-6 lg:px-8 font-mono text-xs text-slate-400">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* Brand & Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center">
              <Server className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                HIMANSHU JANGID // @{PERSONAL_INFO.alias}
              </div>
              <div className="text-[11px] text-slate-500">
                AI, Machine Learning & Automation Architect
              </div>
            </div>
          </div>

          {/* Social Profiles & Terminal Trigger */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                playTactileClick();
                onOpenTerminal();
              }}
              className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 hover:text-white flex items-center space-x-1.5 transition-all text-xs"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>AI SHELL</span>
            </button>

            <a
              href={PERSONAL_INFO.githubRepositories}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTactileClick()}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-white hover:border-cyan-500/40 transition-all"
              title="GitHub Repositories"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTactileClick()}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-[#0077B5] hover:border-cyan-500/40 transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="mailto:himanshujangidyashu@gmail.com"
              onClick={() => playTactileClick()}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-950/40 transition-all flex items-center space-x-1.5 group"
              title="Send Direct Email (himanshujangidyashu@gmail.com)"
              aria-label="Direct Email Redirection"
            >
              <Mail className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-[11px] text-emerald-400/90 font-mono font-medium">MAIL</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Diagnostic Metadata Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center space-x-2">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Telemetry: SYSTEM ALLOCATED • 0 ERRORS DETECTED</span>
          </div>
          <div>
            © {new Date().getFullYear()} Himanshu Jangid (coderyash-ai). All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
