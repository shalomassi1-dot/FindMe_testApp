import React from 'react';
import { 
  Search, 
  Wrench, 
  Sparkles, 
  Smile, 
  GraduationCap, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Bell, 
  User, 
  Clock, 
  MapPin, 
  ChevronRight, 
  MessageSquare,
  Plus
} from 'lucide-react';
import { ScreenId, UserRole, ClientJobRequest } from '../../types';
import { FindMeLogo } from '../FindMeLogo';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectCategory: (category: string) => void;
  onSwitchRole: (role: UserRole) => void;
  clientJobs?: ClientJobRequest[];
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  onSelectCategory,
  onSwitchRole,
  clientJobs = []
}) => {
  return (
    <div className="min-h-full bg-[#F7F8F3] pb-8">
      {/* Header with genuine Find Me Logo */}
      <header className="px-5 pt-3.5 pb-2.5 flex items-center justify-between bg-white/90 sticky top-0 z-20 backdrop-blur-md border-b border-slate-100/90 shadow-2xs">
        <button
          id="home-profile-btn"
          type="button"
          onClick={() => onNavigate('my_profile')}
          aria-label="Mon profil"
          className="w-10 h-10 rounded-full flex items-center justify-center text-emerald-800 hover:bg-emerald-100/60 transition-colors"
        >
          <div className="w-8 h-8 rounded-full border-2 border-[#066746] flex items-center justify-center">
            <User className="w-5 h-5 text-[#066746] stroke-[2.2]" />
          </div>
        </button>

        {/* Real Brand Logo */}
        <FindMeLogo
          variant="horizontal"
          size="sm"
          onClick={() => onNavigate('home')}
        />

        <button
          id="home-bell-btn"
          type="button"
          onClick={() => onNavigate('chat')}
          aria-label="Messages et notifications"
          className="w-10 h-10 rounded-full flex items-center justify-center text-emerald-800 hover:bg-emerald-100/60 transition-colors relative"
        >
          <Bell className="w-6 h-6 stroke-[2] text-[#066746]" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#80D25B] rounded-full ring-2 ring-white"></span>
        </button>
      </header>

      {/* Hero Section with Official Brand Slogan */}
      <section className="px-5 pt-4 pb-4 text-center">
        <div className="inline-flex items-center justify-center gap-2 mb-2 px-3 py-1 rounded-full bg-[#E8F5EE] border border-[#bce2cc]">
          <span className="w-2 h-2 rounded-full bg-[#80D25B] animate-pulse"></span>
          <span className="text-[11px] font-bold text-[#066746] tracking-tight">
            La bonne connexion, la bonne opportunité.
          </span>
        </div>

        <h2 className="text-[27px] font-extrabold text-slate-900 leading-[1.2] text-center font-heading max-w-xs mx-auto">
          Trouvez le professionnel de confiance qu’il vous faut
        </h2>
        <p className="text-[13.5px] text-slate-600 text-center mt-2 leading-relaxed max-w-sm mx-auto">
          Plomberie, électricité, maçonnerie, ménage... Réservez des artisans certifiés et vérifiés à proximité.
        </p>
      </section>

      {/* Main Choice Action Cards */}
      <div className="px-5 space-y-4">
        {/* Card 1: Je cherche un prestataire */}
        <div 
          id="card-find-provider"
          onClick={() => {
            onSelectCategory('Tous');
            onNavigate('search');
          }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100/80 text-center flex flex-col items-center cursor-pointer hover:shadow-md transition-all active:scale-[0.99] group"
        >
          <div className="w-16 h-16 rounded-full bg-[#00A86B] flex items-center justify-center text-white shadow-sm mb-4 group-hover:scale-105 transition-transform">
            <Search className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h3 className="text-[19px] font-bold text-slate-900 font-heading">
            Je cherche un prestataire
          </h3>
          <p className="text-slate-500 text-[13px] mt-1.5 mb-4">
            Plomberie, électricité, ménage, bricolage...
          </p>

          <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#066746] group-hover:gap-2.5 transition-all">
            Trouver de l'aide <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </span>
        </div>

        {/* Card 2: Je propose mes services */}
        <div 
          id="card-become-provider"
          onClick={() => {
            onSwitchRole('provider');
            onNavigate('dashboard');
          }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100/80 text-center flex flex-col items-center cursor-pointer hover:shadow-md transition-all active:scale-[0.99] group"
        >
          <div className="w-16 h-16 rounded-full bg-[#E57A34] flex items-center justify-center text-white shadow-sm mb-4 group-hover:scale-105 transition-transform">
            <Wrench className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h3 className="text-[19px] font-bold text-slate-900 font-heading">
            Je propose mes services
          </h3>
          <p className="text-slate-500 text-[13px] mt-1.5 mb-4">
            Générez des revenus grâce à vos talents.
          </p>

          <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#C95B16] group-hover:gap-2.5 transition-all">
            Devenir prestataire <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </span>
        </div>
      </div>

      {/* Mes Demandes en cours (Active Client Requests) */}
      {clientJobs.length > 0 && (
        <section className="px-5 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[17px] font-bold text-slate-900 font-heading">
              Mes demandes récentes
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('post_job')}
              className="text-[13px] font-bold text-[#066746] flex items-center gap-1 hover:underline"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Publier</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {clientJobs.slice(0, 2).map((job) => (
              <div 
                key={job.id}
                onClick={() => onNavigate('chat')}
                className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-sm cursor-pointer transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-[14px] font-bold text-slate-900 line-clamp-1">
                    {job.title}
                  </h4>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                    job.status === 'En cours' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {job.status}
                  </span>
                </div>

                <div className="flex items-center gap-3 mt-2 text-[12px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {job.location}
                  </span>
                  <span>•</span>
                  <span className="font-semibold text-slate-800">{job.budget}</span>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[12px]">
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {job.proposalsCount} devis proposé(s)
                  </span>
                  <span className="text-slate-400 font-medium flex items-center gap-0.5">
                    Gérer <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pourquoi Find Me ? */}
      <section className="px-5 mt-6">
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100/80 space-y-4">
          <h3 className="text-[17px] font-bold text-slate-900 font-heading">
            Pourquoi Find Me ?
          </h3>

          {/* Point 1 */}
          <div 
            id="kyc-feature-btn"
            onClick={() => onNavigate('kyc')}
            className="flex items-start gap-3.5 p-2 rounded-2xl hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-slate-900">
                Vérification (KYC)
              </h4>
              <p className="text-[12px] text-slate-500 mt-0.5 leading-snug">
                Tous nos prestataires sont rigoureusement vérifiés (identité, qualifications).
              </p>
            </div>
          </div>

          {/* Point 2 */}
          <div 
            id="reviews-feature-btn"
            onClick={() => onNavigate('reviews')}
            className="flex items-start gap-3.5 p-2 rounded-2xl hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#FEF4EB] flex items-center justify-center text-[#E57A34] flex-shrink-0 mt-0.5">
              <Star className="w-5 h-5 stroke-[2.2] fill-[#E57A34]" />
            </div>
            <div>
              <h4 className="text-[14px] font-bold text-slate-900">
                Avis vérifiés
              </h4>
              <p className="text-[12px] text-slate-500 mt-0.5 leading-snug">
                Consultez les retours authentiques de la communauté.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Populaires */}
      <section className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-[17px] font-bold text-slate-900 font-heading">
            Services populaires
          </h3>
          <button 
            id="btn-view-all-categories"
            type="button"
            onClick={() => {
              onSelectCategory('Tous');
              onNavigate('search');
            }}
            className="text-[13px] font-bold text-[#066746] hover:underline"
          >
            Voir tout
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Plomberie */}
          <button
            id="cat-plomberie-btn"
            type="button"
            onClick={() => {
              onSelectCategory('Plomberie');
              onNavigate('search');
            }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80 flex flex-col items-center justify-center gap-2 hover:border-emerald-300 active:scale-95 transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <Wrench className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[13px] font-bold text-slate-800">
              Plomberie
            </span>
          </button>

          {/* Ménage */}
          <button
            id="cat-menage-btn"
            type="button"
            onClick={() => {
              onSelectCategory('Ménage');
              onNavigate('search');
            }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80 flex flex-col items-center justify-center gap-2 hover:border-emerald-300 active:scale-95 transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <Sparkles className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[13px] font-bold text-slate-800">
              Ménage
            </span>
          </button>

          {/* Garde d'enfants */}
          <button
            id="cat-garde-btn"
            type="button"
            onClick={() => {
              onSelectCategory("Garde d'enfants");
              onNavigate('search');
            }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80 flex flex-col items-center justify-center gap-2 hover:border-emerald-300 active:scale-95 transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <Smile className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[13px] font-bold text-slate-800">
              Garde d'enfants
            </span>
          </button>

          {/* Cours */}
          <button
            id="cat-cours-btn"
            type="button"
            onClick={() => {
              onSelectCategory('Cours');
              onNavigate('search');
            }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80 flex flex-col items-center justify-center gap-2 hover:border-emerald-300 active:scale-95 transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <GraduationCap className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[13px] font-bold text-slate-800">
              Cours
            </span>
          </button>
        </div>
      </section>

      {/* Post a job banner button */}
      <section className="px-5 mt-5 space-y-4">
        <button
          id="btn-post-job-cta"
          type="button"
          onClick={() => onNavigate('post_job')}
          className="w-full bg-[#066746] text-white font-bold py-3.5 px-4 rounded-2xl shadow-sm hover:bg-[#05573b] active:scale-98 transition-all flex items-center justify-center gap-2"
        >
          <span>Publier une demande de mission</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Brand signature & trust footer */}
        <div className="bg-white/80 rounded-3xl p-6 border border-slate-100/90 flex flex-col items-center justify-center text-center shadow-2xs">
          <FindMeLogo variant="full" size="lg" showTagline={true} />
          <div className="mt-4 pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-4 text-[11px] font-semibold text-slate-500">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-[#066746]" /> 100% Vérifié</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-[#E57A34] fill-[#E57A34]" /> Artisans notés</span>
          </div>
        </div>
      </section>
    </div>
  );
};

