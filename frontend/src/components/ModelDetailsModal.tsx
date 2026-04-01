'use client';

import React, { useState } from 'react';
import { X, Brain, Star, Play, CheckCircle2, Copy, Terminal, ShieldCheck, Zap, Bot, Globe, Target, Cpu, Clock, MessageSquare, Code, BookOpen } from 'lucide-react';

interface ModelDetailsModalProps {
  model: any;
  onClose: () => void;
  onTry: () => void;
}

export default function ModelDetailsModal({ model, onClose, onTry }: ModelDetailsModalProps) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = ['Overview', 'How to Use', 'Pricing', 'Prompt Guide', 'Agent Creation', 'Reviews'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md" onClick={onClose}></div>
      <div className="bg-white w-full max-w-6xl max-h-[90vh] rounded-[3rem] shadow-2xl relative z-10 flex flex-col overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Modal Header */}
        <div className="px-12 py-10 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex gap-8 items-center">
            <div className="w-16 h-16 rounded-[1.5rem] bg-orange-50 flex items-center justify-center text-[#B45309] shadow-inner border border-orange-100 text-4xl">
              🧠
            </div>
            <div>
              <div className="flex items-center gap-4">
                <h2 className="text-4xl font-heading font-black text-gray-900 tracking-tighter uppercase">{model.name}</h2>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest">NEW</span>
              </div>
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mt-1.5">
                by {model.provider} · Multimodal model interface
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-all active:scale-90 group relative">
            <X className="w-6 h-6 text-gray-500 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="px-12 border-b border-gray-100 shrink-0 bg-white sticky top-0 z-20">
          <div className="flex gap-12 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-6 text-[11px] font-black uppercase tracking-[0.2em] relative transition-all whitespace-nowrap ${activeTab === tab ? 'text-[#B45309]' : 'text-gray-400 hover:text-gray-900'}`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[#B45309] rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-12 custom-scrollbar bg-[#FAF9F6]/30">
          
          <div className="max-w-5xl mx-auto">
            {activeTab === 'Overview' && <OverviewSection model={model} />}
            {activeTab === 'How to Use' && <HowToUseSection model={model} />}
            {activeTab === 'Pricing' && <PricingSection />}
            {activeTab === 'Prompt Guide' && <PromptGuideSection model={model} />}
            {activeTab === 'Agent Creation' && <AgentCreationSection model={model} />}
            {activeTab === 'Reviews' && <ReviewsSection />}
          </div>
          
        </div>

        {/* Modal Footer (Sticky) */}
        <div className="px-12 py-10 bg-white border-t border-gray-100 flex items-center justify-between shrink-0">
           <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                 <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                 <span className="text-[13px] font-black text-gray-900 uppercase tracking-widest">4.9 / 5.0 Rating</span>
              </div>
              <div className="h-6 w-px bg-gray-200"></div>
              <div className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Usage: Pay-as-you-go available</div>
           </div>
           <div className="flex gap-4">
              <button 
                onClick={onTry}
                className="px-12 py-4 bg-[#B45309] hover:bg-[#92400e] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-orange-900/10 transition-all flex items-center gap-3 active:scale-95"
              >
                 <Play className="w-5 h-5 fill-white" /> Start Interactive Session
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

/* SUB-SECTIONS */

function OverviewSection({ model }: any) {
  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-2">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white border border-gray-50 rounded-[2.5rem] p-12 shadow-sm">
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10">DESCRIPTION</h3>
             <p className="text-gray-500 text-base font-medium leading-relaxed">
                {model.desc || "GPT-4o is OpenAI's flagship multimodal model combining text, vision, and audio in one unified architecture. It achieves state-of-the-art performance across language understanding, reasoning, and code generation tasks."}
             </p>
          </div>
          <div className="bg-white border border-gray-50 rounded-[2.5rem] p-12 shadow-sm relative group overflow-hidden">
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10">INPUT / OUTPUT</h3>
             <div className="grid grid-cols-2 gap-y-8 gap-x-12 relative z-10">
                <Metric label="Input" value="Text, images, audio" />
                <Metric label="Output" value="Text, code, logic" />
                <Metric label="Context" value="128K tokens" />
                <Metric label="Max output" value="4,096 tokens" />
                <Metric label="Latency" value="~1.2s avg" />
                <Metric label="Security" value="SOC2 Compliant" />
             </div>
          </div>
       </div>

       <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#B45309] mb-10">CORE USE CASES</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
             {['Content design', 'Data analysis', 'Research', 'Code gen', 'Translation'].map((uc, i) => (
               <div key={i} className="bg-white border border-gray-50 p-10 rounded-[2.5rem] flex flex-col items-center text-center transition-all hover:shadow-xl hover:shadow-orange-900/5 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">💡</div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-900">{uc}</h4>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
}

function HowToUseSection({ model }: any) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 space-y-12">
       <div className="px-4">
          <h2 className="text-3xl font-heading font-black text-gray-900 mb-4 uppercase tracking-tighter">How to Use This Model</h2>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-widest leading-relaxed">Follow these steps to integrate and start getting value from this model in minutes.</p>
       </div>

       <div className="space-y-10">
          <Step num="1" title="Get API Access" desc="Sign up for a NexusAI account (free). Navigate to Settings → API Keys and create a new key. Your key grants access to all models in the marketplace — no separate accounts needed." />
          <Step num="2" title="Choose your integration method" desc="Options: (a) NexusAI REST API — simple HTTP requests from any language, (b) Official SDK — Python, Node.js, Go packages available, (c) No-code — use the built-in Playground or connect via Zapier / Make." />
       </div>

       <div className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-xl shadow-orange-900/5">
          <div className="bg-[#FAF9F6]/50 px-10 py-5 flex items-center justify-between border-b border-gray-50">
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">QUICK START (PYTHON)</span>
             <button className="px-4 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 hover:bg-gray-50 transition-all">
                <Copy className="w-3.5 h-3.5" /> Copy
             </button>
          </div>
          <div className="p-10 bg-white">
             <code className="text-sm font-medium text-blue-600 block leading-loose font-mono">
                import nexusai<br/>
                client = nexusai.Client(api_key="YOUR_KEY")<br/>
                response = client.chat(<br/>
                &nbsp;&nbsp;model="{model.id}",<br/>
                &nbsp;&nbsp;messages=[{"{"}"role": "user", "content": "Hello world"{"}"}]<br/>
                )
             </code>
          </div>
       </div>
    </div>
  );
}

function PricingSection() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 space-y-12">
       <p className="text-gray-400 text-sm font-medium uppercase tracking-widest px-4">Choose the plan that fits your usage. All plans include API access, documentation, and community support.</p>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <PricingCard title="PAY-PER-USE" price="$5" unit="per 1M input tokens" features={['No monthly commitment', '$15 per 1M output tokens', '128K context window', 'Rate: 500 RPM', 'Standard support']} />
          <PricingCard title="PRO SUBSCRIPTION" price="$49" unit="per month" badge="Most Popular" isPopular features={['$3 per 1M input tokens', '$9 per 1M output tokens', '128K context window', 'Rate: 3,000 RPM', 'Priority support', 'Usage dashboard']} />
          <PricingCard title="ENTERPRISE" price="Custom" unit="negotiated pricing" features={['Volume discounts', 'Dedicated capacity', 'Fine-tuning access', 'Unlimited RPM', 'SLA & compliance', 'Dedicated CSM']} />
       </div>
    </div>
  );
}

function PromptGuideSection({ model }: any) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 space-y-12">
       <div className="px-4">
          <h2 className="text-3xl font-heading font-black text-gray-900 mb-4 uppercase tracking-tighter">Prompt Engineering for {model.name}</h2>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-widest leading-relaxed">Well-crafted prompts dramatically improve model output quality. Follow these principles to get the best results every time.</p>
       </div>
       <div className="space-y-8">
          <PrincipleCard title="BE EXPLICIT ABOUT FORMAT" code='Summarize the following text in exactly 3 bullet points.\nEach bullet should be one sentence, under 20 words.\nText: {your_text_here}' />
          <PrincipleCard title="ASSIGN A ROLE" code='You are a senior software engineer specializing in Python.\nReview the following code for bugs, performance issues,\nand style violations. Be concise and actionable.' />
       </div>
    </div>
  );
}

function AgentCreationSection({ model }: any) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 space-y-12">
       <div className="px-4">
          <h2 className="text-3xl font-heading font-black text-gray-900 mb-4 uppercase tracking-tighter">Create an Agent with {model.name}</h2>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-widest leading-relaxed">Follow these steps to build a powerful AI agent in under 10 minutes.</p>
       </div>
       <div className="space-y-10">
          <Step num="1" title="Define your agent's purpose" desc='Clearly state what your agent should do. Example: "A customer support agent that answers product questions, escalates billing issues, and creates Jira tickets for bugs."' />
          <Step num="2" title="Write the system prompt" desc="The system prompt defines the agent's persona, scope, and behaviour. Be explicit about what the agent should and shouldn't do. Include tone, response length, and escalation rules." />
          <Step num="3" title="Connect tools & APIs" desc={`${model.name} supports function calling — equip your agent with tools like web search, database lookup, and email sender using JSON schema format.`} />
       </div>
    </div>
  );
}

function ReviewsSection() {
  return (
    <div className="flex flex-col items-center justify-center py-40 text-center animate-in fade-in zoom-in-95">
       <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-4xl text-orange-600 mb-8 shadow-inner border border-orange-100">⭐️</div>
       <h3 className="text-3xl font-heading font-black text-gray-900 mb-4 uppercase tracking-tighter">Community Feedback</h3>
       <p className="text-gray-400 font-medium max-w-sm uppercase tracking-widest text-[11px] leading-relaxed">This model is highly rated for logical consistency and low hallucination rates. Authenticated reviews coming soon.</p>
    </div>
  );
}

/* HELPERS */

function Metric({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col gap-1.5 uppercase">
       <span className="text-[10px] font-black text-gray-400 tracking-widest leading-none">{label}</span>
       <span className="text-base font-black text-gray-900 leading-none">{value}</span>
    </div>
  );
}

function Step({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="flex gap-8 group">
       <div className="w-10 h-10 rounded-full border border-orange-100 bg-orange-50 flex items-center justify-center text-[13px] font-black text-orange-600 shrink-0 shadow-inner group-hover:scale-110 transition-transform">
          {num}
       </div>
       <div>
          <h4 className="text-lg font-black text-gray-900 mb-2 uppercase tracking-tighter">{title}</h4>
          <p className="text-gray-400 text-[13px] font-medium leading-relaxed max-w-3xl">{desc}</p>
       </div>
    </div>
  );
}

function PricingCard({ title, price, unit, features, isPopular, badge }: any) {
  return (
    <div className={`bg-white rounded-[2.5rem] p-10 border transition-all h-full flex flex-col items-center text-center relative ${isPopular ? 'border-[#B45309] shadow-2xl shadow-orange-900/10' : 'border-gray-50 shadow-sm'}`}>
       {badge && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#B45309] text-white px-5 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">{badge}</div>}
       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8 mt-4">{title}</p>
       <div className="mb-10">
          <h4 className="text-5xl font-heading font-black text-gray-900 leading-none mb-3 uppercase tracking-tighter">{price}</h4>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{unit}</p>
       </div>
       <ul className="space-y-4 w-full text-left flex-1 mb-10">
          {features.map((f: string) => (
             <li key={f} className="flex items-center gap-3 text-[11px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {f}
             </li>
          ))}
       </ul>
       <button className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 ${isPopular ? 'bg-[#B45309] text-white' : 'bg-[#FAF9F6] text-gray-900 border border-gray-100 hover:bg-white'}`}>Select Plan</button>
    </div>
  );
}

function PrincipleCard({ title, code }: any) {
  return (
    <div className="bg-white border border-gray-50 rounded-[2.5rem] overflow-hidden shadow-sm group">
       <div className="bg-[#FAF9F6]/30 px-10 py-5 flex items-center justify-between border-b border-gray-50">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">PRINCIPLE — {title}</span>
          <button className="px-4 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100 duration-300">
             <Copy className="w-3.5 h-3.5" /> Copy
          </button>
       </div>
       <div className="p-10 font-mono text-sm leading-relaxed text-blue-600 whitespace-pre-wrap whitespace-pre-line">
          {code}
       </div>
    </div>
  );
}
