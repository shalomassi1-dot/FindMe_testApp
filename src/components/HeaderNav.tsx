import React from 'react';
import { ArrowLeft, Share2, MoreVertical, Settings, Bell, User, Menu } from 'lucide-react';
import { ScreenId } from '../types';

interface HeaderNavProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: 'share' | 'more' | 'settings' | 'bell' | 'profile' | 'menu' | 'none';
  onRightAction?: () => void;
  variant?: 'light' | 'cream' | 'white';
  customLeft?: React.ReactNode;
  customRight?: React.ReactNode;
  userAvatar?: string;
  onAvatarClick?: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightAction = 'none',
  onRightAction,
  variant = 'white',
  customLeft,
  customRight,
  userAvatar,
  onAvatarClick
}) => {
  const bgClass = 
    variant === 'cream' ? 'bg-[#F6F7F2] text-slate-800' :
    variant === 'light' ? 'bg-[#F9FAF6] text-slate-800' :
    'bg-white text-slate-800';

  return (
    <header className={`sticky top-0 z-30 px-4 py-3 flex items-center justify-between border-b border-slate-100/80 transition-colors ${bgClass}`}>
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        {customLeft ? (
          customLeft
        ) : showBack ? (
          <button
            id="nav-back-button"
            type="button"
            onClick={onBack}
            aria-label="Retour"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-black/5 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-slate-800 stroke-[2.2]" />
          </button>
        ) : userAvatar ? (
          <button
            id="header-avatar-btn"
            type="button"
            onClick={onAvatarClick}
            className="w-9 h-9 rounded-full overflow-hidden border-2 border-emerald-600 hover:ring-2 hover:ring-emerald-300 transition-all flex-shrink-0"
          >
            <img src={userAvatar} alt="Profil" className="w-full h-full object-cover" />
          </button>
        ) : null}

        {title && (
          <div className="flex flex-col min-w-0">
            <h1 className="text-[17px] font-bold text-slate-900 leading-tight truncate">
              {title}
            </h1>
            {subtitle && (
              <span className="text-xs text-slate-500 truncate">{subtitle}</span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1">
        {customRight}
        {rightAction === 'share' && (
          <button
            id="header-share-btn"
            type="button"
            onClick={onRightAction}
            aria-label="Partager"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-black/5 active:scale-95 transition-all"
          >
            <Share2 className="w-5 h-5" />
          </button>
        )}
        {rightAction === 'more' && (
          <button
            id="header-more-btn"
            type="button"
            onClick={onRightAction}
            aria-label="Plus d'options"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-black/5 active:scale-95 transition-all"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        )}
        {rightAction === 'settings' && (
          <button
            id="header-settings-btn"
            type="button"
            onClick={onRightAction}
            aria-label="Paramètres"
            className="w-9 h-9 rounded-full flex items-center justify-center text-emerald-800 hover:bg-emerald-50 active:scale-95 transition-all"
          >
            <Settings className="w-5 h-5 stroke-[2]" />
          </button>
        )}
        {rightAction === 'bell' && (
          <button
            id="header-bell-btn"
            type="button"
            onClick={onRightAction}
            aria-label="Notifications"
            className="w-9 h-9 rounded-full flex items-center justify-center text-emerald-800 hover:bg-emerald-50 active:scale-95 transition-all relative"
          >
            <Bell className="w-5 h-5 stroke-[2]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white"></span>
          </button>
        )}
        {rightAction === 'menu' && (
          <button
            id="header-menu-btn"
            type="button"
            onClick={onRightAction}
            aria-label="Menu"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
      </div>
    </header>
  );
};
