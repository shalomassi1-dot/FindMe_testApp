import React, { useState } from 'react';
import { ScreenId, UserRole, Provider, Currency, ClientJobRequest } from './types';
import { MOCK_PROVIDERS, INITIAL_CLIENT_JOBS } from './data/mockData';

// Screens
import { HomeScreen } from './components/screens/HomeScreen';
import { SearchScreen } from './components/screens/SearchScreen';
import { ProviderProfileScreen } from './components/screens/ProviderProfileScreen';
import { PostJobScreen } from './components/screens/PostJobScreen';
import { KycVerificationScreen } from './components/screens/KycVerificationScreen';
import { ProDashboardScreen } from './components/screens/ProDashboardScreen';
import { ChatScreen } from './components/screens/ChatScreen';
import { EarningsScreen } from './components/screens/EarningsScreen';
import { MissionDetailScreen } from './components/screens/MissionDetailScreen';
import { ReviewsScreen } from './components/screens/ReviewsScreen';
import { MyProfileScreen } from './components/screens/MyProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';

// Navigation Components
import { HeaderNav } from './components/HeaderNav';
import { BottomNavigation } from './components/BottomNavigation';
import { FindMeLogo } from './components/FindMeLogo';
import { Smartphone, ShieldCheck, UserCheck } from 'lucide-react';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>(['home']);
  const [userRole, setUserRole] = useState<UserRole>('client');
  const [selectedProvider, setSelectedProvider] = useState<Provider>(MOCK_PROVIDERS[0]);
  const [currency, setCurrency] = useState<Currency>('FCFA');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);
  const [searchInitialCategory, setSearchInitialCategory] = useState<string>('Tous');
  const [clientJobs, setClientJobs] = useState<ClientJobRequest[]>(INITIAL_CLIENT_JOBS);
  const [initialChatJobTitle, setInitialChatJobTitle] = useState<string | undefined>(undefined);

  const navigateTo = (screen: ScreenId) => {
    setScreenHistory(prev => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const handleBack = () => {
    if (screenHistory.length > 1) {
      const updatedHistory = [...screenHistory];
      updatedHistory.pop(); // remove current
      const previousScreen = updatedHistory[updatedHistory.length - 1];
      setScreenHistory(updatedHistory);
      setCurrentScreen(previousScreen);
    } else {
      setCurrentScreen(userRole === 'client' ? 'home' : 'dashboard');
    }
  };

  const handleSelectCategory = (cat: string) => {
    setSearchInitialCategory(cat);
    navigateTo('search');
  };

  const handleSelectProvider = (provider: Provider) => {
    setSelectedProvider(provider);
    navigateTo('provider_profile');
  };

  const handleSwitchRole = (newRole: UserRole) => {
    setUserRole(newRole);
    if (newRole === 'provider') {
      navigateTo('dashboard');
    } else {
      navigateTo('home');
    }
  };

  const handleNewJobSubmitted = (newJob: ClientJobRequest) => {
    setClientJobs(prev => [newJob, ...prev]);
  };

  // Determine if bottom navigation should be shown
  const showBottomNav = ['home', 'search', 'dashboard', 'my_profile', 'earnings'].includes(currentScreen);
  // Determine if top global header should be shown
  const showGlobalHeader = ['home'].includes(currentScreen);

  return (
    <div className={`min-h-screen bg-[#111A15] flex flex-col items-center justify-start p-0 sm:py-6 selection:bg-[#066746] selection:text-white ${isDarkMode ? 'dark' : ''}`}>
      
      {/* Top Demo Bar / Quick Switcher for Testing (iOS & Android Preview) */}
      <aside aria-label="Contrôles de démonstration" className="w-full max-w-md px-4 py-2 mb-2 flex items-center justify-between text-xs text-emerald-100 bg-[#0B2319] border border-emerald-900/80 rounded-2xl shadow-lg backdrop-blur-md hidden sm:flex">
        <div className="flex items-center gap-2">
          <FindMeLogo variant="compact" size="xs" darkBackground={true} onClick={() => navigateTo('home')} />
        </div>

        <div className="flex items-center gap-2">
          {/* Currency switch */}
          <button
            type="button"
            onClick={() => setCurrency(prev => prev === 'FCFA' ? 'EUR' : 'FCFA')}
            className="px-2 py-0.5 rounded-md bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-[11px] font-semibold text-emerald-300 transition-colors"
          >
            {currency}
          </button>

          {/* Role switcher */}
          <button
            type="button"
            onClick={() => handleSwitchRole(userRole === 'client' ? 'provider' : 'client')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
              userRole === 'client' 
                ? 'bg-[#00A86B] text-white shadow-xs' 
                : 'bg-[#E57A34] text-white shadow-xs'
            }`}
          >
            {userRole === 'client' ? <UserCheck className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
            <span>Vue : {userRole === 'client' ? 'Client' : 'Artisan'}</span>
          </button>

          {/* Device frame toggle */}
          <button
            type="button"
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            title="Basculer format mobile / large"
            className="p-1 text-slate-400 hover:text-white"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Mobile App Frame Container */}
      <main
        id="app-container"
        className={`w-full bg-[#FAFBFA] flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300 relative ${
          isMobileFrame 
            ? 'max-w-[430px] min-h-[844px] sm:min-h-[880px] sm:rounded-[44px] sm:border-[8px] sm:border-[#1F2C24] sm:ring-1 sm:ring-black/40' 
            : 'max-w-2xl min-h-screen sm:rounded-3xl'
        }`}
      >
        {/* Simulated iOS Status Bar (Visible in mobile frame) */}
        {isMobileFrame && (
          <div className="w-full bg-transparent px-6 pt-3 pb-1 flex items-center justify-between text-xs font-bold text-slate-800 z-40 select-none">
            <span>9:41</span>
            {/* Dynamic Island Pill */}
            <div className="w-24 h-4 bg-black rounded-full shadow-inner mx-auto -mt-1 hidden sm:block"></div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <span className="text-[10px]">5G</span>
              <div className="w-5 h-2.5 border border-slate-800 rounded-sm p-0.5 flex items-center">
                <div className="w-3 h-full bg-slate-800 rounded-xs"></div>
              </div>
            </div>
          </div>
        )}

        {/* Global Header (Optional depending on screen) */}
        {showGlobalHeader && (
          <HeaderNav
            currentScreen={currentScreen}
            onNavigate={navigateTo}
            onOpenProfile={() => navigateTo('my_profile')}
            onOpenNotifications={() => navigateTo('chat')}
          />
        )}

        {/* Screen Routing Content */}
        <div className="flex-1 overflow-y-auto relative">
          {currentScreen === 'home' && (
            <HomeScreen
              onNavigate={navigateTo}
              onSelectCategory={handleSelectCategory}
              onSelectProvider={handleSelectProvider}
              clientJobs={clientJobs}
            />
          )}

          {currentScreen === 'search' && (
            <SearchScreen
              onNavigate={navigateTo}
              onSelectProvider={handleSelectProvider}
              initialCategory={searchInitialCategory}
            />
          )}

          {currentScreen === 'provider_profile' && (
            <ProviderProfileScreen
              provider={selectedProvider}
              onNavigate={navigateTo}
              onBack={handleBack}
              onOpenChat={() => {
                setInitialChatJobTitle(`Mission avec ${selectedProvider.name}`);
                navigateTo('chat');
              }}
              onOpenReviews={() => navigateTo('reviews')}
              onShare={() => {
                if (navigator.share) {
                  navigator.share({
                    title: `Find Me - ${selectedProvider.name}`,
                    text: `Découvrez le profil de ${selectedProvider.name} sur Find Me`,
                    url: window.location.href,
                  }).catch(() => {});
                }
              }}
            />
          )}

          {currentScreen === 'post_job' && (
            <PostJobScreen
              onNavigate={navigateTo}
              onBack={handleBack}
              onSubmitJob={handleNewJobSubmitted}
              currency={currency}
              role={userRole}
            />
          )}

          {currentScreen === 'kyc' && (
            <KycVerificationScreen
              onNavigate={navigateTo}
              onBack={handleBack}
            />
          )}

          {currentScreen === 'dashboard' && (
            <ProDashboardScreen
              onNavigate={navigateTo}
              currency={currency}
            />
          )}

          {currentScreen === 'chat' && (
            <ChatScreen
              onNavigate={navigateTo}
              onBack={handleBack}
              provider={selectedProvider}
              initialJobTitle={initialChatJobTitle}
            />
          )}

          {currentScreen === 'earnings' && (
            <EarningsScreen
              onNavigate={navigateTo}
              onBack={handleBack}
              currency={currency}
            />
          )}

          {currentScreen === 'mission_detail' && (
            <MissionDetailScreen
              onNavigate={navigateTo}
              onBack={handleBack}
              onOpenChat={() => navigateTo('chat')}
            />
          )}

          {currentScreen === 'reviews' && (
            <ReviewsScreen
              onNavigate={navigateTo}
              onBack={handleBack}
            />
          )}

          {currentScreen === 'my_profile' && (
            <MyProfileScreen
              onNavigate={navigateTo}
              onBack={handleBack}
              role={userRole}
              onSwitchRole={handleSwitchRole}
            />
          )}

          {currentScreen === 'settings' && (
            <SettingsScreen
              onNavigate={navigateTo}
              onBack={handleBack}
              isDarkMode={isDarkMode}
              onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            />
          )}
        </div>

        {/* Global Bottom Navigation */}
        {showBottomNav && (
          <BottomNavigation
            currentScreen={currentScreen}
            role={userRole}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Mobile-only switcher floating pill */}
      <div className="fixed bottom-3 right-3 z-50 sm:hidden">
        <button
          type="button"
          onClick={() => handleSwitchRole(userRole === 'client' ? 'provider' : 'client')}
          className="p-3 bg-[#066746] text-white rounded-full shadow-2xl border-2 border-white flex items-center gap-1.5 text-xs font-bold"
        >
          {userRole === 'client' ? <UserCheck className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
          <span>{userRole === 'client' ? 'Client' : 'Artisan'}</span>
        </button>
      </div>
    </div>
  );
}
export default App;
