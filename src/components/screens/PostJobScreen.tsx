import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Banknote, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ChevronDown, 
  Search,
  Sparkles
} from 'lucide-react';
import { ScreenId, Currency, UserRole, ClientJobRequest } from '../../types';

interface PostJobScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onBack?: () => void;
  onSubmitJob?: (jobData: ClientJobRequest) => void;
  currency: Currency;
  role?: UserRole;
}

export const PostJobScreen: React.FC<PostJobScreenProps> = ({
  onNavigate,
  onBack,
  onSubmitJob,
  currency,
  role = 'client'
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Plomberie');
  const [description, setDescription] = useState('');
  const [payType, setPayType] = useState<'fixed' | 'hourly'>('fixed');
  const [budget, setBudget] = useState('15 000');
  const [duration, setDuration] = useState('2 jours');
  const [timing, setTiming] = useState('Dès que possible');
  const [location, setLocation] = useState('Abidjan, Marcory Zone 4');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    
    const newJob: ClientJobRequest = {
      id: `job-${Date.now()}`,
      title: title || "Réparation urgente",
      description: description || "Intervention requise",
      payType: payType,
      budget: `${budget} ${currency}`,
      duration: duration,
      timing: timing,
      location: location,
      status: 'Recherche d’artisan',
      proposalsCount: 0,
      createdAt: "À l'instant"
    };

    setTimeout(() => {
      if (onSubmitJob) {
        onSubmitJob(newJob);
      }
      onNavigate(role === 'client' ? 'home' : 'dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-full bg-[#F6F7F2] pb-10">
      {/* Top Header */}
      <header className="px-4 py-3.5 flex items-center gap-3 bg-[#F6F7F2] sticky top-0 z-20 border-b border-slate-200/50">
        <button
          id="postjob-back-btn"
          type="button"
          onClick={() => onBack ? onBack() : onNavigate(role === 'client' ? 'home' : 'dashboard')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-[#066746] stroke-[2.5]" />
        </button>

        <h1 className="text-xl font-extrabold text-[#066746] font-heading">
          Publier une mission
        </h1>
      </header>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="px-4 space-y-4 pt-3">
        {/* Card 1: Informations de base */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/80">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
            <FileText className="w-5 h-5 text-[#E57A34] stroke-[2.2]" />
            <h2 className="text-[16px] font-bold text-[#066746] font-heading">
              Informations de base
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                Catégorie de métier *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl px-4 py-3 text-[14px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white cursor-pointer"
              >
                <option value="Plomberie">🔧 Plomberie</option>
                <option value="Électricité">⚡ Électricité</option>
                <option value="Maçonnerie">🧱 Maçonnerie</option>
                <option value="Menuiserie">🪚 Menuiserie</option>
                <option value="Peinture">🎨 Peinture</option>
                <option value="Climatisation">❄️ Climatisation</option>
                <option value="Ménage">🧹 Ménage & Nettoyage</option>
                <option value="Jardinage">🌿 Jardinage</option>
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                Titre de la mission *
              </label>
              <input
                id="job-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Réparation fuite d'eau urgente sous lavabo"
                className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl px-4 py-3 text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                Description détaillée *
              </label>
              <textarea
                id="job-desc-input"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez la tâche, les attentes, et les outils ou pièces nécessaires..."
                className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl p-4 text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white transition-all resize-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Card 2: Détails de la mission */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/80">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
            <Banknote className="w-5 h-5 text-[#E57A34] stroke-[2.2]" />
            <h2 className="text-[16px] font-bold text-[#066746] font-heading">
              Rémunération & Planning
            </h2>
          </div>

          <div className="space-y-4">
            {/* Type de rémunération Switch */}
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-2">
                Type de rémunération
              </label>
              <div className="grid grid-cols-2 gap-2 bg-[#EEF1EE] p-1 rounded-2xl">
                <button
                  type="button"
                  id="paytype-fixed-btn"
                  onClick={() => setPayType('fixed')}
                  className={`py-2.5 rounded-xl text-[13px] font-bold transition-all ${
                    payType === 'fixed'
                      ? 'bg-[#00A86B] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  Forfait fixe
                </button>
                <button
                  type="button"
                  id="paytype-hourly-btn"
                  onClick={() => setPayType('hourly')}
                  className={`py-2.5 rounded-xl text-[13px] font-bold transition-all ${
                    payType === 'hourly'
                      ? 'bg-[#00A86B] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  Par heure
                </button>
              </div>
            </div>

            {/* Budget estimé */}
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                Budget estimé ({currency}) *
              </label>
              <input
                id="job-budget-input"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Ex: 15000"
                className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl px-4 py-3 text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white transition-all font-bold"
                required
              />
            </div>

            {/* Durée estimée */}
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                Durée estimée
              </label>
              <input
                id="job-duration-input"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Ex: 2 jours"
                className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl px-4 py-3 text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white transition-all"
              />
            </div>

            {/* Planning d'intervention */}
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                Planning d’intervention
              </label>
              <div className="relative">
                <select
                  id="job-timing-select"
                  value={timing}
                  onChange={(e) => setTiming(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl px-4 py-3 text-[14px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white appearance-none cursor-pointer pr-10"
                >
                  <option value="Dès que possible">Dès que possible</option>
                  <option value="Aujourd'hui">Aujourd'hui</option>
                  <option value="Dans la semaine">Dans la semaine</option>
                  <option value="Date flexible">Date flexible</option>
                  <option value="Week-end uniquement">Week-end uniquement</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Localisation */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/80">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
            <MapPin className="w-5 h-5 text-[#E57A34] stroke-[2.2]" />
            <h2 className="text-[16px] font-bold text-[#066746] font-heading">
              Localisation
            </h2>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
              Lieu d’intervention *
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="job-location-input"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Abidjan, Marcory Zone 4"
                className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl pl-10 pr-4 py-3 text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:bg-white transition-all"
                required
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            id="btn-submit-job"
            type="submit"
            disabled={isSuccess}
            className={`w-full font-bold py-4 px-4 rounded-2xl text-[16px] transition-all flex items-center justify-center gap-2 shadow-sm ${
              isSuccess
                ? 'bg-emerald-700 text-white'
                : 'bg-[#066746] hover:bg-[#05573b] active:scale-[0.99] text-white'
            }`}
          >
            {isSuccess ? (
              <>
                <CheckCircle2 className="w-5 h-5 animate-bounce" />
                <span>Mission publiée avec succès !</span>
              </>
            ) : (
              <span>Publier la mission</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
