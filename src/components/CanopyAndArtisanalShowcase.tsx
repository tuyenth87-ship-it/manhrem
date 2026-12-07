import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AnnotatedProductPost,
  DEDUPLICATION_SUMMARY,
  LINKED_AISTUDIO_APP_URL,
  MARKET_PRICE_SUMMARY_TABLE,
  NewProductCategory,
  OFFICIAL_WEBSITE_URL,
  calculateCanopyOrderTotal,
  filterAnnotatedProducts,
  generateFullCatalogFacebookPost,
  getDeduplicatedProductPosts,
} from '../data/canopyAndArtisanalData';
import { CartItem } from '../types/store';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Filter,
  ImagePlus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Truck,
  Type,
  X,
} from 'lucide-react';

interface CanopyAndArtisanalShowcaseProps {
  onAddToCart: (item: CartItem) => void;
  onRequestMeasurement: (curtainType: string, note: string) => void;
  onShowToast?: (msg: string) => void;
  externalCategory?: NewProductCategory;
  onCategoryChange?: (cat: NewProductCategory) => void;
  onOpenWarehouse?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

type FontScaleMode = 'normal' | 'large' | 'xlarge';

const INITIAL_VISIBLE_COUNT = 9;
const PAGE_INCREMENT = 9;

// Non-retail institutional, showroom, factory & custom event showcases -> polite consultation CTA
const CONSULTATION_ONLY_CODES = new Set([
  'TET-2027-01',
  'TET-2027-02',
  'NM-NT-01',
  'SR-NT-03',
  'SR-TH-01',
  'SR-TH-02',
  'SK-NT-01',
  'QT-NT-01',
  'KS-VH-01',
]);

const BAKED_BRAND_CODES = new Set([
  'CT-REM-2027-01',
  'CT-REM-2027-02',
  'CT-REM-2027-03',
  'CT-REM-2027-04',
  'CT-REM-2027-05',
  'CT-BAT-2027-01',
  'DG-NT-2027-01',
  'DG-NT-2027-02',
  'DKD-NT-01',
  'DSH-NT-01',
  'DEV-NT-01',
  'DVK-NT-01',
  'TET-2027-01',
  'TET-2027-02',
  'NM-NT-01',
  'TNT-XUONG-01',
  'SK-NT-01',
  'SR-NT-03',
  'DEL-NT-01',
  'DEL-NT-02',
  'GDT-NT-01',
  'MT-TC-05',
  'MT-TC-06',
  'MT-TC-01',
  'MT-TC-02',
  'MT-TC-03',
  'MT-TC-04',
  'MT-NT-01',
  'MT-NT-02',
  'DLX-VK-01',
  'CGL-EU-01',
  'CGL-DW-01',
  'CGL-LT-28',
  'CGL-SK-01',
  'CGL-CC-01',
  'CGL-DR-01',
  'MT-TH-01',
  'KXD-TH-01',
  'DKC-TH-01',
  'DLV-TH-01',
  'DGD-TH-01',
  'DVC-TH-01',
  'DCR-TH-01',
  'SR-TH-02',
  'CM-TH-01',
  'DLX-EH-01',
  'DCS-EH-01',
  'BC-TH-01',
  'XSX-TH-01',
  'RTO-TH-01',
  'RC-TH-01',
  'QT-NT-01',
  'SR-TH-01',
]);

const DEDUPLICATED_POSTS = getDeduplicatedProductPosts();

const CATEGORY_TABS: { id: NewProductCategory; label: string; count: number }[] = [
  {
    id: 'all',
    label: 'Tất Cả Bộ Sưu Tập',
    count: DEDUPLICATED_POSTS.length,
  },
  {
    id: 'man-khung-1tr',
    label: 'Đệm · Chăn Ga · Màn Khung',
    count: DEDUPLICATED_POSTS.filter((p) => p.category === 'man-khung-1tr').length,
  },
  {
    id: 'cong-trinh-video',
    label: 'Rèm · Bạt · Showroom',
    count: DEDUPLICATED_POSTS.filter((p) => p.category === 'cong-trinh-video').length,
  },
  {
    id: 'tuong-ngoc-tuyen',
    label: 'Tương Ngọc Tuyến',
    count: DEDUPLICATED_POSTS.filter((p) => p.category === 'tuong-ngoc-tuyen').length,
  },
];

export const CanopyAndArtisanalShowcase: React.FC<CanopyAndArtisanalShowcaseProps> = ({
  onAddToCart,
  onRequestMeasurement,
  onShowToast,
  externalCategory,
  onCategoryChange,
  onOpenWarehouse,
  onNavigateSection,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<NewProductCategory>(
    externalCategory || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [fontScale, setFontScale] = useState<FontScaleMode>('normal');

  // Collapsible 36-item Price Ledger Accordion (clean default viewport)
  const [showPriceLedger, setShowPriceLedger] = useState<boolean>(false);
  const [showAllPrices, setShowAllPrices] = useState<boolean>(false);

  // Opt-in Shop Owner Publishing Mode (hidden by default for refined customer experience)
  const [isOwnerMode, setIsOwnerMode] = useState<boolean>(false);
  const [showMasterPostBox, setShowMasterPostBox] = useState<boolean>(false);
  const [showDedupReport, setShowDedupReport] = useState<boolean>(false);
  const [showModalFbCopy, setShowModalFbCopy] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeArticleModal, setActiveArticleModal] = useState<AnnotatedProductPost | null>(null);
  const [activeGalleryImg, setActiveGalleryImg] = useState<string | null>(null);
  const [cardPreviewImages, setCardPreviewImages] = useState<Record<string, string>>({});

  // Custom Photo Stamper state ("Chèn Chữ Tuyến Hoa Lên Ảnh")
  const [showPhotoStamper, setShowPhotoStamper] = useState<boolean>(false);
  const [customStampImgUrl, setCustomStampImgUrl] = useState<string>(
    '/assets/aistudio/IMG_5416_everhome_pillow_top_giuong_trang.webp'
  );
  const [customBrandTitle, setCustomBrandTitle] = useState<string>(
    'CỬA HÀNG CHĂN GA GỐI ĐỆM NGỌC TUYẾN – TUYẾN HOA'
  );
  const [customProductLine, setCustomProductLine] = useState<string>(
    'Đệm Lò Xo Gold 3 Viền & Pillow Top Everhome Chính Hãng'
  );
  const [customPriceBadge, setCustomPriceBadge] = useState<string>(
    'Chiết Khấu 25%–30% · Bảo Hành 10 Năm · ĐT/Zalo: 0344.727.528'
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Calculator state for Màn Khung 1.000.000đ/bộ (1,8m × 2,0m) & Combo
  const [selectedCanopyCode, setSelectedCanopyCode] = useState<string>('MK-TH-01');
  const [canopySets, setCanopySets] = useState<number>(1);
  const [curtainMeters, setCurtainMeters] = useState<number>(0);
  const [tuong500Count, setTuong500Count] = useState<number>(0);
  const [tuongGiftCount, setTuongGiftCount] = useState<number>(0);

  // Sync with external Mega-Menu / Hero category selection
  useEffect(() => {
    if (externalCategory && externalCategory !== selectedCategory) {
      setSelectedCategory(externalCategory);
    }
  }, [externalCategory]);

  // Reset pagination whenever category or search changes
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [selectedCategory, searchQuery]);

  const handleSelectCategory = (cat: NewProductCategory) => {
    setSelectedCategory(cat);
    onCategoryChange?.(cat);
  };

  const filteredPosts = useMemo(
    () => filterAnnotatedProducts(selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const visiblePosts = useMemo(
    () => filteredPosts.slice(0, visibleCount),
    [filteredPosts, visibleCount]
  );

  const remainingCount = Math.max(0, filteredPosts.length - visiblePosts.length);

  const visiblePriceRows = useMemo(
    () => (showAllPrices ? MARKET_PRICE_SUMMARY_TABLE : MARKET_PRICE_SUMMARY_TABLE.slice(0, 8)),
    [showAllPrices]
  );

  const masterFacebookPost = useMemo(
    () => generateFullCatalogFacebookPost(selectedCategory),
    [selectedCategory]
  );

  const pricingResult = useMemo(
    () =>
      calculateCanopyOrderTotal({
        modelCode: selectedCanopyCode,
        setsCount: canopySets,
        includeWindowCurtainMeters: curtainMeters,
        tuongBottle500mlCount: tuong500Count,
        tuongGiftJarCount: tuongGiftCount,
      }),
    [selectedCanopyCode, canopySets, curtainMeters, tuong500Count, tuongGiftCount]
  );

  const canopyModels = useMemo(
    () =>
      DEDUPLICATED_POSTS.filter(
        (p) => p.category === 'man-khung-1tr' && p.code.startsWith('MK-')
      ),
    []
  );

  const bodyTextClass =
    fontScale === 'xlarge'
      ? 'text-base sm:text-lg'
      : fontScale === 'large'
      ? 'text-[15px] sm:text-base'
      : 'text-[13.5px] sm:text-[15px]';

  const cardTitleClass =
    fontScale === 'xlarge'
      ? 'text-xl sm:text-2xl'
      : fontScale === 'large'
      ? 'text-lg sm:text-xl'
      : 'text-[17px] sm:text-[18.5px]';

  const handleCopyPost = (post: AnnotatedProductPost) => {
    const fullCopyText = post.facebookPostCopy.includes(OFFICIAL_WEBSITE_URL)
      ? post.facebookPostCopy
      : `${post.facebookPostCopy}\n🌐 Xem bảng giá & ${DEDUPLICATED_POSTS.length} mẫu thực tế tại Website: ${OFFICIAL_WEBSITE_URL}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullCopyText).catch(() => {});
    }
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2500);
    if (onShowToast) {
      onShowToast(`Đã sao chép bài đăng "${post.shortTitle}" (kèm liên kết Website).`);
    }
  };

  const handleCopyWebsiteUrl = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(OFFICIAL_WEBSITE_URL).catch(() => {});
    }
    setCopiedId('website-url');
    setTimeout(() => setCopiedId(null), 2500);
    if (onShowToast) {
      onShowToast(`Đã sao chép địa chỉ Website: ${OFFICIAL_WEBSITE_URL}`);
    }
  };

  const handleCopyMasterPost = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(masterFacebookPost).catch(() => {});
    }
    setCopiedId('master-post');
    setTimeout(() => setCopiedId(null), 2500);
    if (onShowToast) {
      onShowToast('Đã sao chép Bài Đăng Tổng Hợp & Bảng Giá.');
    }
  };

  const renderAndDownloadStampedPng = (
    imgSrc: string,
    topBrandText: string,
    productTitleText: string,
    priceAndSpecText: string,
    fileName: string,
    alreadyBaked: boolean = false
  ) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 900;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(0, 0, 1200, 900);
      const scale = Math.max(1200 / img.width, 900 / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const drawX = (1200 - drawW) / 2;
      const drawY = (900 - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      if (!alreadyBaked) {
        ctx.fillStyle = 'rgba(250, 247, 242, 0.96)';
        ctx.fillRect(0, 0, 1200, 82);
        ctx.fillStyle = '#C59643';
        ctx.fillRect(0, 78, 1200, 4);

        ctx.fillStyle = '#11382B';
        ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(topBrandText, 28, 52);

        ctx.fillStyle = '#11382B';
        ctx.beginPath();
        ctx.roundRect(880, 16, 292, 50, 8);
        ctx.fill();
        ctx.fillStyle = '#DFB96E';
        ctx.font = '700 22px "Manrope", sans-serif';
        ctx.fillText('ĐT/Zalo: 0344.727.528', 902, 48);

        ctx.fillStyle = 'rgba(250, 247, 242, 0.96)';
        ctx.fillRect(0, 730, 1200, 170);
        ctx.fillStyle = '#C59643';
        ctx.fillRect(0, 730, 1200, 4);

        ctx.fillStyle = '#11382B';
        ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(productTitleText.slice(0, 56), 36, 782);

        ctx.fillStyle = '#842029';
        ctx.font = '700 25px "Manrope", sans-serif';
        ctx.fillText(priceAndSpecText.slice(0, 68), 36, 828);

        ctx.fillStyle = '#4B6359';
        ctx.font = '500 20px "Manrope", sans-serif';
        ctx.fillText(
          'Showroom Ngọc Tuyến – Tuyến Hoa · Chợ Cháy, Ứng Hòa, Hà Nội',
          36,
          868
        );
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (onShowToast) {
        onShowToast(`Đã tải ảnh có thương hiệu Tuyến Hoa (${fileName}).`);
      }
    };
    img.src = imgSrc;
  };

  const handleDownloadPostBrandedImage = (post: AnnotatedProductPost, overrideImgUrl?: string) => {
    const isBaked = BAKED_BRAND_CODES.has(post.code);
    const targetImg = overrideImgUrl || cardPreviewImages[post.id] || post.imageUrl;
    const imgCaption = post.imageCaptions?.[targetImg];
    renderAndDownloadStampedPng(
      targetImg,
      'SHOWROOM & XƯỞNG NGỌC TUYẾN – TUYẾN HOA',
      imgCaption ? `${post.shortTitle} – ${imgCaption.badge}` : `${post.shortTitle} (${post.code})`,
      `Giá Tuyến Hoa: ${post.priceDisplay} · ${post.standardDimensions}`,
      `Tuyen-Hoa-${post.code}.png`,
      isBaked
    );
  };

  const handleCustomPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomStampImgUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePrimaryPostAction = (post: AnnotatedProductPost) => {
    if (CONSULTATION_ONLY_CODES.has(post.code)) {
      onRequestMeasurement(
        post.shortTitle,
        `Mã tham chiếu ${post.code} – ${post.standardDimensions} (${post.priceDisplay})`
      );
      return;
    }
    onAddToCart({
      productId: post.id,
      productName: `${post.shortTitle} (${post.code})`,
      variantId: `${post.code}-standard`,
      variantName: post.standardDimensions,
      size: post.standardDimensions,
      price: post.numericPrice,
      quantity: 1,
      category: post.category === 'man-khung-1tr' ? 'chan-ga-goi' : 'rem-cua',
      customNote: `Mã sản phẩm: ${post.code} - ${post.priceDisplay}`,
    });
  };

  const handleAddComboToCart = () => {
    if (pricingResult.finalTotal <= 0) {
      if (onShowToast) {
        onShowToast('Quý khách vui lòng chọn ít nhất 1 sản phẩm để dự toán.');
      }
      return;
    }
    const chosenModel = canopyModels.find((m) => m.code === selectedCanopyCode);
    onAddToCart({
      productId: `combo-man-khung-${selectedCanopyCode.toLowerCase()}`,
      productName: `Đơn Đặt Màn Khung 1,8m×2,0m (${chosenModel?.shortTitle || selectedCanopyCode})`,
      variantId: `${selectedCanopyCode}-${canopySets}-${curtainMeters}-${tuong500Count}-${tuongGiftCount}`,
      variantName: pricingResult.summaryLine,
      size: 'Chuẩn Rộng 1,8m × Dài 2,0m',
      price: pricingResult.finalTotal,
      quantity: 1,
      category: 'chan-ga-goi',
      customNote: pricingResult.summaryLine,
    });
  };

  return (
    <section
      aria-label="Bộ Sưu Tập & Bảng Giá Niêm Yết Ngọc Tuyến – Tuyến Hoa"
      className="space-y-9 sm:space-y-12"
    >
      {/* 1. CLEAN ARCHITECTURAL SECTION HEADER */}
      <div className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 border-b border-[#DCD3C2]">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#842029]">
              <span className="w-6 h-[1.5px] bg-[#C59643] shrink-0" aria-hidden="true" />
              <span>Bộ Sưu Tập Tuyển Chọn · {DEDUPLICATED_POSTS.length} Mẫu Thực Tế</span>
            </div>
            <h2 className="text-2xl sm:text-[32px] font-display font-bold text-[#11382B] tracking-[-0.018em]">
              Nghệ Thuật Phòng Ngủ &amp; Không Gian Sống
            </h2>
            <p className="text-[13.5px] sm:text-[15px] text-stone-600 leading-relaxed">
              Khám phá các dòng đệm chính hãng, chăn ga lụa Tencel, phông rèm may đo trực tiếp từ
              nhà máy và đặc sản tương cổ truyền Ngọc Tuyến.
            </p>
          </div>

          {/* Discreet Architectural Utility Controls (Clean Wrap on Mobile) */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowPriceLedger((prev) => !prev)}
              aria-expanded={showPriceLedger}
              className={`px-3.5 py-2 min-h-[38px] rounded-md text-xs font-medium flex items-center gap-1.5 transition-all duration-300 cursor-pointer border whitespace-nowrap shrink-0 ${
                showPriceLedger
                  ? 'bg-[#11382B] text-[#FAF7F2] border-[#11382B]'
                  : 'bg-white hover:bg-[#FAF7F2] hover:border-[#C59643] text-[#11382B] border-[#DDD5C7]'
              }`}
            >
              <Tag
                className={`w-3.5 h-3.5 ${showPriceLedger ? 'text-[#DFB96E]' : 'text-[#842029]'}`}
              />
              <span>Bảng Giá {MARKET_PRICE_SUMMARY_TABLE.length} Hạng Mục</span>
              {showPriceLedger ? (
                <ChevronUp className="w-3.5 h-3.5 opacity-80" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              )}
            </button>

            {onOpenWarehouse && (
              <button
                type="button"
                onClick={onOpenWarehouse}
                className="px-3.5 py-2 min-h-[38px] rounded-md text-xs font-medium bg-white hover:bg-[#FAF7F2] hover:border-[#C59643] text-[#11382B] border border-[#DDD5C7] flex items-center gap-1.5 transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Kho Đệm &amp; Hãng</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#842029]" />
              </button>
            )}

            <a
              href={LINKED_AISTUDIO_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="showcase-linked-app-link"
              className="px-3.5 py-2 min-h-[38px] rounded-md text-xs font-medium bg-white hover:bg-[#FAF7F2] hover:border-[#C59643] text-[#11382B] border border-[#DDD5C7] flex items-center gap-1.5 transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
              title="Mở Ứng Dụng Nội Thất Thông Minh Tuyến Hoa"
            >
              <span>Ứng Dụng Tuyến Hoa</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#842029]" />
            </a>

            {/* Polite Font Size Toggle for Older Customers */}
            <div
              className="flex items-center bg-white p-0.5 rounded-md border border-[#DDD5C7] min-h-[38px] shrink-0"
              role="group"
              aria-label="Điều chỉnh cỡ chữ"
            >
              <Type className="w-3.5 h-3.5 text-[#842029] mx-2 shrink-0" />
              {(
                [
                  { id: 'normal', label: 'Vừa' },
                  { id: 'large', label: 'To' },
                  { id: 'xlarge', label: 'Rất To' },
                ] as { id: FontScaleMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontScale(opt.id)}
                  className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    fontScale === opt.id
                      ? 'bg-[#11382B] text-[#FAF7F2]'
                      : 'text-stone-500 hover:text-[#11382B]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Discreet Opt-In Shop Owner Publishing Studio Toggle */}
            <button
              type="button"
              onClick={() => setIsOwnerMode((prev) => !prev)}
              data-testid="toggle-owner-mode-btn"
              className={`px-3 py-2 min-h-[38px] rounded-md text-xs font-medium flex items-center gap-1.5 transition-all duration-300 cursor-pointer border whitespace-nowrap shrink-0 ${
                isOwnerMode
                  ? 'bg-[#11382B] text-[#FAF7F2] border-[#11382B]'
                  : 'bg-white hover:bg-[#FAF7F2] hover:border-[#C59643] text-[#4A5E56] border-[#DDD5C7]'
              }`}
              title="Mở công cụ đăng bài Facebook/Zalo, chèn chữ thương hiệu và quản lý bộ ảnh dành riêng cho Chủ Shop"
            >
              <SlidersHorizontal
                className={`w-3.5 h-3.5 ${isOwnerMode ? 'text-[#DFB96E]' : 'text-[#842029]'}`}
              />
              <span>{isOwnerMode ? 'Tắt Đăng Bài' : 'Chế Độ Đăng Bài'}</span>
            </button>
          </div>
        </div>

        {/* EXPANDABLE 36-ITEM MARKET PRICE LEDGER ACCORDION */}
        <AnimatePresence>
          {showPriceLedger && (
            <motion.div
              key="price-ledger-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="bg-white rounded-lg border border-[#E3DDD2] p-5 sm:p-6 space-y-5 shadow-[0_14px_34px_-22px_rgba(17,56,43,0.12)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DC] pb-3.5">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#842029]">
                      Bảng Giá Niêm Yết Trực Tiếp Tại Xưởng &amp; Showroom
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Minh bạch giá bán tại Ngọc Tuyến – Tuyến Hoa so với giá niêm yết thị trường.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPriceLedger(false)}
                    className="text-xs text-stone-500 hover:text-[#11382B] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Đóng bảng giá</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {visiblePriceRows.map((row) => (
                    <div
                      key={row.id}
                      className="bg-[#FAF7F2] px-4 py-3.5 rounded-md border border-[#E6DFD2] hover:border-[#C59643] hover:bg-white transition-all duration-300 flex flex-col justify-between gap-2"
                    >
                      <div className="font-medium text-[#11382B] text-xs sm:text-[13px] leading-snug line-clamp-1">
                        {row.productGroup.replace(/^\d+\.\s*/, '')}
                      </div>
                      <div className="flex items-baseline justify-between gap-2 pt-1 whitespace-nowrap">
                        <span className="text-xs sm:text-sm font-mono font-semibold text-[#842029] tabular-nums">
                          {row.storePrice}
                        </span>
                        <span className="text-[11px] text-stone-400 line-through font-mono tabular-nums">
                          {row.marketPrice}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAllPrices((prev) => !prev)}
                    className="btn-luxury-outline px-5 py-2 rounded-md text-xs font-medium flex items-center gap-2 cursor-pointer"
                  >
                    <span>
                      {showAllPrices
                        ? 'Thu gọn bảng giá'
                        : `Xem đầy đủ ${MARKET_PRICE_SUMMARY_TABLE.length} hạng mục niêm yết`}
                    </span>
                    {showAllPrices ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* OPT-IN SHOP OWNER PUBLISHING STUDIO (Hidden by default for shoppers) */}
        <AnimatePresence>
          {isOwnerMode && (
            <motion.div
              key="owner-studio-bar"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              data-testid="owner-publishing-studio"
              className="overflow-hidden rounded-lg border border-[#DFD6C3] bg-white shadow-xs"
            >
              <div className="px-5 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE6D6] bg-[#FBF9F5]">
                <div className="text-xs font-semibold text-[#8B672E] uppercase tracking-[0.14em]">
                  Công Cụ Chủ Shop · Đăng Bài &amp; Đóng Dấu Ảnh
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPhotoStamper((prev) => !prev)}
                    data-testid="toggle-photo-stamper-btn"
                    className="px-3 py-1.5 rounded-md bg-white hover:bg-[#FAF6EE] hover:border-[#B69152] text-[#13110F] border border-[#DFD6C3] font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5 text-[#8B672E]" />
                    <span>{showPhotoStamper ? 'Đóng Chèn Chữ' : 'Chèn Chữ Lên Ảnh'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMasterPost}
                    data-testid="copy-master-post-btn"
                    className="btn-luxury-primary px-3 py-1.5 rounded-md font-medium text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'master-post' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Đã Copy</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D9BA7C]" />
                        <span>Copy Bảng Giá</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyWebsiteUrl}
                    data-testid="copy-website-url-btn"
                    className="px-3 py-1.5 rounded-md bg-white hover:bg-[#FAF6EE] text-[#8B672E] border border-[#DFD6C3] font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    title={OFFICIAL_WEBSITE_URL}
                  >
                    {copiedId === 'website-url' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Đã Copy Link Web</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8B672E]" />
                        <span>tuyenhoa-weld.vercel.app</span>
                      </>
                    )}
                  </button>

                  <a
                    href={LINKED_AISTUDIO_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="owner-linked-app-link"
                    className="px-3 py-1.5 rounded-md bg-white hover:bg-[#FAF6EE] text-[#11382B] border border-[#DFD6C3] font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    title={LINKED_AISTUDIO_APP_URL}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#842029]" />
                    <span>Ứng Dụng AI Studio Tuyến Hoa</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowMasterPostBox((prev) => !prev)}
                    className="px-3 py-1.5 rounded-md bg-white hover:bg-[#FAF6EE] text-[#13110F] font-medium text-xs cursor-pointer border border-[#DFD6C3]"
                  >
                    {showMasterPostBox ? 'Ẩn bài tổng hợp' : 'Xem bài tổng hợp'}
                  </button>
                </div>
              </div>

              {/* Deduplication Audit Banner (Visible only in Owner Mode) */}
              <div
                data-testid="deduplication-report-banner"
                className="px-5 py-2.5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600"
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 text-[#8B672E] shrink-0" />
                  <span>
                    Đã lọc{' '}
                    <strong className="text-[#13110F]">
                      {DEDUPLICATION_SUMMARY.totalRemovedDuplicates} ảnh trùng
                    </strong>{' '}
                    · Hiển thị{' '}
                    <strong className="text-[#8B672E]">{DEDUPLICATED_POSTS.length} bộ sưu tập</strong>{' '}
                    ({DEDUPLICATION_SUMMARY.totalUniquePublished} ảnh &amp; video chuẩn)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDedupReport((prev) => !prev)}
                  data-testid="toggle-dedup-details-btn"
                  className="px-3 py-1 rounded-md bg-[#FBF9F5] hover:bg-[#F2EDE4] text-[#13110F] font-medium text-xs whitespace-nowrap cursor-pointer self-start sm:self-auto border border-[#DFD6C3] transition-colors"
                >
                  {showDedupReport ? 'Thu gọn' : 'Chi tiết lọc trùng'}
                </button>
              </div>

              {/* Deduplication Details Panel */}
              <AnimatePresence>
                {showDedupReport && (
                  <motion.div
                    key="dedup-panel"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    data-testid="deduplication-details-panel"
                    className="p-5 sm:p-6 bg-[#FBF9F5] border-t border-[#EAE0CE] grid grid-cols-1 md:grid-cols-2 gap-3.5 overflow-hidden"
                  >
                    {DEDUPLICATED_POSTS.length > 0 &&
                      DEDUPLICATION_SUMMARY.groups.map((grp) => (
                        <div
                          key={grp.id}
                          className="bg-white p-4 rounded-md border border-[#E6DFD2] flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[#13110F] text-sm">
                              {grp.groupTitle}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#FBF9F5] text-[#8B672E] border border-[#E6DFD2] font-mono font-medium text-xs shrink-0">
                              {grp.removedCount > 0
                                ? `Đã cắt ${grp.removedCount} bản trùng`
                                : 'Đã gộp góc chụp'}
                            </span>
                          </div>
                          <p className="text-xs text-stone-600">{grp.reason}</p>
                          {grp.removedExamples && grp.removedExamples.length > 0 && (
                            <ul className="text-xs text-stone-500 space-y-1 pl-4 list-disc">
                              {grp.removedExamples.map((ex, i) => (
                                <li key={i}>{ex}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive Custom Photo Brand Stamper */}
              <AnimatePresence>
                {showPhotoStamper && (
                  <motion.div
                    key="photo-stamper"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    data-testid="custom-photo-stamper-panel"
                    className="p-5 sm:p-7 bg-[#FBF9F5] border-t border-[#EAE0CE] space-y-5 overflow-hidden"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-editorial font-semibold text-[#13110F] flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#8B672E]" />
                          <span>Đóng Dấu Thương Hiệu &quot;Tuyến Hoa&quot; Lên Ảnh</span>
                        </h3>
                        <p className="text-sm text-stone-600">
                          Tải ảnh lên, chỉnh dòng chú thích và tải về file .PNG nền sáng rõ nét.
                        </p>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleCustomPhotoUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-luxury-outline px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 cursor-pointer self-start"
                      >
                        <ImagePlus className="w-4 h-4" />
                        <span>Chọn Ảnh Từ Máy</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-6 space-y-3.5">
                        <div>
                          <label className="block text-xs font-medium text-stone-600 mb-1">
                            1. Tiêu đề thương hiệu:
                          </label>
                          <input
                            type="text"
                            value={customBrandTitle}
                            onChange={(e) => setCustomBrandTitle(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-md bg-white border border-[#DFD6C3] text-sm font-medium text-[#13110F] focus:border-[#B69152] focus:outline-hidden"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-stone-600 mb-1">
                            2. Tên sản phẩm:
                          </label>
                          <input
                            type="text"
                            value={customProductLine}
                            onChange={(e) => setCustomProductLine(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-md bg-white border border-[#DFD6C3] text-sm font-medium text-[#13110F] focus:border-[#B69152] focus:outline-hidden"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-stone-600 mb-1">
                            3. Giá niêm yết &amp; SĐT:
                          </label>
                          <input
                            type="text"
                            value={customPriceBadge}
                            onChange={(e) => setCustomPriceBadge(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-md bg-white border border-[#DFD6C3] text-sm font-medium text-[#13110F] focus:border-[#B69152] focus:outline-hidden"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            renderAndDownloadStampedPng(
                              customStampImgUrl,
                              customBrandTitle,
                              customProductLine,
                              customPriceBadge,
                              'Anh-San-Pham-Tuyen-Hoa.png',
                              false
                            )
                          }
                          className="btn-luxury-primary w-full py-2.5 px-4 rounded-md font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Download className="w-4 h-4 text-[#D9BA7C]" />
                          <span>Tải Ảnh Đã Chèn Chữ &quot;Tuyến Hoa&quot; (.PNG)</span>
                        </button>
                      </div>

                      <div className="lg:col-span-6">
                        <div className="relative aspect-4/3 rounded-lg overflow-hidden border border-[#DFD6C3] bg-[#FBF9F5] shadow-sm">
                          <img
                            src={customStampImgUrl}
                            alt="Xem trước ảnh đóng dấu Tuyến Hoa"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-0 inset-x-0 bg-white/95 border-b border-[#DFD6C3] px-3.5 py-2 flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#13110F] truncate">
                              {customBrandTitle}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#FBF9F5] text-[#8B672E] border border-[#E6DFD2] text-xs font-mono font-semibold shrink-0">
                              0344.727.528
                            </span>
                          </div>
                          <div className="absolute bottom-0 inset-x-0 bg-white/95 border-t border-[#DFD6C3] p-3.5 text-[#13110F]">
                            <div className="space-y-0.5">
                              <div className="text-sm font-semibold text-[#13110F] leading-snug">
                                {customProductLine}
                              </div>
                              <div className="text-xs font-medium text-[#8B672E]">
                                {customPriceBadge}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Collapsible Master Post Box */}
              <AnimatePresence>
                {showMasterPostBox && (
                  <motion.div
                    key="master-post-box"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-5 sm:p-7 border-t border-[#EAE0CE] bg-[#FBF9F5] overflow-hidden"
                  >
                    <pre
                      data-testid="master-facebook-post-content"
                      className={`whitespace-pre-wrap font-sans text-[#13110F] bg-white p-5 rounded-md border border-[#E2D4B8] ${bodyTextClass}`}
                    >
                      {masterFacebookPost}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 0.9 CHUYÊN ĐỀ 77 ẢNH CÔNG TRÌNH THỰC TẾ ĐÓNG DẤU "NGỌC TUYẾN – TUYẾN HOA · ĐT/ZALO: 0344.727.528" & CHÚ THÍCH TRỰC TIẾP TRÊN TỪNG BỨC HÌNH */}
        <div
          data-testid="actual-curtain-projects-2027-showcase"
          className="bg-white rounded-xl border border-[#DFD6C7] shadow-[0_14px_34px_-16px_rgba(17,56,43,0.12)] overflow-hidden"
        >
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#0E2E23] via-[#154132] to-[#0E2E23] text-[#FAF7F2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C59643]/35">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFB96E]">
                Hồ Sơ 77 Ảnh Độc Bản Đã Điền Tên Ngọc Tuyến – Tuyến Hoa, SĐT 0344.727.528 &amp; Chú Thích Lên Từng Ảnh
              </div>
              <h3 className="text-lg sm:text-2xl font-display font-bold text-[#FAF7F2] tracking-[-0.01em]">
                Bộ Sưu Tập 77 Hình Ảnh Thực Tế Rèm Cầu Vồng Vân Gỗ, Rèm 2 Lớp Âm Trần, Bạt Tự Cuốn Trường Học &amp; Đệm Ghế Gỗ May Đo
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(() => {
                const leadProjectPost = DEDUPLICATED_POSTS.find((p) => p.code === 'CT-REM-2027-04');
                if (!leadProjectPost) return null;
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopyPost(leadProjectPost)}
                      data-testid="copy-actual-curtain-projects-btn"
                      className="btn-luxury-champagne px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {copiedId === leadProjectPost.id
                          ? 'Đã Copy Bài Viết Công Trình'
                          : 'Copy Bài Đăng Công Trình Rèm'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticleModal(leadProjectPost);
                        setActiveGalleryImg(leadProjectPost.imageUrl);
                        setShowModalFbCopy(false);
                      }}
                      className="btn-luxury-glass px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Xem Trọn Bộ 77 Ảnh Đóng Dấu 0344.727.528</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#DFB96E]" />
                    </button>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  postCode: 'CT-REM-2027-04',
                  imgUrl:
                    '/assets/aistudio/736981145_2518282531926751_8361434592126995760_n_f0b12d01.webp',
                  kicker: '1. Rèm Cầu Vồng Vân Gỗ & Tranh 3D · 08 Ảnh',
                  title: 'Rèm Cầu Vồng Hàn Quốc Vân Gỗ Quán Cafe, Tranh 3D Đôi Chim Công & Phòng Khách Gỗ Gụ',
                  price: '380.000đ – 550.000đ / m²',
                  note: '08 ảnh đóng dấu SĐT 0344.727.528: Hệ rèm cầu vồng vân gỗ nâu đỏ quán cafe, rèm cầu vồng in tranh 3D Chim Công Phú Quý & phòng khách bàn ghế gỗ gụ.',
                },
                {
                  postCode: 'CT-REM-2027-05',
                  imgUrl:
                    '/assets/aistudio/558117125_2281220608966279_8097357482068475047_n_ec282331.webp',
                  kicker: '2. Rèm 2 Lớp Cửa Vòm & Yếm Võng · 17 Ảnh',
                  title: 'Anh Tuyến Nghiệm Thu Rèm 2 Lớp Cửa Vòm, Sóng Âm Đèn Chùm 3 Vòng, Yếm Võng & Phòng Tin Học',
                  price: '480.000đ – 680.000đ / m ngang',
                  note: '17 ảnh đóng dấu 0344.727.528: Rèm 2 lớp cửa vòm & xanh cổ vịt góc chữ L, rèm sóng âm vàng đồng đèn chùm 3 vòng pha lê, rèm yếm võng 3 quả & phòng máy tính.',
                },
                {
                  postCode: 'CT-BAT-2027-01',
                  imgUrl:
                    '/assets/aistudio/481466686_2103065446781797_5244711693742357898_n_beb4ea61.webp',
                  kicker: '3. Bạt Tự Cuốn Trường Học & Biệt Thự · 08 Ảnh',
                  title: 'Đội Thợ Đứng Thang Lắp Bạt Tự Cuốn Trường Học 2 Tầng, Rèm Cuốn Mái Kính & Thảm Hội Trường',
                  price: '185.000đ – 260.000đ / m²',
                  note: '08 ảnh đóng dấu 0344.727.528: Thợ đứng thang lắp bạt tự cuốn ban công trường học 2 tầng, anh Tuyến lắp 3 khoang rèm cuốn hiên mái kính biệt thự & trải thảm đỏ.',
                },
                {
                  postCode: 'DG-NT-2027-02',
                  imgUrl:
                    '/assets/aistudio/489951440_2134887456932929_6576684746171621743_n_9e7fef11.webp',
                  kicker: '4. Đệm Ghế Gỗ Da Bò & Gấm Thêu · 06 Ảnh',
                  title: 'Xưởng May Đo Đệm Ghế Gỗ Da Bò Caramel, Gấm Đỏ Thêu Chữ Thọ, Cá Chép & Sofa Gỗ Góc L',
                  price: '1.950.000đ – 2.250.000đ / bộ',
                  note: '06 ảnh đóng dấu 0344.727.528: Bộ đệm ghế gỗ gấm đỏ thêu Chữ Thọ & vải bố thêu Cá Chép tại xưởng, bộ đệm da bò Caramel phối rèm cầu vồng & sofa gỗ sồi góc L.',
                },
                {
                  postCode: 'CT-REM-2027-01',
                  imgUrl:
                    '/assets/aistudio/936734911_2670401270048209_4812994824941129673_n_806d8567.webp',
                  kicker: '5. Rèm 2 Lớp Âm Trần Luxury · 14 Ảnh',
                  title: 'Anh Tuyến Trực Tiếp Thi Công Rèm 2 Lớp Âm Trần Trần Gương Đen & Góc Chữ L',
                  price: '600.000đ – 850.000đ / m ngang',
                  note: '14 góc chụp thực tế đã đóng dấu 0344.727.528: Phòng khách trần gương đen bóng, sofa da góc chữ L với tông màu Nâu Be Taupe, Ghi Than Đậm & Vàng Đồng.',
                },
                {
                  postCode: 'CT-REM-2027-02',
                  imgUrl:
                    '/assets/aistudio/832913661_2602457276842609_7727801877299632772_n_dba68766.webp',
                  kicker: '6. Đại Sảnh & Phòng Ngủ 2 Trong 1 · 11 Ảnh',
                  title: 'Rèm Đại Sảnh Biệt Thự Mặt Tiền Lớn, Phòng Ngủ Master 2 Trong 1 & Sáo Nhôm',
                  price: '320.000đ/m² – 850.000đ/m ngang',
                  note: '11 ảnh bàn giao đã đóng dấu 0344.727.528: Hệ rèm 2 lớp đại sảnh dưới đèn chùm pha lê, cấu hình Rèm Cầu Vồng + Rèm Vải Âm Trần phòng ngủ ốp gỗ.',
                },
                {
                  postCode: 'CT-REM-2027-03',
                  imgUrl:
                    '/assets/aistudio/935144996_2667010997053903_8455788800232964574_n_73ee3b16.webp',
                  kicker: '7. Rèm Ore Gia Đình & Trường Học · 09 Ảnh',
                  title: 'Rèm Vải Ore Xanh Cổ Vịt · Ghi Xám Phòng Khách & Dự Án Rèm Lớp Học Trường Học',
                  price: '500.000đ – 600.000đ / m ngang',
                  note: '09 ảnh thực tế đã đóng dấu 0344.727.528: Lắp đặt rèm Ore sóng tròn sâu cản nắng 100% cho phòng khách sàn gỗ và hệ rèm lớp học màu Xanh Dương · Vàng Kim.',
                },
                {
                  postCode: 'DG-NT-2027-01',
                  imgUrl:
                    '/assets/aistudio/916149584_2655933174828352_1494451808136905988_n_863cc740.webp',
                  kicker: '8. Đệm Ghế Gỗ Truyền Thống · 04 Ảnh',
                  title: 'Bộ Đệm Ghế Gỗ Gụ Đỏ Đô Thêu Chữ Thọ Vàng Kim & Đệm Sofa Gỗ Nâu Socola',
                  price: '1.850.000đ – 3.450.000đ / bộ',
                  note: '04 ảnh bàn giao đã đóng dấu 0344.727.528: Bộ đệm ghế gỗ truyền thống kèm 05 gối tựa thêu Chữ Thọ vàng kim và bộ đệm sofa gỗ tự nhiên dày 9cm Nâu Socola.',
                },
              ].map((item) => {
                const targetPost = DEDUPLICATED_POSTS.find((p) => p.code === item.postCode);
                return (
                  <div
                    key={item.postCode}
                    onClick={() => {
                      if (targetPost) {
                        setActiveArticleModal(targetPost);
                        setActiveGalleryImg(item.imgUrl);
                        setShowModalFbCopy(false);
                      }
                    }}
                    className="group rounded-lg border border-[#E6DFD2] bg-[#FAF8F4] hover:bg-white hover:border-[#C59643] transition-all overflow-hidden flex flex-col cursor-pointer shadow-xs"
                  >
                    <div className="aspect-4/3 bg-[#14100E] overflow-hidden relative flex items-center justify-center">
                      <img
                        src={item.imgUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6523]">
                          {item.kicker}
                        </div>
                        <h4 className="text-[15px] font-display font-semibold text-[#11382B] group-hover:text-[#842029] transition-colors leading-snug">
                          {item.title}
                        </h4>
                        <div className="text-[13px] font-mono tabular-nums font-bold text-[#842029] leading-snug">
                          Giá Xưởng: {item.price}
                        </div>
                        <p className="text-xs text-[#5E574D] leading-relaxed line-clamp-3">
                          {item.note}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#EAE3D5] flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#5E574D] whitespace-nowrap">
                          Mã: {item.postCode}
                        </span>
                        <span className="text-xs font-semibold text-[#8C6523] group-hover:underline whitespace-nowrap shrink-0">
                          Xem chú thích →
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1.0 CHUYÊN ĐỀ 4 THƯƠNG HIỆU ĐỆM CHÍNH HÃNG ĐÃ CHỈNH SỬA BẢNG GIÁ HD: SÔNG HỒNG · EVERON · KYMDAN · VIKOSAN */}
        <div
          data-testid="four-mattress-brands-showcase"
          className="bg-white rounded-xl border border-[#DFD6C7] shadow-[0_14px_34px_-16px_rgba(17,56,43,0.12)] overflow-hidden"
        >
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#0E2E23] via-[#154132] to-[#0E2E23] text-[#FAF7F2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C59643]/35">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFB96E]">
                Chuyên Đề Mới Nhất · Đã Xóa Watermark &amp; Chỉnh Sửa Bảng Giá HD WebP
              </div>
              <h3 className="text-lg sm:text-2xl font-display font-bold text-[#FAF7F2] tracking-[-0.01em]">
                Tổng Hợp 4 Thương Hiệu Đệm Chính Hãng: Sông Hồng · Everon · Kymdan · Vikosan
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(() => {
                const kymdanPost = DEDUPLICATED_POSTS.find((p) => p.code === 'DKD-NT-01');
                if (!kymdanPost) return null;
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopyPost(kymdanPost)}
                      data-testid="copy-four-mattress-btn"
                      className="btn-luxury-champagne px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {copiedId === kymdanPost.id
                          ? 'Đã Copy Bài Viết Đệm'
                          : 'Copy Bài Đăng Đệm Chính Hãng'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticleModal(kymdanPost);
                        setActiveGalleryImg(kymdanPost.imageUrl);
                        setShowModalFbCopy(false);
                      }}
                      className="btn-luxury-glass px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Xem Bảng Giá Chi Tiết</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#DFB96E]" />
                    </button>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  postCode: 'DSH-NT-01',
                  imgUrl:
                    '/assets/aistudio/DSH_NT_2027_01_bang_gia_dem_song_hong_back_essential_sieu_nay_hd.webp',
                  kicker: '1. Đệm Sông Hồng · Giảm 30%–40%',
                  title: 'Sông Hồng Back Essential Gen 4 & Bông Tinh Khiết Siêu Nảy Fiber',
                  price: '2.380.000đ – 7.950.000đ',
                  note: '100% bông tinh khiết kháng khuẩn Ion Bạc ép lượn sóng không hóa chất & Memory Foam chuẩn Mỹ. Đầy đủ Gấp 3 (9cm), Siêu Nảy Gấp 2 (15–20cm) và Back Essential (22–27cm).',
                },
                {
                  postCode: 'DEV-NT-01',
                  imgUrl:
                    '/assets/aistudio/DEV_NT_2027_01_bang_gia_dem_everon_artemis_ceramic_hd.webp',
                  kicker: '2. Đệm Everon Hàn Quốc · Giảm 25%–30%',
                  title: 'Đệm Bông Ép Everon Artemis (Advansa Đức) & Everon Ceramic',
                  price: '2.890.000đ – 7.150.000đ',
                  note: 'Chuẩn phẳng cột sống Hàn Quốc không võng lưng suốt 10–15 năm. Chần lớp bông Advansa 4 lỗ thoáng khí nhập khẩu CHLB Đức & sợi Ceramic phát tia hồng ngoại lưu thông máu.',
                },
                {
                  postCode: 'DKD-NT-01',
                  imgUrl:
                    '/assets/aistudio/DKD_NT_2027_01_bang_gia_nem_cao_su_kymdan_deluxe_hd.webp',
                  kicker: '3. Nệm Cao Su Kymdan · BH 15 Năm',
                  title: 'Nệm Cao Su 100% Thiên Nhiên Kymdan Deluxe & Kymdan Massage',
                  price: '11.260.000đ – 26.850.000đ',
                  note: 'Cấu trúc chân lỗ vuông tổ ong độc quyền kết hợp hàng nghìn lỗ thông hơi tròn & núm gai massage bấm huyệt chuẩn y khoa. Tặng bộ ga gối Lụa Tencel + 02 gối cao su 1,45Tr.',
                },
                {
                  postCode: 'DVK-NT-01',
                  imgUrl:
                    '/assets/aistudio/DVK_NT_2027_01_bang_gia_dem_vikosan_bong_ep_nano_lo_xo_hd.webp',
                  kicker: '4. Đệm Vikosan · Giảm 30%–35%',
                  title: "Đệm Bông Ép Nano Gấp 3, M2 Ecolife & Lò Xo Túi VIP D'luxe",
                  price: '1.650.000đ – 8.990.000đ',
                  note: "Đủ 2 phân khúc bán chạy nhất tại Chợ Cháy: Bông ép kháng khuẩn Nano Ag+ gấp 3 bền rẻ (1,65Tr–1,85Tr) và Đệm lò xo túi độc lập 3 Sao · 5 Sao · VIP D'luxe 30cm (3,48Tr–8,99Tr).",
                },
              ].map((item) => {
                const targetPost = DEDUPLICATED_POSTS.find((p) => p.code === item.postCode);
                return (
                  <div
                    key={item.postCode}
                    onClick={() => {
                      if (targetPost) {
                        setActiveArticleModal(targetPost);
                        setActiveGalleryImg(item.imgUrl);
                        setShowModalFbCopy(false);
                      }
                    }}
                    className="group bg-[#FAF7F2] hover:bg-white rounded-lg border border-[#E5DEC9] hover:border-[#C59643] overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="aspect-4/3 bg-[#EFE9DE] overflow-hidden border-b border-[#EAE2D3]">
                        <img
                          src={item.imgUrl}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="text-xs font-semibold text-[#8F6824]">{item.kicker}</div>
                        <h4 className="text-[15px] font-display font-semibold text-[#11382B] group-hover:text-[#842029] transition-colors leading-snug">
                          {item.title}
                        </h4>
                        <div className="text-[13.5px] font-mono font-bold text-[#842029] tabular-nums">
                          Giá Tuyến Hoa: {item.price}
                        </div>
                        <p className="text-[13px] text-[#34473F] leading-relaxed">{item.note}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-3.5 pt-1 flex items-center justify-between text-xs font-semibold text-[#842029]">
                      <span>Xem bảng giá HD &amp; bài viết</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1A. CHUYÊN ĐỀ RÈM CỬA NGỌC TUYẾN 2026–2027: XU HƯỚNG QUỐC TẾ & BỘ 07 ẢNH RÈM KIẾN TRÚC */}
        <div
          data-testid="ngoc-tuyen-curtain-article-showcase"
          className="bg-white rounded-xl border border-[#DFD6C7] shadow-[0_14px_34px_-16px_rgba(17,56,43,0.12)] overflow-hidden"
        >
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#0E2E23] via-[#154132] to-[#0E2E23] text-[#FAF7F2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C59643]/35">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFB96E]">
                Chuyên Đề Mới Đăng · Nhà Máy Sản Xuất &amp; Showroom Rèm Ngọc Tuyến
              </div>
              <h3 className="text-lg sm:text-2xl font-display font-bold text-[#FAF7F2] tracking-[-0.01em]">
                Xu Hướng Rèm Cửa Ngọc Tuyến 2026–2027 &amp; Bộ Sưu Tập Ảnh Rèm Kiến Trúc Cao Cấp
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(() => {
                const remPost1 = DEDUPLICATED_POSTS.find((p) => p.code === 'REM-NT-01');
                if (!remPost1) return null;
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopyPost(remPost1)}
                      data-testid="copy-rem-ngoc-tuyen-btn"
                      className="btn-luxury-champagne px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {copiedId === remPost1.id
                          ? 'Đã Copy Bài Viết Rèm'
                          : 'Copy Bài Đăng Rèm Ngọc Tuyến'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticleModal(remPost1);
                        setActiveGalleryImg(remPost1.imageUrl);
                        setShowModalFbCopy(false);
                      }}
                      className="btn-luxury-glass px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Đọc Trọn Bộ Chuyên Đề</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#DFB96E]" />
                    </button>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            {/* Editorial Article Summary & 4 Architectural Curtain Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 p-5 sm:p-6 rounded-xl bg-[#FAF7F2] border border-[#E2D9C8] space-y-3.5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DEC9] pb-2.5">
                    <span className="text-[13px] sm:text-sm font-display font-bold text-[#842029]">
                      Bài Viết Chuyên Sâu · Nghệ Thuật Điều Tiết Ánh Sáng &amp; Không Gian Sống
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#8F6824]">
                      Mã: REM-NT-01 &amp; REM-NT-02
                    </span>
                  </div>
                  <p className="text-[14px] sm:text-[15px] text-[#11382B] leading-[1.75]">
                    Bước sang giai đoạn <strong>2026–2027</strong>, xu hướng rèm cửa thế giới và Việt Nam hội tụ vào 3 chuẩn mực: <strong>Quiet Luxury</strong> (Sang trọng thầm lặng với gam màu trung tính ấm), <strong>Kỹ thuật may Sóng Âm (Wave Curtain)</strong> đổ múi suôn thẳng từ hộc thạch cao âm trần kịch sàn, và <strong>Tự động hóa Smart Home</strong>.
                  </p>
                  <p className="text-[14px] sm:text-[15px] text-[#243830] leading-[1.75]">
                    Tại <strong>Nhà Máy Sản Xuất &amp; Showroom Rèm Ngọc Tuyến – Tuyến Hoa</strong> (Chợ Cháy, Ứng Hòa, Hà Nội), mỗi bộ rèm đều được cắt may trên dây chuyền công nghiệp với tỷ lệ độ nhún vàng <strong>2,5 mét vải / 1 mét ngang cửa</strong>, sử dụng vải gấm Linen dệt 3 lớp lõi sợi đen cản nắng 100%, ngăn 99% tia UV và tiết kiệm tới 40% điện năng điều hòa.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-[#E6DEC9]">
                  {[
                    { label: 'Rèm Vải 1 Lớp Cản Nắng', price: '600.000đ / m ngang' },
                    { label: 'Rèm Vải 2 Lớp Âm Trần', price: '850.000đ / m ngang' },
                    { label: 'Rèm Cầu Vồng Hàn Quốc', price: '480.000đ / m²' },
                    { label: 'Rèm Sáo Gỗ Bản 50mm', price: '680.000đ / m²' },
                  ].map((tier) => (
                    <div
                      key={tier.label}
                      className="p-2.5 rounded-lg bg-white border border-[#E5DEC9]"
                    >
                      <div className="text-[11.5px] font-medium text-[#34473F]">{tier.label}</div>
                      <div className="text-[13.5px] font-bold text-[#842029] font-mono tabular-nums mt-0.5">
                        {tier.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 p-5 sm:p-6 rounded-xl bg-[#FAF7F2] border border-[#E2D9C8] space-y-3">
                <div className="text-[13px] sm:text-sm font-display font-bold text-[#11382B] border-b border-[#E6DEC9] pb-2.5">
                  4 Xu Hướng Rèm Cửa Chủ Đạo Tại Rèm Ngọc Tuyến
                </div>
                <ul className="space-y-2.5 text-[13.5px] sm:text-[14px] text-[#243830] leading-[1.65]">
                  <li>
                    <strong className="text-[#11382B]">1. Rèm vải 2 lớp âm trần sóng âm:</strong> Giấu kín thanh ray trong hộc thạch cao, kết hợp lớp gấm cản sáng 100% và lớp voan lụa trắng lọc nắng sớm.
                  </li>
                  <li>
                    <strong className="text-[#11382B]">2. Bảng màu Warm Neutrals (Trung tính ấm):</strong> Kem ngà, nâu cát, ghi sáng giúp phòng khách và phòng ngủ Master rộng thoáng, sang trọng vượt thời gian.
                  </li>
                  <li>
                    <strong className="text-[#11382B]">3. Rèm sáo gỗ 50mm &amp; Rèm cầu vồng Modero:</strong> Lắp gọn lọt lòng khuôn cửa sổ, xoay lật lá gỗ 180° hoặc đan xen dải lưới điều sáng thông minh.
                  </li>
                  <li>
                    <strong className="text-[#842029]">4. Động cơ rèm tự động Smart Home:</strong> Vận hành siêu êm dưới 30dB, điều khiển 1 chạm qua Remote, Smartphone hoặc chạm nhẹ tay rèm tự chạy.
                  </li>
                </ul>
              </div>
            </div>

            {/* 4 Featured Downloaded Curtain Images with Detailed Captions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  postCode: 'REM-NT-01',
                  imgUrl: '/assets/aistudio/REM_NT_2027_01_rem_vai_2_lop_am_tran_biet_thu.webp',
                  kicker: 'Mẫu Rèm 01 · Rèm 2 Lớp Âm Trần 850k/m',
                  title: 'Hệ Rèm Vải 2 Lớp Âm Trần Chuẩn Khách Sạn 5 Sao & Biệt Thự',
                  note: 'Lớp vải chính tông kem cát cản sáng 100% phối lớp voan lụa trắng mịn ở giữa, giấu toàn bộ thanh ray đôi tĩnh âm trong hộc trần.',
                },
                {
                  postCode: 'REM-NT-01',
                  imgUrl: '/assets/aistudio/REM_NT_2027_02_rem_vai_phong_ngu_master_linen.webp',
                  kicker: 'Mẫu Rèm 02 · Phòng Ngủ Master 600k/m',
                  title: 'Rèm Vải Gấm Linen & Voan Thấu Sáng Phòng Ngủ Master',
                  note: 'Bố trí đồng bộ trên hai khung cửa sổ lớn hai bên đầu giường, giúp tản xạ ánh sáng tự nhiên dịu mắt ban ngày và tối tuyệt đối ban đêm.',
                },
                {
                  postCode: 'REM-NT-02',
                  imgUrl: '/assets/aistudio/REM_NT_2027_03_rem_cau_vong_han_quoc_modero.webp',
                  kicker: 'Mẫu Rèm 03 · Warm Neutrals Kịch Sàn',
                  title: 'Rèm Vải Phòng Khách Hiện Đại Tông Kem Ấm Kịch Sàn',
                  note: 'Tông màu trung tính ấm (Warm Sand) đổ suôn thẳng trên thanh suốt kim loại tối giản, tôn lên vẻ thanh lịch cho sofa phòng khách.',
                },
                {
                  postCode: 'REM-NT-02',
                  imgUrl: '/assets/aistudio/REM_NT_2027_04_rem_sao_go_tu_nhien_biet_thu.webp',
                  kicker: 'Mẫu Rèm 04 · Rèm Sáo Gỗ 680k/m²',
                  title: 'Rèm Sáo Gỗ Lá Ngang Bản 50mm Điều Tiết Nắng Nghệ Thuật',
                  note: 'Bản lá gỗ tự nhiên sấy nhiệt chống cong vênh, xoay lật 180° cản nắng gắt mà vẫn đón gió trời thoáng mát cho phòng thờ và phòng làm việc.',
                },
              ].map((item) => {
                const targetPost = DEDUPLICATED_POSTS.find((p) => p.code === item.postCode);
                return (
                  <div
                    key={item.imgUrl}
                    onClick={() => {
                      if (targetPost) {
                        setActiveArticleModal(targetPost);
                        setActiveGalleryImg(item.imgUrl);
                        setShowModalFbCopy(false);
                      }
                    }}
                    className="group bg-[#FAF7F2] hover:bg-white rounded-lg border border-[#E5DEC9] hover:border-[#C59643] overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="aspect-4/3 bg-[#EFE9DE] overflow-hidden border-b border-[#EAE2D3]">
                        <img
                          src={item.imgUrl}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="text-xs font-semibold text-[#8F6824]">
                          {item.kicker}
                        </div>
                        <h4 className="text-[15px] font-display font-semibold text-[#11382B] group-hover:text-[#842029] transition-colors leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[13px] text-[#34473F] leading-relaxed">{item.note}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-3.5 pt-1 flex items-center justify-between text-xs font-semibold text-[#842029]">
                      <span>Xem chi tiết &amp; bảng giá</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1B. KHÚC THƠ LỤC BÁT CHÚC MỪNG NĂM MỚI XUÂN ĐINH MÙI 2027 & GHI CHÚ 04 ẤN PHẨM LỊCH TẾT */}
        <div
          data-testid="tet-2027-luc-bat-showcase"
          className="bg-white rounded-xl border border-[#DFD6C7] shadow-[0_14px_34px_-16px_rgba(17,56,43,0.12)] overflow-hidden"
        >
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-r from-[#0E2E23] via-[#133A2C] to-[#0E2E23] text-[#FAF7F2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C59643]/35">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFB96E]">
                Chuyên Đề Đặc Biệt · Chúc Mừng Năm Mới Xuân Đinh Mùi 2027
              </div>
              <h3 className="text-lg sm:text-2xl font-display font-bold text-[#FAF7F2] tracking-[-0.01em]">
                Thơ Lục Bát Chúc Xuân &amp; Bộ 04 Ấn Phẩm Lịch Tết Ngọc Tuyến – Tuyến Hoa
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(() => {
                const tetPost1 = DEDUPLICATED_POSTS.find((p) => p.code === 'TET-2027-01');
                if (!tetPost1) return null;
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopyPost(tetPost1)}
                      data-testid="copy-tet-luc-bat-btn"
                      className="btn-luxury-champagne px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {copiedId === tetPost1.id ? 'Đã Copy Thơ & Bài Đăng' : 'Copy Thơ Lục Bát'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticleModal(tetPost1);
                        setActiveGalleryImg(tetPost1.imageUrl);
                        setShowModalFbCopy(false);
                      }}
                      className="btn-luxury-glass px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Xem Trọn Bộ Bài Viết</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#DFB96E]" />
                    </button>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            {/* Two Soaring Lục Bát Poems */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="p-5 sm:p-6 rounded-xl bg-[#FAF7F2] border border-[#E2D9C8] space-y-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-[#E6DEC9] pb-3">
                  <span className="text-[13px] sm:text-sm font-display font-bold text-[#842029]">
                    01. Khúc Lục Bát Chúc Xuân Đinh Mùi 2027 · Tuyến Hoa Dệt Mộng Bình Yên
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#8F6824] shrink-0">
                    Mã: TET-2027-01
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14.5px] sm:text-[15.5px] text-[#11382B] leading-[1.82]">
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold text-[#11382B]">Xuân sang én liệng lưng trời,</p>
                      <p className="pl-3.5 text-[#2C4239]">Đinh Mùi gõ cửa, rạng ngời sắc hương.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Non sông gấm vóc muôn phương,</p>
                      <p className="pl-3.5 text-[#2C4239]">Mười hai tháng lịch mở đường phúc vinh.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Đào hồng kết nụ bình minh,</p>
                      <p className="pl-3.5 text-[#2C4239]">Mai vàng trước ngõ đượm tình quê hương.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Tuyến Hoa dệt những yêu thương,</p>
                      <p className="pl-3.5 text-[#842029] font-semibold">
                        Chăn êm nệm ấm, rèm vương nắng hồng.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold text-[#11382B]">Giấc ngon trọn vẹn đêm đông,</p>
                      <p className="pl-3.5 text-[#2C4239]">Bốn mùa sum họp, tơ hồng bền duyên.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Chúc cho trăm họ bình yên,</p>
                      <p className="pl-3.5 text-[#2C4239]">An khang thịnh vượng, phúc điền nở hoa.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Tài lộc đầy ắp mọi nhà,</p>
                      <p className="pl-3.5 text-[#842029] font-semibold">
                        Vạn sự như ý, xuân ca ngập tràn!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-[#FAF7F2] border border-[#E2D9C8] space-y-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-[#E6DEC9] pb-3">
                  <span className="text-[13px] sm:text-sm font-display font-bold text-[#842029]">
                    02. Khúc Lục Bát Bốn Mùa Xe Chở Yêu Thương · AI Ngọc Tuyến 2027
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#8F6824] shrink-0">
                    Mã: TET-2027-02
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14.5px] sm:text-[15.5px] text-[#11382B] leading-[1.82]">
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold text-[#11382B]">Bốn mùa bánh lăn dặm trường,</p>
                      <p className="pl-3.5 text-[#842029] font-semibold">
                        Xe hồng Ngọc Tuyến chở thương về nhà.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Mùa Xuân đào thắm nở hoa,</p>
                      <p className="pl-3.5 text-[#2C4239]">Áo dài chúc Tết, chăn là gấm nhung.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Mùa Hạ biển biếc nắng hồng,</p>
                      <p className="pl-3.5 text-[#2C4239]">Lụa mềm Tencel mát lòng đêm thanh.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Mùa Thu lá đổ vàng cành,</p>
                      <p className="pl-3.5 text-[#2C4239]">Rèm buông êm ả, mộng lành bình yên.</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold text-[#11382B]">Mùa Đông tuyết phủ ngoài hiên,</p>
                      <p className="pl-3.5 text-[#2C4239]">Đệm êm chăn ấm nối liền yêu thương.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Công nghệ chắp cánh muôn phương,</p>
                      <p className="pl-3.5 text-[#2C4239]">Sáng tạo đổi mới mở đường tương lai.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#11382B]">Tuyến Hoa – Ngọc Tuyến sánh vai,</p>
                      <p className="pl-3.5 text-[#842029] font-semibold">
                        Chúc năm Đinh Mùi phát tài vạn niên!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Calendar Artworks with Detailed Notes (Ghi Chú 4 Ấn Phẩm Lịch Tết 2027) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  postCode: 'TET-2027-01',
                  imgUrl: '/assets/aistudio/L_ch_T_t_2027_Tuy_n_Hoa_R_c_R__bac55063.webp',
                  kicker: 'Ghi Chú Ấn Phẩm 01 · Lịch Tết Đinh Mùi',
                  title: 'Chăn Ga Gối Đệm Tuyến Hoa – 12 Tháng 12 Lời Chúc Vàng',
                  note: 'Quy tụ 12 bức tranh danh thắng cùng 12 lời chúc phúc lộc (An Khang Thịnh Vượng, Vạn Sự Như Ý, Tài Lộc Dồi Dào, Phát Tài Phát Lộc...) và thông điệp "Giấc ngủ ngon – Cuộc sống đẹp hơn".',
                },
                {
                  postCode: 'TET-2027-01',
                  imgUrl: '/assets/aistudio/L_ch_T_t_2027__Non_N__c_Vi_t_Nam_87c59690.webp',
                  kicker: 'Ghi Chú Ấn Phẩm 02 · Non Nước Việt Nam',
                  title: 'Tuyến Hoa – Lịch Tết 2027 Non Nước Việt Nam 12 Tháng',
                  note: '12 tờ lịch thiết kế trên nền giấy cổ điển mang triện đỏ "TUYẾN HOA – LỊCH TẾT 2027": Từ hoa đào vùng cao tháng Giêng, đầm sen tháng Năm, lúa vàng tháng Chín đến hồ tuyết tháng Chạp.',
                },
                {
                  postCode: 'TET-2027-02',
                  imgUrl: '/assets/aistudio/Gemini_Generated_Image_q0bdc6q0bdc6q0bd_65f67820.webp',
                  kicker: 'Ghi Chú Ấn Phẩm 03 · Album 4 Mùa',
                  title: 'Chuyến Xe Bán Tải Đỏ AI Ngọc Tuyến Lăn Bánh 4 Mùa',
                  note: 'Xe bán tải Ford Ranger đỏ biển số "AI NGỌC TUYẾN" chở đầy ắp chăn đệm gấm vóc đi qua Mùa Xuân phố cổ áo dài, Mùa Hạ biển xanh hoa phượng, Mùa Thu lá phong vàng và Mùa Đông tuyết trắng.',
                },
                {
                  postCode: 'TET-2027-02',
                  imgUrl: '/assets/aistudio/L_ch_qu_ng_c_o_Ng_c_Tuy_n_b_n_m_a_45874cdd.webp',
                  kicker: 'Ghi Chú Ấn Phẩm 04 · Công Nghệ AI',
                  title: 'Bốn Mùa Xuân Hạ Thu Đông – Cùng Công Nghệ AI',
                  note: 'Kết hợp Robot trợ lý AI Ngọc Tuyến, xe bán tải xanh trước biệt thự hiện đại và 12 tờ lịch in dấu ấn "Chăn Ga Gối Đệm Mành Rèm Tuyến Hoa – 📞 0344727528" suốt 12 mùa hoa trái.',
                },
              ].map((item) => {
                const targetPost = DEDUPLICATED_POSTS.find((p) => p.code === item.postCode);
                return (
                  <div
                    key={item.imgUrl}
                    onClick={() => {
                      if (targetPost) {
                        setActiveArticleModal(targetPost);
                        setActiveGalleryImg(item.imgUrl);
                        setShowModalFbCopy(false);
                      }
                    }}
                    className="group bg-[#FAF7F2] hover:bg-white rounded-lg border border-[#E5DEC9] hover:border-[#C59643] overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="aspect-4/3 bg-[#EFE9DE] overflow-hidden border-b border-[#EAE2D3]">
                        <img
                          src={item.imgUrl}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="text-xs font-semibold text-[#8F6824]">
                          {item.kicker}
                        </div>
                        <h4 className="text-[15px] font-display font-semibold text-[#11382B] group-hover:text-[#842029] transition-colors leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[13px] text-[#34473F] leading-relaxed">{item.note}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-3.5 pt-1 flex items-center justify-between text-xs font-semibold text-[#842029]">
                      <span>Xem ảnh lớn &amp; ghi chú</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. TACTILE SEGMENTED CATEGORY TABS & SEARCH */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
          <div className="luxury-tab-rail flex items-center gap-1 overflow-x-auto scrollbar-none max-w-full">
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-active={isActive ? 'true' : undefined}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-baseline gap-1.5 ${
                    isActive
                      ? 'bg-white text-[#11382B] shadow-xs'
                      : 'text-[#4A5E56] hover:text-[#11382B]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#842029]' : 'text-stone-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#842029] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm đệm, chăn lụa, rèm, tương..."
              aria-label="Tìm kiếm bộ sưu tập"
              className="w-full pl-10 pr-9 py-2.5 sm:py-2 text-base sm:text-[13px] font-normal bg-white border border-[#DCD3C2] rounded-xl text-[#11382B] placeholder:text-stone-400 focus:outline-hidden focus:border-[#11382B] transition-colors min-h-[42px] sm:min-h-[40px] shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#11382B] cursor-pointer p-1"
                aria-label="Xóa từ khóa"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. STREAMLINED ELEVATED PRODUCT GALLERY CARDS */}
      {visiblePosts.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#DFD6C7] shadow-sm p-14 text-center space-y-4">
          <p className="text-stone-600 text-base font-display">
            Chưa tìm thấy bộ sưu tập phù hợp với từ khóa của Quý khách.
          </p>
          <button
            type="button"
            onClick={() => {
              handleSelectCategory('all');
              setSearchQuery('');
            }}
            className="btn-luxury-primary px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer"
          >
            Xem toàn bộ bộ sưu tập
          </button>
        </div>
      ) : (
        <div className="space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {visiblePosts.map((post) => {
              const allCardImages = [post.imageUrl, ...(post.secondaryImages || [])];
              const currentCardImg = cardPreviewImages[post.id] || post.imageUrl;
              const isConsultOnly = CONSULTATION_ONLY_CODES.has(post.code);
              const activeCaption = post.imageCaptions?.[currentCardImg];

              return (
                <article
                  key={post.id}
                  data-testid={`annotated-post-card-${post.code}`}
                  className="luxury-card group/card overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Clean 4:3 Media Frame */}
                    <div
                      className={`relative aspect-4/3 overflow-hidden border-b border-[#EFE9DC] ${
                        post.code.startsWith('CT-REM-2027-') ||
                        post.code === 'CT-BAT-2027-01' ||
                        post.code.startsWith('DG-NT-2027-')
                          ? 'bg-[#14100E]'
                          : 'bg-[#EFE9DE]'
                      }`}
                    >
                      {post.mediaType === 'video' && post.videoUrl ? (
                        <video
                          src={post.videoUrl}
                          poster={post.imageUrl}
                          controls
                          preload="none"
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={currentCardImg}
                          alt={post.shortTitle}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onClick={() => {
                            setActiveArticleModal(post);
                            setActiveGalleryImg(currentCardImg);
                            setShowModalFbCopy(false);
                          }}
                          className={`w-full h-full cursor-pointer transition-transform duration-700 ease-out ${
                            post.code.startsWith('CT-REM-2027-') ||
                            post.code === 'CT-BAT-2027-01' ||
                            post.code.startsWith('DG-NT-2027-')
                              ? 'object-contain group-hover/card:scale-[1.02]'
                              : 'object-cover group-hover/card:scale-105'
                          }`}
                        />
                      )}

                      {post.mediaType === 'video' ? (
                        <>
                          <div className="absolute top-3 right-3 pointer-events-none z-10">
                            <span className="px-2.5 py-1 rounded-md bg-[#0E2E23]/88 text-[#FAF7F2] text-[10.5px] font-semibold tracking-[0.08em]">
                              Video
                            </span>
                          </div>
                          {allCardImages.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                setActiveArticleModal(post);
                                setActiveGalleryImg(currentCardImg);
                                setShowModalFbCopy(false);
                              }}
                              className="absolute bottom-11 right-3 z-10 px-2.5 py-1 rounded-md bg-[#0E2E23]/82 backdrop-blur-xs text-[#FAF7F2] text-[11px] font-medium hover:bg-[#11382B] transition-colors cursor-pointer"
                            >
                              Video + {allCardImages.length} ảnh
                            </button>
                          )}
                        </>
                      ) : (
                        allCardImages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveArticleModal(post);
                              setActiveGalleryImg(currentCardImg);
                              setShowModalFbCopy(false);
                            }}
                            className="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#0E2E23]/78 backdrop-blur-xs text-[#FAF7F2] text-[11px] font-medium hover:bg-[#11382B] transition-colors cursor-pointer"
                          >
                            {allCardImages.length} ảnh
                          </button>
                        )
                      )}
                    </div>

                    {/* Streamlined Card Body (Zero Clutter) */}
                    <div className="p-5 sm:p-6 space-y-2.5">
                      <div className="text-xs font-semibold text-[#8F6824] truncate">
                        {post.highlightTag}
                      </div>

                      <h3
                        onClick={() => {
                          setActiveArticleModal(post);
                          setActiveGalleryImg(currentCardImg);
                          setShowModalFbCopy(false);
                        }}
                        className={`font-display font-semibold text-[#11382B] leading-[1.36] line-clamp-2 cursor-pointer group-hover/card:text-[#842029] transition-colors duration-250 ${cardTitleClass}`}
                      >
                        {post.shortTitle}
                      </h3>

                      <p
                        data-testid={`image-caption-box-${post.code}`}
                        className="text-[13.5px] text-[#3B4E46] leading-snug line-clamp-1 min-h-[1.35rem]"
                      >
                        {activeCaption ? activeCaption.badge : post.standardDimensions}
                      </p>
                    </div>
                  </div>

                  {/* Clean Price & Single-Primary Action Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 space-y-3.5">
                    <div className="pt-3 border-t border-[#EFE9DC] flex items-baseline justify-between gap-2">
                      <div
                        className={`font-bold text-[#842029] font-mono tabular-nums ${
                          post.priceDisplay.length > 26
                            ? 'text-xs sm:text-[13px] leading-snug'
                            : 'text-[17px] sm:text-lg truncate'
                        }`}
                      >
                        {post.priceDisplay}
                      </div>
                      {!isConsultOnly &&
                        post.priceDisplay.length <= 26 &&
                        post.marketPriceTiers[0]?.marketPrice && (
                          <span className="text-xs text-stone-400 line-through font-mono tabular-nums shrink-0">
                            {post.marketPriceTiers[0].marketPrice.split('–')[0].trim()}
                          </span>
                        )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handlePrimaryPostAction(post)}
                        className="btn-luxury-primary flex-1 min-h-[42px] py-2.5 px-3.5 rounded-lg font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        {isConsultOnly ? (
                          <>
                            <CalendarCheck className="w-3.5 h-3.5 text-[#DFB96E] shrink-0" />
                            <span>Đặt Lịch Tư Vấn</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 text-[#DFB96E] shrink-0" />
                            <span>Đặt Mua</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveArticleModal(post);
                          setActiveGalleryImg(currentCardImg);
                          setShowModalFbCopy(false);
                        }}
                        className="min-h-[42px] px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#EFE7DA] border border-[#DCD3C2] hover:border-[#11382B] text-[#11382B] font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>Chi Tiết</span>
                      </button>
                    </div>

                    {/* Owner-Only Quick Copy & Download Strip */}
                    {isOwnerMode && (
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-dashed border-[#DCD3C2]">
                        <button
                          type="button"
                          onClick={() => handleCopyPost(post)}
                          className="py-1.5 px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F2ECE2] text-[#11382B] font-medium text-xs flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer border border-[#E3DDD2] transition-colors"
                        >
                          {copiedId === post.id ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                              <span>Đã Copy</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#842029] shrink-0" />
                              <span>Copy Bài</span>
                            </>
                          )}
                        </button>

                        {post.mediaType === 'image' ? (
                          <button
                            type="button"
                            onClick={() => handleDownloadPostBrandedImage(post, currentCardImg)}
                            className="py-1.5 px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F2ECE2] text-[#11382B] font-medium text-xs flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer border border-[#E3DDD2] transition-colors"
                          >
                            <Download className="w-3.5 h-3.5 text-[#842029] shrink-0" />
                            <span>Tải Ảnh</span>
                          </button>
                        ) : (
                          <div className="py-1.5 px-2 rounded-lg bg-[#FAF7F2] text-stone-400 text-xs text-center">
                            Tư liệu Video
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Refined Pagination Bar */}
          {remainingCount > 0 && (
            <div className="flex flex-col items-center justify-center gap-3 pt-2">
              <p className="text-xs text-stone-500 font-mono tabular-nums">
                Đang hiển thị {visiblePosts.length} / {filteredPosts.length} bộ sưu tập
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  data-testid="load-more-collections-btn"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_INCREMENT)}
                  className="btn-luxury-outline px-7 py-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer shadow-2xs"
                >
                  <span>Xem thêm bộ sưu tập (còn {remainingCount} mẫu)</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredPosts.length)}
                  className="luxury-underline py-2 text-xs sm:text-sm font-semibold text-[#842029] hover:text-[#11382B] transition-colors cursor-pointer"
                >
                  Hiển thị tất cả
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3B. CURATED EDITORIAL GUIDES & SPACE INSPIRATION SPOTLIGHT */}
      {onNavigateSection && (
        <div className="space-y-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#DCD3C2] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#842029]">
                <BookOpen className="w-3.5 h-3.5 text-[#C59643]" />
                <span>Cẩm Nang &amp; Hồ Sơ Thi Công Thực Tế</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#11382B]">
                Tư Vấn Chọn Mẫu, Công Thức May Đo &amp; Công Trình Tiêu Biểu
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('curtain-articles')}
              className="text-xs sm:text-[13px] font-semibold text-[#842029] hover:text-[#11382B] flex items-center gap-1 cursor-pointer self-start sm:self-auto shrink-0"
            >
              <span>Xem toàn bộ cẩm nang</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                id: 'guide-rem-600k',
                kicker: 'Cẩm Nang May Đo',
                title: 'Bí Quyết Chọn Rèm Vải 2 Lớp 600.000đ/m Cản Sáng 98%',
                summary:
                  'Cách đo kích thước cửa chuẩn, tỷ lệ độ nhún 2,5 lần và phối voan trắng tinh tế cho phòng khách & phòng ngủ.',
                image: '/assets/aistudio/GDT_NT_phong_khach_han_quoc.webp',
                target: 'curtain-articles',
                cta: 'Đọc cẩm nang rèm',
              },
              {
                id: 'guide-real-projects',
                kicker: 'Công Trình Thực Tế',
                title: 'Hình Ảnh Thi Công Tận Nhà Khách Hàng Tại Ứng Hòa',
                summary:
                  'Tham khảo rèm vải 2 lớp, rèm cầu vồng và toàn cảnh nhà phố được đội thợ Tuyến Hoa trực tiếp lắp đặt.',
                image: '/assets/aistudio/GDT_NT_phong_ngu_tan_co_dien.webp',
                target: 'real-projects',
                cta: 'Xem công trình thật',
              },
              {
                id: 'guide-mattress-compare',
                kicker: 'Chuyên Mục Chăn Ga Đệm',
                title: 'So Sánh Đệm ELAN, Vikosan, Sông Hồng & Everhome',
                summary:
                  'Đối chiếu độ cứng, chất liệu bông tinh khiết – cao su – lò xo túi và chế độ bảo hành 5–15 năm chính hãng.',
                image: '/assets/aistudio/IMG_9328_elan_vip_iii_phong_ngu_hd.webp',
                target: 'mattress-comparison',
                cta: 'So sánh các dòng đệm',
              },
            ].map((story) => (
              <article
                key={story.id}
                onClick={() => onNavigateSection(story.target)}
                className="luxury-card group/story overflow-hidden flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative aspect-16/10 bg-[#EFE9DE] overflow-hidden border-b border-[#EFE9DC]">
                    <img
                      src={story.image}
                      alt={story.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover/story:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-[11.5px] font-semibold text-[#8F6824]">
                      {story.kicker}
                    </div>
                    <h4 className="text-[16px] font-display font-semibold text-[#11382B] group-hover/story:text-[#842029] transition-colors leading-snug line-clamp-2">
                      {story.title}
                    </h4>
                    <p className="text-[13px] text-stone-600 leading-relaxed line-clamp-2">
                      {story.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#11382B] group-hover/story:text-[#842029] transition-colors">
                    <span>{story.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/story:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 4. ARCHITECTURAL ESTIMATOR: DỰ TOÁN MÀN KHUNG & COMBO (PORCELAIN + DEEP EMERALD CONTRAST) */}
      <div
        id="bo-tinh-gia-man-khung"
        className="bg-white rounded-xl border border-[#DFD6C7] overflow-hidden shadow-[0_14px_34px_-18px_rgba(17,56,43,0.14)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Configuration Surface */}
          <div className="lg:col-span-7 p-4 sm:p-8 space-y-4 sm:space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] font-semibold text-[#842029]">
                <span className="w-6 h-[1px] bg-[#C59643]" aria-hidden="true" />
                <span>Dự Toán Chi Phí Tại Gia</span>
              </div>
              <h3 className="text-xl sm:text-[26px] font-editorial font-semibold text-[#11382B]">
                Dự Toán Màn Khung 1.000.000đ/Bộ (1,8m × 2,0m) &amp; Combo
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600">
                Ưu đãi <strong className="text-[#842029] font-semibold">50.000đ/bộ</strong> khi lắp
                đặt từ 2 bộ màn khung trở lên — miễn phí giao lắp tận nhà.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              {canopyModels.map((model) => (
                <button
                  key={model.code}
                  type="button"
                  onClick={() => setSelectedCanopyCode(model.code)}
                  className={`p-2 min-h-[46px] rounded-md border text-left transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    selectedCanopyCode === model.code
                      ? 'bg-[#11382B] text-[#FAF7F2] border-[#11382B]'
                      : 'bg-[#FAF7F2] text-[#11382B] border-[#E3DDD2] hover:border-[#C59643]'
                  }`}
                >
                  <img
                    src={model.imageUrl}
                    alt={model.shortTitle}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded object-cover shrink-0"
                  />
                  <span className="text-xs font-semibold truncate">{model.code}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-md border border-[#E3DDD2]">
                <label
                  htmlFor="canopy-sets-input"
                  className="block text-[11px] sm:text-[11.5px] font-medium text-stone-700"
                >
                  Màn khung (1.000.000đ)
                </label>
                <input
                  id="canopy-sets-input"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={20}
                  value={canopySets}
                  onChange={(e) => setCanopySets(Math.max(0, parseInt(e.target.value, 10) || 0))}
                  className="w-full mt-1.5 text-center font-mono font-semibold text-base py-2 sm:py-1.5 bg-white border border-[#DDD5C7] rounded text-[#11382B] focus:border-[#11382B] focus:outline-hidden"
                />
              </div>

              <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-md border border-[#E3DDD2]">
                <label
                  htmlFor="curtain-meters-input"
                  className="block text-[11px] sm:text-[11.5px] font-medium text-stone-700"
                >
                  Rèm cửa (600.000đ/m)
                </label>
                <input
                  id="curtain-meters-input"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={0.5}
                  max={50}
                  value={curtainMeters}
                  onChange={(e) => setCurtainMeters(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full mt-1.5 text-center font-mono font-semibold text-base py-2 sm:py-1.5 bg-white border border-[#DDD5C7] rounded text-[#11382B] focus:border-[#11382B] focus:outline-hidden"
                />
              </div>

              <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-md border border-[#E3DDD2]">
                <label
                  htmlFor="tuong-500-input"
                  className="block text-[11px] sm:text-[11.5px] font-medium text-stone-700"
                >
                  Tương 500ml (65.000đ)
                </label>
                <input
                  id="tuong-500-input"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={50}
                  value={tuong500Count}
                  onChange={(e) =>
                    setTuong500Count(Math.max(0, parseInt(e.target.value, 10) || 0))
                  }
                  className="w-full mt-1.5 text-center font-mono font-semibold text-base py-2 sm:py-1.5 bg-white border border-[#DDD5C7] rounded text-[#11382B] focus:border-[#11382B] focus:outline-hidden"
                />
              </div>

              <div className="bg-[#FAF7F2] p-2.5 sm:p-3 rounded-md border border-[#E3DDD2]">
                <label
                  htmlFor="tuong-gift-input"
                  className="block text-[11px] sm:text-[11.5px] font-medium text-stone-700"
                >
                  Bình biếu (120.000đ)
                </label>
                <input
                  id="tuong-gift-input"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={50}
                  value={tuongGiftCount}
                  onChange={(e) =>
                    setTuongGiftCount(Math.max(0, parseInt(e.target.value, 10) || 0))
                  }
                  className="w-full mt-1.5 text-center font-mono font-semibold text-base py-2 sm:py-1.5 bg-white border border-[#DDD5C7] rounded text-[#11382B] focus:border-[#11382B] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Right Deep Imperial Emerald Summary Panel */}
          <div className="lg:col-span-5 bg-[#0E2E23] text-[#FAF7F2] p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6 border-t lg:border-t-0 lg:border-l border-[#225543]">
            <div className="space-y-3 sm:space-y-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#DFB96E] font-semibold">
                Tổng Dự Toán Trọn Gói
              </div>
              <div className="flex items-baseline justify-between gap-3 pb-3 sm:pb-4 border-b border-white/12">
                <span className="text-xs sm:text-sm text-[#C4D6CE]">Thành tiền ước tính</span>
                <span
                  data-testid="canopy-calculator-total"
                  className="text-2xl sm:text-4xl font-editorial font-semibold text-[#DFB96E] tabular-nums"
                >
                  {pricingResult.finalTotal.toLocaleString('vi-VN')}đ
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#C8DBD3] leading-relaxed">
                {pricingResult.summaryLine}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleAddComboToCart}
                className="btn-luxury-champagne min-h-[44px] py-3 px-3 rounded-md font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>Thêm Giỏ Hàng</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onRequestMeasurement(
                    `Màn khung 1,8m×2,0m (${selectedCanopyCode})`,
                    pricingResult.summaryLine
                  )
                }
                className="btn-luxury-glass min-h-[44px] py-3 px-3 rounded-md font-medium text-xs sm:text-[13px] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Truck className="w-4 h-4 shrink-0" />
                <span>Đặt Lịch Lắp</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5. REFINED DETAIL & EDITORIAL ARTICLE MODAL */}
      <AnimatePresence>
        {activeArticleModal && (
          <motion.div
            key="article-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeArticleModal.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0B261D]/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
            onClick={() => setActiveArticleModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-t-2xl sm:rounded-lg max-w-3xl w-full max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DDD5C7] p-4 sm:p-8 space-y-5 sm:space-y-6 pb-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Sheet Drag Indicator */}
              <div className="w-10 h-1 bg-stone-300 rounded-full mx-auto -mt-1 sm:hidden" aria-hidden="true" />
              <div className="flex items-start justify-between gap-3 sm:gap-4 border-b border-[#E3DDD2] pb-3.5 sm:pb-4">
                <div>
                  <div className="text-[10.5px] sm:text-[11px] font-mono font-semibold text-[#842029] tracking-[0.12em] uppercase">
                    MÃ: {activeArticleModal.code} · NGỌC TUYẾN – TUYẾN HOA ·{' '}
                    {activeArticleModal.marketPriceRange}
                  </div>
                  <h3 className="text-xl sm:text-[26px] font-editorial font-semibold text-[#11382B] mt-1.5">
                    {activeArticleModal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticleModal(null)}
                  aria-label="Đóng"
                  className="min-w-[40px] min-h-[40px] p-2 rounded-md bg-[#FAF7F2] hover:bg-[#11382B] hover:text-[#FAF7F2] text-[#11382B] border border-[#E3DDD2] cursor-pointer shrink-0 transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-md overflow-hidden bg-[#FAF7F2] border border-[#E3DDD2] aspect-16/10 max-h-[380px] flex items-center justify-center relative">
                {activeArticleModal.mediaType === 'video' &&
                activeArticleModal.videoUrl &&
                (!activeGalleryImg || activeGalleryImg === '__VIDEO__') ? (
                  <video
                    src={activeArticleModal.videoUrl}
                    poster={activeArticleModal.imageUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    key={
                      activeGalleryImg && activeGalleryImg !== '__VIDEO__'
                        ? activeGalleryImg
                        : activeArticleModal.imageUrl
                    }
                    src={
                      activeGalleryImg && activeGalleryImg !== '__VIDEO__'
                        ? activeGalleryImg
                        : activeArticleModal.imageUrl
                    }
                    alt={activeArticleModal.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {activeArticleModal.imageCaptions?.[
                activeGalleryImg && activeGalleryImg !== '__VIDEO__'
                  ? activeGalleryImg
                  : activeArticleModal.imageUrl
              ] && (
                <div className="p-4 rounded-md bg-[#FAF7F2] border border-[#E3DDD2] space-y-1">
                  <div className="text-sm font-semibold text-[#842029] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      {
                        activeArticleModal.imageCaptions[
                          activeGalleryImg && activeGalleryImg !== '__VIDEO__'
                            ? activeGalleryImg
                            : activeArticleModal.imageUrl
                        ].badge
                      }
                    </span>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {
                      activeArticleModal.imageCaptions[
                        activeGalleryImg && activeGalleryImg !== '__VIDEO__'
                          ? activeGalleryImg
                          : activeArticleModal.imageUrl
                      ].caption
                    }
                  </p>
                </div>
              )}

              {(activeArticleModal.mediaType === 'video' ||
                (activeArticleModal.secondaryImages &&
                  activeArticleModal.secondaryImages.length > 0)) && (
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-stone-500 uppercase tracking-[0.14em]">
                    Góc chụp &amp; Video thực tế (
                    {(activeArticleModal.secondaryImages?.length || 0) +
                      1 +
                      (activeArticleModal.mediaType === 'video' ? 1 : 0)}{' '}
                    tư liệu)
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {activeArticleModal.mediaType === 'video' && activeArticleModal.videoUrl && (
                      <button
                        type="button"
                        onClick={() => setActiveGalleryImg('__VIDEO__')}
                        className={`w-20 h-15 rounded overflow-hidden border shrink-0 cursor-pointer transition-all relative ${
                          !activeGalleryImg || activeGalleryImg === '__VIDEO__'
                            ? 'border-[#11382B] ring-2 ring-[#C59643]/50'
                            : 'border-[#E3DDD2] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={activeArticleModal.imageUrl}
                          alt={`${activeArticleModal.shortTitle} - Video`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-0.5 inset-x-0.5 bg-[#11382B]/90 text-[#FAF7F2] text-[10px] font-semibold rounded px-1 text-center">
                          VIDEO
                        </span>
                      </button>
                    )}
                    {[
                      activeArticleModal.imageUrl,
                      ...(activeArticleModal.secondaryImages || []),
                    ].map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveGalleryImg(imgUrl)}
                        className={`w-20 h-15 rounded overflow-hidden border shrink-0 cursor-pointer transition-all relative ${
                          (activeArticleModal.mediaType === 'video'
                            ? activeGalleryImg === imgUrl
                            : (activeGalleryImg || activeArticleModal.imageUrl) === imgUrl)
                            ? 'border-[#11382B] ring-2 ring-[#C59643]/50'
                            : 'border-[#E3DDD2] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${activeArticleModal.shortTitle} - Ảnh ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-0.5 right-0.5 bg-black/65 text-white text-[9.5px] font-mono rounded px-1">
                          Ảnh {idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary Customer Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF7F2] p-4 rounded-md border border-[#E3DDD2]">
                <div>
                  <div className="text-xs text-stone-500">
                    Giá tham khảo tại Ngọc Tuyến – Tuyến Hoa
                  </div>
                  <div className="text-xl font-semibold font-mono text-[#842029] tabular-nums">
                    {activeArticleModal.priceDisplay}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    handlePrimaryPostAction(activeArticleModal);
                    setActiveArticleModal(null);
                  }}
                  className="btn-luxury-primary px-6 py-2.5 rounded-md text-sm font-medium flex items-center gap-2 cursor-pointer"
                >
                  {CONSULTATION_ONLY_CODES.has(activeArticleModal.code) ? (
                    <>
                      <CalendarCheck className="w-4 h-4 text-[#DFB96E]" />
                      <span>Đặt Lịch Tư Vấn &amp; Khảo Sát</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#DFB96E]" />
                      <span>Thêm Vào Giỏ Hàng</span>
                    </>
                  )}
                </button>
              </div>

              {/* Specifications & Annotations */}
              <div className="pt-4 border-t border-[#E6DFD2] space-y-3">
                <div className="text-xs font-semibold text-[#842029]">
                  Thông Tin Chi Tiết ({activeArticleModal.code})
                </div>
                <ul className="space-y-2 text-sm text-stone-700">
                  {activeArticleModal.visualAnnotations.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#842029] shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold text-[#11382B]">{note.label}:</strong>{' '}
                        {note.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Editorial Description */}
              <div className="pt-4 border-t border-[#E6DFD2] space-y-3">
                <div className="text-xs font-semibold text-[#842029]">
                  Giới Thiệu Sản Phẩm
                </div>
                {activeArticleModal.articleParagraphs.map((para, idx) => (
                  <p key={idx} className="text-[14.5px] sm:text-[15.5px] text-stone-700 leading-[1.72]">
                    {para}
                  </p>
                ))}
              </div>

              {/* Full Price Tier Ledger */}
              <div className="pt-4 border-t border-[#E6DFD2] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#842029]">
                    Bảng Giá Theo Kích Thước &amp; Hạng Mục
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[#842029] font-mono">
                    {activeArticleModal.priceDisplay}
                  </span>
                </div>
                <div className="divide-y divide-[#EDE6DA] text-sm">
                  {activeArticleModal.marketPriceTiers.map((tier, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-2">
                      <span className="font-medium text-[#11382B]">{tier.sizeOrOption}</span>
                      <span className="font-mono shrink-0">
                        <span className="line-through text-stone-400 mr-2">{tier.marketPrice}</span>
                        <strong className="text-[#842029] font-semibold">{tier.storePrice}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Discreet Share / Owner Publishing Tools inside Modal */}
              <div className="border-t border-[#E3DDD2] pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-stone-500">
                    Công cụ chia sẻ &amp; đăng bài:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeArticleModal.mediaType === 'image' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadPostBrandedImage(
                            activeArticleModal,
                            activeGalleryImg || activeArticleModal.imageUrl
                          )
                        }
                        className="btn-luxury-outline px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Tải Ảnh Đang Xem</span>
                      </button>
                    )}
                    <a
                      href={LINKED_AISTUDIO_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxury-outline px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#842029]" />
                      <span>Mở Ứng Dụng Tuyến Hoa</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyPost(activeArticleModal)}
                      className="btn-luxury-gold px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#842029]" />
                      <span>Copy Bài Đăng Facebook/Zalo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowModalFbCopy((prev) => !prev)}
                      className="px-3 py-2 text-xs font-medium text-[#842029] hover:text-[#11382B] cursor-pointer"
                    >
                      {showModalFbCopy ? 'Ẩn văn bản mẫu' : 'Xem văn bản mẫu'}
                    </button>
                  </div>
                </div>

                {(isOwnerMode || showModalFbCopy) && (
                  <pre className="text-xs sm:text-sm text-stone-700 whitespace-pre-wrap font-sans leading-relaxed bg-[#FAF7F2] p-4 rounded-md border border-[#E3DDD2]">
                    {activeArticleModal.facebookPostCopy}
                  </pre>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
