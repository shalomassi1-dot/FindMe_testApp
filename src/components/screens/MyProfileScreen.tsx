import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Settings, 
  Edit3, 
  Star, 
  User, 
  ShieldCheck, 
  CreditCard, 
  Bell, 
  Globe, 
  HelpCircle, 
  ChevronRight,
  Briefcase,
  CheckCircle2,
  Calendar,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown
} from 'lucide-react';
import { ScreenId, UserRole } from '../../types';
import { FindMeLogo } from '../FindMeLogo';

interface MyProfileScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onBack?: () => void;
  role: UserRole;
  onSwitchRole: (role: UserRole) => void;
}

export const MyProfileScreen: React.FC<MyProfileScreenProps> = ({
  onNavigate,
  onBack,
  role,
  onSwitchRole
}) => {
  const [isAvailable, setIsAvailable] = useState(true);
  const [showPersonalInfoModal, setShowPersonalInfoModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [faqExpanded, setFaqExpanded] = useState<number | null>(0);

  // Editable profile state
  const [profileName, setProfileName] = useState('Marie Laure');
  const [profileEmail, setProfileEmail] = useState('marie.laure@findme.ci');
  const [profilePhone, setProfilePhone] = useState('+225 07 48 99 12 34');
  const [profileCity, setProfileCity] = useState('Abidjan, Cocody');
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSavedToast(true);
    setTimeout(() => {
      setProfileSavedToast(false);
      setShowPersonalInfoModal(false);
    }, 800);
  };

  const faqs = [
    {
      q: "Comment fonctionne la garantie de paiement ?",
      a: "Find Me sécurise le paiement sur un compte séquestre lors de la validation du devis. Le montant n'est débloqué et versé au prestataire que lorsque vous validez la bonne fin des travaux."
    },
    {
      q: "Comment sont vérifiés les artisans ?",
      a: "Chaque professionnel doit soumettre une pièce d'identité officielle (CNI/Passeport), un extrait de registre de commerce ou diplôme d'État certifié, et passer notre contrôle KYC."
    },
    {
      q: "Quels sont les modes de paiement acceptés ?",
      a: "Nous acceptons Orange Money, MTN Mobile Money, Wave, ainsi que les cartes bancaires Visa et Mastercard."
    },
    {
      q: "Comment annuler une mission ?",
      a: "Vous pouvez annuler sans frais jusqu'à 2 heures avant l'heure convenue depuis l'onglet Missions ou via la discussion avec l'artisan."
    }
  ];

  return (
    <div className="min-h-full bg-[#F4F7F4] pb-12">
      {/* Header */}
      <header className="px-4 py-3.5 flex items-center justify-between bg-white border-b border-slate-100 sticky top-0 z-20">
        <button
          id="profile-back-btn"
          type="button"
          onClick={() => onBack ? onBack() : onNavigate(role === 'client' ? 'home' : 'dashboard')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-[#066746] stroke-[2.5]" />
        </button>

        <h1 className="text-[17px] font-extrabold text-[#066746] font-heading">
          Mon Profil
        </h1>

        <button
          id="profile-gear-btn"
          type="button"
          onClick={() => onNavigate('settings')}
          aria-label="Paramètres"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#066746] hover:bg-emerald-50 active:scale-95 transition-all"
        >
          <Settings className="w-5 h-5 stroke-[2.2]" />
        </button>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Main Profile Summary Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-100/90 flex flex-col items-center text-center">
          {/* Avatar with Edit pencil badge */}
          <div className="relative mb-3">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80"
              alt={profileName}
              className="w-24 h-24 rounded-full object-cover border-2 border-white shadow-xs"
            />
            <button
              type="button"
              onClick={() => setShowPersonalInfoModal(true)}
              aria-label="Modifier la photo"
              className="absolute bottom-0 right-0 w-7 h-7 bg-[#066746] text-white rounded-full flex items-center justify-center shadow-xs ring-2 ring-white hover:bg-emerald-700 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>

          <h2 className="text-[22px] font-black text-slate-900 font-heading">
            {profileName}
          </h2>

          <div className="flex items-center gap-1.5 text-[14px] text-slate-600 font-semibold mt-1">
            <Star className="w-4 h-4 text-[#066746] fill-[#066746]" />
            <span className="font-bold text-slate-900">4.9</span>
            <span>(24 missions)</span>
          </div>

          {/* Available for missions Toggle Box */}
          <div className="w-full mt-5 p-3.5 bg-[#E8F5EE] rounded-2xl border border-[#bce2cc] flex items-center justify-between">
            <div className="text-left">
              <span className="text-[14px] font-bold text-slate-900 block leading-tight">
                Disponible pour les missions
              </span>
              <span className="text-[12px] text-slate-600 font-medium block mt-0.5">
                {isAvailable ? 'Votre profil est visible pour les réservations' : 'Profil en pause temporaire'}
              </span>
            </div>

            <button
              id="toggle-availability"
              type="button"
              onClick={() => setIsAvailable(!isAvailable)}
              aria-label="Basculer disponibilité"
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out flex items-center ${
                isAvailable ? 'bg-[#00A86B]' : 'bg-slate-300'
              }`}
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                  isAvailable ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Menu Items List */}
        <div className="space-y-2.5">
          {/* Item 1: Personal Information */}
          <div
            id="menu-personal-info"
            onClick={() => setShowPersonalInfoModal(true)}
            className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                <User className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="text-[14.5px] font-bold text-slate-900">
                Informations personnelles
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>

          {/* Item 2: Verification Status */}
          <div
            id="menu-verification-status"
            onClick={() => onNavigate('kyc')}
            className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="text-[14.5px] font-bold text-slate-900">
                Statut de vérification (KYC)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#00A86B] text-white text-[12px] font-bold rounded-full">
                Vérifié
              </span>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </div>

          {/* Item 3: Payment Methods & Bank Details */}
          <div
            id="menu-payment-methods"
            onClick={() => onNavigate('earnings')}
            className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                <CreditCard className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="text-[14.5px] font-bold text-slate-900">
                Modes de versement & Paiements
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>

          {/* Item 4: Notification Settings */}
          <div
            id="menu-notifications"
            onClick={() => onNavigate('settings')}
            className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                <Bell className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="text-[14.5px] font-bold text-slate-900">
                Paramètres de notifications
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>

          {/* Item 5: App Language */}
          <div
            id="menu-language"
            onClick={() => onNavigate('settings')}
            className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                <Globe className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="text-[14.5px] font-bold text-slate-900">
                Langue de l'application
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[14px] text-slate-500 font-medium">
              <span>Français</span>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </div>

          {/* Item 6: Help Center & Support */}
          <div
            id="menu-help-support"
            onClick={() => setShowHelpModal(true)}
            className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] text-[#066746] flex items-center justify-center">
                <HelpCircle className="w-5 h-5 stroke-[2]" />
              </div>
              <span className="text-[14.5px] font-bold text-slate-900">
                Centre d'aide & FAQ
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>
        </div>

        {/* Switch Role Button */}
        <div className="pt-2 space-y-4">
          <button
            id="btn-switch-role"
            type="button"
            onClick={() => onSwitchRole(role === 'client' ? 'provider' : 'client')}
            className="w-full bg-[#E8F5EE] hover:bg-[#d8eedf] text-[#066746] font-bold py-3.5 px-4 rounded-2xl border border-[#bce2cc] text-center text-sm transition-all shadow-2xs"
          >
            Passer en mode {role === 'client' ? 'Artisan / Prestataire' : 'Client particulier'}
          </button>

          <div className="flex flex-col items-center justify-center py-3 text-center">
            <FindMeLogo variant="compact" size="xs" />
            <p className="text-[11px] font-medium text-slate-400 mt-1.5">
              Compte sécurisé et certifié • Find Me Côte d'Ivoire
            </p>
          </div>
        </div>
      </div>

      {/* Personal Info Edit Modal */}
      {showPersonalInfoModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4 animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900 font-heading">
                Modifier mes informations
              </h3>
              <button 
                onClick={() => setShowPersonalInfoModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-medium focus:ring-2 focus:ring-[#066746] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-medium focus:ring-2 focus:ring-[#066746] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Numéro de téléphone
                </label>
                <input
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-medium focus:ring-2 focus:ring-[#066746] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ville / Commune
                </label>
                <input
                  type="text"
                  value={profileCity}
                  onChange={(e) => setProfileCity(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-medium focus:ring-2 focus:ring-[#066746] focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={profileSavedToast}
                className="w-full bg-[#066746] hover:bg-[#05573b] text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm shadow-sm mt-2"
              >
                {profileSavedToast ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 animate-bounce" />
                    <span>Modifications enregistrées !</span>
                  </>
                ) : (
                  <span>Enregistrer</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Help & FAQ Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4 animate-in slide-in-from-bottom-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between sticky top-0 bg-white pb-2 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900 font-heading">
                Centre d'aide & FAQ
              </h3>
              <button 
                onClick={() => setShowHelpModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="rounded-2xl border border-slate-200/80 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setFaqExpanded(faqExpanded === index ? null : index)}
                    className="w-full p-3.5 text-left bg-slate-50 hover:bg-slate-100 flex items-center justify-between gap-2 font-bold text-xs text-slate-800"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform ${faqExpanded === index ? 'rotate-180' : ''}`} />
                  </button>
                  {faqExpanded === index && (
                    <div className="p-3.5 bg-white text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowHelpModal(false);
                  onNavigate('chat');
                }}
                className="w-full bg-[#E8F5EE] hover:bg-emerald-100 text-[#066746] font-bold py-3 rounded-2xl text-xs transition-colors flex items-center justify-center gap-2"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Contacter l'assistance en direct</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
