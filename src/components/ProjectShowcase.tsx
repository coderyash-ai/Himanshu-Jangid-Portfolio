import React, { useState } from 'react';
import {
  Code,
  Terminal,
  ExternalLink,
  Github,
  Play,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  RotateCcw,
  Copy,
  Check
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { playTactileClick, playTerminalBlip, playSuccessChime } from '../utils/audio';

export const ProjectShowcase: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project>(FEATURED_PROJECTS[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'api' | 'architecture'>('overview');
  const [isExecutingApi, setIsExecutingApi] = useState(false);
  const [apiResponse, setApiResponse] = useState<Record<string, unknown> | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleSelectProject = (project: Project) => {
    playTactileClick();
    setActiveProject(project);
    setApiResponse(null);
  };

  const handleRunApiPlayground = () => {
    playTerminalBlip();
    setIsExecutingApi(true);
    setApiResponse(null);

    setTimeout(() => {
      setIsExecutingApi(false);
      setApiResponse(activeProject.simulatedResponse);
      playSuccessChime();
    }, 600);
  };

  const handleCopyPayload = () => {
    playTactileClick();
    navigator.clipboard.writeText(JSON.stringify(activeProject.samplePayload, null, 2));
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
          <Terminal className="w-3.5 h-3.5" />
          <span>PRODUCTION DEPLOYMENTS & REPOSITORIES</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
          AI Agent & ML Deployments
        </h2>
        <p className="text-slate-400 text-sm sm:text-base font-light">
          Interactive terminal playgrounds, fine-tuned neural models, and high-throughput automation engines engineered for scale.
        </p>
      </div>

      {/* Horizontal Project Selector Tabs */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-4 mb-8 scrollbar-thin">
        {FEATURED_PROJECTS.map((project) => {
          const isSelected = activeProject.id === project.id;
          return (
            <button
              key={project.id}
              onClick={() => handleSelectProject(project)}
              className={`px-4 py-3 rounded-xl whitespace-nowrap text-xs font-mono font-medium flex items-center space-x-2.5 transition-all tactile-button cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-950/90 to-slate-900 border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.25)]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`} />
              <span className="font-bold text-white">{project.title}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 uppercase">
                {project.codename}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Glassmorphic Terminal Window for Selected Project */}
      <div className="rounded-3xl glass-panel border border-cyan-500/30 shadow-2xl overflow-hidden">
        {/* Terminal Titlebar (Skeuomorphic macOS / Cybernetic Hybrid) */}
        <div className="px-6 py-3.5 bg-[#090d18] border-b border-slate-800 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-400" />
            </div>
            <div className="font-mono text-xs text-slate-300 flex items-center space-x-2">
              <span className="text-cyan-400 font-semibold">sys://{activeProject.id}</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400 font-mono text-[11px]">{activeProject.apiEndpoint}</span>
            </div>
          </div>

          {/* View Modes Switcher */}
          <div className="flex items-center space-x-1 font-mono text-xs bg-slate-900/90 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => {
                playTactileClick();
                setActiveTab('overview');
              }}
              className={`px-3 py-1 rounded-md transition-all ${
                activeTab === 'overview' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              OVERVIEW
            </button>
            <button
              onClick={() => {
                playTactileClick();
                setActiveTab('api');
              }}
              className={`px-3 py-1 rounded-md transition-all ${
                activeTab === 'api' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              API PLAYGROUND
            </button>
            <button
              onClick={() => {
                playTactileClick();
                setActiveTab('architecture');
              }}
              className={`px-3 py-1 rounded-md transition-all ${
                activeTab === 'architecture' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ARCHITECTURE
            </button>
          </div>
        </div>

        {/* Terminal Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Descriptions & Metrics */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                    {activeProject.codename} • {activeProject.category.toUpperCase()}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm font-mono text-cyan-300 font-semibold">
                    {activeProject.tagline}
                  </p>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans font-light">
                  {activeProject.description}
                </p>

                {/* Hardware Metrics Bento Box */}
                <div className="grid grid-cols-3 gap-3">
                  {activeProject.metrics.map((m) => (
                    <div key={m.label} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center font-mono">
                      <div className="text-[11px] text-slate-400 uppercase truncate">{m.label}</div>
                      <div className="text-lg sm:text-xl font-extrabold text-cyan-300 mt-0.5">
                        {m.value}
                        {m.unit && <span className="text-xs font-normal text-slate-400 ml-0.5">{m.unit}</span>}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-400 uppercase">Core Technologies:</div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-cyan-500/20 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* GitHub Repo Button & Action */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playTactileClick()}
                    className="px-5 py-2.5 rounded-xl font-mono text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 flex items-center space-x-2 transition-all"
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>INSPECT SOURCE REPOSITORY</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <button
                    onClick={() => {
                      playTactileClick();
                      setActiveTab('api');
                    }}
                    className="px-5 py-2.5 rounded-xl font-mono text-xs font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-500/40 hover:bg-cyan-900/60 flex items-center space-x-2 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-400" />
                    <span>LAUNCH TEST PAYLOAD</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Code Preview Card */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-xl bg-[#05070c] border border-slate-800/90 font-mono text-xs space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
                    <span className="text-cyan-400">POST {activeProject.apiEndpoint}</span>
                    <button
                      onClick={handleCopyPayload}
                      className="p-1 text-slate-400 hover:text-cyan-300"
                      title="Copy Payload"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <pre className="text-emerald-300 text-[11px] overflow-x-auto">
                    {JSON.stringify(activeProject.samplePayload, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-lg text-white">
                    Live API Execution Sandbox
                  </h4>
                  <p className="text-xs font-mono text-slate-400">
                    Simulate real-time requests against {activeProject.title} endpoint.
                  </p>
                </div>

                <button
                  onClick={handleRunApiPlayground}
                  disabled={isExecutingApi}
                  className="px-5 py-2.5 rounded-xl font-display font-bold text-xs tracking-wider uppercase text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40 flex items-center space-x-2 transition-all tactile-button cursor-pointer"
                >
                  {isExecutingApi ? (
                    <>
                      <RotateCcw className="w-4 h-4 animate-spin" />
                      <span>DISPATCHING REQUEST...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>TRANSMIT TEST PAYLOAD</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
                {/* Request Box */}
                <div className="space-y-2">
                  <div className="text-slate-400 uppercase text-[11px] flex items-center justify-between">
                    <span>Input JSON Payload</span>
                    <span className="text-cyan-400">Content-Type: application/json</span>
                  </div>
                  <pre className="p-4 rounded-xl bg-[#05070c] border border-slate-800 text-sky-300 text-[11px] overflow-x-auto min-h-[220px]">
                    {JSON.stringify(activeProject.samplePayload, null, 2)}
                  </pre>
                </div>

                {/* Response Box */}
                <div className="space-y-2">
                  <div className="text-slate-400 uppercase text-[11px] flex items-center justify-between">
                    <span>Model Response Stream</span>
                    <span className={apiResponse ? 'text-emerald-400' : 'text-slate-500'}>
                      {apiResponse ? '200 OK • LATENCY: 24ms' : 'Awaiting Transmission'}
                    </span>
                  </div>
                  <pre className="p-4 rounded-xl bg-[#05070c] border border-slate-800 text-emerald-300 text-[11px] overflow-x-auto min-h-[220px]">
                    {isExecutingApi
                      ? '// Initializing neural weights and executing pipeline...\n// Routing through GPU cluster...'
                      : apiResponse
                      ? JSON.stringify(apiResponse, null, 2)
                      : '// Click "TRANSMIT TEST PAYLOAD" to execute simulated inference.'}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-lg text-white">
                  Subsystem Architecture & Data Flow
                </h4>
                <p className="text-xs text-slate-300 font-sans">
                  {activeProject.architectureSummary}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
                <div className="text-xs font-mono text-cyan-400 uppercase">Architecture Highlights:</div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-mono">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Decoupled async microservice topology running inside isolated Docker containers.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Real-time vector lookup with cosine similarity caching in Redis & ChromaDB.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Structured telemetry stream transmitting live metrics to Prometheus/Grafana dashboards.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
