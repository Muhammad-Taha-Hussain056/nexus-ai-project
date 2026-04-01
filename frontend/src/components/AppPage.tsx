'use client';

import React, { useState } from 'react';
import { 
  MessageSquare, ShoppingBag, Cpu, Sparkles, 
  Settings, LogOut, ChevronLeft, User, CreditCard,
  ChevronDown, Globe, Zap, Bot, BookOpen, Layers, ArrowRight
} from 'lucide-react';
import ChatHub from '@/components/ChatHub';
import MarketplacePanel from '@/components/MarketplacePanel';
import AgentsPanel from '@/components/AgentsPanel';
import ResearchPanel from '@/components/ResearchPanel';
import { useAuth } from '@/hooks/useAuth';

interface AppPageProps {
  activeTab: 'chat' | 'marketplace' | 'agents' | 'research';
  onTabChange: (tab: 'chat' | 'marketplace' | 'agents' | 'research') => void;
  onNavigateHome: () => void;
  onNavigateToAuth: () => void;
}

export default function AppPage({ activeTab, onTabChange, onNavigateHome, onNavigateToAuth }: AppPageProps) {
  const { user, logout } = useAuth();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#FAF9F6] text-gray-900 font-sans overflow-hidden">
      
      {/* Top Navbar - PIXEL PERFECT MATCH */}
      <nav className="h-20 bg-white border-b border-gray-100 flex items-center shrink-0 z-50 shadow-sm">
        <div className="max-w-[1440px] mx-auto w-full px-12 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={onNavigateHome}>
            <div className="w-10 h-10 rounded-xl bg-[#B45309] text-white flex items-center justify-center font-black group-hover:rotate-12 transition-transform duration-500">
               <Layers className="w-6 h-6 fill-white" />
            </div>
            <span className="font-heading font-black text-2xl tracking-tighter text-gray-900 uppercase">NexusAI</span>
          </div>

          {/* Navigation Items (Centered) */}
          <div className="flex items-center gap-14">
             <TabLink 
               icon={<MessageSquare className="w-5 h-5" />} 
               label="Chat Hub" 
               isActive={activeTab === 'chat'} 
               onClick={() => onTabChange('chat')} 
             />
             <TabLink 
               icon={<ShoppingBag className="w-5 h-5" />} 
               label="Marketplace" 
               isActive={activeTab === 'marketplace'} 
               onClick={() => onTabChange('marketplace')} 
             />
             <TabLink 
               icon={<Bot className="w-5 h-5" />} 
               label="Agents" 
               isActive={activeTab === 'agents'} 
               onClick={() => onTabChange('agents')} 
             />
             <TabLink 
               icon={<Sparkles className="w-5 h-5" />} 
               label="Discover New" 
               isActive={activeTab === 'research'} 
               onClick={() => onTabChange('research')} 
             />
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-10">
             <button 
               onClick={onNavigateToAuth}
               className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-gray-900 transition-colors"
             >
               Sign In
             </button>
             <button 
               onClick={() => onNavigateHome()}
               className="bg-[#B45309] text-white hover:bg-[#92400e] px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-orange-900/10 active:scale-95 flex items-center gap-3 group"
             >
               Try free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {activeTab === 'chat' && <ChatHub showToast={showToast} />}
        {activeTab === 'marketplace' && <MarketplacePanel showToast={showToast} />}
        {activeTab === 'agents' && <AgentsPanel showToast={showToast} />}
        {activeTab === 'research' && <ResearchPanel />}
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/20 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
      </main>

      {/* Global Toast */}
      {toastMessage && (
        <div className="fixed bottom-12 right-12 bg-gray-900 text-white px-8 py-5 rounded-[2rem] shadow-2xl z-[100] animate-in slide-in-from-bottom-5 font-black text-[10px] uppercase tracking-widest flex items-center gap-4">
           <Zap className="w-4 h-4 text-orange-400 fill-orange-400" />
           {toastMessage}
        </div>
      )}
    </div>
  );
}

function TabLink({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-4 py-8 relative transition-all group ${
        isActive 
          ? 'text-[#B45309]' 
          : 'text-gray-400 hover:text-gray-700'
      }`}
    >
      <div className={`transition-all duration-300 ${isActive ? 'scale-110 opacity-100' : 'opacity-60 group-hover:opacity-100 group-hover:scale-110'}`}>
        {icon}
      </div>
      <span className="text-[11px] font-black uppercase tracking-[0.2em] whitespace-nowrap">{label}</span>
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#B45309] rounded-full shadow-[0_0_15px_rgba(180,83,9,0.4)]"></div>
      )}
    </button>
  );
}
