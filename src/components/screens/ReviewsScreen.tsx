import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Star, 
  ChevronDown, 
  ThumbsUp, 
  MessageSquare,
  CheckCircle2,
  Filter,
  Plus,
  X,
  Sparkles
} from 'lucide-react';
import { ScreenId, Review } from '../../types';
import { INITIAL_REVIEWS } from '../../data/mockData';

interface ReviewsScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onBack?: () => void;
}

export const ReviewsScreen: React.FC<ReviewsScreenProps> = ({
  onNavigate,
  onBack
}) => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [sortBy, setSortBy] = useState<'recent' | 'highest'>('recent');
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newCategory, setNewCategory] = useState('Plomberie');
  const [newAuthorName, setNewAuthorName] = useState('Amina K.');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const createdReview: Review = {
      id: `rev-${Date.now()}`,
      authorName: newAuthorName || 'Client vérifié',
      rating: newRating,
      timeAgo: 'À l\'instant',
      comment: newComment.trim(),
      categoryTag: newCategory,
      initials: newAuthorName.slice(0, 2).toUpperCase()
    };

    setIsSuccess(true);
    setTimeout(() => {
      setReviews(prev => [createdReview, ...prev]);
      setIsSuccess(false);
      setShowAddReviewModal(false);
      setNewComment('');
    }, 900);
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'highest') return b.rating - a.rating;
    return 0; // default order
  });

  return (
    <div className="min-h-full bg-[#F4F6F4] pb-10">
      {/* Header */}
      <header className="px-4 py-3.5 flex items-center justify-between bg-white border-b border-slate-100 sticky top-0 z-20">
        <button
          id="reviews-back-btn"
          type="button"
          onClick={() => onBack ? onBack() : onNavigate('provider_profile')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <h1 className="text-[17px] font-extrabold text-[#066746] font-heading">
          Avis & Témoignages
        </h1>

        <button
          id="reviews-add-btn"
          type="button"
          onClick={() => setShowAddReviewModal(true)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#066746] bg-[#E8F5EE] hover:bg-emerald-100 active:scale-95 transition-all"
          title="Donner un avis"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
        </button>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Main Rating Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-100/90 text-center">
          <span className="text-[48px] font-black text-slate-900 font-heading leading-none block">
            4.9
          </span>

          <div className="flex items-center justify-center gap-1.5 my-2 text-[#E57A34]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#E57A34]" />
            ))}
          </div>

          <span className="text-[13px] font-bold text-slate-600">
            {reviews.length} Avis vérifiés
          </span>

          {/* Breakdown Bars */}
          <div className="mt-5 space-y-2 max-w-xs mx-auto text-[12px] font-bold text-slate-700">
            {/* 5 stars */}
            <div className="flex items-center gap-2.5">
              <span className="w-3 text-right">5</span>
              <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#066746] h-full rounded-full w-[85%]"></div>
              </div>
            </div>

            {/* 4 stars */}
            <div className="flex items-center gap-2.5">
              <span className="w-3 text-right">4</span>
              <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#066746] h-full rounded-full w-[10%]"></div>
              </div>
            </div>

            {/* 3 stars */}
            <div className="flex items-center gap-2.5">
              <span className="w-3 text-right">3</span>
              <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#066746] h-full rounded-full w-[3%]"></div>
              </div>
            </div>

            {/* 2 stars */}
            <div className="flex items-center gap-2.5">
              <span className="w-3 text-right">2</span>
              <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-slate-200 h-full rounded-full w-[1%]"></div>
              </div>
            </div>

            {/* 1 star */}
            <div className="flex items-center gap-2.5">
              <span className="w-3 text-right">1</span>
              <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-slate-200 h-full rounded-full w-[1%]"></div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAddReviewModal(true)}
            className="mt-5 w-full py-3 bg-[#E8F5EE] hover:bg-emerald-100 text-[#066746] font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Star className="w-4 h-4 fill-[#066746]" />
            <span>Rédiger une évaluation</span>
          </button>
        </div>

        {/* Filter / Sort bar */}
        <div className="flex items-center justify-between px-1 text-[13px] font-bold text-slate-700">
          <span>{reviews.length} avis disponibles</span>
          <button 
            type="button" 
            onClick={() => setSortBy(prev => prev === 'recent' ? 'highest' : 'recent')}
            className="flex items-center gap-1 text-[#066746] hover:underline"
          >
            <span>Trier par : {sortBy === 'recent' ? 'Plus récents' : 'Meilleures notes'}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Review Cards */}
        <div className="space-y-3.5">
          {sortedReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {rev.authorAvatar ? (
                    <img
                      src={rev.authorAvatar}
                      alt={rev.authorName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-100"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#00A86B] text-white font-bold flex items-center justify-center text-sm shadow-2xs">
                      {rev.initials || rev.authorName[0]}
                    </div>
                  )}

                  <div>
                    <h4 className="text-[14.5px] font-bold text-slate-900 leading-tight">
                      {rev.authorName}
                    </h4>
                    <span className="text-[12px] text-slate-400 font-medium">
                      {rev.timeAgo}
                    </span>
                  </div>
                </div>

                <div className="flex text-[#E57A34]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? 'fill-[#E57A34]' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                {rev.comment}
              </p>

              <div>
                <span className="inline-block px-3 py-1 bg-[#E8F5EE] text-[#066746] text-[11.5px] font-bold rounded-lg">
                  {rev.categoryTag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Modal */}
      {showAddReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4 animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900 font-heading">
                Évaluer la prestation
              </h3>
              <button 
                onClick={() => setShowAddReviewModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4">
              {/* Star selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 text-center">
                  Votre note
                </label>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-1.5 transition-transform hover:scale-110 active:scale-95"
                    >
                      <Star 
                        className={`w-7 h-7 ${star <= newRating ? 'text-[#E57A34] fill-[#E57A34]' : 'text-slate-300'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Service concerné
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#066746]"
                >
                  <option value="Plomberie">Plomberie</option>
                  <option value="Électricité">Électricité</option>
                  <option value="Maçonnerie">Maçonnerie</option>
                  <option value="Menuiserie">Menuiserie</option>
                  <option value="Peinture">Peinture</option>
                  <option value="Climatisation">Climatisation</option>
                </select>
              </div>

              {/* Author name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Votre nom
                </label>
                <input
                  type="text"
                  value={newAuthorName}
                  onChange={(e) => setNewAuthorName(e.target.value)}
                  placeholder="Ex: Amina K."
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#066746]"
                  required
                />
              </div>

              {/* Comment text */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Votre avis
                </label>
                <textarea
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Partagez votre expérience (ponctualité, propreté, tarif)..."
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#066746] resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSuccess}
                className="w-full bg-[#066746] hover:bg-[#05573b] text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
              >
                {isSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 animate-bounce" />
                    <span>Avis publié !</span>
                  </>
                ) : (
                  <span>Publier mon avis</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
