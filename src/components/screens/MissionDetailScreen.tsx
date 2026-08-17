import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  Wrench, 
  Calendar, 
  MapPin, 
  Map, 
  MessageSquare, 
  Phone, 
  CheckCircle2, 
  Star,
  Check
} from 'lucide-react';
import { ScreenId, Mission } from '../../types';
import { INITIAL_CURRENT_MISSION } from '../../data/mockData';

interface MissionDetailScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenChat: () => void;
}

export const MissionDetailScreen: React.FC<MissionDetailScreenProps> = ({
  onNavigate,
  onOpenChat
}) => {
  const [mission, setMission] = useState<Mission>(INITIAL_CURRENT_MISSION);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleComplete = () => {
    setIsCompleted(true);
    setTimeout(() => {
      onNavigate('dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-full bg-[#EAEBDD] pb-24">
      {/* Header matching Image 24 */}
      <header className="px-4 py-3.5 flex items-center justify-between bg-[#EAEBDD] sticky top-0 z-20 border-b border-black/5">
        <button
          id="mission-back-btn"
          type="button"
          onClick={() => onNavigate('dashboard')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <h1 className="text-[17px] font-extrabold text-[#066746] font-heading">
          Mission Detail
        </h1>

        <button
          id="mission-options-btn"
          type="button"
          aria-label="Options"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      </header>

      <div className="px-4 pt-3 space-y-3.5">
        {/* Main Mission Overview Card matching Image 24 */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#E57A34] text-white text-[12px] font-bold rounded-full">
              <Wrench className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isCompleted ? 'Terminée' : 'En cours'}</span>
            </span>

            <span className="text-[22px] font-black text-[#066746] font-heading">
              120 €
            </span>
          </div>

          <h2 className="text-[24px] font-black text-slate-900 font-heading leading-tight">
            {mission.title}
          </h2>

          <p className="text-[13.5px] text-slate-600 mt-2.5 leading-relaxed">
            {mission.description}
          </p>
        </div>

        {/* Date & Heure Card matching Image 24 */}
        <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#00A86B] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
            <Calendar className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
              DATE & HEURE
            </span>
            <span className="text-[16px] font-bold text-slate-900 mt-0.5 block">
              {mission.dateStr}
            </span>
          </div>
        </div>

        {/* Localisation Card with Grid pattern matching Image 24 */}
        <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between relative overflow-hidden grid-bg-pattern">
          <div className="flex items-center gap-3.5 relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-[#00A86B] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <MapPin className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
                LOCALISATION
              </span>
              <span className="text-[16px] font-bold text-slate-900 mt-0.5 block">
                {mission.location}
              </span>
            </div>
          </div>

          <div className="text-slate-500 pr-2 relative z-10">
            <Map className="w-5 h-5 stroke-[1.8]" />
          </div>
        </div>

        {/* Client Card matching Image 24 */}
        <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2.5">
            CLIENT
          </span>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={mission.client.avatar}
                alt={mission.client.name}
                className="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-2xs"
              />
              <div>
                <h3 className="text-[15px] font-bold text-slate-900">
                  {mission.client.name}
                </h3>
                <div className="flex items-center gap-1 text-[12px] text-slate-500 mt-0.5">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-bold text-slate-900">{mission.client.rating}</span>
                  <span>({mission.client.reviewCount} avis)</span>
                </div>
              </div>
            </div>

            {/* Action buttons: Chat and Phone call */}
            <div className="flex items-center gap-2">
              <button
                id="btn-client-chat"
                type="button"
                onClick={onOpenChat}
                aria-label="Envoyer un message au client"
                className="w-11 h-11 rounded-full border-2 border-[#00A86B] text-[#00A86B] hover:bg-[#E8F5EE] flex items-center justify-center transition-colors"
              >
                <MessageSquare className="w-5 h-5 stroke-[2]" />
              </button>

              <button
                id="btn-client-call"
                type="button"
                aria-label="Appeler le client"
                onClick={() => alert(`Appel vers ${mission.client.name} (${mission.client.phone})`)}
                className="w-11 h-11 rounded-full border-2 border-[#00A86B] text-[#00A86B] hover:bg-[#E8F5EE] flex items-center justify-center transition-colors"
              >
                <Phone className="w-5 h-5 stroke-[2]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Button matching Image 24 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-transparent z-30 max-w-md mx-auto">
        <button
          id="btn-complete-mission"
          type="button"
          onClick={handleComplete}
          className={`w-full font-bold py-4 px-4 rounded-2xl shadow-md flex items-center justify-center gap-2.5 text-[16px] transition-all ${
            isCompleted 
              ? 'bg-emerald-700 text-white' 
              : 'bg-[#066746] hover:bg-[#05573b] active:scale-[0.99] text-white'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
          <span>{isCompleted ? 'Mission terminée avec succès !' : 'Complete Mission'}</span>
        </button>
      </div>
    </div>
  );
};
