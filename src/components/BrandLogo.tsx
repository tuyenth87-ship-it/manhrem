import React from 'react';

export const OWNER_PHOTO = '/assets/aistudio/20261017_162136_c08f9065.jpg';

interface BrandLogoProps {
  variant?: 'nav' | 'nav-mobile' | 'drawer' | 'footer' | 'emblem-large' | 'card';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'nav',
  showSubtitle = true,
  className = '',
}) => {
  if (variant === 'nav-mobile') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-full p-[1.5px] bg-gradient-to-tr from-[#9A7232] via-[#E5C98B] to-[#8C6224] shadow-2xs">
            <div className="w-full h-full rounded-full overflow-hidden bg-white border border-white">
              <img
                src={OWNER_PHOTO}
                alt="Logo Tuyến Hoa - Rèm Chăn Đệm"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[38%_32%] scale-110"
              />
            </div>
          </div>
        </div>

        <div className="leading-tight min-w-0">
          <span className="block text-base sm:text-lg font-display font-semibold text-[#181615] tracking-tight whitespace-nowrap">
            Tuyến Hoa
          </span>
          {showSubtitle && (
            <span className="block text-[10px] font-medium text-[#8C6224] uppercase tracking-[0.14em] whitespace-nowrap">
              Rèm · Chăn · Đệm
            </span>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'nav') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="relative shrink-0 group">
          <div className="w-10 h-10 rounded-full p-[1.5px] bg-gradient-to-tr from-[#9A7232] via-[#E5C98B] to-[#8C6224] shadow-2xs transition-transform duration-200 group-hover:scale-105">
            <div className="w-full h-full rounded-full overflow-hidden bg-white border border-white">
              <img
                src={OWNER_PHOTO}
                alt="Logo Tuyến Hoa - Rèm Chăn Đệm"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[38%_32%] scale-110"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col text-left">
          <span className="text-lg md:text-xl font-display font-semibold tracking-tight text-[#181615] whitespace-nowrap">
            Ngọc Tuyến – Tuyến Hoa
          </span>
          {showSubtitle && (
            <span className="text-[11px] font-medium text-[#8C6224] tracking-[0.12em] uppercase whitespace-nowrap">
              Chăn Ga Lụa · Đệm · Mành Rèm
            </span>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'drawer') {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-2xl p-[1.5px] bg-gradient-to-tr from-[#9A7232] via-[#E5C98B] to-[#8C6224] shadow-2xs">
            <div className="w-full h-full rounded-2xl overflow-hidden bg-white border border-white">
              <img
                src={OWNER_PHOTO}
                alt="Logo Tuyến Hoa - Rèm Chăn Đệm"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[38%_32%] scale-110"
              />
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-display font-semibold text-[#181615] leading-snug">
            Ngọc Tuyến – Tuyến Hoa
          </h2>
          <p className="text-xs font-medium text-[#8C6224] tracking-[0.1em] uppercase">
            Rèm Cửa · Chăn Ga · Đệm
          </p>
          <p className="text-xs text-stone-500 mt-0.5">
            Chợ Cháy, Ứng Hòa, Hà Nội
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <div className="relative shrink-0">
          <div className="w-11 h-11 rounded-full p-[1.5px] bg-gradient-to-tr from-[#9A7232] via-[#E5C98B] to-[#8C6224] shadow-2xs">
            <div className="w-full h-full rounded-full overflow-hidden bg-white border border-white">
              <img
                src={OWNER_PHOTO}
                alt="Logo Tuyến Hoa - Rèm Chăn Đệm"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[38%_32%] scale-110"
              />
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-display font-semibold text-[#181615] tracking-tight">
            Ngọc Tuyến – Tuyến Hoa
          </h3>
          <p className="text-xs font-medium text-[#8C6224] uppercase tracking-[0.12em]">
            Rèm Cửa · Chăn Ga · Đệm
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <div className="relative">
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-[#9A7232] via-[#E5C98B] to-[#8C6224] shadow-md">
          <div className="w-full h-full rounded-full overflow-hidden bg-white border-2 border-white relative">
            <img
              src={OWNER_PHOTO}
              alt="Logo Tuyến Hoa - Rèm Chăn Đệm"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[38%_32%] scale-110"
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-2xl font-display font-semibold text-[#181615]">
          Ngọc Tuyến – Tuyến Hoa
        </h2>
        <p className="text-xs sm:text-sm font-medium text-[#8C6224] tracking-[0.14em] uppercase mt-1">
          Rèm Cửa · Chăn Ga · Đệm · Chợ Cháy
        </p>
        <p className="text-sm text-stone-600 mt-1.5">
          Đại lý chính hãng ELAN, Vikosan, Sông Hồng, Everon &amp; Thi công mành rèm tận nhà
        </p>
      </div>
    </div>
  );
};
