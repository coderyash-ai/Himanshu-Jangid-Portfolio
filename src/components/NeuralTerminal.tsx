import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  Send,
  X,
  Sparkles,
  Maximize2,
  Minimize2,
  Trash2,
  Bot,
  User,
  RotateCcw,
  Zap,
  CheckCircle
} from 'lucide-react';
import { ChatMessage } from '../types';
import { QUICK_TERMINAL_PROMPTS, PERSONAL_INFO } from '../data/portfolioData';
import { playTerminalBlip, playTactileClick } from '../utils/audio';
import { toPurePlainText } from '../utils/text';

interface NeuralTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NeuralTerminal: React.FC<NeuralTerminalProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'system',
      text: `[TACTICAL NEURAL TERMINAL ONLINE]\nInitialized AI Assistant representing Himanshu Jangid (@${PERSONAL_INFO.alias}).\nType your query or run commands: 'help', 'skills', 'projects', 'contact', 'clear'.`,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputVal).trim();
    if (!query || isLoading) return;

    playTactileClick();
    setInputVal('');

    // Check system commands
    const lower = query.toLowerCase();
    if (lower === 'clear') {
      setMessages([]);
      return;
    }

    if (lower === 'help') {
      setMessages((prev) => [
        ...prev,
        { id: String(Date.now()), sender: 'user', text: query, timestamp: new Date().toLocaleTimeString() },
        {
          id: String(Date.now() + 1),
          sender: 'system',
          text: `[SYSTEM COMMAND INDEX]\n• skills    - Calibrated capabilities & stack\n• projects  - Featured repositories & architectures\n• contact   - Email, LinkedIn & GitHub endpoints\n• clear     - Purge terminal buffer`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
      return;
    }

    const userMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: toPurePlainText(query),
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await res.json();
      playTerminalBlip();

      const rawReply = data.reply || 'Zero response payload received from neural conduit.';
      const agentMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'agent',
        text: toPurePlainText(rawReply),
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, agentMsg]);
    } catch (err) {
      console.error('Failed to query terminal API:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          sender: 'system',
          text: `[TRANSMISSION ERROR] Conduit disrupted: ${err instanceof Error ? err.message : String(err)}`,
          timestamp: new Date().toLocaleTimeString(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div
        className={`w-full ${
          isExpanded ? 'max-w-5xl h-[90vh]' : 'max-w-3xl h-[640px]'
        } flex flex-col rounded-3xl glass-panel border border-cyan-500/40 shadow-[0_0_50px_rgba(0,240,255,0.25)] overflow-hidden transition-all duration-300 relative`}
      >
        {/* Terminal Header Bar */}
        <div className="px-5 py-3.5 bg-[#090d18] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
              <div className="w-3 h-3 rounded-full bg-amber-500/80 cursor-pointer" onClick={() => setMessages([])} />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)} />
            </div>
            <div className="font-mono text-xs font-semibold text-slate-200 flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>AI CONVERSATION SHELL // @{PERSONAL_INFO.alias}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-slate-400">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 rounded hover:bg-slate-800 hover:text-white"
              title={isExpanded ? 'Restore' : 'Maximize'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMessages([])}
              className="p-1.5 rounded hover:bg-slate-800 hover:text-white"
              title="Clear terminal buffer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-slate-800 hover:text-white"
              title="Close terminal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Query Pill Prompts Bar */}
        <div className="px-4 py-2.5 bg-slate-950/90 border-b border-slate-800/80 flex items-center space-x-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono text-slate-500 uppercase shrink-0">
            QUICK QUERIES:
          </span>
          {QUICK_TERMINAL_PROMPTS.map((p) => (
            <button
              key={p.label}
              onClick={() => handleSendMessage(p.query)}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap bg-slate-900 hover:bg-cyan-950 text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/30 transition-all cursor-pointer shrink-0"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Terminal Message Log Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 font-mono text-xs text-slate-200 bg-[#05070c] scanline">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3.5 rounded-xl border ${
                msg.sender === 'user'
                  ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-200 ml-8 sm:ml-16'
                  : msg.sender === 'agent'
                  ? 'bg-slate-900/80 border-slate-800 text-slate-200 mr-8 sm:mr-16'
                  : 'bg-violet-950/30 border-violet-500/30 text-violet-300 text-[11px]'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                <div className="flex items-center space-x-1.5">
                  {msg.sender === 'user' ? (
                    <>
                      <User className="w-3 h-3 text-cyan-400" />
                      <span className="text-cyan-400 font-semibold">GUEST_RECRUITER</span>
                    </>
                  ) : msg.sender === 'agent' ? (
                    <>
                      <Bot className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">HIMANSHU_AI_AVATAR</span>
                    </>
                  ) : (
                    <span className="text-violet-400 font-semibold">[SYSTEM CORE]</span>
                  )}
                </div>
                <span>{msg.timestamp}</span>
              </div>
              <div className="whitespace-pre-wrap leading-relaxed select-text">{toPurePlainText(msg.text)}</div>
            </div>
          ))}

          {isLoading && (
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-cyan-300 flex items-center space-x-2 mr-16">
              <RotateCcw className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Synthesizing neural response from weights...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Command Input Field */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3.5 bg-[#090d18] border-t border-slate-800 flex items-center space-x-3"
        >
          <div className="text-cyan-400 font-mono text-sm font-bold pl-2">$</div>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type technical question (e.g. 'How does Himanshu build agent workflows?') or command..."
            className="flex-1 bg-transparent border-none text-white font-mono text-xs focus:outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={!inputVal.trim() || isLoading}
            className="px-4 py-2 rounded-lg font-mono text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed flex items-center space-x-1.5 transition-all"
          >
            <span>SEND</span>
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>
    </div>
  );
};
