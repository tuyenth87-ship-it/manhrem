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
    id: 'chuyen-de-rem-ngoc-tuyen-2027',
    chapter: '01',
    image: '/assets/aistudio/REM_NT_2027_01_rem_vai_2_lop_am_tran_biet_thu.webp',
    kicker: 'Chuyên Đề Rèm Cửa Ngọc Tuyến 2026–2027 · Xu Hướng Quiet Luxury & Sóng Âm Wave Curtain',
    headline: 'Tuyệt Tác Rèm Vải 2 Lớp Âm Trần &',
    italicAccent: 'Rèm Kiến Trúc Ngọc Tuyến',
    subtitle:
      'Tổng hợp xu hướng rèm cửa quốc tế 2026–2027: Rèm vải 2 lớp sóng âm (Wave Curtain) cản sáng 100%, rèm sáo gỗ bản 50mm và rèm tự động Smart Home — giá gốc xuất xưởng chỉ từ 600.000đ/m ngang cả lắp đặt.',
    ctaLabel: 'Đọc Chuyên Đề Rèm Ngọc Tuyến',
    targetTab: 'catalog',
    showcaseCategory: 'cong-trinh-video',
  },
  {
    id: 'lich-tet-2027-tho-luc-bat-ngoc-tuyen-tuyen-hoa',
    chapter: '02',
    image: '/assets/aistudio/Gemini_Generated_Image_q0bdc6q0bdc6q0bd_65f67820.webp',
    kicker: 'Chúc Mừng Năm Mới Xuân Đinh Mùi 2027 · Thơ Lục Bát & Album Lịch Tết Bốn Mùa',
    headline: 'Tuyến Hoa Dệt Những Yêu Thương',
    italicAccent: 'Chăn Êm Nệm Ấm · Rèm Vương Nắng Hồng',
    subtitle:
      '“Xuân sang én liệng lưng trời, Đinh Mùi gõ cửa rạng ngời sắc hương — Bốn mùa bánh lăn dặm trường, Xe hồng Ngọc Tuyến chở thương về nhà.”',
    ctaLabel: 'Đọc Thơ Lục Bát & Xem Lịch 2027',
    targetTab: 'catalog',
  },
  {
    id: 'nha-may-showroom-ngoc-tuyen',
    chapter: '03',
    image: '/assets/aistudio/Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.webp',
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
    chapter: '03',
    image: '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.webp',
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
    chapter: '04',
    image: '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.webp',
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
    chapter: '05',
    image: '/assets/aistudio/IMG_9507_1503f7a8.webp',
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
    chapter: '06',
    image: '/assets/aistudio/X__ng_t__ng_Ng_c_Tuy_n_truy_n_th_ng_196aaa5d.webp',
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
        className="relative w-full min-h-[430px] h-[440px] sm:h-[600px] lg:h-[660px] bg-[#0B261D] overflow-hidden"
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
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover animate-ken-burns"
            />
            {/* Measured Dual-Axis Deep Imperial Emerald Scrim for Crisp WCAG AA/AAA Contrast */}
            <div className="absolute inset-0 bg-[#092119]/52 md:bg-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#092119]/94 via-[#0C2A20]/74 to-[#0B261D]/24" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#092119]/88 via-transparent to-[#0B261D]/30" />
          </motion.div>
        </AnimatePresence>

        {/* Foreground Editorial Typography & Controls */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-between py-5 sm:py-12 lg:py-16">
          {/* Top Subtle Architectural Chapter Counter */}
          <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs tracking-[0.06em] text-[#DFB96E]">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="w-5 sm:w-8 h-[1px] bg-[#DFB96E]/80 shrink-0" aria-hidden="true" />
              <span className="font-medium truncate">Showroom &amp; Nhà Máy Ngọc Tuyến – Tuyến Hoa</span>
            </div>
            <span className="font-mono tabular-nums text-[#FAF7F2]/85 shrink-0 font-medium">
              {currentSlide.chapter} / 0{HERO_SLIDES.length}
            </span>
          </div>

          {/* Center-Left Commanding Editorial Headline */}
          <div className="max-w-2xl space-y-3.5 sm:space-y-5 my-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${currentSlide.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2.5 sm:space-y-3.5"
              >
                <div className="text-[11px] sm:text-xs font-semibold tracking-[0.04em] text-[#DFB96E] line-clamp-1">
                  {currentSlide.kicker}
                </div>

                <h1 className="text-[1.65rem] sm:text-[2.7rem] lg:text-[3.25rem] font-display font-bold text-[#FAF7F2] leading-[1.18] tracking-[-0.02em]">
                  {currentSlide.headline}{' '}
                  <span className="block font-semibold text-[#EAD098] mt-0.5 sm:mt-1">
                    {currentSlide.italicAccent}
                  </span>
                </h1>

                <p className="text-[13px] sm:text-[15.5px] text-[#E6EFEA] leading-relaxed max-w-xl font-normal line-clamp-3 sm:line-clamp-none">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Two Authoritative Luxury CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => handleSlideCta(currentSlide)}
                className="btn-luxury-champagne px-5 sm:px-7 py-3 sm:py-3.5 rounded-lg text-xs sm:text-sm font-semibold tracking-[0.02em] flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onRequestConsultation ? onRequestConsultation() : onExploreProducts()
                }
                className="btn-luxury-glass px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg text-xs sm:text-sm font-medium tracking-[0.01em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-[#DFB96E] shrink-0" />
                <span>Đặt Lịch Khảo Sát Tận Nhà</span>
              </button>
            </div>
          </div>

          {/* Bottom Hairline Slide Progress Indicators & Prev/Next Controls */}
          <div className="flex items-end justify-between gap-6 pt-3 sm:pb-3">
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
                        className={`text-[10.5px] font-mono tabular-nums transition-colors ${
                          isActive
                            ? 'text-[#DFB96E] font-semibold'
                            : 'text-white/55 group-hover:text-white/90'
                        }`}
                      >
                        {slide.chapter}
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-white/20 overflow-hidden rounded-full">
                      {isActive ? (
                        <div
                          key={`prog-${activeSlideIndex}-${isPaused}`}
                          className={`h-full bg-[#DFB96E] ${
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
                className="w-10 h-10 rounded-full border border-white/25 bg-[#0B261D]/45 backdrop-blur-xs text-[#FAF7F2] hover:bg-[#DFB96E] hover:border-[#DFB96E] hover:text-[#0E2E23] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={() => setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-10 h-10 rounded-full border border-white/25 bg-[#0B261D]/45 backdrop-blur-xs text-[#FAF7F2] hover:bg-[#DFB96E] hover:border-[#DFB96E] hover:text-[#0E2E23] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ELEVATED 4-COLUMN CATEGORY PILLARS DOCK (Crisply Separated on Warm Linen Canvas) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-5 sm:-mt-8">
        <div className="bg-white rounded-xl border border-[#DFD6C7] shadow-[0_14px_34px_-14px_rgba(17,56,43,0.14)] overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {[
              {
                index: '01',
                title: 'Rèm Vải & Mành Cửa May Đo',
                price: 'Từ 600.000đ/m',
                detail: 'Rèm vải 2 lớp · Cầu vồng · Tự động · Bạt xếp',
                onClick: () => onSelectMainTab && onSelectMainTab('fabric-600k'),
              },
              {
                index: '02',
                title: 'Chăn Ga Lụa Tencel & Đệm',
                price: '1.250k – 1.450k',
                detail: 'Bộ 5 món gấm Jacquard · Đệm hãng giảm tới 40%',
                onClick: () =>
                  onSelectShowcaseCategory
                    ? onSelectShowcaseCategory('man-khung-1tr')
                    : onExploreProducts(),
              },
              {
                index: '03',
                title: 'Phông Rèm Cưới & Tân Hôn',
                price: 'Từ 380.000đ/m²',
                detail: 'Sảnh tiệc hoàng gia · Combo phòng cưới trọn bộ',
                onClick: () =>
                  onSelectShowcaseCategory
                    ? onSelectShowcaseCategory('cong-trinh-video')
                    : onExploreProducts(),
              },
              {
                index: '04',
                title: 'Tương Truyền Thống Ủ Chum',
                price: '65.000đ – 120.000đ',
                detail: 'Chai 500ml & bình biếu 750ml · 100% đỗ tương',
                onClick: () =>
                  onSelectShowcaseCategory
                    ? onSelectShowcaseCategory('tuong-ngoc-tuyen')
                    : onExploreProducts(),
              },
            ].map((pillar, idx) => (
              <button
                key={pillar.index}
                type="button"
                onClick={pillar.onClick}
                className={`group relative p-4 sm:py-5 sm:px-6 text-left hover:bg-[#FAF7F2] active:bg-[#F3ECE0] transition-colors duration-250 cursor-pointer border-[#EAE3D7] ${
                  idx % 2 === 0 ? 'border-r lg:border-r' : 'lg:border-r lg:last:border-r-0'
                } ${idx < 2 ? 'border-b lg:border-b-0' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#842029] to-[#C59643] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
                <div className="flex items-center justify-between gap-1.5 mb-1">
                  <span className="text-[11px] font-mono font-semibold text-[#8F6824]">
                    {pillar.index}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-300 group-hover:text-[#842029] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250" />
                </div>
                <div className="text-[13.5px] sm:text-[15px] font-display font-semibold text-[#11382B] group-hover:text-[#842029] transition-colors leading-snug line-clamp-1">
                  {pillar.title}
                </div>
                <div className="text-xs sm:text-sm font-mono font-bold text-[#842029] tabular-nums mt-1">
                  {pillar.price}
                </div>
                <p className="text-[11.5px] text-stone-500 mt-1 leading-snug line-clamp-1">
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
