import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search as SearchIcon, 
  X, 
  ChevronDown, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Star, 
  CheckCircle2, 
  Heart,
  SlidersHorizontal
} from 'lucide-react';
import { ScreenId, Provider } from '../../types';
import { INITIAL_PROVIDERS } from '../../data/mockData';

interface SearchScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectProvider: (provider: Provider) => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  initialCategory?: string;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({
  onNavigate,
  onSelectProvider,
  searchQuery: externalQuery,
  setSearchQuery: externalSetQuery,
  initialCategory
}) => {
  const [internalQuery, setInternalQuery] = useState<string>('');
  const activeQuery = externalQuery !== undefined ? externalQuery : internalQuery;
  const handleQueryChange = (q: string) => {
    if (externalSetQuery) {
      externalSetQuery(q);
    } else {
      setInternalQuery(q);
    }
  };

  const [selectedMetier, setSelectedMetier] = useState<string>(initialCategory || 'Tous');
  const [selectedLocation, setSelectedLocation] = useState<string>('Toutes');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const queryStr = (activeQuery || '').toLowerCase().trim();

  const filteredProviders = INITIAL_PROVIDERS.filter(p => {
    const matchesQuery = queryStr === '' || 
      (p.name && p.name.toLowerCase().includes(queryStr)) ||
      (p.title && p.title.toLowerCase().includes(queryStr)) ||
      (p.category && p.category.toLowerCase().includes(queryStr)) ||
      (p.skills && p.skills.some(s => s.toLowerCase().includes(queryStr)));
    
    const matchesMetier = selectedMetier === 'Tous' || p.category === selectedMetier;
    return matchesQuery && matchesMetier;
  });

  return (
    <div className="min-h-full bg-[#F6F7F2] pb-8">
      {/* Top Search Bar Header */}
      <div className="bg-white px-4 pt-3 pb-3 border-b border-slate-100 sticky top-0 z-20 shadow-xs">
        <div className="flex items-center gap-2.5">
          <button
            id="search-back-btn"
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Retour"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 active:scale-95 transition-all flex-shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-slate-800 stroke-[2.2]" />
          </button>

          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="w-4 h-4 text-slate-400 stroke-[2.5]" />
            </div>
            <input
              id="search-input-field"
              type="text"
              value={activeQuery}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Rechercher un métier, artisan..."
              className="w-full bg-[#F6F7F2] text-slate-900 text-[15px] font-medium pl-9 pr-8 py-2.5 rounded-full border border-slate-200/70 focus:outline-none focus:ring-2 focus:ring-[#066746] focus:border-transparent transition-all"
            />
            {activeQuery && (
              <button
                id="search-clear-btn"
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label="Effacer"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills matching Image 1 */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
          {/* Métier filter pill (Active Green) */}
          <button
            id="filter-metier-btn"
            type="button"
            onClick={() => {
              const options = ['Tous', 'Électricité', 'Plomberie', 'Ménage'];
              const nextIdx = (options.indexOf(selectedMetier) + 1) % options.length;
              setSelectedMetier(options[nextIdx]);
            }}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all whitespace-nowrap ${
              selectedMetier !== 'Tous' 
                ? 'bg-[#00A86B] text-white shadow-xs' 
                : 'bg-[#00A86B] text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Métier {selectedMetier !== 'Tous' ? `(${selectedMetier})` : ''}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
          </button>

          {/* Localisation filter pill */}
          <button
            id="filter-location-btn"
            type="button"
            onClick={() => {
              setSelectedLocation(prev => prev === 'Toutes' ? 'Abidjan' : 'Toutes');
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-all whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span>Localisation {selectedLocation !== 'Toutes' ? `(${selectedLocation})` : ''}</span>
          </button>

          {/* Tarif filter pill */}
          <button
            id="filter-tarif-btn"
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-all whitespace-nowrap"
          >
            <DollarSign className="w-3.5 h-3.5 text-slate-500" />
            <span>Tarif</span>
          </button>
        </div>
      </div>

      {/* Results Header */}
      <div className="px-5 pt-4 pb-2">
        <p className="text-[14px] font-semibold text-slate-700">
          {filteredProviders.length > 0 ? (
            <span>
              {activeQuery ? `${filteredProviders.length} résultat(s) pour "${activeQuery}"` : `${filteredProviders.length} professionnels disponibles`}
            </span>
          ) : (
            <span>Aucun résultat trouvé</span>
          )}
        </p>
      </div>

      {/* Provider Cards List */}
      <div className="px-5 space-y-4 mt-2">
        {filteredProviders.map((provider) => {
          const isFav = favorites[provider.id];

          return (
            <div
              key={provider.id}
              id={`provider-card-${provider.id}`}
              className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100 hover:shadow-md transition-all"
            >
              {/* Top Row: Avatar + Details + Heart */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <img
                      src={provider.avatar}
                      alt={provider.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-xs"
                    />
                    {provider.verified && (
                      <span className="absolute -bottom-0.5 -right-0.5 bg-[#00A86B] text-white p-0.5 rounded-full ring-2 ring-white">
                        <CheckCircle2 className="w-3.5 h-3.5 fill-[#00A86B] text-white" />
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-[17px] font-bold text-slate-900 leading-tight">
                      {provider.name}
                    </h3>
                    <p className="text-[13px] text-slate-500 font-medium mt-0.5">
                      {provider.title}
                    </p>
                    <div className="flex items-center gap-1 text-[13px] text-slate-600 mt-1 font-medium">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="font-bold text-slate-900">{provider.rating}</span>
                      <span className="text-slate-500">({provider.reviewCount} avis)</span>
                      <span className="text-slate-300 mx-1">•</span>
                      <span className="text-slate-500 flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {provider.distance || provider.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  id={`fav-btn-${provider.id}`}
                  type="button"
                  onClick={(e) => toggleFavorite(provider.id, e)}
                  aria-label="Ajouter aux favoris"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-slate-50 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'text-red-500 fill-red-500' : ''}`} />
                </button>
              </div>

              {/* Skills / Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {provider.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#F1F4F1] text-slate-700 text-[12px] font-semibold rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Action Button: Voir profil */}
              <button
                id={`btn-view-profile-${provider.id}`}
                type="button"
                onClick={() => {
                  onSelectProvider(provider);
                  onNavigate('provider_profile');
                }}
                className="w-full mt-4 bg-[#066746] hover:bg-[#05573b] active:scale-[0.99] text-white font-bold py-3 px-4 rounded-2xl transition-all text-center text-[15px]"
              >
                Voir profil
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
