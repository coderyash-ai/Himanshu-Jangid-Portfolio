import React, { useState } from 'react';
import {
  ArrowRight,
  Terminal,
  Activity,
  Cpu,
  Github,
  Linkedin,
  ShieldCheck,
  Zap,
  Sparkles,
  Share2,
  Check
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LiquidNeuralCanvas } from './LiquidNeuralCanvas';
import { playTactileClick, playSuccessChime } from '../utils/audio';
import confetti from 'canvas-confetti';

interface HeroCoreProps {
  onOpenTerminal: () => void;
  onTriggerDemoPipeline: () => void;
}

export const HeroCore: React.FC<HeroCoreProps> = ({
  onOpenTerminal,
  onTriggerDemoPipeline,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    playTactileClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    playSuccessChime();
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleHeroCTA = () => {
    playTactileClick();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#00F0FF', '#00FF87', '#8A2BE2'],
    });
    onTriggerDemoPipeline();
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden cyber-grid">
      {/* Dynamic Background Glow Conduits */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left Column: Headline, Bio & Tactile CTAs */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Live Status Pill Widget */}
          <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-semibold text-emerald-400">AI PIPELINE ONLINE</span>
            <span className="text-slate-600">|</span>
            <span>MODELS: 16 ACTIVE</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300">LATENCY: 22ms</span>
          </div>

          {/* Chrome Metallic Headline */}
          <div className="space-y-2">
            <div className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-cyan-400 uppercase flex items-center justify-center lg:justify-start space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>AI, Machine Learning & Automation Architect</span>
            </div>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight chrome-text leading-[1.1]">
              HIMANSHU <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400">
                JANGID
              </span>
            </h1>
            <div className="font-mono text-sm sm:text-base text-slate-400">
              GitHub handle: <span className="text-cyan-300 font-semibold">@{PERSONAL_INFO.alias}</span> • Location: <span className="text-slate-300">{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Deep Architectural Bio */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-light">
            Designing resilient <span className="text-cyan-300 font-medium">autonomous multi-agent graphs</span>, sub-25ms <span className="text-violet-300 font-medium">edge computer vision pipelines</span>, and self-healing <span className="text-emerald-300 font-medium">enterprise automation conduits</span> that bridge cutting-edge neural models with high-throughput infrastructure.
          </p>

          {/* Tactile 3D Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            {/* Primary Heavy Tactile 3D Liquid-Glass Button */}
            <button
              onClick={handleHeroCTA}
              className="relative group px-7 py-3.5 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-white tactile-button bg-gradient-to-b from-cyan-500/90 to-cyan-700/90 border border-cyan-300/40 shadow-[0_6px_0_#064e5e,0_12px_24px_rgba(0,240,255,0.35)] active:translate-y-1 active:shadow-[0_2px_0_#064e5e] transition-all flex items-center space-x-3 cursor-pointer"
            >
              <Zap className="w-5 h-5 text-yellow-300 animate-pulse" />
              <span>TEST LIVE PIPELINE DAG</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Neural Terminal CTA */}
            <button
              onClick={() => {
                playTactileClick();
                onOpenTerminal();
              }}
              className="px-5 py-3.5 rounded-xl font-mono text-xs font-semibold text-cyan-300 glass-panel border border-cyan-500/40 hover:border-cyan-400 hover:text-white transition-all flex items-center space-x-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>LAUNCH AI ASSISTANT</span>
            </button>

            {/* Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="px-4 py-3.5 rounded-xl font-mono text-xs text-slate-300 bg-slate-900/80 border border-slate-700/80 hover:border-emerald-500/40 hover:text-emerald-300 transition-all flex items-center space-x-2"
              title="Copy Email to Clipboard"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">COPIED TO CLIPBOARD</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-slate-400" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>

          {/* Social Profiles & Quick Verification Badges */}
          <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-slate-400">
            <a
              href={PERSONAL_INFO.githubRepositories}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTactileClick()}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Repositories</span>
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTactileClick()}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-all"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0077B5]" />
              <span>LinkedIn Profile</span>
            </a>

            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>OPEN FOR AI/ML ROLES</span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Liquid Neural Core & Telemetry Module */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          {/* Central 3D Liquid Neural Core Display Frame */}
          <div className="relative w-full max-w-[480px] aspect-square rounded-3xl p-1 bg-gradient-to-b from-cyan-500/20 via-slate-800/40 to-violet-600/20 border border-cyan-500/30 shadow-[0_0_50px_rgba(0,240,255,0.15)] overflow-hidden">
            {/* Corner Decorative Brackets */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400 z-20 pointer-events-none" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400 z-20 pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400 z-20 pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400 z-20 pointer-events-none" />

            {/* Top telemetry tag */}
            <div className="absolute top-4 left-4 z-20 flex items-center space-x-2 font-mono text-[10px] text-cyan-400 bg-slate-950/70 px-2.5 py-1 rounded border border-cyan-500/30">
              <Activity className="w-3 h-3 animate-pulse" />
              <span>NEURAL CORE INTERACTION: LIVE</span>
            </div>

            {/* Bottom model specs tag */}
            <div className="absolute bottom-4 right-4 z-20 flex items-center space-x-2 font-mono text-[10px] text-violet-300 bg-slate-950/70 px-2.5 py-1 rounded border border-violet-500/30">
              <Cpu className="w-3 h-3" />
              <span>FP16 QUANTIZED • 120 FPS</span>
            </div>

            {/* Interactive Liquid Neural Canvas */}
            <LiquidNeuralCanvas className="w-full h-full rounded-[22px]" interactive={true} />
          </div>

          {/* Quick Hardware Diagnostic Readout Below Canvas */}
          <div className="mt-4 w-full max-w-[480px] grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-[10px] text-slate-400 uppercase">Tokens Processed</div>
              <div className="text-sm font-bold text-cyan-300">{PERSONAL_INFO.stats.codebaseTokensProcessed}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-[10px] text-slate-400 uppercase">Total Automations</div>
              <div className="text-sm font-bold text-emerald-300">{PERSONAL_INFO.stats.totalAutomationsRan}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <div className="text-[10px] text-slate-400 uppercase">Reliability SLA</div>
              <div className="text-sm font-bold text-violet-300">{PERSONAL_INFO.stats.pipelineUptime}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
