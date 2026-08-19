import React, { useState } from 'react';
import {
  Radio,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  Play,
  RotateCcw,
  CheckCircle2,
  Sliders,
  Sparkles,
  Info,
  Clock,
  Terminal
} from 'lucide-react';
import { WORKFLOW_NODES } from '../data/portfolioData';
import { WorkflowNode } from '../types';
import { playTactileClick, playSwitchToggle, playSuccessChime } from '../utils/audio';
import confetti from 'canvas-confetti';

export const AutomationCanvas: React.FC = () => {
  const [nodes, setNodes] = useState<WorkflowNode[]>(WORKFLOW_NODES);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(WORKFLOW_NODES[2]); // Default select LLM Agent
  const [isRunning, setIsRunning] = useState(false);
  const [currentExecutingStep, setCurrentExecutingStep] = useState<number>(-1);
  const [totalRuntime, setTotalRuntime] = useState<number | null>(null);

  // Skeuomorphic Hardware Switches State
  const [switches, setSwitches] = useState({
    vectorCache: true,
    reflectionLoops: true,
    strictGuardrails: true,
    asyncStream: true,
  });

  const handleToggleSwitch = (key: keyof typeof switches) => {
    playSwitchToggle();
    setSwitches((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectNode = (node: WorkflowNode) => {
    playTactileClick();
    setSelectedNode(node);
  };

  const runSimulation = async () => {
    if (isRunning) return;
    playTactileClick();
    setIsRunning(true);
    setCurrentExecutingStep(0);
    setTotalRuntime(null);

    // Reset all nodes to idle
    setNodes((prev) =>
      prev.map((n) => ({
        ...n,
        status: 'idle',
      }))
    );

    const stepDelays = [400, 550, 850, 450, 350];
    let elapsed = 0;

    for (let i = 0; i < nodes.length; i++) {
      setCurrentExecutingStep(i);
      setNodes((prev) =>
        prev.map((n, idx) =>
          idx === i ? { ...n, status: 'executing' } : idx < i ? { ...n, status: 'completed' } : { ...n, status: 'idle' }
        )
      );

      await new Promise((res) => setTimeout(res, stepDelays[i]));
      elapsed += stepDelays[i];

      setNodes((prev) =>
        prev.map((n, idx) =>
          idx === i ? { ...n, status: 'completed' } : idx < i ? { ...n, status: 'completed' } : { ...n, status: 'idle' }
        )
      );
    }

    setCurrentExecutingStep(-1);
    setIsRunning(false);
    setTotalRuntime(elapsed);
    playSuccessChime();

    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#00F0FF', '#00FF87', '#8A2BE2'],
    });
  };

  const getNodeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="w-5 h-5 text-cyan-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-sky-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-violet-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      default:
        return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
          <Sliders className="w-3.5 h-3.5" />
          <span>AUTONOMOUS WORKFLOW ENGINE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
          Interactive Automation Architecture
        </h2>
        <p className="text-slate-400 text-sm sm:text-base font-light">
          Live node-based cognitive execution pipeline. Trigger the simulation, toggle physical switches, or inspect payload telemetry across each neural conduit.
        </p>
      </div>

      {/* Control Console Bar (Skeuomorphic Hardware Deck) */}
      <div className="mb-8 p-4 sm:p-5 rounded-2xl hardware-bezel border border-slate-700/80 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        {/* Left: Execution Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={runSimulation}
            disabled={isRunning}
            className={`px-5 py-2.5 rounded-xl font-display font-bold text-xs tracking-wider uppercase flex items-center space-x-2 transition-all cursor-pointer tactile-button ${
              isRunning
                ? 'bg-amber-600/60 text-amber-200 border-amber-500/40 cursor-wait'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/40 shadow-[0_0_20px_rgba(0,255,135,0.3)]'
            }`}
          >
            {isRunning ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin text-amber-300" />
                <span>EXECUTING DAG...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>DISPATCH PIPELINE SIMULATION</span>
              </>
            )}
          </button>

          {totalRuntime && (
            <div className="hidden sm:flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-xs font-mono text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>DAG Latency: {totalRuntime}ms</span>
            </div>
          )}
        </div>

        {/* Right: Tactile Physical Toggle Switches */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs text-slate-300">
          {/* Switch 1: Vector Cache */}
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">ChromaDB Cache:</span>
            <button
              onClick={() => handleToggleSwitch('vectorCache')}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors tactile-switch flex items-center ${
                switches.vectorCache ? 'bg-cyan-900/90 border-cyan-400/60 justify-end' : 'bg-slate-900 border-slate-700 justify-start'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full transition-transform ${
                  switches.vectorCache
                    ? 'bg-cyan-400 shadow-[0_0_8px_#00F0FF]'
                    : 'bg-slate-600'
                }`}
              />
            </button>
          </div>

          {/* Switch 2: Reflection Loops */}
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Agent Reflection:</span>
            <button
              onClick={() => handleToggleSwitch('reflectionLoops')}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors tactile-switch flex items-center ${
                switches.reflectionLoops ? 'bg-violet-900/90 border-violet-400/60 justify-end' : 'bg-slate-900 border-slate-700 justify-start'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full transition-transform ${
                  switches.reflectionLoops
                    ? 'bg-violet-400 shadow-[0_0_8px_#8A2BE2]'
                    : 'bg-slate-600'
                }`}
              />
            </button>
          </div>

          {/* Switch 3: Guardrails */}
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Safety Guardrails:</span>
            <button
              onClick={() => handleToggleSwitch('strictGuardrails')}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors tactile-switch flex items-center ${
                switches.strictGuardrails ? 'bg-emerald-900/90 border-emerald-400/60 justify-end' : 'bg-slate-900 border-slate-700 justify-start'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full transition-transform ${
                  switches.strictGuardrails
                    ? 'bg-emerald-400 shadow-[0_0_8px_#00FF87]'
                    : 'bg-slate-600'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Main Workflow Canvas & Inspection Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Node Pipeline Flow Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-2xl glass-panel border border-cyan-500/20 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
              <span className="text-cyan-400 font-semibold uppercase">PIPELINE TOPOLOGY: 5 STAGES</span>
              <span className="text-[11px] text-slate-500">CLICK ANY NODE TO INSPECT TELEMETRY</span>
            </div>

            {/* Render Horizontal / Stacked Liquid-Glass Nodes */}
            <div className="space-y-4 relative">
              {nodes.map((node, index) => {
                const isSelected = selectedNode?.id === node.id;
                const isCurrentExecuting = currentExecutingStep === index;

                return (
                  <div key={node.id} className="relative">
                    {/* Glowing Conduit Connector between nodes */}
                    {index < nodes.length - 1 && (
                      <div className="absolute left-7 top-14 w-0.5 h-6 bg-slate-800 z-0">
                        <div
                          className={`w-full h-full bg-gradient-to-b from-cyan-400 to-violet-500 ${
                            node.status === 'completed' || isCurrentExecuting
                              ? 'opacity-100 animate-pulse'
                              : 'opacity-20'
                          }`}
                        />
                      </div>
                    )}

                    {/* Node Card */}
                    <div
                      onClick={() => handleSelectNode(node)}
                      className={`relative z-10 p-4 rounded-xl cursor-pointer transition-all border ${
                        isSelected
                          ? 'glass-panel border-cyan-400/80 shadow-[0_0_25px_rgba(0,240,255,0.25)] bg-slate-900/90'
                          : 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/80'
                      } ${isCurrentExecuting ? 'ring-2 ring-amber-400 animate-pulse' : ''}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3.5">
                          {/* Node Icon Avatar */}
                          <div
                            className={`w-10 h-10 rounded-lg p-2 flex items-center justify-center border ${
                              isCurrentExecuting
                                ? 'bg-amber-950/80 border-amber-400 text-amber-300 animate-spin'
                                : node.status === 'completed'
                                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                                : 'bg-slate-800/80 border-slate-700 text-slate-300'
                            }`}
                          >
                            {getNodeIcon(node.icon)}
                          </div>

                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-display font-bold text-sm sm:text-base text-white">
                                {node.label}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded font-mono bg-slate-800 text-cyan-300 border border-cyan-500/20 uppercase">
                                {node.type}
                              </span>
                            </div>
                            <div className="text-xs font-mono text-slate-400">{node.subtitle}</div>
                          </div>
                        </div>

                        {/* Node Status Badge */}
                        <div className="flex items-center space-x-3 font-mono text-xs">
                          <span className="text-slate-400 hidden sm:inline">{node.latencyMs}ms</span>
                          <div
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase flex items-center space-x-1.5 border ${
                              isCurrentExecuting
                                ? 'bg-amber-950/80 border-amber-400 text-amber-300'
                                : node.status === 'completed'
                                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                                : 'bg-slate-800/60 border-slate-700 text-slate-400'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isCurrentExecuting
                                  ? 'bg-amber-400 animate-ping'
                                  : node.status === 'completed'
                                  ? 'bg-emerald-400'
                                  : 'bg-slate-500'
                              }`}
                            />
                            <span>{isCurrentExecuting ? 'RUNNING' : node.status}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Telemetry & Payload Inspector Column */}
        <div className="lg:col-span-5">
          {selectedNode ? (
            <div className="p-5 rounded-2xl glass-panel border border-cyan-500/30 space-y-5 shadow-2xl relative">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="font-display font-bold text-sm text-white uppercase tracking-wider">
                    NODE TELEMETRY & CONFIG
                  </span>
                </div>
                <div className="font-mono text-[11px] px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
                  {selectedNode.id}
                </div>
              </div>

              {/* Node Overview Details */}
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-white">{selectedNode.label}</h3>
                <p className="text-xs text-slate-300 font-sans">{selectedNode.subtitle}</p>
              </div>

              {/* Config Key-Values */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase flex items-center space-x-1.5">
                  <Info className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Hardware & Runtime Parameters</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.entries(selectedNode.config).map(([k, v]) => (
                    <div key={k} className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 font-mono text-xs">
                      <div className="text-slate-400 text-[10px] uppercase">{k}</div>
                      <div className="font-semibold text-cyan-300 truncate">{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Input Payload Preview */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-slate-400 uppercase flex items-center justify-between">
                  <span>Input Converted Payload</span>
                  <span className="text-cyan-400">JSON</span>
                </div>
                <pre className="p-3 rounded-lg bg-[#05070c] border border-slate-800/80 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                  {selectedNode.inputSample}
                </pre>
              </div>

              {/* Output Sample Preview */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-slate-400 uppercase flex items-center justify-between">
                  <span>Synthesized Output Response</span>
                  <span className="text-emerald-400">200 OK</span>
                </div>
                <pre className="p-3 rounded-lg bg-[#05070c] border border-slate-800/80 font-mono text-[11px] text-sky-300 overflow-x-auto">
                  {selectedNode.outputSample}
                </pre>
              </div>

              {/* Latency Gauge Metric */}
              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-400 border-t border-slate-800">
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Step Execution: <strong className="text-white">{selectedNode.latencyMs} ms</strong></span>
                </div>
                <div className="flex items-center space-x-1 text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Status: VERIFIED</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-10 rounded-2xl glass-panel border border-slate-800 text-center text-slate-400 font-mono text-xs">
              Select any node in the pipeline to inspect runtime telemetry.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
