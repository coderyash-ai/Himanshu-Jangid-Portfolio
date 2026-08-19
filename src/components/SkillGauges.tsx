import React, { useState } from 'react';
import { Gauge, Cpu, Zap, Activity, CheckCircle, Sliders, Database, Layers, Terminal } from 'lucide-react';
import { SKILL_GAUGES, TECHNICAL_MATRIX } from '../data/portfolioData';
import { SkillGauge } from '../types';
import { playTactileClick, playSwitchToggle } from '../utils/audio';

export const SkillGauges: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [boostedGaugeId, setBoostedGaugeId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'ALL MATRICES' },
    { id: 'ai', label: 'AUTONOMOUS AI' },
    { id: 'ml', label: 'ML & VISION' },
    { id: 'automation', label: 'WORKFLOW AUTOMATION' },
    { id: 'infrastructure', label: 'INFRA & CLOUD' },
  ];

  const filteredGauges =
    selectedCategory === 'all'
      ? SKILL_GAUGES
      : SKILL_GAUGES.filter((g) => g.category === selectedCategory);

  const handleBoostGauge = (gaugeId: string) => {
    playTactileClick();
    setBoostedGaugeId(gaugeId);
    setTimeout(() => {
      setBoostedGaugeId(null);
    }, 1500);
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative space-y-16">
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-500/30 text-xs font-mono text-violet-300">
          <Gauge className="w-3.5 h-3.5" />
          <span>SKEUOMORPHIC HARDWARE GAUGES</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
          Neural & Automation Skill Matrix
        </h2>
        <p className="text-slate-400 text-sm sm:text-base font-light">
          Calibrated system benchmarks measuring model throughput, agentic success rate, edge vision latency, and automated pipeline efficiency.
        </p>
      </div>

      {/* Category Filter Switches */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                playSwitchToggle();
                setSelectedCategory(cat.id);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold tracking-wider uppercase transition-all tactile-button ${
                isActive
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_18px_rgba(0,240,255,0.3)]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Skeuomorphic Hardware Gauge Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGauges.map((gauge) => {
          const isBoosted = boostedGaugeId === gauge.id;
          const displayLevel = isBoosted ? Math.min(gauge.level + 4, 100) : gauge.level;
          // Calculate needle rotation: -110deg (0%) to +110deg (100%)
          const needleRotation = -110 + (displayLevel / 100) * 220;

          return (
            <div
              key={gauge.id}
              className="p-6 rounded-2xl glass-panel glass-panel-hover border border-cyan-500/20 relative flex flex-col justify-between overflow-hidden group shadow-xl"
            >
              {/* Top Gauge Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-[10px] font-mono uppercase text-cyan-400 tracking-widest">
                    {gauge.category.toUpperCase()} SUBSYSTEM
                  </div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                    {gauge.name}
                  </h3>
                </div>

                {/* Status LED */}
                <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>CALIBRATED</span>
                </div>
              </div>

              {/* Skeuomorphic Analog Dial / Pressure Gauge */}
              <div className="my-2 flex flex-col items-center justify-center relative">
                {/* Metallic Bezel Ring */}
                <div className="relative w-44 h-44 rounded-full p-2 bg-gradient-to-b from-slate-700 via-slate-900 to-black border-2 border-slate-700 shadow-[inset_0_2px_8px_rgba(0,0,0,0.9),0_6px_16px_rgba(0,0,0,0.6)] flex items-center justify-center">
                  {/* Gauge Dial Face */}
                  <div className="relative w-full h-full rounded-full bg-[#070b14] border border-slate-800 flex items-center justify-center overflow-hidden">
                    {/* Dial Ticks SVG */}
                    <svg className="w-full h-full absolute inset-0 transform rotate-[160deg]" viewBox="0 0 100 100">
                      {/* Scale Arc */}
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.08)"
                        strokeWidth="4"
                        strokeDasharray="160 200"
                      />
                      {/* Colored Active Fill Arc */}
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="url(#dialGradient)"
                        strokeWidth="4"
                        strokeDasharray={`${(displayLevel / 100) * 160} 200`}
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00F0FF" />
                          <stop offset="70%" stopColor="#00FF87" />
                          <stop offset="100%" stopColor="#FFB800" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Analog Needle Indicator */}
                    <div
                      className="absolute w-full h-full flex items-center justify-center transition-transform duration-500 ease-out pointer-events-none"
                      style={{ transform: `rotate(${needleRotation}deg)` }}
                    >
                      <div className="w-0.5 h-16 bg-gradient-to-t from-red-500 via-amber-400 to-white rounded-full shadow-[0_0_8px_rgba(255,80,80,0.8)] -translate-y-6" />
                    </div>

                    {/* Center Hardware Hub / Cap */}
                    <div className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-b from-slate-600 to-slate-900 border border-slate-500 shadow-md flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00F0FF]" />
                    </div>

                    {/* Digital Readout at bottom of gauge face */}
                    <div className="absolute bottom-2 font-mono text-[11px] font-bold text-cyan-300">
                      {gauge.metricValue}
                    </div>
                  </div>
                </div>

                {/* Subtext description below dial */}
                <p className="mt-3 text-xs text-slate-400 text-center font-sans max-w-[260px]">
                  {gauge.subtext}
                </p>
              </div>

              {/* Tool Stack Tags & Calibrate Trigger Button */}
              <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {gauge.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 rounded font-mono text-[10px] bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handleBoostGauge(gauge.id)}
                  className="w-full py-1.5 rounded-lg text-[11px] font-mono font-medium text-slate-400 hover:text-cyan-300 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/30 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Sliders className="w-3 h-3 text-cyan-400" />
                  <span>{isBoosted ? 'CALIBRATING UNDER LOAD...' : 'TEST STRESS BENCHMARK'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comprehensive Neural Technical Matrix Table */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/30 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5" />
              <span>[SYSTEM STATUS: ONLINE] // NEURAL INDEX ACCESSED</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              Technical Matrix & Layer Architectures
            </h3>
          </div>
          <div className="font-mono text-xs text-emerald-400 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 w-fit">
            7 LAYERS OPERATIONAL
          </div>
        </div>

        {/* Technical Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="py-3 px-4 w-1/3">Layer</th>
                <th className="py-3 px-4">Technologies & Frameworks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {TECHNICAL_MATRIX.map((row) => (
                <tr key={row.layer} className="hover:bg-cyan-950/20 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-cyan-300 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>{row.layer}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-200">{row.technologies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

