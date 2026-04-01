'use client';

import React from 'react';

const researchArticles = [
  { day: '26', month: 'MAR', author: 'Google DeepMind', title: 'Gemini 2.5 Pro achieves new SOTA on reasoning benchmarks', summary: 'Scores 83.2% on AIME 2025 math competition, outperforming all prior models on reasoning-intensive tasks.' },
  { day: '22', month: 'MAR', author: 'MIT CSAIL', title: 'Scaling laws for multimodal models: new empirical findings', summary: 'Research reveals unexpected scaling dynamics when combining vision and language — efficiency gains plateau earlier than expected.' },
  { day: '18', month: 'MAR', author: 'Anthropic', title: 'Constitutional AI v2: improved alignment through iterative refinement', summary: 'New methodology achieves 40% reduction in harmful outputs while preserving capability on standard benchmarks.' },
  { day: '15', month: 'MAR', author: 'Meta AI', title: 'Llama 4 Scout & Maverick: natively multimodal from the ground up', summary: '17B MoE architecture trained on 40 trillion tokens with native understanding across text, image, and video.' },
  { day: '10', month: 'MAR', author: 'Stanford NLP', title: 'Long-context recall: how models handle 1M+ token windows', summary: 'Comprehensive evaluation shows sharp recall degradation beyond 200K tokens for most models tested.' },
  { day: '05', month: 'MAR', author: 'DeepSeek', title: 'DeepSeek-R1 open weights: reproducing frontier reasoning at minimal cost', summary: 'Full weight release enables fine-tuning for domain-specific reasoning at a fraction of frontier model costs.' },
];

export default function ResearchPanel() {
  return (
    <div className="flex-1 overflow-y-auto bg-[#FAF9F6] px-12 py-16 custom-scrollbar">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-heading font-black text-gray-900 mb-12">AI Research Feed</h1>
        
        <div className="space-y-4">
          {researchArticles.map((article, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-10 flex gap-12 group hover:shadow-xl hover:shadow-orange-900/5 transition-all cursor-pointer border border-transparent hover:border-orange-100">
               <div className="flex flex-col items-center min-w-[60px]">
                  <span className="text-[10px] font-black tracking-widest text-gray-400 mb-1">{article.month}</span>
                  <span className="text-4xl font-heading font-black text-gray-900">{article.day}</span>
               </div>
               
               <div className="flex-1">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">{article.author}</span>
                  <h2 className="text-2xl font-heading font-black text-gray-900 mb-3 group-hover:text-[#B45309] transition-colors">{article.title}</h2>
                  <p className="text-gray-500 font-medium leading-relaxed">{article.summary}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
