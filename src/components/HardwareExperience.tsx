import React, { useState } from 'react';
import { Server, Calendar, CheckCircle2, Award, Terminal, HardDrive } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/portfolioData';
import { TimelineMilestone } from '../types';
import { playTactileClick, playSwitchToggle } from '../utils/audio';

export const HardwareExperience: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<TimelineMilestone>(TIMELINE_MILESTONES[0]);

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
          <HardDrive className="w-3.5 h-3.5" />
          <span>PRODUCTION TELEMETRY LOGS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
          Engineering Track Record
        </h2>
        <p className="text-slate-400 text-sm sm:text-base font-light">
          Milestones, architectural deliveries, and open-source contributions across autonomous systems and machine learning pipelines.
        </p>
      </div>

      {/* Rack-Mounted Server UI Container */}
      <div className="rounded-3xl glass-panel border border-cyan-500/30 shadow-2xl overflow-hidden">
        {/* Rack Header */}
        <div className="px-6 py-4 bg-[#090d18] border-b border-slate-800 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <Server className="w-5 h-5 text-cyan-400" />
            <span className="font-display font-bold text-sm tracking-wider text-white uppercase">
              RACK UNIT #01 // LOG HISTORICAL ARCHIVES
            </span>
          </div>
          <div className="flex items-center space-x-2 font-mono text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>MOUNTED ON-CLUSTER</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Era / Rack Channel Selector Switches */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
              SELECT TIMELINE CHANNEL:
            </div>
            {TIMELINE_MILESTONES.map((m) => {
              const isSelected = selectedMilestone.year === m.year;
              return (
                <button
                  key={m.year}
                  onClick={() => {
                    playSwitchToggle();
                    setSelectedMilestone(m);
                  }}
                  className={`w-full p-4 rounded-xl text-left transition-all border tactile-button cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-950/80 to-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-xs text-cyan-400 font-bold">{m.year}</div>
                    <div
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? 'bg-cyan-400 shadow-[0_0_6px_#00F0FF]' : 'bg-slate-700'
                      }`}
                    />
                  </div>
                  <div className="font-display font-bold text-sm text-white mt-1">{m.role}</div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">{m.organization}</div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Telemetry Output Card for Selected Milestone */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>{selectedMilestone.year}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-300">{selectedMilestone.organization}</span>
              </div>
              <h3 className="text-2xl font-display font-extrabold text-white">
                {selectedMilestone.role}
              </h3>
              <p className="text-xs font-mono text-emerald-400">
                Focus Area: {selectedMilestone.focus}
              </p>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans font-light">
              {selectedMilestone.description}
            </p>

            {/* Key Deliverables & Achievements */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-slate-400 uppercase flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Engineered Deliverables & Impact</span>
              </div>
              <ul className="space-y-2 font-mono text-xs sm:text-sm text-slate-300">
                {selectedMilestone.achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Chips */}
            <div className="pt-2 flex flex-wrap gap-2">
              {selectedMilestone.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#05070c] border border-cyan-500/20 text-cyan-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
