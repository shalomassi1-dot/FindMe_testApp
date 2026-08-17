import React from 'react';
import { 
  Bell, 
  Wallet, 
  TrendingUp, 
  Star, 
  Wrench, 
  Zap, 
  MapPin, 
  ChevronRight, 
  Plus,
  Clock,
  Sparkles
} from 'lucide-react';
import { ScreenId, Currency } from '../../types';
import { FindMeLogo } from '../FindMeLogo';

interface ProDashboardScreenProps {
  onNavigate: (screen: ScreenId) => void;
  currency: Currency;
}

export const ProDashboardScreen: React.FC<ProDashboardScreenProps> = ({
  onNavigate,
  currency
}) => {
  const earningsDisplay = currency === 'FCFA' ? '820 000 FCFA' : '1 250 €';

  return (
    <div className="min-h-full bg-[#F4F7F4] pb-10">
      {/* Header with Find Me identity */}
      <header className="px-4 py-3 flex items-center justify-between bg-white border-b border-slate-100 sticky top-0 z-20 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            id="dash-avatar-btn"
            type="button"
            onClick={() => onNavigate('my_profile')}
            className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#066746] shadow-xs flex-shrink-0"
          >
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80"
              alt="Profil"
              className="w-full h-full object-cover"
            />
          </button>

          <FindMeLogo variant="compact" size="xs" onClick={() => onNavigate('dashboard')} />
        </div>

        <button
          id="dash-bell-btn"
          type="button"
          onClick={() => onNavigate('chat')}
          aria-label="Notifications"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 active:scale-95 transition-all relative"
        >
          <Bell className="w-5 h-5 stroke-[2] text-[#066746]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#80D25B] rounded-full ring-2 ring-white"></span>
        </button>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Main KPI Card: Gains Totaux */}
        <div 
          onClick={() => onNavigate('earnings')}
          className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90 relative overflow-hidden cursor-pointer hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[13px] font-semibold text-slate-500">
                Gains totaux
              </span>
              <h2 className="text-[30px] font-black text-[#066746] font-heading mt-0.5 tracking-tight">
                {earningsDisplay}
              </h2>
              <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#066746] mt-2">
                <TrendingUp className="w-4 h-4" />
                <span>+15% ce mois-ci</span>
              </div>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-[#00A86B] flex items-center justify-center text-white shadow-xs">
              <Wallet className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>
        </div>

        {/* 2-Column Stats: Missions terminées & Note moyenne */}
        <div className="grid grid-cols-2 gap-3">
          {/* Box 1 */}
          <div 
            onClick={() => onNavigate('mission_detail')}
            className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 text-center cursor-pointer hover:border-emerald-300 transition-all"
          >
            <span className="text-[26px] font-black text-slate-900 font-heading block">
              24
            </span>
            <span className="text-[12px] font-medium text-slate-500 mt-0.5 block">
              Missions terminées
            </span>
          </div>

          {/* Box 2 */}
          <div 
            onClick={() => onNavigate('reviews')}
            className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 text-center cursor-pointer hover:border-amber-300 transition-all"
          >
            <span className="text-[26px] font-black text-[#C95B16] font-heading flex items-center justify-center gap-1">
              4.9 <Star className="w-5 h-5 fill-[#C95B16] text-[#C95B16]" />
            </span>
            <span className="text-[12px] font-medium text-slate-500 mt-0.5 block">
              Note moyenne
            </span>
          </div>
        </div>

        {/* Missions en cours */}
        <div className="space-y-2.5">
          <h3 className="text-[16px] font-extrabold text-slate-900 font-heading px-1">
            Missions en cours
          </h3>

          {/* Mission 1 matching Image 14 */}
          <div 
            onClick={() => onNavigate('mission_detail')}
            className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 cursor-pointer hover:shadow-md transition-all space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0">
                  <Wrench className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="text-[14.5px] font-bold text-slate-900 leading-tight">
                    Réparation fuite lavabo
                  </h4>
                  <p className="text-[12px] text-slate-500 mt-0.5">
                    Chez Marie L.
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 bg-[#E57A34] text-white text-[11px] font-bold rounded-lg whitespace-nowrap">
                Aujourd'hui, 14h
              </span>
            </div>

            {/* Progress bar matching Image 14 */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-[#C95B16] h-full rounded-full w-[65%]"></div>
            </div>
          </div>

          {/* Mission 2 matching Image 14 */}
          <div 
            onClick={() => onNavigate('mission_detail')}
            className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 cursor-pointer hover:shadow-md transition-all space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0">
                  <Zap className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="text-[14.5px] font-bold text-slate-900 leading-tight">
                    Installation luminaire
                  </h4>
                  <p className="text-[12px] text-slate-500 mt-0.5">
                    Chez Thomas D.
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 bg-[#DCE4DD] text-slate-700 text-[11px] font-bold rounded-lg whitespace-nowrap">
                Demain, 09h
              </span>
            </div>

            {/* Progress bar matching Image 14 */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-[#066746] h-full rounded-full w-[25%]"></div>
            </div>
          </div>
        </div>

        {/* Candidatures en attente */}
        <div className="space-y-2.5">
          <h3 className="text-[16px] font-extrabold text-slate-900 font-heading px-1">
            Candidatures en attente
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {/* Candidature 1 */}
            <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex flex-col justify-between">
              <div>
                <h4 className="text-[13.5px] font-bold text-slate-900 leading-snug">
                  Montage meuble TV
                </h4>
                <div className="flex items-center gap-1 text-[11.5px] text-slate-500 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>Paris 15e</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                <span className="text-[13px] font-extrabold text-[#066746]">
                  45 €
                </span>
                <span className="text-[11px] italic text-slate-500 font-medium">
                  En attente
                </span>
              </div>
            </div>

            {/* Candidature 2 */}
            <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex flex-col justify-between">
              <div>
                <h4 className="text-[13.5px] font-bold text-slate-900 leading-snug">
                  Peinture chambre
                </h4>
                <div className="flex items-center gap-1 text-[11.5px] text-slate-500 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>Boulogne-Billa...</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                <span className="text-[13px] font-extrabold text-[#066746]">
                  120 €
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Avis récents matching Image 14 */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[16px] font-extrabold text-slate-900 font-heading">
              Avis récents
            </h3>
            <button 
              type="button" 
              onClick={() => onNavigate('reviews')}
              className="text-[12px] font-bold text-[#066746]"
            >
              Voir tout
            </button>
          </div>

          <div 
            onClick={() => onNavigate('reviews')}
            className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 cursor-pointer hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#E5E5DB] text-slate-700 text-xs font-black flex items-center justify-center">
                  JD
                </div>
                <span className="text-[14px] font-bold text-slate-900">
                  Julien D.
                </span>
              </div>

              <div className="flex text-[#C95B16]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#C95B16]" />
                ))}
              </div>
            </div>

            <p className="text-[13px] text-slate-600 mt-2.5 italic">
              "Intervention rapide et propre. Très professionnel, je recommande !"
            </p>
          </div>
        </div>

        {/* Action Button to Post/Create Mission */}
        <button
          id="dash-post-btn"
          type="button"
          onClick={() => onNavigate('post_job')}
          className="w-full bg-white hover:bg-slate-50 text-[#066746] font-bold py-3.5 px-4 rounded-2xl border-2 border-[#066746] shadow-xs flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Créer un nouveau devis / mission</span>
        </button>
      </div>
    </div>
  );
};
