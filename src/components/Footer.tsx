import React from 'react';
import { STORE_INFO } from '../data/products';
import { Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onSelectTab?: (tab: string) => void;
  onOpenLogoModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSelectTab,
  onOpenLogoModal,
}) => {
  return (
    <footer className="bg-[#0D0B09] text-stone-400 pt-14 pb-10 border-t border-[#B69152]/30 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Col 1: Brand Identity Crest & Address */}
          <div className="space-y-5">
            {onOpenLogoModal ? (
              <button
                type="button"
                onClick={onOpenLogoModal}
                className="text-left hover:opacity-90 transition-opacity cursor-pointer"
                title="Xem & tải biểu trưng thương hiệu Ngọc Tuyến – Tuyến Hoa"
              >
                <BrandLogo variant="footer" tone="gold-on-dark" />
              </button>
            ) : (
              <BrandLogo variant="footer" tone="gold-on-dark" />
            )}

            <p className="text-stone-400 leading-relaxed text-[13.5px]">
              Tổ hợp Nhà Máy may Rèm Cửa – Chăn Ga Gối Đệm, Showroom 3 tầng lô góc và Xưởng Tương
              Truyền Thống Ngọc Tuyến tại Chợ Cháy, Ứng Hòa, Hà Nội.
            </p>

            <div className="pt-1 space-y-2.5 text-stone-300 text-[13.5px]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9BA7C] shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9BA7C] shrink-0" />
                <a
                  href={`tel:${STORE_INFO.hotline}`}
                  className="luxury-underline font-mono font-semibold text-[#D9BA7C] hover:text-[#FBF9F5] text-base tabular-nums transition-colors"
                >
                  {STORE_INFO.hotlineDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D9BA7C] shrink-0" />
                <span>{STORE_INFO.openingHours}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Mattress & Bedding */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold text-[#FBF9F5] uppercase tracking-[0.18em]">
              Đệm &amp; Chăn Ga Chính Hãng
            </h4>
            <ul className="space-y-3 text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dem')}
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Đệm lò xo &amp; cao su Everhome chính hãng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dem')}
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Đệm bông ép Vikosan Nano Hàn Quốc
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dem')}
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Đệm bông tinh khiết Sông Hồng &amp; Kymdan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('chan-ga-goi')}
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Chăn ga lụa Tencel Gấm Jacquard 5 món
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Curtains, Bamboo & Heritage */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold text-[#FBF9F5] uppercase tracking-[0.18em]">
              Mành Rèm &amp; Di Sản Truyền Thống
            </h4>
            <ul className="space-y-3 text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectTab ? onSelectTab('fabric-600k') : onSelectCategory('rem-cua')
                  }
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Rèm vải cản sáng từ 600.000đ/m hoàn thiện
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectTab ? onSelectTab('motorized-curtains') : onSelectCategory('rem-cua')
                  }
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Rèm tự động thông minh &amp; Bạt xếp di động
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectTab ? onSelectTab('bamboo-artworks') : onSelectCategory('manh-chieu')
                  }
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Mành tre vẽ tranh phong thủy &amp; Hạt gỗ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onSelectTab ? onSelectTab('catalog') : onSelectCategory('all'))}
                  className="luxury-underline hover:text-[#FBF9F5] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Tương truyền thống Ngọc Tuyến ủ chum sành
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Commitments & Service */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold text-[#FBF9F5] uppercase tracking-[0.18em]">
              Cam Kết Phục Vụ
            </h4>
            <div className="space-y-4 text-stone-400">
              <div className="flex items-start gap-2.5 text-[13.5px]">
                <ShieldCheck className="w-4 h-4 text-[#D9BA7C] shrink-0 mt-0.5" />
                <span>
                  Sản phẩm chính hãng, chế độ bảo hành minh bạch từ 5 đến 15 năm theo tiêu chuẩn nhà
                  máy.
                </span>
              </div>
              <div className="p-4 bg-[#161310] rounded-md border border-[#2C2620] space-y-1.5 text-xs leading-relaxed">
                <div className="font-semibold text-[#D9BA7C] uppercase tracking-[0.1em]">
                  Khảo Sát Tận Nhà Miễn Phí
                </div>
                <div className="text-stone-400">
                  Đội ngũ kỹ thuật viên mang mẫu vải rèm và tư vấn đo đạc trực tiếp tận nơi tại Ứng
                  Hòa và khu vực Hà Nội.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-xs md:pr-44">
          <div>
            &copy; {new Date().getFullYear()} Ngọc Tuyến – Tuyến Hoa · Chợ Cháy, Ứng Hòa, Hà Nội.
          </div>
          <div className="flex items-center gap-4 text-stone-300 font-medium">
            <span className="font-mono tabular-nums text-[#D9BA7C]">
              Hotline: {STORE_INFO.hotlineDisplay}
            </span>
            <span aria-hidden="true" className="text-stone-700">
              ·
            </span>
            <span>Giao Hàng &amp; Lắp Đặt Tận Nhà</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
