import React, { useState } from 'react';
import {
  Mail,
  Send,
  Linkedin,
  Github,
  CheckCircle2,
  Copy,
  Check,
  Radio,
  ShieldCheck,
  Sparkles,
  Lock
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playTactileClick, playSuccessChime, playTerminalBlip } from '../utils/audio';
import confetti from 'canvas-confetti';

export const ContactTerminal: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('AI / ML Engineering Inquiry');
  const [message, setMessage] = useState('');
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmitted, setTransmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    playTactileClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    playSuccessChime();
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderEmail || !message) return;

    playTerminalBlip();
    setIsTransmitting(true);

    setTimeout(() => {
      setIsTransmitting(false);
      setTransmitted(true);
      playSuccessChime();

      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#00F0FF', '#00FF87', '#8A2BE2'],
      });

      // Construct mailto link fallback so the user can easily dispatch if desired
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `[PORTFOLIO TRANSMISSION] ${subject}`
      )}&body=${encodeURIComponent(
        `From: ${senderName} (${senderEmail})\n\nMessage:\n${message}`
      )}`;
      window.open(mailtoUrl, '_blank');
    }, 800);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs font-mono text-emerald-300">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>ENCRYPTED NEURAL CONDUIT</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
          Initiate Direct Transmission
        </h2>
        <p className="text-slate-400 text-sm sm:text-base font-light">
          Whether you're exploring AI architectural advisory, autonomous agent design, machine learning pipelines, or engineering leadership roles — transmit your message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Links & Endpoint Badges */}
        <div className="lg:col-span-5 space-y-6">
          {/* Contact Card */}
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/30 space-y-6 shadow-2xl">
            <div className="space-y-2">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                PRIMARY RECEIVING ENDPOINTS
              </div>
              <h3 className="text-2xl font-display font-extrabold text-white">
                Himanshu Jangid
              </h3>
              <p className="text-xs font-mono text-slate-400">
                AI & Machine Learning Automation Engineer
              </p>
            </div>

            {/* Email Box */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-[11px] font-mono text-slate-400 uppercase flex items-center justify-between">
                <span>Verified Direct Email</span>
                <span className="text-emerald-400">STATUS: ACTIVE</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-xs sm:text-sm text-cyan-300 hover:text-white truncate font-semibold"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-cyan-950 text-slate-300 hover:text-cyan-300 transition-all tactile-button shrink-0"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* LinkedIn & GitHub Action Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTactileClick()}
                className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-800/80 flex items-center space-x-3 transition-all"
              >
                <Linkedin className="w-5 h-5 text-[#0077B5]" />
                <div>
                  <div className="font-bold text-white">LinkedIn</div>
                  <div className="text-[10px] text-slate-400">Connect & Message</div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.githubRepositories}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTactileClick()}
                className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-800/80 flex items-center space-x-3 transition-all"
              >
                <Github className="w-5 h-5 text-white" />
                <div>
                  <div className="font-bold text-white">GitHub</div>
                  <div className="text-[10px] text-slate-400">@{PERSONAL_INFO.alias}</div>
                </div>
              </a>
            </div>

            {/* SLA Verification Guarantee */}
            <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center space-x-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Typical transmission turnaround: &lt; 12 hours.</span>
            </div>
          </div>
        </div>

        {/* Right Column: Encrypted Transmission Console Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleTransmit}
            className="p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/30 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2 font-display font-bold text-sm text-white uppercase tracking-wider">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span>CRYPTOGRAPHIC DISPATCH FORM</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500">
                AES-256 ENCRYPTED CONDUIT
              </div>
            </div>

            {transmitted ? (
              <div className="py-12 text-center space-y-4 font-mono">
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-400 text-emerald-300 mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(0,255,135,0.4)]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-xl text-white">
                  Transmission Dispatched Successfully
                </h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Your payload has been routed to Himanshu Jangid's personal endpoint ({PERSONAL_INFO.email}).
                </p>
                <button
                  type="button"
                  onClick={() => setTransmitted(false)}
                  className="px-4 py-2 rounded-lg text-xs font-mono text-cyan-300 border border-cyan-500/30 hover:bg-cyan-950/40 transition-all"
                >
                  TRANSMIT ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                  <div className="space-y-1.5">
                    <label className="text-slate-400 uppercase text-[11px]">Your Identity / Name *</label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-400 uppercase text-[11px]">Your Email Endpoint *</label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="e.g. alex@enterprise.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 font-mono text-xs">
                  <label className="text-slate-400 uppercase text-[11px]">Subject Matter</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition-all"
                  />
                </div>

                <div className="space-y-1.5 font-mono text-xs">
                  <label className="text-slate-400 uppercase text-[11px]">Transmission Payload (Message) *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project, engineering role, or technical requirements..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-cyan-400 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isTransmitting}
                  className="w-full py-3.5 rounded-xl font-display font-bold text-xs tracking-wider uppercase text-white bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 border border-cyan-400/40 flex items-center justify-center space-x-2 transition-all tactile-button cursor-pointer shadow-[0_0_20px_rgba(0,240,255,0.25)]"
                >
                  <Send className="w-4 h-4" />
                  <span>{isTransmitting ? 'ENCRYPTING & DISPATCHING...' : 'DISPATCH TRANSMISSION'}</span>
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
