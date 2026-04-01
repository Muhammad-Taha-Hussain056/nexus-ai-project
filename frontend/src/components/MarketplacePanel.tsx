'use client';

import React, { useState } from 'react';
import { Sparkles, TerminalSquare, Image as ImageIcon, Video, Code, Box, Star, Search, Filter, ArrowRight, Zap, Target, SearchIcon } from 'lucide-react';
import ModelDetailsModal from './ModelDetailsModal';

const modelsData = [
  { name: "Claude Opus 4.6", provider: "Anthropic", price: "$15/1M", type: "Flagship", rating: "4.9", icon: <Sparkles className="text-purple-500 w-5 h-5"/>, color: "bg-purple-50", badge: "Live", context: "200K", speed: "Deliberate" },
  { name: "Gemini 3.1 Pro", provider: "Google", price: "$5/1M", type: "Reasoning", rating: "4.8", icon: <TerminalSquare className="text-blue-500 w-5 h-5"/>, color: "bg-blue-50", badge: "Vision", context: "5M", speed: "Fast" },
  { name: "GPT-5.4", provider: "OpenAI", price: "$10/1M", type: "General", rating: "4.7", icon: <Box className="text-emerald-500 w-5 h-5"/>, color: "bg-emerald-50", badge: "Agents", context: "2M", speed: "Instant" },
  { name: "Sora 2 Pro", provider: "OpenAI", price: "$20/1M", type: "Video", rating: "4.9", icon: <Video className="text-red-500 w-5 h-5"/>, color: "bg-red-50", badge: "Elite", context: "1M", speed: "Moderate" },
  { name: "Devstral 2", provider: "Mistral", price: "$2/1M", type: "Coding", rating: "4.6", icon: <Code className="text-gray-500 w-5 h-5"/>, color: "bg-gray-100", badge: "Fast", context: "256K", speed: "Turbo" },
  { name: "Grok 4.1", provider: "xAI", price: "$8/1M", type: "Real-time", rating: "4.5", icon: <Zap className="text-orange-500 w-5 h-5"/>, color: "bg-orange-50", badge: "Trending", context: "2M", speed: "Fast" },
];

export default function MarketplacePanel({ showToast }: { showToast: (msg: string) => void }) {
  const [selectedModel, setSelectedModel] = useState<any>(null);

  const openDetails = (model: any) => {
     setSelectedModel(model);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#FAF9F6] h-full overflow-x-hidden custom-scrollbar">
      
      <div className="px-12 py-16 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-heading font-black text-gray-900 leading-[0.95] tracking-tighter mb-6 uppercase">
              Model Registry
            </h1>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] flex items-center gap-2">
               Discover {modelsData.length}+ foundation models curated for enterprise builders
            </p>
          </div>

          <div className="flex gap-4">
             <div className="relative group overflow-visible">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#B45309] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Filter models..." 
                  className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest placeholder:text-gray-300 focus:outline-none focus:ring-4 focus:ring-orange-500/5 focus:border-[#B45309] transition-all shadow-sm w-72"
                />
             </div>
             <button className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-[#B45309] transition-all shadow-sm">
                <Filter className="w-5 h-5" />
             </button>
          </div>
        </header>

        {/* Model Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modelsData.map((model, i) => (
            <div 
              key={i} 
              onClick={() => openDetails(model)}
              className="group bg-white rounded-[2.5rem] p-10 border border-transparent hover:border-orange-100 hover:shadow-2xl hover:shadow-orange-900/5 transition-all flex flex-col h-full cursor-pointer relative"
            >
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 translate-x-4">
                 <ArrowRight className="w-6 h-6 text-[#B45309]" />
              </div>

              <div className="flex items-center gap-5 mb-8">
                 <div className={`w-16 h-16 rounded-2xl ${model.color} flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform border border-black/5`}>
                    {model.icon}
                 </div>
                 <div>
                    <h3 className="font-heading font-black text-2xl text-gray-900 leading-tight group-hover:text-[#B45309] transition-colors uppercase tracking-tighter">{model.name}</h3>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">{model.provider}</p>
                 </div>
              </div>

              <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 flex-1">
                 Optimized for {model.type.toLowerCase()} tasks with {model.context} context and {model.speed} inference speed.
              </p>

              <div className="flex items-center justify-between pt-8 border-t border-gray-50 mt-auto">
                 <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-black text-gray-900 leading-none">{model.rating}</span>
                 </div>
                 <div className="flex flex-col items-end">
                    <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Pricing Avg</span>
                    <span className="text-xl font-heading font-black text-[#B45309] leading-none uppercase tracking-widest">{model.price}</span>
                 </div>
              </div>
              
              <button 
                onClick={(e) => { e.stopPropagation(); showToast(`Model ${model.name} linked to current session`); }}
                className="mt-8 w-full py-3.5 bg-gray-50 hover:bg-[#B45309] hover:text-white text-gray-900 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
              >
                  Deploy Interface
              </button>
            </div>
          ))}
        </div>

        {/* Banner */}
        <div className="mt-24 bg-[#B45309] rounded-[3rem] p-16 text-center relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-transparent"></div>
           <div className="relative z-10">
              <h2 className="text-4xl font-heading font-black text-white mb-6 uppercase tracking-tighter">Request Model Interface</h2>
              <p className="text-white/70 text-sm font-medium max-w-lg mx-auto mb-12 uppercase tracking-[0.2em] leading-relaxed">Our registry is synchronized with top AI labs every 6 hours</p>
              <button className="px-12 py-4 bg-white text-[#B45309] hover:bg-orange-50 rounded-full text-xs font-black uppercase tracking-[0.3em] transition-all shadow-2xl shadow-orange-900/10 active:scale-95">
                 Request Link →
              </button>
           </div>
        </div>
      </div>

      {selectedModel && (
        <ModelDetailsModal 
           model={selectedModel} 
           onClose={() => setSelectedModel(null)} 
           onTry={() => { showToast(`${selectedModel.name} session started`); setSelectedModel(null); }} 
        />
      )}
    </div>
  );
}
