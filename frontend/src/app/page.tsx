'use client';

import React, { useState } from 'react';
import LandingPage from '@/components/LandingPage';
import AppPage from '@/components/AppPage';
import AuthPage from '@/components/AuthPage';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'app' | 'auth'>('landing');
  const [activeTab, setActiveTab] = useState<'chat' | 'marketplace' | 'agents' | 'research'>('chat');

  const navigateToApp = (tab?: 'chat' | 'marketplace' | 'agents' | 'research') => {
    setCurrentPage('app');
    if (tab) setActiveTab(tab);
  };

  const navigateToHome = () => {
    setCurrentPage('landing');
  };

  const navigateToAuth = () => {
    setCurrentPage('auth');
  };

  return (
    <div className="w-full min-h-screen">
      {currentPage === 'landing' ? (
        <LandingPage 
          onNavigateToApp={navigateToApp} 
          onNavigateToAuth={navigateToAuth}
        />
      ) : currentPage === 'auth' ? (
        <AuthPage 
          onBack={navigateToHome} 
          onSuccess={() => navigateToApp('chat')} 
        />
      ) : (
        <AppPage 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          onNavigateHome={navigateToHome} 
          onNavigateToAuth={navigateToAuth}
        />
      )}
    </div>
  );
}
