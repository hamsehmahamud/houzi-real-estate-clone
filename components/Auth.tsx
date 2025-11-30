import React, { useState } from 'react';
import { Building, Mail, Lock, User as UserIcon, Phone, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { User } from '../types';
import { db } from '../lib/db';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [view, setView] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Register State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  // Login State
  const [loginIdentifier, setLoginIdentifier] = useState(''); // Email or Phone
  const [loginPassword, setLoginPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Simulate network delay for better UX
    setTimeout(() => {
      const result = db.loginUser(loginIdentifier, loginPassword);
      setLoading(false);

      if (result.success && result.user) {
        onLogin(result.user);
      } else {
        setError(result.message || 'Login failed');
      }
    }, 800);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simulate network delay
    setTimeout(() => {
      const newUser: User = {
        name,
        email,
        phone,
        bio: 'Real estate enthusiast.'
      };

      const result = db.createUser(newUser, password);
      setLoading(false);

      if (result.success && result.user) {
        onLogin(result.user);
      } else {
        setError(result.message || 'Registration failed');
      }
    }, 800);
  };

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-blue-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-orange-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="w-full max-w-sm relative z-10">
        <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-[#1E40AF] text-white rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-blue-900/20 transform -rotate-6">
               <Building className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Mareeye</h1>
            <p className="text-slate-500 font-medium">Real Estate Marketplace</p>
        </div>

        {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-sm font-medium animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={16} />
                {error}
            </div>
        )}

        {view === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email or Phone</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                        <input 
                            type="text" 
                            required
                            placeholder="name@example.com"
                            value={loginIdentifier}
                            onChange={(e) => setLoginIdentifier(e.target.value)}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-sm font-semibold text-slate-800 focus:border-[#1E40AF] focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="flex justify-between items-center ml-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Password</label>
                        <button type="button" className="text-xs font-bold text-[#1E40AF] hover:underline">Forgot?</button>
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                        <input 
                            type="password" 
                            required
                            placeholder="••••••••"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-sm font-semibold text-slate-800 focus:border-[#1E40AF] focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                        />
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-[#1E40AF] hover:bg-[#152e85] text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="w-5 h-5" /></>}
                </button>

                <div className="text-center pt-4">
                    <span className="text-slate-500 text-sm">Don't have an account? </span>
                    <button type="button" onClick={() => { setView('register'); setError(null); }} className="text-[#1E40AF] font-bold text-sm hover:underline">Create Account</button>
                </div>
            </form>
        ) : (
            <form onSubmit={handleRegister} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
                    <div className="relative">
                        <UserIcon className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                        <input 
                            type="text" 
                            required
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-sm font-semibold text-slate-800 focus:border-[#1E40AF] focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                        <input 
                            type="email" 
                            required
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-sm font-semibold text-slate-800 focus:border-[#1E40AF] focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                        />
                    </div>
                </div>

                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Phone</label>
                    <div className="relative">
                        <Phone className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                        <input 
                            type="tel" 
                            required
                            placeholder="+1 234 567 890"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-sm font-semibold text-slate-800 focus:border-[#1E40AF] focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                        <input 
                            type="password" 
                            required
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-sm font-semibold text-slate-800 focus:border-[#1E40AF] focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                        />
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-[#1E40AF] hover:bg-[#152e85] text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                     {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
                </button>

                <div className="text-center pt-4">
                    <span className="text-slate-500 text-sm">Already have an account? </span>
                    <button type="button" onClick={() => { setView('login'); setError(null); }} className="text-[#1E40AF] font-bold text-sm hover:underline">Sign In</button>
                </div>
            </form>
        )}
      </div>
    </div>
  );
};