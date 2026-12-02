import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STORE_INFO } from '../data/products';
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall } from 'lucide-react';

interface HeroProps {
  onExploreProducts: () => void;
  onOpenEstimator: () => void;
  onOpenVisualizer: () => void;
  onOpenArticles?: () => void;
  onSelectMainTab?: (tab: string) => void;
}

const HERO_GALLERY_SLIDES = [
  {
    id: 'phong-rem-sanh-cuoi-hoang-gia-ngoc-tuyen-le-hoa-2026',
    tabTarget: 'catalog',
    image: '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.png',
    kicker: 'Tuyệt Tác Mùa Cưới · Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa',
    title: 'Phông Rèm Sảnh Tiệc Cưới Hoàng Gia & Combo Phòng Tân Hôn Trọn Gói',
    caption: 'May đo phông rèm voan lụa xếp ly 3D · Khăn bàn gấm hoa hồng & nơ ghế · Combo Chăn Ga Gối Đệm & Màn Khung Cưới.',
    priceHighlight: '380k/m² · Combo 3,95Tr',
  },
  {
    id: 'to-hop-showroom-flagship-3-tang-panorama-tuyen-hoa',
    tabTarget: 'catalog',
    image: '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.png',
    kicker: 'Tổ Hợp Showroom Flagship 3 Tầng Lô Góc · Chợ Cháy, Ứng Hòa',
    title: 'Showroom 3 Tầng Kính Panorama & Kiến Trúc Lam Gỗ Vách Mây Ngọc Tuyến',
    caption: 'Tầng 1 Tổng kho Đệm chính hãng · Tầng 2 Chăn Ga Lụa Tencel & Phòng Cưới · Tầng 3 Xưởng Phông Rèm & Mành Trúc.',
    priceHighlight: 'Giảm 25%–40%',
  },
  {
    id: 'chan-he-thu-lua-tencel-gam-jacquard-22-mau-2026',
    tabTarget: 'catalog',
    image: '/assets/aistudio/IMG_9507_1503f7a8.JPG',
    kicker: 'Bộ Sưu Tập Hè Thu 2026 · 22 Sắc Màu Độc Bản',
    title: 'Chăn Hè Thu Lụa Tencel Gấm Jacquard 5 Món Chần Bông Đính Nút Thủ Công',
    caption: 'Lụa Tencel 60S dệt hoa nổi 3D · Đính nút tròn bọc lụa thủ công · Trọn bộ 5 món chuẩn khách sạn 5 sao.',
    priceHighlight: '1,25Tr–1,45Tr',
  },
  {
    id: 'dem-lo-xo-elan-vip-iii-elannova-vimatt-hd',
    tabTarget: 'catalog',
    image: '/assets/aistudio/DEL_NT_01_dem_lo_xo_elan_vip_elannova_vimatt_hd.jpg',
    kicker: 'Đệm Lò Xo ELAN Chính Hãng (Since 1990) · Bảo Hành 10 Năm',
    title: 'Đệm Lò Xo Túi ELAN VIP III · ELANNOVA & Lò Xo Túi Cuộn VIMATT 1 Mặt',
    caption: 'ELAN VIP III Pillow Top 30cm · Lò Xo Túi Độc Lập ELANNOVA · Lò Xo Liên Kết chịu lực cao.',
    priceHighlight: '2,45Tr–7,85Tr',
  },
  {
    id: 'giay-dan-tuong-ngoc-tuyen-bang-gia-hd',
    tabTarget: 'catalog',
    image: '/assets/aistudio/GDT_NT_01_giay_dan_tuong_ngoc_tuyen_bang_gia_hd.jpg',
    kicker: 'Tổng Kho Giấy Dán Tường & Tranh Lụa 3D Ngọc Tuyến',
    title: 'Giấy Dán Tường Hàn Quốc · Tranh Lụa 3D Nguyên Khổ & Cót Tre Đan',
    caption: 'Cuộn Hàn Quốc 16,5m² (850k–1.250k hoàn thiện cả dán) · Tranh lụa 3D · Giấy phòng thờ Hoa Sen.',
    priceHighlight: '65k–95k/m²',
  },
];

const QUICK_PRICE_LEDGER = [
  {
    index: '01',
    label: 'Phông Rèm Cưới & Combo Tân Hôn',
    price: '380.000đ/m² · Combo 3,95Tr',
    sub: 'Sảnh cưới Ngọc Tuyến ❤ Lê Hoa & Phòng cưới',
    tab: 'catalog',
  },
  {
    index: '02',
    label: 'Chăn Lụa Tencel Gấm Jacquard',
    price: '1.250.000đ – 1.450.000đ',
    sub: 'Trọn bộ 5 món · 22 màu mới 2026',
    tab: 'catalog',
  },
  {
    index: '03',
    label: 'Đệm Lò Xo & Nano Foam ELAN',
    price: '1.450.000đ – 7.850.000đ',
    sub: 'ELAN VIP III · ELANNOVA · SEE01/05',
    tab: 'catalog',
  },
  {
    index: '04',
    label: 'Giấy Dán Tường & Mành Tăm Tre',
    price: '65.000đ – 360.000đ / m²',
    sub: 'Thi công trọn gói tại Showroom 3 Tầng',
    tab: 'catalog',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onSelectMainTab,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_GALLERY_SLIDES.length);
    }, 5800);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_GALLERY_SLIDES[activeSlideIndex];

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => (prev - 1 + HERO_GALLERY_SLIDES.length) % HERO_GALLERY_SLIDES.length);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => (prev + 1) % HERO_GALLERY_SLIDES.length);
  };

  return (
    <section className="border-b border-[#E8E0D2] bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F5] to-[#F4EFE6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14 space-y-8 lg:space-y-10">
        {/* Top 2-Column Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Brand Statement & Primary CTA (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between space-y-6 py-1"
          >
            <div className="space-y-4">
              {/* Unboxed Editorial Kicker */}
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-[#8C6224]">
                <span className="w-8 h-[1px] bg-[#9A7232] shrink-0" aria-hidden="true" />
                <span>Tổ Hợp Showroom Flagship 3 Tầng · Chợ Cháy, Ứng Hòa, Hà Nội</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-display font-semibold text-[#181615] leading-[1.18] tracking-tight">
                Không Gian Chăn Ga Lụa, Đệm Cao Cấp &amp; Phông Rèm{' '}
                <span className="font-editorial italic font-semibold text-[#8C6224]">
                  Ngọc Tuyến – Tuyến Hoa
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[16.5px] text-stone-600 font-normal leading-relaxed max-w-xl">
                Tổ hợp Showroom 3 tầng lô góc 2 mặt tiền chuyên thiết kế Phông Rèm Sảnh Cưới – Hội Trường, Combo Phòng Tân Hôn, Chăn Hè Thu Lụa Tencel Gấm Jacquard, Đệm Lò Xo ELAN – Vikosan, Giấy Dán Tường và Mành Trúc Nghệ Thuật.
              </p>
            </div>

            {/* Editorial Highlights Strip */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#E8E0D2] text-left">
              <div>
                <div className="text-lg sm:text-xl font-mono font-semibold text-[#181615] tabular-nums">
                  78+
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  Bộ sưu tập chính hãng
                </div>
              </div>
              <div className="border-l border-[#E8E0D2] pl-4">
                <div className="text-lg sm:text-xl font-mono font-semibold text-[#181615] tabular-nums">
                  408
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  Mẫu ảnh &amp; công trình thực tế
                </div>
              </div>
              <div className="border-l border-[#E8E0D2] pl-4">
                <div className="text-lg sm:text-xl font-mono font-semibold text-[#8C6224] tabular-nums">
                  3 Tầng
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  Showroom lô góc Chợ Cháy
                </div>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreProducts}
                className="min-h-[46px] px-6 py-3 btn-luxury-primary rounded-xl text-sm sm:text-base font-medium flex items-center gap-2.5 cursor-pointer"
              >
                <span>Khám Phá Bộ Sưu Tập</span>
                <ArrowRight className="w-4 h-4 text-[#DFC082]" />
              </button>

              <a
                href={`tel:${STORE_INFO.hotline}`}
                className="min-h-[46px] px-5 py-3 bg-white hover:bg-[#FAF6EE] text-[#181615] border border-[#D8CBB5] rounded-xl text-sm sm:text-base font-medium transition-colors flex items-center gap-2 shadow-2xs"
              >
                <PhoneCall className="w-4 h-4 text-[#8C6224]" />
                <span className="font-mono tabular-nums">{STORE_INFO.hotlineDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Seamless Gallery Showcase (6 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="bg-white rounded-2xl border border-[#E8E0D2] p-3.5 sm:p-4 shadow-[0_16px_40px_-18px_rgba(24,22,21,0.08)] flex-1 flex flex-col justify-between space-y-3">
              <div
                onClick={() => onSelectMainTab && onSelectMainTab(currentSlide.tabTarget)}
                className="rounded-xl overflow-hidden border border-[#EDE5D8] bg-[#FAF8F5] cursor-pointer group flex-1 flex flex-col"
              >
                {/* Image Viewport */}
                <div className="relative flex-1 min-h-[250px] sm:min-h-[290px] overflow-hidden bg-[#F4EFE6]">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={currentSlide.id}
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Subtle Scrim & Controls */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/35 to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                    <span className="text-xs font-medium text-white drop-shadow-xs truncate">
                      {currentSlide.kicker}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label="Ảnh trước"
                        onClick={handlePrevSlide}
                        className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-[#181615] border border-[#D8CBB5] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Ảnh tiếp theo"
                        onClick={handleNextSlide}
                        className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-[#181615] border border-[#D8CBB5] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Subtle Gold Scene Progress Line */}
                  <motion.div
                    key={`progress-${activeSlideIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.8, ease: 'linear' }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B59254] origin-left z-10"
                  />
                </div>

                {/* Caption Box Below Photo */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`caption-${currentSlide.id}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="p-3.5 sm:px-4 bg-[#FAF8F5] border-t border-[#EDE5D8] flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-semibold font-display text-[#181615] leading-snug truncate">
                        {currentSlide.title}
                      </h2>
                      <p className="text-xs text-stone-500 font-normal truncate mt-0.5">
                        {currentSlide.caption}
                      </p>
                    </div>
                    <span className="text-sm sm:text-base font-mono font-semibold text-[#8C6224] tabular-nums shrink-0">
                      {currentSlide.priceHighlight}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 5 Thumbnail Scene Selectors */}
              <div className="grid grid-cols-5 gap-2">
                {HERO_GALLERY_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`relative h-14 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#181615] ring-1 ring-[#181615]/20 opacity-100'
                          : 'border-[#E5DEC9] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-white/92 border-t border-[#EAE2D3] py-0.5 text-center">
                        <span className="text-[10px] font-semibold text-[#181615] font-mono tabular-nums">
                          {slide.priceHighlight}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Architectural Price Ledger Below Split Hero */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 pt-2">
          {QUICK_PRICE_LEDGER.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectMainTab && onSelectMainTab(item.tab)}
              className="luxury-card p-4 sm:p-5 text-left bg-white hover:bg-[#FCF9F4] flex flex-col justify-between gap-2 cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                <span className="text-[#8C6224] font-medium font-sans tracking-wide">
                  {item.label}
                </span>
                <span>{item.index}</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-semibold text-[#181615] tabular-nums group-hover:text-[#8C6224] transition-colors">
                {item.price}
              </div>
              <div className="text-xs text-stone-500">
                {item.sub}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
