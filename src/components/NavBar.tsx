import React from 'react';
import { Home, Map as MapIcon, Book, Users, Radio, ShieldAlert } from 'lucide-react';
import { AppState } from '../types';

interface NavBarProps {
  currentTab: AppState;
  onTabChange: (tab: AppState) => void;
  onTriggerEncounter: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({ currentTab, onTabChange, onTriggerEncounter }) => {
  
  const triggerHaptic = () => {
    if (navigator.vibrate) {
      navigator.vibrate(10); // Light tap
    }
  };

  const handleTabChange = (id: AppState) => {
    triggerHaptic();
    onTabChange(id);
  };

  const handleEncounterClick = () => {
    if (navigator.vibrate) {
      navigator.vibrate([20, 50, 20]); // Double tap for action
    }
    onTriggerEncounter();
  };

  // Helper for standard tabs
  const Tab = ({ id, icon: Icon, label }: { id: AppState; icon: any; label: string }) => {
    const isActive = currentTab === id;
    return (
      <button
        onClick={() => handleTabChange(id)}
        className={`flex flex-col items-center justify-center gap-1.5 transition-all duration-300 w-16 h-14 rounded-2xl active:scale-95 ${
          isActive ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'
        }`}
      >
        <div className={`relative ${isActive ? 'transform -translate-y-1' : ''} transition-transform duration-300`}>
          <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className="drop-shadow-sm" />
          {isActive && <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>}
        </div>
        <span className={`text-[10px] font-medium transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-80'}`}>{label}</span>
      </button>
    );
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-2xl border-t border-white/10 pb-safe pt-2 px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.6)]">
      <div className="flex justify-between items-end max-w-md mx-auto h-16">
        
        <Tab id={AppState.DASHBOARD} icon={Home} label="Home" />
        <Tab id={AppState.MAP} icon={MapIcon} label="Map" />

        {/* Central Action Button (Dock Style) */}
        <div className="relative -top-8 mx-2 z-50">
           <div className="absolute inset-0 bg-red-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
           <button
             onClick={handleEncounterClick}
             className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-gradient-to-br from-red-600 to-red-700 shadow-[0_8px_32px_rgba(220,38,38,0.5)] border-[4px] border-slate-950 flex items-center justify-center text-white transform transition-all hover:scale-105 active:scale-95 group relative overflow-hidden"
             aria-label="Start Encounter"
           >
             {/* Inner Shine */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/20 rounded-full"></div>
             
             {/* Icon */}
             <div className="relative z-10 flex flex-col items-center justify-center">
                <ShieldAlert size={32} className="drop-shadow-lg" fill="currentColor" fillOpacity={0.2} />
             </div>
             
             {/* Pulse Ring */}
             <div className="absolute inset-0 border border-white/30 rounded-full animate-ping-slow opacity-50"></div>
           </button>
           
           <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="text-[10px] font-black text-red-500 uppercase tracking-widest whitespace-nowrap drop-shadow-md">
                Protect
              </span>
           </div>
        </div>

        <Tab id={AppState.LIBRARY} icon={Book} label="Laws" />
        <Tab id={AppState.COMMUNITY} icon={Users} label="Forum" />
        
      </div>
    </div>
  );
};