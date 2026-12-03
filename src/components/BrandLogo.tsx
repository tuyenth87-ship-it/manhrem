import React from 'react';

export const OWNER_PHOTO = '/assets/aistudio/20261017_162136_c08f9065.jpg';

interface CrestSvgProps {
  className?: string;
  tone?: 'dark-on-light' | 'gold-on-dark';
}

/**
 * Bespoke Architectural Monogram Crest for Ngọc Tuyến – Tuyến Hoa
 * Intertwined editorial serif "N" & "T" framed inside a double-chamfered octagonal seal
 * crowned with a stylized 5-petal silk blossom ("Hoa") and delicate drapery arcs ("Tuyến").
 */
export const NgocTuyenCrest: React.FC<CrestSvgProps> = ({
  className = 'w-10 h-10',
  tone = 'dark-on-light',
}) => {
  const isLight = tone === 'gold-on-dark';
  const bgFill = isLight ? '#161412' : '#181615';
  const outerStroke = isLight ? '#DFC082' : '#C59B4D';
  const innerStroke = isLight ? '#A88444' : '#8C6224';
  const letterFill = isLight ? '#FAF6EE' : '#F6E8CA';
  const accentGold = isLight ? '#E6C98C' : '#DFC082';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Biểu trưng Ngọc Tuyến – Tuyến Hoa"
    >
      {/* Architectural Octagonal Seal Base */}
      <polygon
        points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20"
        fill={bgFill}
        stroke={outerStroke}
        strokeWidth="1.6"
      />
      {/* Inner Hairline Octagonal Frame */}
      <polygon
        points="22,8 42,8 56,22 56,42 42,56 22,56 8,42 8,22"
        fill="none"
        stroke={innerStroke}
        strokeWidth="0.85"
        strokeOpacity="0.85"
      />

      {/* Crown Silk Blossom Motif ("Hoa") */}
      <path
        d="M32 12.2C33.4 14.4 33.4 16.5 32 18C30.6 16.5 30.6 14.4 32 12.2Z"
        fill={accentGold}
      />
      <path
        d="M27.2 14.5C29.4 15.2 30.6 16.6 31.1 18.2C29.1 18.1 27.6 16.8 27.2 14.5Z"
        fill={accentGold}
        fillOpacity="0.88"
      />
      <path
        d="M36.8 14.5C34.6 15.2 33.4 16.6 32.9 18.2C34.9 18.1 36.4 16.8 36.8 14.5Z"
        fill={accentGold}
        fillOpacity="0.88"
      />

      {/* Intertwined High-Fashion Editorial Monogram: N & T */}
      {/* Left Vertical & Diagonal of N */}
      <path
        d="M17.5 42.5V22.5H20.8L32 37.8V22.5H34.5V42.5H31.5L20 26.8V42.5H17.5Z"
        fill={letterFill}
      />
      {/* Serif Ticks for N */}
      <path d="M15.8 22.5H21.4M15.8 42.5H21.8M30.5 22.5H36.2" stroke={letterFill} strokeWidth="1.2" />

      {/* Architectural Interlaced T in Champagne Gold */}
      <path
        d="M31.5 22.5H47.5V25H40.8V42.5H38.2V25H31.5V22.5Z"
        fill={accentGold}
      />
      {/* Serif Foot for T */}
      <path d="M35.8 42.5H43.2" stroke={accentGold} strokeWidth="1.2" />

      {/* Delicate Silk Drapery Arc Below Monogram */}
      <path
        d="M20 48.2C24 46.4 28 46.4 32 48.2C36 50 40 50 44 48.2"
        stroke={accentGold}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      <circle cx="32" cy="51.8" r="1.2" fill={accentGold} />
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
          <span className="block text-[15px] font-editorial font-semibold tracking-[0.14em] uppercase text-[#181615] whitespace-nowrap">
            Ngọc Tuyến
          </span>
          <span className="block text-[10px] font-editorial italic text-[#8C6224] tracking-[0.06em] mt-0.5 whitespace-nowrap">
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
            className={`text-[19px] font-editorial font-semibold tracking-[0.15em] uppercase ${
              isLightText ? 'text-[#FAF8F4]' : 'text-[#181615]'
            }`}
          >
            Ngọc Tuyến
          </span>
          <span
            className={`w-[1px] h-3.5 self-center ${
              isLightText ? 'bg-[#C8A464]/50' : 'bg-[#D5C3A1]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[17px] font-editorial italic font-medium tracking-[0.04em] ${
              isLightText ? 'text-[#DFC082]' : 'text-[#8C6224]'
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
          <div className="text-base font-editorial font-semibold tracking-[0.14em] uppercase text-[#181615] leading-tight">
            Ngọc Tuyến
          </div>
          <div className="text-sm font-editorial italic text-[#8C6224] leading-tight">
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
            className={`text-xl font-editorial font-semibold tracking-[0.14em] uppercase leading-tight ${
              isDarkSurface ? 'text-[#FAF8F4]' : 'text-[#181615]'
            }`}
          >
            Ngọc Tuyến
          </h3>
          <p
            className={`text-sm font-editorial italic tracking-[0.06em] mt-0.5 ${
              isDarkSurface ? 'text-[#DFC082]' : 'text-[#8C6224]'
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
        <h2 className="text-2xl sm:text-3xl font-editorial font-semibold tracking-[0.18em] uppercase text-[#FAF8F4]">
          Ngọc Tuyến
        </h2>
        <p className="text-lg font-editorial italic text-[#DFC082] tracking-[0.08em] mt-0.5">
          Tuyến Hoa
        </p>
        <p className="text-[11px] tracking-[0.2em] uppercase text-stone-400 mt-2">
          Rèm Cửa · Chăn Ga Gối Đệm · Đặc Sản Truyền Thống
        </p>
      </div>
    </div>
  );
};
