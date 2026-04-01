'use client';

import React, { useState } from 'react';
import { 
  Layers, ArrowLeft, Mail, Lock, User, 
  Terminal, Globe, Sparkles, Zap, ArrowRight,
  Eye, EyeOff, ShieldCheck
} from 'lucide-react';

interface AuthPageProps {
  onBack: () => void;
  onSuccess: () => void;
}

export default function AuthPage({ onBack, onSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col relative overflow-hidden font-sans">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-100/30 blur-[120px] rounded-full -z-10 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-100/20 blur-[100px] rounded-full -z-10 translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      {/* Top Bar */}
      <div className="p-8 flex items-center justify-between z-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-all border border-transparent hover:border-gray-200 px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
        <div className="flex items-center gap-2 cursor-pointer group" onClick={onBack}>
          <div className="w-8 h-8 rounded-lg bg-[#B45309] text-white flex items-center justify-center font-black group-hover:scale-105 transition-transform">
            <Layers className="w-4 h-4 fill-white" />
          </div>
          <span className="font-heading font-black text-xl tracking-tighter text-gray-900 uppercase">NexusAI</span>
        </div>
        <div className="w-32"></div> {/* Spacer */}
      </div>

      {/* Main Form Container */}
      <div className="flex-1 flex items-center justify-center px-6 pb-20 z-10">
        <div className="w-full max-w-[480px] animate-in slide-in-from-bottom-5 duration-700">
          
          <div className="bg-white rounded-[3rem] p-10 md:p-14 border border-gray-100 shadow-2xl shadow-orange-900/5 relative overflow-hidden group">
            
            {/* Header */}
            <div className="text-center mb-12">
               <div className="w-16 h-16 rounded-[1.5rem] bg-orange-50 flex items-center justify-center text-[#B45309] mx-auto mb-8 shadow-inner border border-orange-100 group-hover:rotate-12 transition-transform duration-500">
                  <Sparkles className="w-8 h-8" />
               </div>
               <h1 className="text-4xl font-heading font-black text-gray-900 tracking-tighter uppercase mb-4 transition-colors">
                  {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
               </h1>
               <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-relaxed">
                  Join 82,000+ builders scaling with intelligence
               </p>
            </div>

            {/* Mode Switch Tabs */}
            <div className="flex bg-[#FAF9F6] p-2 rounded-2xl mb-10 overflow-hidden relative">
               <div 
                 className={`absolute inset-y-2 w-[calc(50%-8px)] bg-white rounded-xl shadow-sm transition-all duration-300 ease-out ${mode === 'signup' ? 'translate-x-full ml-4' : 'translate-x-0 ml-0 ml-2'}`}
                 style={{ marginLeft: mode === 'signin' ? '8px' : '0' }}
               ></div>
               <button 
                 onClick={() => setMode('signin')}
                 className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest relative z-10 transition-colors ${mode === 'signin' ? 'text-gray-900' : 'text-gray-400'}`}
               >
                 Sign In
               </button>
               <button 
                 onClick={() => setMode('signup')}
                 className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest relative z-10 transition-colors ${mode === 'signup' ? 'text-gray-900' : 'text-gray-400'}`}
               >
                 Join Free
               </button>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4 mb-10">
               <button className="flex items-center justify-center gap-3 py-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all shadow-sm active:scale-95 group/s">
                  <Globe className="w-4 h-4 text-gray-400 group-hover/s:text-orange-600 transition-colors" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Google</span>
               </button>
               <button className="flex items-center justify-center gap-3 py-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all shadow-sm active:scale-95 group/s">
                  <Terminal className="w-4 h-4 text-gray-400 group-hover/s:text-gray-900 transition-colors" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">GitHub</span>
               </button>
            </div>

            <div className="relative flex items-center justify-center mb-10">
               <div className="w-full border-t border-gray-50"></div>
               <span className="absolute bg-white px-6 text-[9px] font-black text-gray-300 uppercase tracking-widest leading-none">OR CONTINUE WITH</span>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {mode === 'signup' && (
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">FULL NAME</p>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#B45309] transition-colors" />
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      required
                      className="w-full bg-[#FAF9F6] border border-transparent focus:bg-white focus:border-orange-500/20 focus:ring-4 focus:ring-orange-500/5 transition-all outline-none pl-14 pr-6 py-4 rounded-[1.5rem] font-bold text-sm placeholder:text-gray-300"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">WORK EMAIL</p>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#B45309] transition-colors" />
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    required
                    className="w-full bg-[#FAF9F6] border border-transparent focus:bg-white focus:border-orange-500/20 focus:ring-4 focus:ring-orange-500/5 transition-all outline-none pl-14 pr-6 py-4 rounded-[1.5rem] font-bold text-sm placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">PASSWORD</p>
                   {mode === 'signin' && <button type="button" className="text-[9px] font-black text-[#B45309] uppercase tracking-widest hover:underline">Forgot?</button>}
                </div>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#B45309] transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    required
                    className="w-full bg-[#FAF9F6] border border-transparent focus:bg-white focus:border-orange-500/20 focus:ring-4 focus:ring-orange-500/5 transition-all outline-none pl-14 pr-14 py-4 rounded-[1.5rem] font-bold text-sm placeholder:text-gray-300"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-gray-900 text-white rounded-[1.5rem] py-5 font-black uppercase tracking-[0.2em] text-[11px] hover:bg-black transition-all shadow-xl shadow-gray-900/10 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isLoading ? (
                  <Zap className="w-4 h-4 animate-spin text-orange-400" />
                ) : (
                  <>
                    {mode === 'signin' ? 'Verify Identity' : 'Scale Registry'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-12 text-center">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Secure authenticated vault
               </p>
            </div>
          </div>

          <div className="mt-8 text-center px-10">
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] leading-loose">
                By continuing, you agree to our <span className="text-gray-900 hover:underline cursor-pointer">Terms</span> and <span className="text-gray-900 hover:underline cursor-pointer">Privacy Policy</span> — as standardized by global intelligence standards.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
