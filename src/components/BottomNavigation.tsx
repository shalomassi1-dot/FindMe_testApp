import React from 'react';
import { Home, Search, MessageSquare, User, Briefcase, Wallet, Star, Calendar, HelpCircle, ShieldCheck } from 'lucide-react';
import { ScreenId, UserRole } from '../types';

interface BottomNavigationProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  role: UserRole;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentScreen,
  onNavigate,
  role
}) => {
  if (role === 'client') {
    const tabs = [
      { id: 'home' as ScreenId, label: 'Accueil', icon: Home },
      { id: 'search' as ScreenId, label: 'Recherche', icon: Search },
      { id: 'chat' as ScreenId, label: 'Messages', icon: MessageSquare, badge: 1 },
      { id: 'my_profile' as ScreenId, label: 'Profil', icon: User },
    ];

    return (
      <nav className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-3 py-1.5 flex items-center justify-around">
        {tabs.map((tab) => {
          const isActive = 
            (tab.id === 'home' && currentScreen === 'home') ||
            (tab.id === 'search' && (currentScreen === 'search' || currentScreen === 'provider_profile')) ||
            (tab.id === 'chat' && currentScreen === 'chat') ||
            (tab.id === 'my_profile' && (currentScreen === 'my_profile' || currentScreen === 'settings' || currentScreen === 'kyc'));
          
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              id={`tab-client-${tab.id}`}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all relative ${
                isActive ? 'text-[#066746]' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className={`p-1.5 rounded-full transition-all ${isActive ? 'bg-[#E8F5EE] text-[#066746]' : ''}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              </div>
              <span className={`text-[11px] mt-0.5 tracking-tight font-medium ${isActive ? 'font-bold text-[#066746]' : 'text-slate-600'}`}>
                {tab.label}
              </span>
              {tab.badge && (
                <span className="absolute top-1 right-3 w-2 h-2 bg-emerald-600 rounded-full ring-2 ring-white"></span>
              )}
            </button>
          );
        })}
      </nav>
    );
  }

  // Provider / Pro Mode Tabs
  const proTabs = [
    { id: 'dashboard' as ScreenId, label: 'Home', icon: Home },
    { id: 'mission_detail' as ScreenId, label: 'Missions', icon: Briefcase },
    { id: 'earnings' as ScreenId, label: 'Gains', icon: Wallet },
    { id: 'reviews' as ScreenId, label: 'Avis', icon: Star },
    { id: 'my_profile' as ScreenId, label: 'Profil', icon: User },
  ];

  return (
    <nav className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-1.5 flex items-center justify-around">
      {proTabs.map((tab) => {
        const isActive = 
          (tab.id === 'dashboard' && currentScreen === 'dashboard') ||
          (tab.id === 'mission_detail' && (currentScreen === 'mission_detail' || currentScreen === 'post_job')) ||
          (tab.id === 'earnings' && currentScreen === 'earnings') ||
          (tab.id === 'reviews' && currentScreen === 'reviews') ||
          (tab.id === 'my_profile' && (currentScreen === 'my_profile' || currentScreen === 'settings' || currentScreen === 'kyc'));
        
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            id={`tab-pro-${tab.id}`}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all relative ${
              isActive ? 'text-[#066746]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className={`p-1.5 rounded-full transition-all ${isActive ? 'bg-[#066746] text-white shadow-sm' : ''}`}>
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
            </div>
            <span className={`text-[11px] mt-0.5 tracking-tight font-medium ${isActive ? 'font-bold text-[#066746]' : 'text-slate-600'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
