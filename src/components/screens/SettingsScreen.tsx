import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  User, 
  Lock, 
  CreditCard, 
  Bell, 
  Mail, 
  Globe, 
  Moon, 
  HelpCircle, 
  FileText, 
  ShieldCheck, 
  LogOut,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { ScreenId } from '../../types';
import { FindMeLogo } from '../FindMeLogo';

interface SettingsScreenProps {
  onNavigate: (screen: ScreenId) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onNavigate,
  isDarkMode,
  onToggleDarkMode
}) => {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleLogout = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onNavigate('home');
    }, 1200);
  };

  return (
    <div className="min-h-full bg-[#F4F7F4] pb-12">
      {/* Header matching Image 20 */}
      <header className="px-4 py-3.5 flex items-center justify-between bg-[#F4F7F4] sticky top-0 z-20 border-b border-slate-200/60">
        <button
          id="settings-back-btn"
          type="button"
          onClick={() => onNavigate('my_profile')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-[#066746] stroke-[2.5]" />
        </button>

        <h1 className="text-[18px] font-extrabold text-[#066746] font-heading">
          Settings
        </h1>

        <button
          id="settings-more-btn"
          type="button"
          aria-label="Options"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#066746] hover:bg-black/5 active:scale-95"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      </header>

      <div className="px-4 pt-4 space-y-6">
        {/* COMPTE Group matching Image 20 */}
        <div>
          <span className="text-[11.5px] font-extrabold text-slate-500 uppercase tracking-wider block px-1 mb-2">
            COMPTE
          </span>
          <div className="bg-white rounded-3xl divide-y divide-slate-100 shadow-xs border border-slate-100/90 overflow-hidden">
            {/* Informations personnelles */}
            <div 
              onClick={() => onNavigate('my_profile')}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <User className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Informations personnelles
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Mot de passe et sécurité */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <Lock className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Mot de passe et sécurité
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Modes de paiement */}
            <div 
              onClick={() => onNavigate('earnings')}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <CreditCard className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Modes de paiement
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* NOTIFICATIONS Group matching Image 20 */}
        <div>
          <span className="text-[11.5px] font-extrabold text-slate-500 uppercase tracking-wider block px-1 mb-2">
            NOTIFICATIONS
          </span>
          <div className="bg-white rounded-3xl divide-y divide-slate-100 shadow-xs border border-slate-100/90 overflow-hidden">
            {/* Notifications Push */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <Bell className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Notifications Push
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* E-mails marketing */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <Mail className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  E-mails marketing
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* PRÉFÉRENCES Group matching Image 20 */}
        <div>
          <span className="text-[11.5px] font-extrabold text-slate-500 uppercase tracking-wider block px-1 mb-2">
            PRÉFÉRENCES
          </span>
          <div className="bg-white rounded-3xl divide-y divide-slate-100 shadow-xs border border-slate-100/90 overflow-hidden">
            {/* Langue */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <Globe className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Langue
                </span>
              </div>
              <div className="flex items-center gap-1 text-[13.5px] text-slate-500 font-medium">
                <span>Français</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Mode sombre Switch matching Image 20 */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <Moon className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Mode sombre
                </span>
              </div>

              <button
                id="toggle-dark-mode"
                type="button"
                onClick={onToggleDarkMode}
                aria-label="Basculer mode sombre"
                className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out flex items-center ${
                  isDarkMode ? 'bg-[#00A86B]' : 'bg-slate-200'
                }`}
              >
                <div
                  className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                    isDarkMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* SUPPORT ET LÉGAL Group matching Image 20 */}
        <div>
          <span className="text-[11.5px] font-extrabold text-slate-500 uppercase tracking-wider block px-1 mb-2">
            SUPPORT ET LÉGAL
          </span>
          <div className="bg-white rounded-3xl divide-y divide-slate-100 shadow-xs border border-slate-100/90 overflow-hidden">
            {/* Centre d'aide */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <HelpCircle className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Centre d'aide
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Conditions d'utilisation */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <FileText className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Conditions d'utilisation
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Politique de confidentialité */}
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Politique de confidentialité
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Déconnexion Button matching Image 20 */}
        <div className="pt-2 space-y-4">
          <button
            id="btn-logout"
            type="button"
            onClick={handleLogout}
            className="w-full bg-[#FFE7E5] hover:bg-[#ffd8d5] active:scale-[0.99] text-[#E53935] font-bold py-4 px-4 rounded-2xl flex items-center justify-center gap-2.5 text-[15px] transition-all"
          >
            <LogOut className="w-5 h-5 stroke-[2.2]" />
            <span>Déconnexion</span>
          </button>

          {/* Official Find Me Logo and Version Card */}
          <div className="flex flex-col items-center justify-center py-4 text-center">
            <FindMeLogo variant="full" size="md" showTagline={true} />
            <p className="text-[11px] font-medium text-slate-400 mt-2">
              Version 2.4.0 (Build 412) • Abidjan, Côte d'Ivoire
            </p>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Session fermée avec succès</span>
        </div>
      )}
    </div>
  );
};
