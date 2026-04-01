'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Image as ImageIcon, Code, Mic, Paperclip, Video, Monitor, Sparkles,
  Bot, User, Target, Clock, Zap, Star, ChevronDown, ListCheck, BarChart3,
  Search, Wand2, Lightbulb, PenTool, Layout, Layers, Box, Terminal,
  PlusCircle, BookOpen, GraduationCap, Briefcase, ShoppingBag, ArrowRight,
  MoreVertical, Share2, Trash2
} from 'lucide-react';
import api from '../lib/api';
import { Message } from '../types';
import { useAuth } from '../hooks/useAuth';

const MODELS = [
  { id: 'claude-4', name: 'Claude Opus 4', lab: 'ANTHROPIC', icon: '👑', color: 'bg-orange-50' },
  { id: 'claude-4-6', name: 'Claude Sonnet 4.6', lab: 'ANTHROPIC', icon: '⚡', color: 'bg-blue-50' },
  { id: 'claude-4-5', name: 'Claude Sonnet 4.5', lab: 'ANTHROPIC', icon: '⚡', color: 'bg-red-50' },
  { id: 'claude-4-0', name: 'Claude Sonnet 4', lab: 'ANTHROPIC', icon: '⚡', color: 'bg-orange-50' },
  { id: 'gemini-3-1', name: 'Gemini 3.1 Pro', lab: 'GOOGLE DEEPMIND', icon: '🔬', color: 'bg-blue-50' },
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', lab: 'GOOGLE DEEPMIND', icon: '🔬', color: 'bg-indigo-50' },
  { id: 'gpt-5-turbo', name: 'GPT-5 Turbo', lab: 'OPENAI', icon: '⚡', color: 'bg-orange-50' },
];

export default function ChatHub({ showToast }: { showToast: (msg: string) => void }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeModel, setActiveModel] = useState(MODELS[6]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = { role: 'user', content: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: "Neural synthesis complete. How else can I assist with your development flow?", timestamp: new Date().toISOString() }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex-1 flex bg-[#FAF9F6] h-full overflow-hidden">
      
      {/* LEFT SIDEBAR: MODELS LIST */}
      <aside className="w-80 flex flex-col pt-6 overflow-y-auto custom-scrollbar shrink-0 border-r border-gray-100 bg-white/50 backdrop-blur-sm">
        <div className="px-8 mb-6 flex items-center justify-between">
           <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">MODELS</h3>
           <Search className="w-4 h-4 text-gray-300" />
        </div>
        <div className="flex flex-col">
          {MODELS.map((m) => (
            <button 
              key={m.id}
              onClick={() => setActiveModel(m)}
              className={`w-full flex items-center gap-5 px-8 py-5 transition-all text-left relative group ${activeModel.id === m.id ? 'bg-white' : 'hover:bg-gray-50'}`}
            >
              <div className={`w-12 h-12 rounded-2xl ${m.color} flex items-center justify-center text-2xl shadow-inner border border-black/5 shrink-0 group-hover:scale-110 transition-transform duration-500`}>
                {m.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`text-[13px] font-black tracking-tight truncate ${activeModel.id === m.id ? 'text-gray-900' : 'text-gray-500'}`}>{m.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                   <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest truncate">{m.lab}</p>
                </div>
              </div>
              {activeModel.id === m.id && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-[#B45309] rounded-r-full"></div>}
            </button>
          ))}
        </div>
        
        {/* User context at bottom */}
        <div className="mt-auto p-8 border-t border-gray-100">
           <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-2xl cursor-pointer hover:bg-black transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#B45309] flex items-center justify-center text-white font-black text-sm">N</div>
              <div className="hidden xl:block">
                 <p className="text-[10px] font-black text-white uppercase tracking-widest">GUEST_MODE</p>
                 <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Active session</p>
              </div>
           </div>
        </div>
      </aside>

      {/* CENTER: CHAT INTERFACE */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
         
         <div className="flex-1 overflow-y-auto px-8 md:px-24 py-16 custom-scrollbar">
            {messages.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-[2rem] bg-white border border-gray-100 shadow-xl flex items-center justify-center text-4xl mb-10 animate-bounce-slow">✨</div>
                  <h2 className="text-4xl font-heading font-black text-gray-900 mb-6 uppercase tracking-tighter text-center">Guided Model Interface</h2>
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-widest text-center max-w-sm leading-relaxed mb-16">Describe your target goal and we'll orchestrate the perfect reasoning path.</p>
                  
                  {/* For building AI agents feature card */}
                  <div className="w-full max-w-2xl bg-white/80 border border-gray-100 rounded-[3rem] p-10 shadow-2xl shadow-orange-900/5 backdrop-blur-md">
                     <div className="flex items-center gap-4 mb-8">
                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">✨</div>
                        <p className="text-[11px] font-black text-gray-900 uppercase tracking-widest">For building AI agents, these foundation models are best:</p>
                     </div>
                     <div className="space-y-4">
                        <ModelMiniRow icon="🧠" name="GPT-5" price="$7.50/1M TK" />
                        <ModelMiniRow icon="🌙" name="Kimi K2" price="$0.40/1M TK" />
                     </div>
                     <p className="mt-8 text-[9px] text-gray-300 font-bold uppercase tracking-widest text-center italic">NexusAI Hub · {activeModel.name}</p>
                  </div>
               </div>
            ) : (
               <div className="max-w-4xl mx-auto space-y-10">
                  {messages.map((m, i) => (
                     <div key={i} className={`flex gap-6 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${m.role === 'ai' ? 'bg-[#92400e] border-[#92400e] text-white' : 'bg-white border-gray-200 text-gray-400'}`}>
                           {m.role === 'ai' ? <Bot className="w-5 h-5 fill-white" /> : <User className="w-5 h-5" />}
                        </div>
                        <div className={`px-8 py-6 rounded-[2rem] text-[15px] font-medium leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-gray-900 text-white rounded-tr-none' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'}`}>
                           {m.content}
                        </div>
                     </div>
                  ))}
                  <div ref={messagesEndRef} />
               </div>
            )}
         </div>

         {/* INPUT AREA */}
         <div className="p-8 md:p-12 bg-transparent">
            <div className="max-w-4xl mx-auto">
               <div className="bg-white border border-gray-100 rounded-[3rem] p-3 shadow-2xl shadow-orange-900/5 relative overflow-visible group">
                  <textarea 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                    placeholder="Describe your project, ask a question, or just say hi — I'm here to help..."
                    className="w-full px-10 pt-8 pb-16 min-h-[140px] max-h-[300px] resize-none focus:outline-none text-[16px] font-medium placeholder:text-gray-300"
                  />
                  <div className="absolute bottom-6 left-10 flex items-center gap-5">
                     <Mic className="w-5 h-5 text-gray-300 hover:text-gray-900 cursor-pointer" />
                     <Video className="w-5 h-5 text-gray-300 hover:text-gray-900 cursor-pointer" />
                     <ImageIcon className="w-5 h-5 text-gray-300 hover:text-gray-900 cursor-pointer" />
                     <Paperclip className="w-5 h-5 text-gray-300 hover:text-gray-900 cursor-pointer" />
                  </div>
                  <div className="absolute bottom-6 right-8 flex items-center gap-3">
                     <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{activeModel.name}</span>
                     <button onClick={handleSend} className="w-12 h-12 bg-[#B45309] hover:bg-[#92400e] text-white rounded-2xl flex items-center justify-center shadow-lg transition-all active:scale-90">
                        <Send className="w-5 h-5 ml-0.5" />
                     </button>
                  </div>
               </div>
               
               {/* Suggestion Buttons */}
               <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                  <SuggestButton label="Create a prototype" icon={<Layout className="w-4 h-4" />} />
                  <SuggestButton label="Build a business plan" icon={<Briefcase className="w-4 h-4" />} />
                  <SuggestButton label="Create content" icon={<PenTool className="w-4 h-4" />} />
                  <SuggestButton label="Analyze & research" icon={<BarChart3 className="w-4 h-4" />} />
                  <SuggestButton label="Learn something" icon={<BookOpen className="w-4 h-4" />} />
               </div>

               {/* Hint Links */}
               <div className="grid grid-cols-2 mt-8 text-center md:text-left gap-y-4 px-10">
                  <HintLink text="Help me find the best AI model for my project" />
                  <HintLink text="I want to build an AI chatbot for my website" />
                  <HintLink text="Generate realistic images for my marketing campaign" />
                  <HintLink text="Analyse documents and extract key information" />
                  <HintLink text="Create AI agents for workflow automation" />
                  <HintLink text="Add voice and speech recognition to my app" />
               </div>
            </div>
         </div>
      </div>

      {/* RIGHT SIDEBAR: ACTIVE MODEL DETAILS */}
      <aside className="w-[420px] p-10 shrink-0 h-full overflow-y-auto custom-scrollbar flex flex-col bg-white border-l border-gray-100">
         
         <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300 mb-8 font-heading">ACTIVE MODEL</h3>
         
         <div className="bg-[#FAF9F6] border border-gray-100 rounded-[2.5rem] p-10 mb-12 shadow-sm group">
            <div className="flex items-center gap-5 mb-8">
               <div className={`w-16 h-16 rounded-2xl ${activeModel.color} flex items-center justify-center text-3xl shadow-inner border border-black/5`}>
                  {activeModel.icon}
               </div>
               <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="text-2xl font-heading font-black text-gray-900 tracking-tighter uppercase leading-none">{activeModel.name}</h4>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest">Live</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1.5">BY {activeModel.lab}</p>
               </div>
            </div>
            
            <p className="text-gray-500 text-sm font-medium leading-relaxed mb-10">
               Fast, cost-effective {activeModel.name} for high-volume deployments. Optimised for speed and logical consistency.
            </p>

            <div className="grid grid-cols-3 bg-white border border-gray-50 rounded-2xl overflow-hidden mb-10">
               <ModelStat label="CONTEXT" value="128K" />
               <ModelStat label="/1M TK" value="$2.50" />
               <ModelStat label="RATING" value="4.8" extra="★" noBorder />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <button className="py-4 bg-white border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-all">Details</button>
               <button className="py-4 bg-orange-50/50 text-[#B45309] border border-orange-100 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-50 transition-all">Pricing</button>
            </div>
         </div>

         <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300 mb-8 font-heading">USAGE OVERVIEW</h3>
         
         <div className="grid grid-cols-3 gap-3 mb-12">
            <MetricBox label="REQUESTS" value="3,349" />
            <MetricBox label="AVG LATENCY" value="1.5s" />
            <MetricBox label="COST (TODAY)" value="$2.14" />
         </div>

         {/* Usage Chart Refined */}
         <div className="h-40 flex items-end gap-1.5 mb-16 px-4">
            {[30, 45, 20, 60, 80, 50, 40, 95, 75, 45, 30, 85, 60, 40, 90, 30, 50, 70, 40].map((h, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-blue-600/80 to-blue-400 rounded-sm transition-all hover:opacity-80" style={{ height: `${h}%` }}></div>
            ))}
         </div>

         <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300 mb-8 font-heading">QUICK ACTIONS</h3>
         <div className="space-y-3">
            <ActionRow label="Sync Model Registry" />
            <ActionRow label="Clear Context Memory" />
            <ActionRow label="Export Workspace Data" />
         </div>

      </aside>
    </div>
  );
}

function ModelMiniRow({ icon, name, price }: any) {
   return (
      <div className="flex items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-gray-100 group hover:bg-white transition-all">
         <div className="flex items-center gap-5">
            <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-xl shadow-sm">{icon}</div>
            <div>
               <h5 className="text-[14px] font-black text-gray-900 tracking-tight uppercase">{name}</h5>
               <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Flagship - {price}</p>
            </div>
         </div>
         <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 border border-gray-200 rounded-xl text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors">Details</button>
            <button className="px-7 py-2.5 bg-[#B45309] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#92400e] transition-all shadow-lg shadow-orange-900/10">Proceed →</button>
         </div>
      </div>
   );
}

function SuggestButton({ label, icon }: any) {
   return (
      <button className="w-full max-w-sm flex items-center justify-center gap-5 px-10 py-5 bg-white border border-gray-100 rounded-2xl text-[11px] font-black text-gray-900 uppercase tracking-[0.2em] shadow-sm hover:shadow-xl hover:shadow-orange-900/5 transition-all active:scale-95 group">
         <span className="text-gray-400 group-hover:text-[#B45309] transition-colors">{icon}</span>
         {label}
      </button>
   );
}

function HintLink({ text }: { text: string }) {
   return (
      <div className="flex items-center gap-3 cursor-pointer group">
         <div className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-[#B45309] transition-colors"></div>
         <p className="text-[13px] font-bold text-gray-400 group-hover:text-gray-900 transition-colors uppercase tracking-widest">{text}</p>
      </div>
   );
}

function ModelStat({ label, value, extra, noBorder }: any) {
   return (
      <div className={`p-6 flex flex-col items-center justify-center text-center ${noBorder ? '' : 'border-r border-gray-50'}`}>
         <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em] mb-2">{label}</span>
         <div className="flex items-center gap-1">
            <span className="text-lg font-black text-gray-900 uppercase tracking-tighter leading-none">{value}</span>
            {extra && <span className="text-yellow-400 font-black">{extra}</span>}
         </div>
      </div>
   );
}

function MetricBox({ label, value }: any) {
   return (
      <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 text-center hover:bg-white transition-all">
         <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2 leading-none">{label}</p>
         <h4 className="text-base font-black text-gray-900 uppercase tracking-tighter leading-none">{value}</h4>
      </div>
   );
}

function ActionRow({ label }: { label: string }) {
   return (
      <button className="w-full flex items-center justify-between p-6 bg-gray-50/50 rounded-2xl hover:bg-white border border-transparent hover:border-gray-100 transition-all group">
         <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-gray-900 transition-colors">{label}</span>
         <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#B45309] group-hover:translate-x-1 transition-all" />
      </button>
   );
}
