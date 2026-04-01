'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, ArrowRight, Star, Globe, ChevronDown, 
  X, CheckCircle2, Play, Layers, Sparkles, Zap, Bot,
  Mail, ExternalLink, ShieldCheck, Cpu, Code, Image as ImageIcon,
  MessageSquare, FileText, Languages, Calculator, Video, Mic, Paperclip
} from 'lucide-react';
import ModelDetailsModal from './ModelDetailsModal';

interface LandingPageProps {
  onNavigateToApp: (tab?: 'chat' | 'marketplace' | 'agents' | 'research') => void;
  onNavigateToAuth: () => void;
}

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
];

export default function LandingPage({ onNavigateToApp, onNavigateToAuth }: LandingPageProps) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(LANGUAGES[0]);
  const [selectedModel, setSelectedModel] = useState<any>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openModelDetails = (model: any) => {
    setSelectedModel(model);
    document.body.style.overflow = 'hidden';
  };

  const closeModelDetails = () => {
    setSelectedModel(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans selection:bg-[#B45309] selection:text-white pb-0 relative overflow-x-hidden">
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-200/20 blur-[120px] rounded-full -z-10"></div>

      {/* Top Navbar */}
      <nav className="sticky top-0 w-full bg-white/100 border-b border-gray-100 z-50 transition-all h-20 flex items-center shrink-0 shadow-sm">
        <div className="max-w-[1440px] mx-auto w-full px-12 flex items-center justify-between">
          
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 rounded-xl bg-[#B45309] text-white flex items-center justify-center font-black group-hover:scale-110 transition-transform duration-500">
               <Layers className="w-5 h-5 fill-white" />
            </div>
            <span className="font-heading font-black text-2xl tracking-tighter text-gray-900 uppercase">NexusAI</span>
          </div>

          <div className="hidden lg:flex items-center gap-12">
            <NavLink label="Chat Hub" onClick={() => onNavigateToApp('chat')} />
            <NavLink label="Marketplace" onClick={() => onNavigateToApp('marketplace')} />
            <NavLink label="Agents" onClick={() => onNavigateToApp('agents')} />
            <NavLink label="Discover New" onClick={() => onNavigateToApp('research')} />
          </div>

          <div className="flex items-center gap-8">
            <div className="relative" ref={langRef}>
              <button onClick={() => setIsLangOpen(!isLangOpen)} className="flex items-center gap-2 px-4 py-2 bg-gray-50/50 hover:bg-gray-100/50 rounded-xl text-[10px] font-black text-gray-700 transition-all uppercase tracking-widest border border-gray-100">
                <Globe className="w-3.5 h-3.5 text-gray-400" />
                {currentLang.code}
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            <button onClick={() => onNavigateToAuth()} className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">Sign in</button>
            <button onClick={() => onNavigateToAuth()} className="bg-[#B45309] text-[#FAF9F6] hover:bg-[#92400e] px-7 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-orange-900/10 active:scale-95">
              Try free →
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="pt-32 pb-24 text-center max-w-6xl mx-auto px-6 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-full shadow-sm text-[10px] font-black text-gray-400 uppercase tracking-widest mb-16 animate-bounce-slow">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-sm shadow-green-200"></span>
            347 MODELS LIVE · UPDATED 6H AGO
          </div>
          <h1 className="text-6xl md:text-[7rem] font-heading font-black text-gray-900 leading-[0.85] tracking-tighter mb-10 uppercase transition-opacity duration-500">
            Find your perfect <br/>
            <span className="text-[#B45309] relative inline-block">
               AI model
               <div className="absolute -bottom-2 left-0 w-full h-1 bg-orange-200/50 rounded-full"></div>
            </span> <br/>
            with guided discovery
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto font-medium leading-relaxed mb-24 uppercase tracking-widest text-[11px] font-black opacity-40">
            You don't need to know anything about AI to get started. Just<br/>click the box below — we'll do the rest together. ✨
          </p>

          <div className="max-w-3xl mx-auto w-full mb-32 group">
             <div onClick={() => onNavigateToApp('chat')} className="w-full h-20 bg-white rounded-[3rem] shadow-2xl shadow-orange-900/5 px-12 flex items-center border border-gray-100 hover:border-orange-200 transition-all cursor-text">
                <Search className="w-6 h-6 text-gray-300 mr-6" />
                <span className="flex-1 text-gray-400 text-sm font-black uppercase tracking-widest text-left">Click here and type anything — or just say hi...</span>
                <button className="h-12 px-10 bg-[#B45309] hover:bg-[#92400e] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all">Go</button>
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
             <CaseItem icon="💻" label="Code" />
             <CaseItem icon="🎨" label="Image" />
             <CaseItem icon="🤖" label="Agents" />
             <CaseItem icon="📑" label="Docs" />
             <CaseItem icon="🎬" label="Video" />
             <CaseItem icon="🎙️" label="Voice" />
             <CaseItem icon="🌍" label="Translate" />
          </div>

          <div className="flex justify-center gap-32 border-t border-gray-100 pt-32 mt-32">
             <StatItem value="525+" label="AI Models" />
             <StatItem value="82K" label="Builders" />
             <StatItem value="28" label="Labs" />
             <StatItem value="4.8" label="Rating" isStar />
          </div>
        </section>

        {/* FEATURED MODELS */}
        <section className="bg-white/40 border-y border-gray-50 py-48 px-8">
           <div className="max-w-[1440px] mx-auto">
              <div className="flex items-end justify-between mb-24 px-4">
                 <h2 className="text-5xl font-heading font-black text-gray-900 tracking-tighter uppercase leading-none">Featured Models</h2>
                 <button className="text-[#B45309] font-black text-[11px] uppercase tracking-[0.3em] hover:underline flex items-center gap-4">Browse Registry <ArrowRight className="w-5 h-5" /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                 <ModelCard name="GPT-5" provider="OpenAI" badge="Hot" desc="OpenAI flagship. Native computer-use agents, advanced reasoning, 2M context window." price="$7.50" rating="4.9" tags={['Agents', 'Elite']} icon="🧠" />
                 <ModelCard name="Claude 3.7" provider="Anthropic" badge="NEW" desc="The ultimate intelligence. Most capable model for complex coding and logic." price="$15.00" rating="4.9" tags={['Logic', 'Nuance']} icon="🎨" />
                 <ModelCard name="Gemini 2.5" provider="Google" badge="TRENDING" desc="Long-context master. 5M token window with state-of-the-art cross-modal reasoning." price="$3.50" rating="4.8" tags={['5M Context', 'Vision']} icon="⚡" />
                 <ModelCard name="DeepSeek-R1" provider="DeepSeek" badge="OPEN" desc="The reasoning specialist. Multi-expert architecture optimized for scientific research." price="$0.50" rating="4.9" tags={['Open', 'Science']} icon="🤖" />
                 <ModelCard name="Sora v2" provider="OpenAI" badge="STUNNING" desc="The future of cinema. Professional grade video generation with perfect physics." price="$20.00" rating="4.7" tags={['Video', 'Cinema']} icon="🎬" />
                 <ModelCard name="Llama 5" provider="Meta" badge="FAST" desc="The open-source king. Blazing fast inference with enterprise-grade reasoning." price="$0.20" rating="4.6" tags={['Small', 'Open Source']} icon="🦙" />
              </div>
           </div>
        </section>

        {/* BUILT FOR BUILDERS */}
        <section className="py-48 px-8 bg-[#FAF9F6]">
           <div className="max-w-[1440px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                 <BuilderBenefit icon="⚡" title="Build with any Model" text="Connect your custom data or blank canvas — full control over every detail." />
                 <BuilderBenefit icon="🛡️" title="Enterprise Ready" text="Your architecture is handled. High-concurrency checkout and secure tokens." />
                 <BuilderBenefit icon="🤖" title="Agent Builder" text="Orchestrate multiple sub-agents for complex checkout flows." />
                 <BuilderBenefit icon="🌍" title="Local Focus" text="Fine-tuned models for specific regional and language requirements." />
                 <BuilderBenefit icon="⭐" title="Perfect Tracking" text="Pessimistic locking and real-time inference monitoring 24/7." />
              </div>
           </div>
        </section>

        {/* PARTNERED LABS */}
        <section className="py-24 px-8 border-y border-gray-100 bg-white">
           <div className="max-w-7xl mx-auto">
              <p className="text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.5em] mb-16">Partnered by AI labs</p>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-12 items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
                 <LabLogo label="OpenAI" /> <LabLogo label="Anthropic" /> <LabLogo label="DeepMind" /> <LabLogo label="Mistral" /> <LabLogo label="Meta" /> <LabLogo label="Stability" /> <LabLogo label="xAI" />
              </div>
           </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="py-48 px-8">
           <div className="max-w-[1440px] mx-auto">
              <div className="flex items-end justify-between mb-24 px-4">
                 <h2 className="text-5xl font-heading font-black text-gray-900 tracking-tighter uppercase leading-none">Flagship Model Comparison</h2>
                 <button className="text-[#B45309] font-black text-[11px] uppercase tracking-[0.3em] hover:underline">Full Analysis</button>
              </div>
              <div className="bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-2xl shadow-orange-900/5">
                 <table className="w-full text-left border-collapse">
                    <thead className="bg-[#FAF9F6]/50 border-b border-gray-50">
                       <tr>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Model</th>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Lab</th>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Rank</th>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Context</th>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Vision</th>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Price/1M</th>
                          <th className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">Usage</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       <Row name="GPT-5" lab="OpenAI" rank="SOT" context="2.0M" vision="SOTA" price="$7.50" usage="Flagship intelligence" />
                       <Row name="Claude 3.7" lab="Anthropic" rank="PRO" context="200K" vision="PRO" price="$15.00" usage="Scientific research" emoji="🧪"/>
                       <Row name="Gemini 2.5" lab="Google" rank="SOTA" context="5.0M" vision="PRO" price="$3.00" usage="Long-form data" emoji="📊" />
                       <Row name="DeepSeek-R1" lab="DeepSeek" rank="OPEN" context="128K" vision="BASIC" price="$0.50" usage="Cost efficient" />
                       <Row name="Mistral Large" lab="Mistral" rank="ENT" context="32K" vision="YES" price="$2.00" usage="Local deployment" />
                    </tbody>
                 </table>
              </div>
           </div>
        </section>

        {/* TRENDING THIS WEEK */}
        <section className="py-48 px-8 bg-beige-50">
           <div className="max-w-[1440px] mx-auto">
              <h2 className="text-4xl font-heading font-black text-gray-900 tracking-tighter uppercase mb-20 px-4 flex items-center gap-4">
                 🔥 Trending this week
                 <button className="ml-auto text-[#B45309] text-[11px] uppercase tracking-widest font-black underline">Browse all</button>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                 <ArticleCard title="The Rise of Agentic AI: Why GPT-5 changes everything for builders" lab="Anthropic" />
                 <ArticleCard title="Scaling laws are not dead: New findings from Google DeepMind research" lab="OpenAI" />
                 <ArticleCard title="Open Source vs Proprietary: The DeepSeek R1 evaluation report" lab="Mistral" />
                 <ArticleCard title="Llama 5 leaked specs: Meta is planning for a multimodal revolution" lab="Meta" />
              </div>
           </div>
        </section>

        {/* BUDGET SECTION */}
        <section className="py-48 px-8">
           <div className="max-w-[1440px] mx-auto">
               <h2 className="text-4xl font-heading font-black text-gray-900 tracking-tighter uppercase mb-20 px-4">Find models by Budget</h2>
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <BudgetCard color="bg-emerald-50" text="Dev-friendly Start" value="under $1.00" />
                  <BudgetCard color="bg-blue-50" text="Standard Business" value="under $5.00" />
                  <BudgetCard color="bg-orange-50" text="Premium Reasoning" value="above $5.00" />
                  <BudgetCard color="bg-red-50" text="Custom Enterprise" value="Contact Us" />
               </div>
           </div>
        </section>

        {/* DARK FOOTER CTA */}
        <section className="bg-gray-900 py-32 px-12 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-400/10 via-transparent to-transparent opacity-50"></div>
           <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-5xl font-heading font-black text-white mb-8 uppercase tracking-tighter leading-tight">New models drop every<br/>week. Don't miss a release.</h2>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-[0.3em] mb-16">Joined by 82K+ builders from OpenAI, Anthropic, and Google.</p>
              <div className="flex flex-col sm:flex-row items-center gap-4 max-w-2xl mx-auto">
                 <input type="email" placeholder="Your work email..." className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-10 py-5 text-white focus:outline-none focus:border-orange-500 transition-all font-bold text-sm" />
                 <button className="w-full sm:w-auto px-12 py-5 bg-[#B45309] text-white rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-[#92400e] transition-all whitespace-nowrap">Stay updated</button>
              </div>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-12">Unsubscribe anytime · No spam · Just intelligence</p>
           </div>
        </section>

      </main>

      {/* Footer Minimal */}
      <footer className="bg-gray-900 border-t border-white/5 py-12 px-12">
         <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 gap-10">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-lg bg-orange-900/40 text-[#B45309] flex items-center justify-center font-black">N</div>
               <span>NexusAI 2026</span>
            </div>
            <div className="flex items-center gap-10">
               <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
               <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
               <span className="hover:text-white cursor-pointer transition-colors">Docs</span>
               <span className="hover:text-white cursor-pointer transition-colors">GitHub</span>
            </div>
         </div>
      </footer>

      {selectedModel && <ModelDetailsModal model={selectedModel} onClose={closeModelDetails} onTry={() => onNavigateToApp('chat')} />}
    </div>
  );
}

function NavLink({ label, onClick }: { label: string, onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-[10px] font-black text-gray-500 hover:text-[#B45309] transition-all uppercase tracking-widest relative group">
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B45309] transition-all group-hover:w-full"></span>
    </button>
  );
}

function CaseItem({ icon, label }: { icon: string, label: string }) {
  return (
    <div className="bg-white border border-gray-100 hover:border-orange-100 hover:shadow-2xl hover:shadow-orange-900/5 transition-all p-8 rounded-[2.5rem] flex flex-col items-center gap-4 cursor-pointer group active:scale-95">
      <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function StatItem({ value, label, isStar }: { value: string, label: string, isStar?: boolean }) {
  return (
    <div className="flex flex-col items-center group">
       <div className="flex items-center gap-2">
         <span className="text-6xl font-heading font-black text-gray-900 group-hover:text-[#B45309] transition-colors">{value}</span>
         {isStar && <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />}
       </div>
       <span className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mt-3">{label}</span>
    </div>
  );
}

function ModelCard({ name, provider, badge, desc, price, rating, tags, icon, onClick }: any) {
  return (
    <div onClick={onClick} className="bg-white rounded-[3rem] p-12 border border-gray-100 hover:border-orange-100 shadow-sm hover:shadow-2xl hover:shadow-orange-900/5 transition-all flex flex-col h-full group cursor-pointer relative overflow-hidden">
      <div className="absolute top-0 right-0 p-10 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 translate-x-4">
        <ArrowRight className="w-7 h-7 text-[#B45309]" />
      </div>
      <div className="flex items-center gap-6 mb-10">
        <div className="w-20 h-20 rounded-[1.5rem] bg-gray-50 flex items-center justify-center text-4xl shadow-inner border border-gray-100 group-hover:rotate-12 transition-transform duration-500">
           {icon}
        </div>
        <div>
           <h3 className="text-[1.75rem] font-heading font-black text-gray-900 tracking-tighter uppercase group-hover:text-[#B45309] transition-colors leading-tight">{name}</h3>
           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1.5">{provider}</p>
        </div>
      </div>
      <p className="text-gray-500 text-lg font-medium leading-relaxed mb-10 flex-1">{desc}</p>
      <div className="flex gap-2.5 mb-10">
         {tags.map((t: string) => <span key={t} className="px-5 py-2 bg-gray-50 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:bg-orange-50 group-hover:text-[#B45309] transition-colors border border-gray-100">{t}</span>)}
      </div>
      <div className="flex items-center justify-between pt-10 border-t border-gray-50">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Pricing Avg</span>
          <span className="text-3xl font-heading font-black text-[#B45309] leading-none tracking-widest">{price}</span>
        </div>
        <div className="px-6 py-2.5 bg-orange-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-900/10">{badge}</div>
      </div>
    </div>
  );
}

function BuilderBenefit({ icon, title, text }: any) {
   return (
      <div className="bg-white border border-gray-100 p-10 rounded-[3rem] hover:shadow-xl hover:shadow-orange-900/5 transition-all text-center flex flex-col items-center">
         <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-4xl mb-8 shadow-inner">{icon}</div>
         <h3 className="text-[11px] font-black uppercase tracking-widest text-gray-900 mb-4">{title}</h3>
         <p className="text-gray-400 text-sm font-medium leading-relaxed leading-relaxed">{text}</p>
      </div>
   );
}

function LabLogo({ label }: { label: string }) {
   return (
      <div className="flex items-center justify-center hover:scale-110 transition-transform">
         <span className="text-base font-black uppercase tracking-[0.2em] font-heading">{label}</span>
      </div>
   );
}

function Row({ name, lab, rank, context, vision, price, usage, emoji }: any) {
   return (
      <tr className="hover:bg-gray-50/50 transition-colors group cursor-pointer font-medium">
         <td className="px-10 py-8">
            <div className="flex items-center gap-4">
               <span className="text-xl">{emoji || '🧠'}</span>
               <span className="text-base font-black text-gray-900 uppercase tracking-tighter">{name}</span>
            </div>
         </td>
         <td className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">{lab}</td>
         <td className="px-10 py-8"><span className="px-3 py-1 bg-orange-50 text-[#B45309] rounded-lg text-[9px] font-black uppercase tracking-widest">{rank}</span></td>
         <td className="px-10 py-8 text-base font-black text-gray-900">{context}</td>
         <td className="px-10 py-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">{vision}</td>
         <td className="px-10 py-8 text-base font-black text-[#B45309]">{price}</td>
         <td className="px-10 py-8 text-sm text-gray-500 font-medium">{usage}</td>
      </tr>
   );
}

function ArticleCard({ title, lab }: any) {
   return (
       <div className="bg-white border border-gray-100 p-10 rounded-[2.5rem] hover:shadow-2xl transition-all group cursor-pointer flex flex-col h-full">
          <p className="text-[9px] font-black text-[#B45309] uppercase tracking-widest mb-6">PUBLISHED BY {lab}</p>
          <h3 className="text-xl font-heading font-black text-gray-900 tracking-tighter leading-snug flex-1 group-hover:text-[#B45309] transition-colors">{title}</h3>
          <button className="mt-8 text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2 group-hover:translate-x-1 transition-all">Read more <ArrowRight className="w-4 h-4" /></button>
       </div>
   );
}

function BudgetCard({ color, text, value }: any) {
   return (
      <div className={`${color} p-12 rounded-[3rem] border border-black/5 hover:scale-[1.02] transition-all cursor-pointer group h-full flex flex-col items-center text-center`}>
         <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">{text}</h4>
         <span className="text-3xl font-heading font-black text-gray-900 uppercase tracking-tighter leading-none mb-8">{value}</span>
         <button className="mt-auto px-10 py-3 bg-white text-gray-900 rounded-full text-[9px] font-black uppercase tracking-widest border border-gray-100 shadow-sm">View Models</button>
      </div>
   );
}
