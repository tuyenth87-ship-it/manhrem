import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Ruler,
  CheckCircle2,
  PhoneCall,
  Copy,
  Check,
  ShieldCheck,
  Share2,
  Eye,
  Calculator,
  Layers,
  Maximize2,
  Info,
  Sliders,
  X,
} from 'lucide-react';
import { CURTAIN_ARTICLES, CurtainArticle } from '../data/curtainArticles';
import { STORE_INFO } from '../data/storeInfo';

interface CurtainGuideArticlesProps {
  onSelectEstimator?: (estimatorId: string) => void;
  onRequestMeasurement: (curtainType: string, note: string) => void;
  onOpenChat?: () => void;
  onShowToast: (msg: string) => void;
}

export const CurtainGuideArticles: React.FC<CurtainGuideArticlesProps> = ({
  onSelectEstimator,
  onRequestMeasurement,
  onOpenChat,
  onShowToast,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(CURTAIN_ARTICLES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<{ src: string; caption: string } | null>(null);

  const currentArticle =
    CURTAIN_ARTICLES.find((a) => a.id === selectedArticleId) || CURTAIN_ARTICLES[0];

  const [customWidth, setCustomWidth] = useState<number>(2.0);
  const [customHeight, setCustomHeight] = useState<number>(2.4);
  const [selectedSizeGuideIndex, setSelectedSizeGuideIndex] = useState<number>(0);

  const filteredArticles =
    activeFilter === 'all'
      ? CURTAIN_ARTICLES
      : CURTAIN_ARTICLES.filter((a) => a.curtainType === activeFilter);

  const handleCopyAd = (article: CurtainArticle) => {
    const textToCopy = `【 ${article.adCopy.heading} 】\n\n${article.adCopy.body}\n\n${article.adCopy.offer}\n\n${article.adCopy.cta}\n\n📍 Rèm Chăn Đệm Tuyến Hoa - Đại lý cấp 1 tại Chợ Cháy, Đồng Tân, Ứng Hòa, Hà Nội\n📞 Hotline / Zalo: ${STORE_INFO.hotlineDisplay}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        setCopiedId(article.id);
        onShowToast('Đã sao chép nội dung bài viết quảng cáo vào bộ nhớ tạm!');
        setTimeout(() => setCopiedId(null), 3000);
      });
    } else {
      onShowToast('Đã chọn bài viết quảng cáo!');
    }
  };

  const calculateQuickPrice = () => {
    if (currentArticle.priceUnit === 'mét ngang hoàn thiện') {
      return customWidth * currentArticle.priceFrom;
    } else if (currentArticle.priceUnit === 'm²') {
      const area = Math.max(1, customWidth * customHeight);
      return area * currentArticle.priceFrom;
    } else {
      return currentArticle.priceFrom;
    }
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="max-w-3xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#842029]">
          <span className="w-6 h-[1px] bg-[#C59643]" aria-hidden="true" />
          <span>Cẩm Nang May Đo &amp; Bài Viết Tư Vấn</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#11382B]">
          Tư Vấn Chọn Rèm Theo Chất Liệu &amp; Kích Cỡ Chuẩn
        </h2>
        <p className="text-sm text-stone-600 leading-relaxed">
          Hình ảnh thi công thật 100% tại nhà khách hàng Ứng Hòa do thợ Tuyến trực tiếp đảm nhiệm, kèm công thức tính giá minh bạch.
        </p>
      </div>

      {/* Tactile Segmented Tab Rail */}
      <div className="luxury-tab-rail overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1 min-w-max">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#11382B] text-[#FAF7F2] shadow-xs'
                : 'text-stone-700 hover:text-[#11382B] hover:bg-white/60'
            }`}
          >
            Tất Cả Loại Rèm ({CURTAIN_ARTICLES.length})
          </button>
          {CURTAIN_ARTICLES.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => {
                setActiveFilter(art.curtainType);
                setSelectedArticleId(art.id);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                activeFilter === art.curtainType
                  ? 'bg-[#11382B] text-[#FAF7F2] shadow-xs'
                  : 'text-stone-700 hover:text-[#11382B] hover:bg-white/60'
              }`}
            >
              {art.categoryLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Elevated Quick Selection Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {filteredArticles.map((art) => {
          const isSelected = art.id === selectedArticleId;
          return (
            <button
              key={art.id}
              type="button"
              onClick={() => setSelectedArticleId(art.id)}
              className={`luxury-card text-left p-2.5 sm:p-3 transition-all flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'border-[#11382B] ring-1 ring-[#C59643]/70 -translate-y-0.5'
                  : ''
              }`}
            >
              <div>
                <div className="relative aspect-4/3 rounded-lg overflow-hidden mb-2.5 bg-[#EFE9DE] border border-[#EFE9DC]">
                  <img
                    src={art.primaryImage}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="text-[11px] font-semibold text-[#8F6824] line-clamp-1 mb-0.5">
                  {art.badge.split('&')[0]}
                </div>
                <h3 className="font-display font-semibold text-xs sm:text-[13px] text-[#11382B] line-clamp-2 leading-snug">
                  {art.categoryLabel}
                </h3>
              </div>
              <div className="mt-2.5 pt-2 border-t border-[#EFE9DC] flex items-center justify-between text-[11px]">
                <span className="text-stone-500">Đơn giá từ</span>
                <span className="font-bold text-[#842029] tabular-nums">
                  {art.priceFrom.toLocaleString('vi-VN')}đ/{art.priceUnit.includes('m²') ? 'm²' : 'm'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Editorial Article Presentation Surface */}
      <div className="bg-white rounded-xl border border-[#DFD6C7] shadow-[0_14px_34px_-18px_rgba(17,56,43,0.12)] overflow-hidden">
        {/* Deep Imperial Emerald Article Header Banner */}
        <div className="bg-[#0E2E23] text-[#FAF7F2] p-5 sm:p-8 border-b border-[#C59643]/25">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
            <span className="font-semibold text-[#DFB96E]">
              {currentArticle.badge} · {currentArticle.categoryLabel}
            </span>
            <span className="text-[#FAF7F2]/85 flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#DFB96E]" />
              <span>Bảo hành 3 năm tận nhà</span>
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold leading-snug text-white">
            {currentArticle.title}
          </h3>
          <p className="mt-2 text-[#FAF7F2]/80 text-xs sm:text-sm md:text-base leading-relaxed max-w-4xl">
            {currentArticle.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8">
          {/* Left 7 Columns: Real Images, Material Deep-Dive & Sizing Guide */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Real Installation Image */}
            <div className="rounded-xl overflow-hidden border border-[#E6DFD2] bg-[#FAF7F2]">
              <div className="relative group aspect-16/10 sm:aspect-16/9 bg-[#0E2E23]">
                <img
                  src={currentArticle.primaryImage}
                  alt={currentArticle.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setPreviewImage({
                      src: currentArticle.primaryImage,
                      caption: currentArticle.primaryImageCaption,
                    })
                  }
                  className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#0E2E23]/85 hover:bg-[#11382B] text-[#FAF7F2] rounded-lg backdrop-blur-xs text-xs font-semibold flex items-center gap-1.5 border border-white/15 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#DFB96E]" />
                  <span>Xem ảnh lớn</span>
                </button>
              </div>
              <div className="p-3.5 sm:p-4 bg-[#FAF7F2] border-t border-[#E6DFD2]">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#8F6824] shrink-0 mt-0.5" />
                  <p className="text-xs text-stone-700 leading-relaxed">
                    <strong className="text-[#11382B] font-semibold">Ảnh thi công thực tế: </strong>
                    {currentArticle.primaryImageCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {currentArticle.galleryImages.length > 0 && (
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#11382B] flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#8F6824]" />
                  <span>Hình ảnh công trình &amp; chi tiết liên quan</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {currentArticle.galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPreviewImage(img)}
                      className="rounded-lg overflow-hidden border border-[#E6DFD2] text-left bg-[#FAF7F2] hover:border-[#C59643] transition-colors group cursor-pointer"
                    >
                      <div className="aspect-4/3 overflow-hidden bg-[#EFE9DE]">
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      <p className="p-2 text-[11px] text-stone-600 line-clamp-2 leading-snug">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 1. Material Specs Breakdown */}
            <div className="pt-5 border-t border-[#E6DFD2] space-y-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#8F6824]" />
                <h4 className="font-display font-bold text-sm sm:text-base text-[#11382B]">
                  {currentArticle.materialHeadline}
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentArticle.materialDetails.map((mat, i) => (
                  <div
                    key={i}
                    className="bg-[#FAF7F2] p-3.5 rounded-lg border border-[#E6DFD2] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#11382B]">{mat.part}</span>
                      <span className="text-[11px] text-[#8F6824] font-medium shrink-0">
                        {mat.origin}
                      </span>
                    </div>
                    <p className="text-xs text-stone-800 font-semibold">{mat.material}</p>
                    <p className="text-[11.5px] text-stone-600 leading-snug flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#11382B] shrink-0 mt-0.5" />
                      <span>{mat.feature}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Standard Size Guide Table */}
            <div className="pt-5 border-t border-[#E6DFD2] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#8F6824]" />
                  <h4 className="font-display font-bold text-sm sm:text-base text-[#11382B]">
                    Bảng Kích Cỡ Tiêu Chuẩn &amp; Phương Pháp May Đo
                  </h4>
                </div>
                <span className="text-xs font-semibold text-[#11382B]">
                  Khảo sát tận nhà 0đ
                </span>
              </div>

              <div className="space-y-2.5">
                {currentArticle.sizeGuides.map((guide, idx) => {
                  const isGuideSelected = idx === selectedSizeGuideIndex;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedSizeGuideIndex(idx)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        isGuideSelected
                          ? 'bg-[#FAF7F2] border-[#11382B] ring-1 ring-[#C59643]/60'
                          : 'bg-white border-[#E6DFD2] hover:border-[#C59643]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-xs sm:text-sm text-[#11382B] flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-[#11382B] text-[#FAF7F2] text-[10px] flex items-center justify-center tabular-nums">
                            {idx + 1}
                          </span>
                          {guide.doorType}
                        </span>
                        <span className="text-[11px] font-semibold text-[#8F6824]">
                          {guide.installStyle}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="bg-white/90 p-2 rounded-lg border border-[#E6DFD2]">
                          <span className="text-stone-500 block text-[10.5px]">Kích thước chuẩn:</span>
                          <span className="font-semibold text-[#11382B]">{guide.recommendedSize}</span>
                        </div>
                        <div className="bg-white/90 p-2 rounded-lg border border-[#E6DFD2]">
                          <span className="text-stone-500 block text-[10.5px]">Dự toán hoàn thiện:</span>
                          <span className="font-bold text-[#842029] tabular-nums">
                            {guide.approxPriceRange}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-[11.5px] text-stone-600">{guide.note}</p>
                    </div>
                  );
                })}
              </div>

              {/* Measurement Advice Box */}
              <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#DFD6C7] text-xs text-stone-700 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#8F6824] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-[#11382B]">Lưu ý đo đạc từ thợ Tuyến: </strong>
                  <span>{currentArticle.measurementTip}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Quick Estimator, Ad Copy & Concierge Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Interactive Quick Price Calculator */}
            <div className="rounded-xl border border-[#DFD6C7] p-5 bg-[#FAF7F2] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6DFD2]">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#11382B]" />
                  <h4 className="font-display font-bold text-sm sm:text-base text-[#11382B]">
                    Tính Nhanh Chi Phí Cửa Của Bạn
                  </h4>
                </div>
                <span className="text-xs font-semibold text-[#842029] tabular-nums">
                  {currentArticle.priceUnit}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1 font-semibold text-stone-700">
                    <span>Chiều rộng cửa (m):</span>
                    <span className="font-bold text-[#11382B] tabular-nums">
                      {customWidth.toFixed(2)}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.8}
                    max={6.0}
                    step={0.1}
                    value={customWidth}
                    onChange={(e) => setCustomWidth(parseFloat(e.target.value))}
                    className="w-full accent-[#11382B] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10.5px] text-stone-500 tabular-nums">
                    <span>0.8m</span>
                    <span>2.5m</span>
                    <span>4.0m</span>
                    <span>6.0m</span>
                  </div>
                </div>

                {currentArticle.priceUnit === 'm²' && (
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1 font-semibold text-stone-700">
                      <span>Chiều cao cửa (m):</span>
                      <span className="font-bold text-[#11382B] tabular-nums">
                        {customHeight.toFixed(2)}m
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1.0}
                      max={3.5}
                      step={0.1}
                      value={customHeight}
                      onChange={(e) => setCustomHeight(parseFloat(e.target.value))}
                      className="w-full accent-[#11382B] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10.5px] text-stone-500 tabular-nums">
                      <span>1.0m</span>
                      <span>2.2m</span>
                      <span>2.8m</span>
                      <span>3.5m</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Calculated Result Display */}
              <div className="bg-white p-4 rounded-xl border border-[#DFD6C7] text-center space-y-1">
                <div className="text-[11px] text-stone-500 font-medium">
                  Dự toán tạm tính (
                  {currentArticle.priceUnit === 'm²'
                    ? `${(customWidth * customHeight).toFixed(1)}m²`
                    : `${customWidth.toFixed(1)} mét ngang`}
                  )
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-[#842029] tabular-nums">
                  {calculateQuickPrice().toLocaleString('vi-VN')} đ
                </div>
                <div className="text-[11px] text-[#11382B] font-semibold flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8F6824]" />
                  <span>Đã gồm phụ kiện &amp; công thợ lắp tại Ứng Hòa</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    onRequestMeasurement(
                      `${currentArticle.categoryLabel} (Rộng ${customWidth}m x Cao ${customHeight}m)`,
                      `Khách đặt lịch khảo sát từ cẩm nang báo giá (${currentArticle.title})`
                    );
                    onShowToast(`Đã thêm yêu cầu đo đạc "${currentArticle.categoryLabel}" vào lịch hẹn!`);
                  }}
                  className="w-full py-2.5 px-4 bg-[#11382B] hover:bg-[#1B513E] text-[#FAF7F2] rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Ruler className="w-4 h-4 text-[#DFB96E]" />
                  <span>Đặt Lịch Thợ Tuyến Đo Tận Nhà (0đ)</span>
                </button>

                {onSelectEstimator && (
                  <button
                    type="button"
                    onClick={() => onSelectEstimator(currentArticle.estimatorTypeId)}
                    className="w-full py-2 px-4 bg-white hover:bg-[#FAF7F2] text-[#11382B] border border-[#DFD6C7] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-[#8F6824]" />
                    <span>Mở công cụ dự toán chi tiết</span>
                  </button>
                )}
              </div>
            </div>

            {/* Ready-to-use Social Post Copy Box */}
            <div className="rounded-xl border border-[#DFD6C7] p-4 sm:p-5 bg-[#FAF7F2] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-[#11382B]" />
                  <h4 className="font-display font-bold text-xs sm:text-sm text-[#11382B]">
                    Mẫu Bài Giới Thiệu Gửi Người Thân
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyAd(currentArticle)}
                  className="px-2.5 py-1 bg-white hover:bg-[#EFE9DE] text-[#11382B] border border-[#DFD6C7] rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copiedId === currentArticle.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#11382B]" />
                      <span>Đã copy!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8F6824]" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#E6DFD2] text-xs text-stone-700 leading-relaxed space-y-2 max-h-52 overflow-y-auto select-all">
                <p className="font-bold text-[#11382B]">{currentArticle.adCopy.heading}</p>
                <p className="whitespace-pre-line">{currentArticle.adCopy.body}</p>
                <p className="font-semibold text-[#11382B] bg-[#FAF7F2] p-2 rounded border border-[#E6DFD2]">
                  {currentArticle.adCopy.offer}
                </p>
                <p className="font-semibold text-[#842029]">{currentArticle.adCopy.cta}</p>
              </div>
            </div>

            {/* Hotline Contact & Concierge Card */}
            <div className="rounded-xl bg-[#0E2E23] text-[#FAF7F2] p-4 sm:p-5 border border-[#C59643]/25">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#DFB96E] shrink-0">
                  <img
                    src="/assets/aistudio/1792658171075_1293093313519991016_1293093313519991016_0f9d66d4bfaa9005e2909eb62a753963_bebb2fef.webp"
                    alt="Anh Tuyến"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h5 className="font-display font-bold text-sm text-white">Anh Tuyến - Chủ Tiệm</h5>
                  <p className="text-xs text-[#DFB96E] font-medium">
                    Trực tiếp tư vấn &amp; khảo sát tận nhà
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#FAF7F2]/80 leading-relaxed mb-4">
                Bà con ở Ứng Hòa chỉ cần gọi điện hoặc nhắn tin, Tuyến sẽ mang đầy đủ mẫu vải, mẫu nhôm tới tận nhà đo đạc và tư vấn miễn phí.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${STORE_INFO.hotline}`}
                  className="py-2.5 px-3 bg-[#842029] hover:bg-[#6E1A22] text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span className="tabular-nums">0344 727 528</span>
                </a>
                {onOpenChat && (
                  <button
                    type="button"
                    onClick={onOpenChat}
                    className="py-2.5 px-3 bg-[#DFB96E] hover:bg-[#C59643] text-[#0E2E23] font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Chat Tư Vấn</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Lightbox Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A2018]/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setPreviewImage(null)}
          >
            <div
              className="max-w-4xl w-full bg-[#0E2E23] rounded-xl overflow-hidden shadow-2xl border border-[#C59643]/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[75vh] flex items-center justify-center bg-black">
                <img
                  src={previewImage.src}
                  alt={previewImage.caption}
                  className="max-h-[75vh] w-auto object-contain mx-auto"
                />
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0E2E23]/90 text-[#FAF7F2] border border-white/15 flex items-center justify-center hover:bg-[#11382B] transition-colors cursor-pointer"
                  aria-label="Đóng ảnh"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 sm:p-5 bg-[#0E2E23] text-[#FAF7F2] border-t border-white/10">
                <p className="text-xs sm:text-sm text-[#FAF7F2]/85 leading-relaxed">
                  {previewImage.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
