import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Auth } from './components/Auth';
import { ViewState, User } from './types';
import { Menu, Home, Search, Grid, User as UserIcon, Plus, MessageSquare, Building, MessageCircle, X, Send, Loader2, AlertTriangle } from 'lucide-react';
import { db } from './lib/db';
import { GoogleGenAI, Chat } from "@google/genai";

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState<ViewState>('home-location');
  const [user, setUser] = useState<User | null>(null);

  // WhatsApp Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{ text: string, isUser: boolean, isError?: boolean }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);
  const [apiKeyError, setApiKeyError] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const sessionUser = db.getCurrentSession();
    if (sessionUser) {
      setUser(sessionUser);
    }
  }, []);

  // Initialize Gemini Chat
  useEffect(() => {
    // Check if API key is properly defined (and not literally the string "undefined" from stringify issues)
    const apiKey = process.env.API_KEY;

    if (apiKey && apiKey !== 'undefined') {
      try {
        const ai = new GoogleGenAI({ apiKey: apiKey });
        chatSessionRef.current = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: "You are a helpful, friendly, and professional real estate support agent for Mareeye Real Estate. You help users find properties, answer questions about listings, and guide them through the app. Keep your responses concise and suitable for a chat interface.",
          },
        });
        setApiKeyError(false);
      } catch (error) {
        console.error("Failed to initialize Gemini:", error);
        setApiKeyError(true);
      }
    } else {
      console.warn("Gemini API Key is missing. Chat will function in offline mode.");
      setApiKeyError(true);
    }
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    if (isChatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatOpen, isTyping]);

  // Set initial greeting
  useEffect(() => {
    if (user && messages.length === 0) {
      setMessages([
        { text: `Hi ${user.name}! 👋 How can we help you with your property search today?`, isUser: false }
      ]);
    }
  }, [user]);

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userText = message;
    setMessage('');

    // Add user message
    setMessages(prev => [...prev, { text: userText, isUser: true }]);
    setIsTyping(true);

    try {
      if (chatSessionRef.current && !apiKeyError) {
        const result = await chatSessionRef.current.sendMessage({ message: userText });
        const responseText = result.text ?? "Sorry, I couldn't generate a response.";

        setMessages(prev => [...prev, { text: responseText, isUser: false }]);
      } else {
        // Fallback if API key is missing or error occurred
        setTimeout(() => {
          let errorMsg = "I'm having trouble connecting to the support server right now.";
          if (apiKeyError) {
            errorMsg = "System Config Error: API Key missing. Please configure 'API_KEY' in your Vercel Project Settings.";
          }
          setMessages(prev => [...prev, {
            text: errorMsg,
            isUser: false,
            isError: true
          }]);
        }, 1000);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { text: "Sorry, I lost connection. Please try again later.", isUser: false, isError: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[100dvh] bg-[#F8FAFC] text-slate-900 flex overflow-hidden font-sans relative">
      {/* Sidebar - Visible on Desktop (lg), Drawer on Mobile/Tablet */}
      <Sidebar
        isOpen={isSidebarOpen}
        activeView={activeView}
        onNavigate={setActiveView}
        onClose={() => setIsSidebarOpen(false)}
        user={user}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 relative h-full">

        {/* Mobile/Tablet Header for NON-HOME screens */}
        {(activeView !== 'home-location' && activeView !== 'home-carousel' && activeView !== 'property-detail' && activeView !== 'search-page') && (
          <header className="lg:hidden bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-30 flex items-center justify-between shadow-sm flex-shrink-0">
            <div className="flex items-center gap-1.5">
              <Building className="w-5 h-5 text-[#1E40AF]" />
              <span className="font-bold text-slate-900 text-lg tracking-tight">Mareeye</span>
            </div>

            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-[#1E40AF] font-bold text-sm">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </header>
        )}

        {/* Main Scrollable Area */}
        <main className="flex-1 overflow-y-auto scrollbar-hide bg-[#F8FAFC] relative overscroll-contain">
          <Dashboard
            activeView={activeView}
            onOpenSidebar={() => setIsSidebarOpen(true)}
            onNavigate={setActiveView}
            user={user}
          />
        </main>

        {/* Mobile Bottom Navigation - Hidden on Large Screens */}
        <nav className="lg:hidden bg-white border-t border-gray-200 pb-safe-area-bottom z-30 flex-shrink-0 shadow-[0_-5px_15px_rgba(0,0,0,0.04)]">
          <div className="relative flex justify-between items-center h-[60px] px-6 max-w-md mx-auto">

            {/* Left Items */}
            <button
              onClick={() => setActiveView('home-location')}
              className={`flex flex-col items-center gap-1 transition-all ${activeView.includes('home') ? 'text-[#1E40AF]' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Home className="w-6 h-6" strokeWidth={activeView.includes('home') ? 2.5 : 2} />
              <span className="text-[10px] font-bold">Explore</span>
            </button>

            <button
              onClick={() => setActiveView('search-page')}
              className={`flex flex-col items-center gap-1 transition-all ${activeView === 'search-page' ? 'text-[#1E40AF]' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Search className="w-6 h-6" strokeWidth={activeView === 'search-page' ? 2.5 : 2} />
              <span className="text-[10px] font-medium">Search</span>
            </button>

            {/* Center Floating Button */}
            <div className="relative -top-6">
              <button
                onClick={() => setActiveView('add-property')}
                className="w-14 h-14 bg-[#1E40AF] rounded-full shadow-lg shadow-blue-900/30 flex items-center justify-center text-white border-[4px] border-[#F8FAFC] transform transition-transform active:scale-95 hover:bg-[#152e85]"
              >
                <Plus size={28} strokeWidth={3} />
              </button>
            </div>

            {/* Right Items */}
            <button
              onClick={() => setActiveView('favorites')}
              className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <div className="relative">
                <MessageSquare className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#F97316] border-2 border-white rounded-full"></span>
              </div>
              <span className="text-[10px] font-medium">Chat</span>
            </button>

            <button
              onClick={() => setActiveView('settings')}
              className={`flex flex-col items-center gap-1 transition-all ${activeView === 'settings' ? 'text-[#1E40AF]' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <UserIcon className="w-6 h-6" strokeWidth={activeView === 'settings' ? 2.5 : 2} />
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>
        </nav>
      </div>

      {/* WhatsApp Floating Button & Popup */}
      <div className="fixed bottom-20 right-4 lg:bottom-8 lg:right-8 z-50 flex flex-col items-end gap-4">

        {/* Chat Popup */}
        {isChatOpen && (
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 overflow-hidden animate-in slide-in-from-bottom-5 duration-300 origin-bottom-right mb-2 flex flex-col max-h-[500px]">
            {/* Header */}
            <div className={`p-4 flex items-center justify-between text-white flex-shrink-0 ${apiKeyError ? 'bg-red-500' : 'bg-[#25D366]'}`}>
              <div className="flex items-center gap-3">
                {apiKeyError ? <AlertTriangle className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
                <div>
                  <h3 className="font-bold text-sm">Support Chat</h3>
                  <span className="text-[10px] opacity-90 block flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 bg-white rounded-full ${apiKeyError ? '' : 'animate-pulse'}`}></span>
                    {apiKeyError ? 'Offline' : 'Online (Gemini AI)'}
                  </span>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-[#E5DDD5] flex-1 overflow-y-auto flex flex-col gap-3 min-h-[300px]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl shadow-sm text-sm max-w-[85%] border border-gray-100 ${msg.isUser
                    ? 'bg-[#DCF8C6] self-end rounded-tr-none text-slate-800'
                    : msg.isError
                      ? 'bg-red-50 self-start rounded-tl-none text-red-800 border-red-100'
                      : 'bg-white self-start rounded-tl-none text-slate-800'
                    }`}
                >
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm text-sm self-start w-16 border border-gray-100">
                  <div className="flex gap-1 justify-center">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-[#F0F2F5] border-t border-gray-200 flex gap-2 flex-shrink-0">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-white rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/50 transition-all border border-gray-200"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                autoFocus
              />
              <button
                type="submit"
                disabled={!message.trim() || isTyping}
                className={`w-9 h-9 text-white rounded-full flex items-center justify-center transition-colors shadow-sm ${!message.trim() || isTyping ? 'bg-gray-300' : 'bg-[#25D366] hover:bg-[#1ebc57]'
                  }`}
              >
                <Send size={16} className="ml-0.5" />
              </button>
            </form>
          </div>
        )}

        {/* Toggle Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#1ebc57] text-white rounded-full shadow-xl shadow-green-500/30 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        >
          {isChatOpen ? <X size={28} /> : <MessageCircle size={32} />}
        </button>
      </div>

    </div>
  );
};

export default App;