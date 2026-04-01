'use client';

import React from 'react';
import { Sparkles, MessageSquare, Plus, Search, Code, Image as ImageIcon, Rocket, Target, User, Bot, Network, FileText, Globe } from 'lucide-react';

const agentTemplates = [
  { icon: '🔍', title: 'Research Agent', description: 'Automates web research, summarises findings, and generates structured reports on demand.', tags: ['GPT-4o', 'Web search', 'Reports'] },
  { icon: '💼', title: 'Customer Support Agent', description: 'Handles tickets, FAQs, and escalates complex issues with full conversation context.', tags: ['GPT-4o', 'Ticketing', 'Escalation'] },
  { icon: '💻', title: 'Code Review Agent', description: 'Reviews pull requests, flags bugs, suggests improvements, and explains changes inline.', tags: ['Claude 3.7', 'GitHub', 'Code'] },
  { icon: '📊', title: 'Data Analysis Agent', description: 'Processes spreadsheets, generates insights, creates visualisations, and answers data questions.', tags: ['Gemini', 'Spreadsheets', 'Charts'] },
  { icon: '✍️', title: 'Content Writer Agent', description: 'Creates blog posts, social content, and marketing copy with consistent brand voice.', tags: ['Claude 3.7', 'Marketing', 'SEO'] },
];

export default function AgentsPanel({ showToast }: { showToast: (msg: string) => void }) {
  return (
    <div className="flex-1 flex bg-[#FAF9F6] h-full overflow-hidden">
      
      {/* Left Sidebar Content */}
      <div className="w-1/3 flex flex-col p-12 border-r border-gray-100 overflow-y-auto custom-scrollbar">
        <h1 className="text-4xl font-heading font-black text-gray-900 mb-6">Agent Builder</h1>
        <p className="text-gray-500 font-medium leading-relaxed mb-10 max-w-sm">
          Create powerful AI agents using any model. Pick a template or start from scratch.
        </p>
        
        <button 
          onClick={() => showToast('Connecting to agent orchestrator...')}
          className="w-48 bg-[#B45309] hover:bg-[#92400e] text-white py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-orange-900/20 active:scale-95 flex items-center justify-center gap-2 mb-12"
        >
          <Plus className="w-4 h-4" /> New Agent
        </button>

        {/* Not sure where to start? */}
        <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm mt-auto relative group overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-orange-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <div className="relative z-10 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-xl shadow-inner border border-orange-100 shrink-0">
                 ✨
              </div>
              <div>
                 <h3 className="font-heading font-black text-gray-900 mb-2">Not sure where to start?</h3>
                 <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6">Chat with our AI guide — describe what you want your agent to do and get a personalised setup plan.</p>
                 <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#B45309] flex items-center gap-2 group-hover:translate-x-1 transition-all">
                    Ask the Hub →
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-10">AGENT TEMPLATES</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {agentTemplates.map((agent, i) => (
             <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-orange-900/5 transition-all cursor-pointer group flex flex-col items-start h-full">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-4xl mb-8 shadow-inner border border-orange-100 group-hover:scale-110 transition-transform">
                   {agent.icon}
                </div>
                <h3 className="text-2xl font-heading font-black text-gray-900 mb-3 group-hover:text-[#B45309] transition-colors uppercase tracking-tight">{agent.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-8 flex-1">{agent.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                   {agent.tags.map(tag => (
                     <span key={tag} className="px-3 py-1.5 bg-gray-50 text-gray-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-gray-100 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                        {tag}
                     </span>
                   ))}
                </div>
                
                <button className="text-[11px] font-black uppercase tracking-widest text-gray-400 group-hover:text-[#B45309] flex items-center gap-2 group-hover:translate-x-1 transition-all">
                   Use template →
                </button>
             </div>
           ))}

           {/* Build from Scratch Card */}
           <div className="bg-orange-50/50 p-10 rounded-[2.5rem] border border-orange-100 border-dashed hover:border-solid hover:bg-orange-50 transition-all cursor-pointer group flex flex-col items-center justify-center text-center h-full">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-[#B45309] mb-8 shadow-lg shadow-orange-900/5 group-hover:scale-110 transition-transform">
                 <Plus className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-heading font-black text-[#B45309] mb-3 uppercase tracking-tight">Build from Scratch</h3>
              <p className="text-gray-500 font-medium leading-relaxed mb-8 uppercase tracking-widest text-[10px]">Start with any model and a blank canvas — full control over every detail.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
