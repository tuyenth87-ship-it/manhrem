import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react';
import { NewProductCategory } from '../data/canopyAndArtisanalData';

interface HeroProps {
  onExploreProducts: () => void;
  onOpenEstimator: () => void;
  onOpenVisualizer: () => void;
  onOpenArticles: () => void;
  onSelectMainTab?: (tab: string) => void;
  onSelectShowcaseCategory?: (cat: NewProductCategory) => void;
  onRequestConsultation?: () => void;
}

interface HeroSlide {
  id: string;
  chapter: string;
  image: string;
  kicker: string;
  headline: string;
  italicAccent: string;
  subtitle: string;
  ctaLabel: string;
  targetTab: string;
  showcaseCategory?: NewProductCategory;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'nha-may-showroom-ngoc-tuyen',
    chapter: '01',
    image: '/assets/aistudio/Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.png',
    kicker: 'Tổ Hợp Nhà Máy & Showroom 3 Tầng · Chợ Cháy, Ứng Hòa',
    headline: 'Nghệ Thuật Rèm Cửa &',
    italicAccent: 'Chăn Ga Gối Đệm Cao Cấp',
    subtitle:
      'Sản xuất trực tiếp tại Nhà Máy may đo quy mô lớn — mang đến không gian sống thanh lịch, chất liệu thượng hạng và mức giá xuất xưởng tận tâm.',
    ctaLabel: 'Khám Phá Bộ Sưu Tập',
    targetTab: 'catalog',
  },
  {
    id: 'showroom-3-tang-panorama',
    chapter: '02',
    image: '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.png',
    kicker: 'Kiến Trúc Trưng Bày 3 Tầng Kính Panorama',
    headline: 'Không Gian Trải Nghiệm',
    italicAccent: 'Ngọc Tuyến – Tuyến Hoa',
    subtitle:
      'Ba tầng trưng bày phòng ngủ mẫu sang trọng, kho đệm chính hãng ELAN – Vikosan – Sông Hồng – Everhome cùng hàng trăm mẫu vải rèm nhập khẩu.',
    ctaLabel: 'Tham Quan Showroom',
    targetTab: 'store-consult',
  },
  {
    id: 'sanh-cuoi-hoang-gia',
    chapter: '03',
    image: '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.png',
    kicker: 'Phông Rèm Khánh Tiết & Phòng Tân Hôn',
    headline: 'Tuyệt Tác Phông Rèm',
    italicAccent: 'Sảnh Tiệc Cưới Hoàng Gia',
    subtitle:
      'Thiết kế và thi công trọn gói phông rèm voan lụa xếp ly nghệ thuật kết hợp ánh sáng ấm áp cùng bộ chăn ga lụa cưới uyên ương.',
    ctaLabel: 'Xem Mẫu Sảnh Cưới',
    targetTab: 'catalog',
    showcaseCategory: 'cong-trinh-video',
  },
  {
    id: 'chan-lua-tencel-jacquard',
    chapter: '04',
    image: '/assets/aistudio/0731458554958077870_b79e49e0.jpg',
    kicker: 'Bộ Sưu Tập Lụa Tencel 60s · 22 Sắc Màu',
    headline: 'Chạm Vào Sự Êm Ái Của',
    italicAccent: 'Lụa Gấm Jacquard 5 Món',
    subtitle:
      'Sợi lụa sinh học thoáng mát tự nhiên, dệt hoa nổi tinh xảo và chần bông đính nút thủ công nâng niu từng giấc ngủ sâu.',
    ctaLabel: 'Xem Bộ Chăn Ga Lụa',
    targetTab: 'catalog',
    showcaseCategory: 'man-khung-1tr',
  },
  {
    id: 'xuong-tuong-truyen-thong',
    chapter: '05',
    image: '/assets/aistudio/X__ng_t__ng_Ng_c_Tuy_n_truy_n_th_ng_196aaa5d.png',
    kicker: 'Di Sản Ẩm Thực Gia Truyền Ngọc Tuyến',
    headline: 'Tương Cổ Truyền Ủ Chum Sành',
    italicAccent: 'Đậm Đà Hương Vị Quê Hương',
    subtitle:
      'Tuyển chọn 100% đỗ tương vàng và nếp cái hoa vàng ủ chượp tự nhiên dưới nắng, không chất bảo quản — tinh hoa mâm cơm Việt.',
    ctaLabel: 'Khám Phá Đặc Sản Tương',
    targetTab: 'catalog',
    showcaseCategory: 'tuong-ngoc-tuyen',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onSelectMainTab,
  onSelectShowcaseCategory,
  onRequestConsultation,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  const handleSlideCta = (slide: HeroSlide) => {
    if (slide.showcaseCategory && onSelectShowcaseCategory) {
      onSelectShowcaseCategory(slide.showcaseCategory);
      return;
    }
    if (onSelectMainTab) {
      onSelectMainTab(slide.targetTab);
    } else {
      onExploreProducts();
    }
  };

  return (
    <section className="relative w-full">
      {/* FULL-BLEED CINEMATIC EDITORIAL HERO */}
      <div
        className="relative w-full h-[540px] sm:h-[600px] lg:h-[660px] bg-[#13110F] overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Crossfading Full-Bleed Architectural Visual with Subtle Ken-Burns Motion */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={`${currentSlide.headline} ${currentSlide.italicAccent}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover animate-ken-burns"
            />
            {/* Measured Dual-Axis Architectural Scrim for Crisp WCAG AA/AAA Contrast */}
            <div className="absolute inset-0 bg-[#13110F]/45 md:bg-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#13110F]/92 via-[#13110F]/65 to-[#13110F]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#13110F]/82 via-transparent to-[#13110F]/30" />
          </motion.div>
        </AnimatePresence>

        {/* Foreground Editorial Typography & Controls */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-between py-10 sm:py-14 lg:py-16">
          {/* Top Subtle Architectural Chapter Counter */}
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#D9BA7C]">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D9BA7C]/80" aria-hidden="true" />
              <span className="font-medium">Ngọc Tuyến – Tuyến Hoa Maison</span>
            </div>
            <span className="font-mono tabular-nums text-[#FBF9F5]/80">
              {currentSlide.chapter} / 0{HERO_SLIDES.length}
            </span>
          </div>

          {/* Center-Left Commanding Editorial Headline */}
          <div className="max-w-2xl space-y-5 sm:space-y-6 my-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${currentSlide.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#D9BA7C]">
                  {currentSlide.kicker}
                </div>

                <h1 className="text-[2rem] sm:text-[2.85rem] lg:text-[3.55rem] font-editorial font-semibold text-[#FBF9F5] leading-[1.14] tracking-[-0.015em]">
                  {currentSlide.headline}{' '}
                  <span className="block italic font-medium text-[#E5C88F] mt-1">
                    {currentSlide.italicAccent}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-[#E6DFD4]/90 leading-relaxed max-w-xl font-light">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Two Authoritative Luxury CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => handleSlideCta(currentSlide)}
                className="btn-luxury-champagne px-6 sm:px-7 py-3.5 rounded-md text-xs sm:text-sm font-semibold tracking-[0.04em] uppercase flex items-center gap-2.5 cursor-pointer"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onRequestConsultation ? onRequestConsultation() : onExploreProducts()
                }
                className="btn-luxury-glass px-5 sm:px-6 py-3.5 rounded-md text-xs sm:text-sm font-medium tracking-[0.03em] flex items-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-[#D9BA7C]" />
                <span>Đặt Lịch Khảo Sát Tận Nhà</span>
              </button>
            </div>
          </div>

          {/* Bottom Hairline Slide Progress Indicators & Prev/Next Controls */}
          <div className="flex items-end justify-between gap-6 pt-4">
            <div className="flex items-center gap-2.5 sm:gap-4 flex-1 max-w-xl">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    className="group flex-1 text-left py-2 cursor-pointer"
                    aria-label={`Xem mục ${slide.chapter}: ${slide.headline}`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-[10px] font-mono tabular-nums transition-colors ${
                          isActive
                            ? 'text-[#D9BA7C] font-semibold'
                            : 'text-white/45 group-hover:text-white/80'
                        }`}
                      >
                        {slide.chapter}
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-white/20 overflow-hidden rounded-full">
                      {isActive ? (
                        <div
                          key={`prog-${activeSlideIndex}-${isPaused}`}
                          className={`h-full bg-[#D9BA7C] ${
                            isPaused ? 'w-full' : 'w-full animate-slide-progress'
                          }`}
                        />
                      ) : (
                        <div className="h-full w-0 bg-white/60 group-hover:w-full transition-all duration-300" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={() =>
                  setActiveSlideIndex(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="w-10 h-10 rounded-full border border-white/25 bg-[#13110F]/40 backdrop-blur-xs text-[#FBF9F5] hover:bg-[#D9BA7C] hover:border-[#D9BA7C] hover:text-[#13110F] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={() => setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-10 h-10 rounded-full border border-white/25 bg-[#13110F]/40 backdrop-blur-xs text-[#FBF9F5] hover:bg-[#D9BA7C] hover:border-[#D9BA7C] hover:text-[#13110F] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SEAMLESS 4-COLUMN ARCHITECTURAL PILLARS STRIP (No Box-Inside-Box Clutter) */}
      <div className="bg-white border-b border-[#E6DFD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE3D5]">
            {[
              {
                index: '01',
                title: 'Rèm Vải & Mành Cửa May Đo',
                price: 'Từ 600.000đ/m',
                detail: 'Rèm vải 2 lớp · Cầu vồng · Tự động · Bạt xếp 350.000đ/m²',
                onClick: () => onSelectMainTab && onSelectMainTab('fabric-600k'),
              },
              {
                index: '02',
                title: 'Chăn Ga Lụa Tencel & Đệm',
                price: '1.250.000đ – 1.450.000đ',
                detail: 'Bộ 5 món gấm Jacquard 22 màu · Đệm hãng giảm tới 40%',
                onClick: () =>
                  onSelectShowcaseCategory
                    ? onSelectShowcaseCategory('man-khung-1tr')
                    : onExploreProducts(),
              },
              {
                index: '03',
                title: 'Phông Rèm Cưới & Tân Hôn',
                price: 'Từ 380.000đ/m²',
                detail: 'Sảnh tiệc hoàng gia · Combo phòng cưới từ 3.950.000đ',
                onClick: () =>
                  onSelectShowcaseCategory
                    ? onSelectShowcaseCategory('cong-trinh-video')
                    : onExploreProducts(),
              },
              {
                index: '04',
                title: 'Tương Truyền Thống Ủ Chum',
                price: '65.000đ – 120.000đ',
                detail: 'Chai 500ml & bình biếu 750ml · 100% đỗ tương tự nhiên',
                onClick: () =>
                  onSelectShowcaseCategory
                    ? onSelectShowcaseCategory('tuong-ngoc-tuyen')
                    : onExploreProducts(),
              },
            ].map((pillar) => (
              <button
                key={pillar.index}
                type="button"
                onClick={pillar.onClick}
                className="group relative py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 text-left hover:bg-[#FAF7F1] transition-colors duration-300 cursor-pointer"
              >
                {/* Animated Top Gold Hairline Accent on Hover */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#B69152] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-mono font-medium text-[#9C7838] tracking-[0.14em]">
                    {pillar.index}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-[#8B672E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
                <div className="text-[15px] font-editorial font-semibold text-[#13110F] group-hover:text-[#8B672E] transition-colors">
                  {pillar.title}
                </div>
                <div className="text-sm font-mono font-semibold text-[#8B672E] tabular-nums mt-1">
                  {pillar.price}
                </div>
                <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                  {pillar.detail}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
