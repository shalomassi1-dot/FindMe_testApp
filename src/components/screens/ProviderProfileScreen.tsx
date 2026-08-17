import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Share2, 
  CheckCircle2, 
  MapPin, 
  Star, 
  GraduationCap, 
  Briefcase, 
  Zap, 
  Languages, 
  User, 
  Image as ImageIcon,
  MessageSquare,
  Award,
  ChevronRight,
  X
} from 'lucide-react';
import { ScreenId, Provider } from '../../types';

interface ProviderProfileScreenProps {
  provider: Provider;
  onNavigate: (screen: ScreenId) => void;
  onOpenChat: () => void;
  onOpenReviews: () => void;
  onShare: () => void;
}

export const ProviderProfileScreen: React.FC<ProviderProfileScreenProps> = ({
  provider,
  onNavigate,
  onOpenChat,
  onOpenReviews,
  onShare
}) => {
  const [activePhotoModal, setActivePhotoModal] = useState<string | null>(null);

  return (
    <div className="min-h-full bg-[#EAEBDD] pb-24 relative">
      {/* Header matching Image 5: cream tinted bar with Back, Find Me in green, Share */}
      <header className="px-4 py-3 flex items-center justify-between bg-[#EAEBDD] sticky top-0 z-20">
        <button
          id="profile-back-btn"
          type="button"
          onClick={() => onNavigate('search')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <h1 className="text-xl font-black text-[#066746] tracking-tight font-heading">
          Find Me
        </h1>

        <button
          id="profile-share-btn"
          type="button"
          onClick={onShare}
          aria-label="Partager le profil"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
        >
          <Share2 className="w-5 h-5 stroke-[2]" />
        </button>
      </header>

      {/* Main Container */}
      <div className="px-4 space-y-4 pt-1">
        {/* Main Identity Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-100/80 text-center flex flex-col items-center">
          {/* Avatar with verified badge */}
          <div className="relative mb-3">
            <img
              src={provider.avatar}
              alt={provider.name}
              className="w-24 h-24 rounded-full object-cover border-3 border-white shadow-sm ring-1 ring-slate-100"
            />
            {provider.verified && (
              <span className="absolute bottom-0 right-0 bg-[#00A86B] text-white p-1 rounded-full ring-2 ring-white shadow-xs">
                <CheckCircle2 className="w-4 h-4 fill-[#00A86B] text-white" />
              </span>
            )}
          </div>

          <h2 className="text-[22px] font-extrabold text-slate-900 font-heading">
            {provider.name}
          </h2>

          {/* Profession Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E8F5EE] text-[#066746] rounded-full text-[13px] font-semibold mt-1.5">
            <span>🔧</span>
            <span>{provider.title}</span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1 text-[13px] text-slate-500 font-medium mt-2">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{provider.location}</span>
          </div>

          {/* Rating */}
          <button 
            id="btn-goto-reviews"
            type="button"
            onClick={onOpenReviews}
            className="flex items-center gap-1 text-[14px] text-slate-700 font-semibold mt-1.5 hover:underline"
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-bold text-slate-900">{provider.rating}</span>
            <span className="text-slate-300 mx-1">|</span>
            <span className="text-slate-700 underline">{provider.reviewCount} avis</span>
          </button>

          {/* Diplôme Vérifié Button */}
          <button
            id="btn-diplome-verifie"
            type="button"
            onClick={() => onNavigate('kyc')}
            className="w-full mt-4 py-2.5 px-4 bg-[#E8F5EE] hover:bg-[#d8eedf] text-[#066746] rounded-2xl text-[13px] font-bold border border-[#bce2cc] flex items-center justify-center gap-2 transition-colors"
          >
            <GraduationCap className="w-4 h-4 stroke-[2.2]" />
            <span>Diplôme vérifié</span>
          </button>
        </div>

        {/* 2-Column Stats: Expérience & Disponibilité */}
        <div className="grid grid-cols-2 gap-3">
          {/* Expérience */}
          <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/80 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] mb-2">
              <Briefcase className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[12px] text-slate-500 font-medium">
              Expérience
            </span>
            <span className="text-[16px] font-extrabold text-slate-900 mt-0.5 font-heading">
              {provider.experienceYears} ans
            </span>
          </div>

          {/* Disponibilité */}
          <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/80 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF4EB] flex items-center justify-center text-[#E57A34] mb-2">
              <Zap className="w-5 h-5 stroke-[2.2] fill-[#E57A34]" />
            </div>
            <span className="text-[12px] text-slate-500 font-medium">
              Disponibilité
            </span>
            <span className="text-[16px] font-extrabold text-slate-900 mt-0.5 font-heading">
              {provider.availability}
            </span>
          </div>
        </div>

        {/* Langues parlées */}
        <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/80 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-[#F1F4F1] flex items-center justify-center text-slate-700 flex-shrink-0">
            <Languages className="w-5 h-5 stroke-[2]" />
          </div>
          <div>
            <span className="text-[12px] text-slate-500 font-medium block">
              Langues parlées
            </span>
            <span className="text-[14px] font-bold text-slate-900">
              {provider.languages.join(', ')}
            </span>
          </div>
        </div>

        {/* À propos */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/80">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-4 h-4 text-[#066746] stroke-[2.5]" />
            <h3 className="text-[16px] font-extrabold text-slate-900 font-heading">
              À propos
            </h3>
          </div>
          <p className="text-[13.5px] text-slate-600 leading-relaxed">
            {provider.bio}
          </p>
        </div>

        {/* Portfolio */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/80">
          <div className="flex items-center gap-2 mb-4">
            <ImageIcon className="w-4 h-4 text-[#066746] stroke-[2.5]" />
            <h3 className="text-[16px] font-extrabold text-slate-900 font-heading">
              Portfolio
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {provider.portfolio.map((item) => (
              <div
                key={item.id}
                onClick={() => setActivePhotoModal(item.image)}
                className="aspect-square rounded-2xl overflow-hidden cursor-pointer group relative border border-slate-100 shadow-2xs"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-semibold px-2 py-1 bg-black/60 rounded-md">Agrandir</span>
                </div>
              </div>
            ))}
          </div>

          <button
            id="btn-view-all-photos"
            type="button"
            onClick={() => setActivePhotoModal(provider.portfolio[0]?.image || '')}
            className="w-full mt-4 py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-800 rounded-2xl text-[13px] font-bold border border-slate-200 transition-colors"
          >
            Voir toutes les photos
          </button>
        </div>
      </div>

      {/* Sticky Bottom Contact Button matching Image 5 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-slate-200/80 z-30 max-w-md mx-auto">
        <button
          id="btn-contact-mamadou"
          type="button"
          onClick={onOpenChat}
          className="w-full bg-[#066746] hover:bg-[#05573b] active:scale-[0.99] text-white font-bold py-3.5 px-4 rounded-2xl shadow-sm flex items-center justify-center gap-2.5 text-[16px] transition-all"
        >
          <MessageSquare className="w-5 h-5 stroke-[2.2]" />
          <span>Contacter {provider.name.split(' ')[0]}</span>
        </button>
      </div>

      {/* Photo Lightbox Modal */}
      {activePhotoModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
          onClick={() => setActivePhotoModal(null)}
        >
          <button 
            onClick={() => setActivePhotoModal(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30"
          >
            <X className="w-6 h-6" />
          </button>
          <img 
            src={activePhotoModal} 
            alt="Portfolio grand format" 
            className="max-w-full max-h-[80vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
