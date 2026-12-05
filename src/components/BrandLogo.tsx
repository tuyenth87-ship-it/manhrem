import React from 'react';

export const OWNER_PHOTO = '/assets/aistudio/20261017_162136_c08f9065.webp';

interface CrestSvgProps {
  className?: string;
  tone?: 'dark-on-light' | 'gold-on-dark';
}

/**
 * Bespoke Architectural Monogram Crest for Ngọc Tuyến – Tuyến Hoa
 * Tailored for 1987 Đinh Mão (Lư Trung Hỏa):
 * Deep Imperial Emerald seal (Hành Mộc sinh Hỏa), Imperial Lacquer Burgundy jewel (Hành Hỏa bản mệnh),
 * and Burnished Champagne Gold monogram & blossom.
 */
export const NgocTuyenCrest: React.FC<CrestSvgProps> = ({
  className = 'w-10 h-10',
  tone = 'dark-on-light',
}) => {
  const isLight = tone === 'gold-on-dark';
  const bgFill = isLight ? '#0E2E23' : '#11382B';
  const outerStroke = isLight ? '#DFB96E' : '#C59643';
  const innerStroke = isLight ? '#C59643' : '#9C7630';
  const letterFill = isLight ? '#FAF7F2' : '#FAF5EB';
  const accentGold = isLight ? '#E7C885' : '#DFB96E';
  const burgundyGem = '#842029';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Biểu trưng Ngọc Tuyến – Tuyến Hoa"
    >
      {/* Architectural Octagonal Emerald Seal Base */}
      <polygon
        points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20"
        fill={bgFill}
        stroke={outerStroke}
        strokeWidth="1.65"
      />
      {/* Inner Hairline Octagonal Frame */}
      <polygon
        points="22,8 42,8 56,22 56,42 42,56 22,56 8,42 8,22"
        fill="none"
        stroke={innerStroke}
        strokeWidth="0.85"
        strokeOpacity="0.88"
      />

      {/* Crown Silk Blossom Motif ("Hoa") */}
      <path
        d="M32 12.2C33.4 14.4 33.4 16.5 32 18C30.6 16.5 30.6 14.4 32 12.2Z"
        fill={accentGold}
      />
      <path
        d="M27.2 14.5C29.4 15.2 30.6 16.6 31.1 18.2C29.1 18.1 27.6 16.8 27.2 14.5Z"
        fill={accentGold}
        fillOpacity="0.9"
      />
      <path
        d="M36.8 14.5C34.6 15.2 33.4 16.6 32.9 18.2C34.9 18.1 36.4 16.8 36.8 14.5Z"
        fill={accentGold}
        fillOpacity="0.9"
      />

      {/* Intertwined Editorial Monogram: N & T */}
      <path
        d="M17.5 42.5V22.5H20.8L32 37.8V22.5H34.5V42.5H31.5L20 26.8V42.5H17.5Z"
        fill={letterFill}
      />
      <path d="M15.8 22.5H21.4M15.8 42.5H21.8M30.5 22.5H36.2" stroke={letterFill} strokeWidth="1.2" />

      <path
        d="M31.5 22.5H47.5V25H40.8V42.5H38.2V25H31.5V22.5Z"
        fill={accentGold}
      />
      <path d="M35.8 42.5H43.2" stroke={accentGold} strokeWidth="1.2" />

      {/* Delicate Silk Drapery Arc + Imperial Burgundy Ruby Accent (Hành Hỏa) */}
      <path
        d="M20 48.2C24 46.4 28 46.4 32 48.2C36 50 40 50 44 48.2"
        stroke={accentGold}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
      <circle cx="32" cy="52" r="1.9" fill={burgundyGem} stroke={accentGold} strokeWidth="0.7" />
    </svg>
  );
};

interface BrandLogoProps {
  variant?: 'nav' | 'nav-mobile' | 'drawer' | 'footer' | 'emblem-large' | 'card';
  showSubtitle?: boolean;
  tone?: 'dark-on-light' | 'gold-on-dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'nav',
  showSubtitle = false,
  tone,
  className = '',
}) => {
  if (variant === 'nav-mobile') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <NgocTuyenCrest className="w-9 h-9 shrink-0" tone={tone || 'dark-on-light'} />
        <div className="leading-none min-w-0">
          <span className="block text-[15px] font-editorial font-semibold tracking-[0.12em] uppercase text-[#11382B] whitespace-nowrap">
            Ngọc Tuyến
          </span>
          <span className="block text-[10.5px] font-editorial italic text-[#842029] tracking-[0.05em] mt-0.5 whitespace-nowrap">
            Tuyến Hoa
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'nav') {
    const resolvedTone = tone || 'dark-on-light';
    const isLightText = resolvedTone === 'gold-on-dark';
    return (
      <div className={`flex items-center gap-3 group ${className}`}>
        <NgocTuyenCrest
          className="w-10 h-10 shrink-0 transition-transform duration-300 group-hover:scale-103"
          tone={resolvedTone}
        />
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <span
            className={`text-[18.5px] font-editorial font-semibold tracking-[0.13em] uppercase ${
              isLightText ? 'text-[#FAF7F2]' : 'text-[#11382B]'
            }`}
          >
            Ngọc Tuyến
          </span>
          <span
            className={`w-[1px] h-3.5 self-center ${
              isLightText ? 'bg-[#DFB96E]/55' : 'bg-[#C59643]/60'
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[16.5px] font-editorial italic font-medium tracking-[0.03em] ${
              isLightText ? 'text-[#DFB96E]' : 'text-[#842029]'
            }`}
          >
            Tuyến Hoa
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'drawer') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <NgocTuyenCrest className="w-11 h-11 shrink-0" tone={tone || 'dark-on-light'} />
        <div>
          <div className="text-base font-editorial font-semibold tracking-[0.12em] uppercase text-[#11382B] leading-tight">
            Ngọc Tuyến
          </div>
          <div className="text-sm font-editorial italic text-[#842029] leading-tight">
            Tuyến Hoa · Maison
          </div>
          {showSubtitle && (
            <p className="text-[11px] text-stone-500 mt-0.5">Chợ Cháy, Ứng Hòa, Hà Nội</p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    const resolvedTone = tone || 'gold-on-dark';
    const isDarkSurface = resolvedTone === 'gold-on-dark';
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <NgocTuyenCrest className="w-12 h-12 shrink-0" tone={resolvedTone} />
        <div>
          <h3
            className={`text-xl font-editorial font-semibold tracking-[0.12em] uppercase leading-tight ${
              isDarkSurface ? 'text-[#FAF7F2]' : 'text-[#11382B]'
            }`}
          >
            Ngọc Tuyến
          </h3>
          <p
            className={`text-sm font-editorial italic tracking-[0.04em] mt-0.5 ${
              isDarkSurface ? 'text-[#DFB96E]' : 'text-[#842029]'
            }`}
          >
            Tuyến Hoa · Nhà Máy &amp; Showroom
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <NgocTuyenCrest className="w-24 h-24 sm:w-28 sm:h-28" tone={tone || 'gold-on-dark'} />
      <div className="mt-4">
        <h2 className="text-2xl sm:text-3xl font-editorial font-semibold tracking-[0.15em] uppercase text-[#FAF7F2]">
          Ngọc Tuyến
        </h2>
        <p className="text-lg font-editorial italic text-[#DFB96E] tracking-[0.06em] mt-0.5">
          Tuyến Hoa
        </p>
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#B8CEC4] mt-2">
          Rèm Cửa · Chăn Ga Gối Đệm · Đặc Sản Truyền Thống
        </p>
      </div>
    </div>
  );
};
