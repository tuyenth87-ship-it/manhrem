import React from 'react';
import { STORE_INFO } from '../data/storeInfo';
import { Phone, MapPin, Clock, ShieldCheck, Navigation, ExternalLink } from 'lucide-react';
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
    <footer className="bg-[#0A221A] text-[#C4D5CE] pt-10 sm:pt-14 pb-8 sm:pb-10 border-t border-[#C59643]/35 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Col 1: Brand Identity Crest, Address & Google Maps Direct Navigation */}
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

            <p className="text-[#A8C0B6] leading-relaxed text-[13.5px]">
              Tổ hợp Nhà Máy may Rèm Cửa – Chăn Ga Gối Đệm, Showroom 3 tầng lô góc và Xưởng Tương
              Truyền Thống Ngọc Tuyến tại Chợ Cháy, Ứng Hòa, Hà Nội.
            </p>

            <div className="pt-1 space-y-2.5 text-[#D8E5DF] text-[13.5px]">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#DFB96E] transition-colors group"
                title="Mở vị trí Ngọc Tuyến – Tuyến Hoa trên Google Maps"
              >
                <MapPin className="w-4 h-4 text-[#DFB96E] shrink-0 mt-0.5" />
                <span className="group-hover:underline underline-offset-4">
                  {STORE_INFO.address}
                </span>
              </a>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DFB96E] shrink-0" />
                <a
                  href={`tel:${STORE_INFO.hotline}`}
                  className="luxury-underline font-mono font-semibold text-[#DFB96E] hover:text-[#FAF7F2] text-base tabular-nums transition-colors"
                >
                  {STORE_INFO.hotlineDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#DFB96E] shrink-0" />
                <span>{STORE_INFO.openingHours}</span>
              </div>
            </div>

            {/* Direct Google Maps & Smart App Navigation Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-google-maps-link"
                className="btn-luxury-champagne w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-md text-xs font-semibold tracking-[0.03em] min-h-[44px]"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" />
                <span>Chỉ Đường Google Maps</span>
                <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
              </a>

              <a
                href={STORE_INFO.linkedAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-linked-app-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-md text-xs font-semibold tracking-[0.03em] min-h-[44px] bg-[#113428] hover:bg-[#184737] text-[#FAF7F2] border border-[#C59643]/50 hover:border-[#DFB96E] transition-colors"
              >
                <span>Ứng Dụng Nội Thất Thông Minh</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#DFB96E] shrink-0" />
              </a>
            </div>
          </div>

          {/* Col 2: Mattress & Bedding */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold text-[#FAF7F2] uppercase tracking-[0.18em]">
              Đệm &amp; Chăn Ga Chính Hãng
            </h4>
            <ul className="space-y-3 text-[#B2C8BF]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dem')}
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Đệm lò xo &amp; cao su Everhome chính hãng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dem')}
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Đệm bông ép Vikosan Nano Hàn Quốc
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('dem')}
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Đệm bông tinh khiết Sông Hồng &amp; Kymdan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('chan-ga-goi')}
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Chăn ga lụa Tencel Gấm Jacquard 5 món
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Curtains, Bamboo & Heritage */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold text-[#FAF7F2] uppercase tracking-[0.18em]">
              Mành Rèm &amp; Di Sản Truyền Thống
            </h4>
            <ul className="space-y-3 text-[#B2C8BF]">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectTab ? onSelectTab('fabric-600k') : onSelectCategory('rem-cua')
                  }
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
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
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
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
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Mành tre vẽ tranh phong thủy &amp; Hạt gỗ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onSelectTab ? onSelectTab('catalog') : onSelectCategory('all'))}
                  className="luxury-underline hover:text-[#FAF7F2] transition-colors text-left cursor-pointer pb-0.5"
                >
                  Tương truyền thống Ngọc Tuyến ủ chum sành
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Commitments & Direct Map Card */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold text-[#FAF7F2] uppercase tracking-[0.18em]">
              Bản Đồ &amp; Cam Kết Phục Vụ
            </h4>
            <div className="space-y-3.5 text-[#B2C8BF]">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 bg-[#113428] hover:bg-[#164233] rounded-md border border-[#245946] hover:border-[#DFB96E] transition-all duration-300 space-y-1.5 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#DFB96E] text-xs uppercase tracking-[0.1em] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>Vị Trí Cửa Hàng &amp; Nhà Riêng</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#DFB96E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </div>
                <p className="text-xs text-[#C7D8D1] leading-relaxed">
                  Nhấn để mở Google Maps dẫn đường trực tiếp đến Tổ hợp Ngọc Tuyến – Tuyến Hoa tại
                  Chợ Cháy, Ứng Hòa, Hà Nội.
                </p>
              </a>

              <div className="flex items-start gap-2.5 text-[13px] pt-0.5">
                <ShieldCheck className="w-4 h-4 text-[#DFB96E] shrink-0 mt-0.5" />
                <span>
                  Sản phẩm chính hãng, bảo hành minh bạch 5–15 năm. Miễn phí mang mẫu và đo đạc tận
                  nhà.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#8EAA9F] text-xs md:pr-44">
          <div>
            &copy; {new Date().getFullYear()} Ngọc Tuyến – Tuyến Hoa · Chợ Cháy, Ứng Hòa, Hà Nội.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3.5 text-[#D2E2DC] font-medium">
            <a
              href={STORE_INFO.linkedAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-bottom-linked-app"
              className="hover:text-[#DFB96E] transition-colors underline underline-offset-4"
            >
              Ứng Dụng Nội Thất Thông Minh Tuyến Hoa
            </a>
            <span aria-hidden="true" className="text-[#2B5A49]">
              ·
            </span>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DFB96E] transition-colors underline underline-offset-4"
            >
              Bản Đồ Google Maps
            </a>
            <span aria-hidden="true" className="text-[#2B5A49]">
              ·
            </span>
            <span className="font-mono tabular-nums text-[#DFB96E]">
              Hotline: {STORE_INFO.hotlineDisplay}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
