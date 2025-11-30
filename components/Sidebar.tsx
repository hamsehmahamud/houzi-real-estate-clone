import React from 'react';
import { MENU_STRUCTURE } from '../constants';
import { ViewState, User } from '../types';
import { Check, Building, X, ChevronRight } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activeView: ViewState;
  onNavigate: (view: ViewState) => void;
  onClose: () => void;
  user: User | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeView, onNavigate, onClose, user }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-[280px] bg-white z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static flex flex-col shadow-2xl lg:shadow-none border-r border-gray-100 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Section */}
        <div className="p-6 flex flex-col gap-6 relative">
          {/* Close button for mobile */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-800 lg:hidden transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex items-center gap-2 mt-2">
            <div className="bg-[#1E40AF] text-white p-2 rounded-xl">
               <Building className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">Mareeye</h1>
              <span className="text-[10px] uppercase font-bold text-[#F97316] tracking-widest">Real Estate</span>
            </div>
          </div>
          
          {/* User Profile Snippet */}
          {user && (
            <div 
                onClick={() => {
                    onNavigate('settings');
                    onClose();
                }}
                className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl cursor-pointer hover:bg-slate-100 transition-colors border border-slate-100"
            >
                <div className="w-10 h-10 bg-[#1E40AF] rounded-full flex items-center justify-center text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col overflow-hidden">
                <span className="font-bold text-sm text-slate-800 truncate">{user.name}</span>
                <span className="text-slate-500 text-xs truncate">View Profile</span>
                </div>
            </div>
          )}
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2 px-4 scrollbar-thin scrollbar-thumb-gray-200">
          {MENU_STRUCTURE.map((section, idx) => (
            <div key={idx} className="mb-6">
              {section.title && (
                <div className="px-2 mb-2 text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">
                  {section.title}
                </div>
              )}
              <div className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const isActive = activeView === item.id;
                  const Icon = item.icon;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id as ViewState);
                        // Explicitly close the sidebar on selection
                        onClose();
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-3 text-sm font-medium rounded-xl transition-all duration-200 group
                        ${isActive 
                          ? 'bg-[#1E40AF] text-white shadow-md shadow-blue-900/20' 
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#1E40AF]'}`} />
                        <span>{item.title}</span>
                      </div>
                      {isActive && <ChevronRight size={16} className="text-white/80" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
            <div className="bg-[#1E40AF]/5 rounded-2xl p-4 flex flex-col items-center text-center">
                <span className="text-xs font-bold text-[#1E40AF] mb-1">Need Help?</span>
                <p className="text-[10px] text-slate-500 mb-3">Contact our support team 24/7</p>
                <button 
                  onClick={() => {
                    onNavigate('contact');
                    onClose();
                  }}
                  className="text-xs bg-white border border-gray-200 px-4 py-2 rounded-lg font-semibold text-slate-700 hover:text-[#1E40AF] w-full"
                >
                    Contact Support
                </button>
            </div>
        </div>
      </div>
    </>
  );
};