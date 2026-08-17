import React from 'react';

export type LogoVariant = 'full' | 'horizontal' | 'icon' | 'wordmark' | 'badge' | 'compact';

interface FindMeLogoProps {
  variant?: LogoVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
  darkBackground?: boolean;
}

export const FindMeIcon: React.FC<{ size?: number | string; className?: string }> = ({ 
  size = 48, 
  className = "" 
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label="Find Me Logo Icon"
    >
      <defs>
        {/* Soft light lime to rich green gradient */}
        <linearGradient id="findme-lime-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A0E562" />
          <stop offset="45%" stopColor="#82D450" />
          <stop offset="100%" stopColor="#5EBA38" />
        </linearGradient>

        {/* Deep rich forest green for human figure */}
        <linearGradient id="findme-forest-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B5738" />
          <stop offset="100%" stopColor="#063E26" />
        </linearGradient>

        {/* Subtle inner shadow / overlay */}
        <linearGradient id="findme-soft-shadow" x1="0%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#4CA728" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#82D450" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Main Stylized 'F' Body in Lime Green */}
      <path
        d="M32 9.5 C42 9.5, 54 9.5, 62.5 9.5 C68.5 9.5, 73.5 14.5, 73.5 20.5 C73.5 26.5, 68.5 31.5, 62.5 31.5 C56 31.5, 49 31.5, 45 31.5 C44 31.5, 43 32.5, 43 33.5 C43 38, 43 41, 48 41 C54 41, 62 41, 67 41 C71 41, 74 44.5, 73.5 48.5 C72.8 53.5, 68.5 56.5, 63.5 56.5 C55 56.5, 47 56.5, 43 56.5 C43 62, 43 72, 43 76.5 C43 83, 39 88.5, 33 88.5 C27 88.5, 23 83.5, 23 76.5 C23 48, 23 27, 23 20.5 C23 14.5, 27 9.5, 32 9.5 Z"
        fill="url(#findme-lime-grad)"
      />

      {/* Exact curved organic flow for F matching Image 13 */}
      <path
        d="M36 10 C50 10, 64 9.5, 70 12 C75.5 14.2, 78 18.5, 77.5 24 C77 30, 72.5 34.5, 66 35 C58 35.5, 50 35.5, 46 36 C44.5 36.2, 43.5 37.5, 43.5 39 C43.5 42, 44 44, 48 44 C56 44, 66 43.5, 71.5 47 C76 49.8, 77 55, 73 59 C69 63, 62 64, 53 64 C48 64, 44.5 64, 43 65 C41.5 66, 41 68, 41 71 C41 77, 39.5 84, 34 87.5 C29 90.5, 23 87, 23 80 C23 52, 23.5 25, 28 17 C30.5 12.5, 33 10, 36 10 Z"
        fill="url(#findme-lime-grad)"
      />

      {/* Lower subtle depth tint */}
      <path
        d="M23 60 C23 72, 26 84, 34 87.5 C39.5 84, 41 77, 41 71 C41 68, 41.5 66, 43 65 C41 64.5, 36 63, 31 63 C26 63, 23 58, 23 60 Z"
        fill="url(#findme-soft-shadow)"
      />

      {/* Inner Figure: Dark Forest Green Head (Circle) */}
      <circle
        cx="53"
        cy="29"
        r="7.5"
        fill="url(#findme-forest-grad)"
      />

      {/* Inner Figure: Dark Forest Green Body & Arm Arc */}
      <path
        d="M48 43 C49.5 39.5, 54 38, 59 39.5 C64.5 41, 68 45, 67.5 50.5 C67 56, 61 58, 55 58 C53.5 58, 52 59.5, 51.5 61 C50 67, 48 76, 42 81 C38.5 84, 34 83, 34 78 C34 71, 38 60, 42 53 C44.5 48.5, 46.5 45.5, 48 43 Z"
        fill="url(#findme-forest-grad)"
      />

      {/* Additional smooth highlight curve on the upper F */}
      <path
        d="M35 12 C47 12, 60 11.5, 67 14.5 C72 16.8, 74.5 20.5, 74 24.5 C73.5 27, 71 29, 66 29 C57 29, 48 28.5, 43 27 C38.5 25.5, 35 20, 35 12 Z"
        fill="#FFFFFF"
        opacity="0.22"
      />
    </svg>
  );
};

export const FindMeWordmark: React.FC<{ 
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'; 
  darkBackground?: boolean;
  className?: string;
}> = ({ 
  size = 'md', 
  darkBackground = false,
  className = "" 
}) => {
  const sizeClasses = {
    xs: 'text-[15px]',
    sm: 'text-[18px]',
    md: 'text-[22px]',
    lg: 'text-[28px]',
    xl: 'text-[36px]',
    '2xl': 'text-[46px]'
  };

  const findColor = darkBackground ? 'text-white' : 'text-[#074A2E]';
  const meColor = 'text-[#7FD058]';

  return (
    <span className={`inline-flex items-center font-extrabold tracking-tight font-heading leading-none select-none ${sizeClasses[size]} ${className}`}>
      <span className={findColor}>Find</span>
      <span className={meColor}>Me</span>
    </span>
  );
};

export const FindMeLogo: React.FC<FindMeLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  showTagline = false,
  className = '',
  onClick,
  darkBackground = false
}) => {
  const iconPixelSize = {
    xs: 22,
    sm: 28,
    md: 36,
    lg: 48,
    xl: 68,
    '2xl': 96
  }[size];

  // 1. Icon Only
  if (variant === 'icon') {
    return (
      <div 
        onClick={onClick} 
        className={`inline-flex items-center justify-center ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        <FindMeIcon size={iconPixelSize} />
      </div>
    );
  }

  // 2. Wordmark Only
  if (variant === 'wordmark') {
    return (
      <div onClick={onClick} className={`inline-flex items-center ${onClick ? 'cursor-pointer' : ''} ${className}`}>
        <FindMeWordmark size={size} darkBackground={darkBackground} />
      </div>
    );
  }

  // 3. Badge (Icon in soft pill / circle)
  if (variant === 'badge') {
    return (
      <div 
        onClick={onClick}
        className={`inline-flex items-center justify-center p-2 rounded-2xl bg-white shadow-xs border border-emerald-100/80 ${onClick ? 'cursor-pointer hover:shadow-sm active:scale-95' : ''} transition-all ${className}`}
      >
        <FindMeIcon size={iconPixelSize} />
      </div>
    );
  }

  // 4. Compact (Small header icon + text)
  if (variant === 'compact') {
    return (
      <div 
        onClick={onClick} 
        className={`inline-flex items-center gap-2 ${onClick ? 'cursor-pointer active:scale-95' : ''} transition-transform ${className}`}
      >
        <FindMeIcon size={iconPixelSize} />
        <FindMeWordmark size={size === 'xl' || size === '2xl' ? 'lg' : size} darkBackground={darkBackground} />
      </div>
    );
  }

  // 5. Full Vertical Lockup (matching Image 13: Large Mark + "Find Me" + "— La bonne connexion, la bonne opportunité. —")
  if (variant === 'full') {
    return (
      <div 
        onClick={onClick} 
        className={`flex flex-col items-center text-center ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        <div className="mb-2 transition-transform hover:scale-105">
          <FindMeIcon size={iconPixelSize} />
        </div>

        <FindMeWordmark size={size} darkBackground={darkBackground} />

        {(showTagline || true) && (
          <div className="flex items-center justify-center gap-2 mt-2 w-full max-w-[280px]">
            <span className="w-5 h-[1.5px] bg-[#80D25B] rounded-full flex-shrink-0 opacity-90"></span>
            <p className="text-[11px] sm:text-[12px] font-semibold text-[#09492E] tracking-tight whitespace-nowrap">
              La bonne connexion, la bonne opportunité.
            </p>
            <span className="w-5 h-[1.5px] bg-[#80D25B] rounded-full flex-shrink-0 opacity-90"></span>
          </div>
        )}
      </div>
    );
  }

  // 6. Default: Horizontal Header Lockup (Icon + Text, optionally Tagline)
  return (
    <div 
      onClick={onClick} 
      className={`inline-flex items-center gap-2.5 ${onClick ? 'cursor-pointer hover:opacity-90 active:scale-98' : ''} transition-all ${className}`}
    >
      <FindMeIcon size={iconPixelSize} />
      <div className="flex flex-col leading-none">
        <FindMeWordmark size={size} darkBackground={darkBackground} />
        {showTagline && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-3 h-[1px] bg-[#80D25B]"></span>
            <span className="text-[9px] font-semibold text-[#09492E] tracking-tight">
              La bonne connexion, la bonne opportunité.
            </span>
            <span className="w-3 h-[1px] bg-[#80D25B]"></span>
          </div>
        )}
      </div>
    </div>
  );
};
