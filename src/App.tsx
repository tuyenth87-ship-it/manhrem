import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, STORE_INFO } from './data/products';
import { NewProductCategory } from './data/canopyAndArtisanalData';
import { Product, ProductCategory, ProductVariant, CartItem, PlacedOrder } from './types/store';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CanopyAndArtisanalShowcase } from './components/CanopyAndArtisanalShowcase';
import { CartDrawer } from './components/CartDrawer';
import { StoreLocationAndTrust } from './components/StoreLocationAndTrust';
import { FloatingContact } from './components/FloatingContact';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { TuyenHoaChatbox } from './components/TuyenHoaChatbox';
import { Footer } from './components/Footer';
import {
  Search,
  CheckCircle2,
  PhoneCall,
  ChevronRight,
  MapPin,
} from 'lucide-react';

// Code-split secondary views & modals for fast initial storefront paint
const ProductCard = lazy(() =>
  import('./components/ProductCard').then((m) => ({ default: m.ProductCard }))
);
const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);
const PWAInstallModal = lazy(() =>
  import('./components/PWAInstallModal').then((m) => ({ default: m.PWAInstallModal }))
);
const LogoModal = lazy(() =>
  import('./components/LogoModal').then((m) => ({ default: m.LogoModal }))
);
const FabricCurtainShowcase600k = lazy(() =>
  import('./components/FabricCurtainShowcase600k').then((m) => ({
    default: m.FabricCurtainShowcase600k,
  }))
);
const MotorizedCurtainShowcase = lazy(() =>
  import('./components/MotorizedCurtainShowcase').then((m) => ({
    default: m.MotorizedCurtainShowcase,
  }))
);
const AwningCanopyShowcase350k = lazy(() =>
  import('./components/AwningCanopyShowcase350k').then((m) => ({
    default: m.AwningCanopyShowcase350k,
  }))
);
const BambooArtworkShowcase = lazy(() =>
  import('./components/BambooArtworkShowcase').then((m) => ({
    default: m.BambooArtworkShowcase,
  }))
);
const BeadCurtainGallery = lazy(() =>
  import('./components/BeadCurtainGallery').then((m) => ({
    default: m.BeadCurtainGallery,
  }))
);
const RealProjectsGallery = lazy(() =>
  import('./components/RealProjectsGallery').then((m) => ({
    default: m.RealProjectsGallery,
  }))
);
const CurtainEstimator = lazy(() =>
  import('./components/CurtainEstimator').then((m) => ({ default: m.CurtainEstimator }))
);
const RoomVisualizer = lazy(() =>
  import('./components/RoomVisualizer').then((m) => ({ default: m.RoomVisualizer }))
);
const MattressComparison = lazy(() =>
  import('./components/MattressComparison').then((m) => ({ default: m.MattressComparison }))
);
const CurtainGuideArticles = lazy(() =>
  import('./components/CurtainGuideArticles').then((m) => ({
    default: m.CurtainGuideArticles,
  }))
);

export type MainNavTab =
  | 'catalog'
  | 'curtains-shades'
  | 'artisanal-bamboo'
  | 'bespoke-services'
  | 'real-projects'
  | 'store-consult';

type CatalogSubTab = 'showcase' | 'products';
type CurtainSubTab = 'fabric-600k' | 'motorized-curtains' | 'awning-350k';
type BambooSubTab = 'bamboo-artworks' | 'bead-curtains';
type ServiceSubTab =
  | 'curtain-calculator'
  | 'room-visualizer'
  | 'mattress-comparison'
  | 'curtain-articles';

const CATEGORIES: { id: ProductCategory; label: string; count: number }[] = [
  { id: 'all', label: 'Tất Cả', count: PRODUCTS.length },
  {
    id: 'dem',
    label: 'Đệm Chính Hãng',
    count: PRODUCTS.filter((p) => p.category === 'dem').length,
  },
  {
    id: 'rem-cua',
    label: 'Mành Rèm & Tổ Ong',
    count: PRODUCTS.filter((p) => p.category === 'rem-cua').length,
  },
  {
    id: 'manh-chieu',
    label: 'Chiếu & Mành Tre',
    count: PRODUCTS.filter((p) => p.category === 'manh-chieu').length,
  },
  {
    id: 'chan-ga-goi',
    label: 'Chăn Ga Gối',
    count: PRODUCTS.filter((p) => p.category === 'chan-ga-goi').length,
  },
];

const SCENE_TRANSITION = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

const SectionFallback = () => (
  <div className="w-full py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-lg border border-[#EAE3D5]">
    <div className="w-6 h-6 rounded-full border-2 border-[#E5DEC9] border-t-[#8C6224] animate-spin" />
    <span className="text-xs font-medium tracking-[0.14em] uppercase text-stone-500">
      Đang mở không gian trưng bày…
    </span>
  </div>
);

export default function App() {
  const [activeMainTab, setActiveMainTab] = useState<MainNavTab>('catalog');
  const [catalogSubTab, setCatalogSubTab] = useState<CatalogSubTab>('showcase');
  const [showcaseCategory, setShowcaseCategory] = useState<NewProductCategory>('all');
  const [curtainSubTab, setCurtainSubTab] = useState<CurtainSubTab>('fabric-600k');
  const [bambooSubTab, setBambooSubTab] = useState<BambooSubTab>('bamboo-artworks');
  const [serviceSubTab, setServiceSubTab] = useState<ServiceSubTab>('curtain-calculator');

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [estimatorInitialType, setEstimatorInitialType] = useState<string | undefined>(undefined);

  // Mobile Menu Drawer & Mobile Frame Preview State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileFrameMode, setIsMobileFrameMode] = useState(false);

  // Cart State (persisted in localStorage)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tuyen_hoa_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tuyen_hoa_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Unified backward-compatible section navigation
  const navigateToSection = (tabId: string) => {
    switch (tabId) {
      case 'catalog':
      case 'man-khung-1tr':
        setActiveMainTab('catalog');
        setCatalogSubTab('showcase');
        break;
      case 'products-grid':
        setActiveMainTab('catalog');
        setCatalogSubTab('products');
        break;
      case 'curtains-shades':
      case 'fabric-600k':
        setActiveMainTab('curtains-shades');
        setCurtainSubTab('fabric-600k');
        break;
      case 'motorized-curtains':
        setActiveMainTab('curtains-shades');
        setCurtainSubTab('motorized-curtains');
        break;
      case 'awning-350k':
        setActiveMainTab('curtains-shades');
        setCurtainSubTab('awning-350k');
        break;
      case 'artisanal-bamboo':
      case 'bamboo-artworks':
        setActiveMainTab('artisanal-bamboo');
        setBambooSubTab('bamboo-artworks');
        break;
      case 'bead-curtains':
        setActiveMainTab('artisanal-bamboo');
        setBambooSubTab('bead-curtains');
        break;
      case 'bespoke-services':
      case 'curtain-calculator':
        setActiveMainTab('bespoke-services');
        setServiceSubTab('curtain-calculator');
        break;
      case 'room-visualizer':
        setActiveMainTab('bespoke-services');
        setServiceSubTab('room-visualizer');
        break;
      case 'mattress-comparison':
        setActiveMainTab('bespoke-services');
        setServiceSubTab('mattress-comparison');
        break;
      case 'curtain-articles':
        setActiveMainTab('bespoke-services');
        setServiceSubTab('curtain-articles');
        break;
      case 'real-projects':
        setActiveMainTab('real-projects');
        break;
      case 'store-consult':
        setActiveMainTab('store-consult');
        break;
      default:
        setActiveMainTab('catalog');
        setCatalogSubTab('showcase');
    }
  };

  // Cart operations
  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.productId === item.productId && i.variantId === item.variantId
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + item.quantity,
        };
        return next;
      }
      return [...prev, item];
    });
    showToast(`Đã thêm "${item.productName}" vào giỏ hàng`);
  };

  const handleUpdateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, variantId);
      return;
    }
    setCartItems((prev) =>
      prev.map((it) =>
        it.productId === productId && it.variantId === variantId ? { ...it, quantity } : it
      )
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((it) => !(it.productId === productId && it.variantId === variantId))
    );
  };

  const handleQuickBuy = (product: Product, variant: ProductVariant, quantity: number = 1) => {
    const item: CartItem = {
      productId: product.id,
      productName: product.name,
      variantId: variant.id,
      variantName: variant.name,
      size: variant.size,
      price: variant.price,
      quantity: quantity,
      category: product.category,
    };
    handleAddToCart(item);
    setIsCartOpen(false);
    setSelectedProductModal(null);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (order: PlacedOrder) => {
    setCartItems([]);
    showToast(`Quý khách đã gửi yêu cầu thành công! Mã đơn: ${order.orderId}`);
  };

  const handleRequestMeasurement = (curtainType: string, note: string) => {
    const item: CartItem = {
      productId: 'survey-request',
      productName: `Đặt Lịch Tư Vấn & Khảo Sát: ${curtainType}`,
      variantId: 'free-survey',
      variantName: 'Miễn phí mang mẫu và đo đạc tận nơi',
      size: 'Ứng Hòa & Khu vực Hà Nội',
      price: 0,
      quantity: 1,
      category: 'rem-cua',
      customNote: note,
    };
    handleAddToCart(item);
    setIsCheckoutOpen(true);
  };

  // Filtered & Sorted Products (for structured product warehouse sub-tab)
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) {
        return false;
      }
      if (selectedBrand !== 'all') {
        const matchesBrand = p.brand.toLowerCase().includes(selectedBrand.toLowerCase());
        if (!matchesBrand) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesBrand = p.brand.toLowerCase().includes(q);
        const matchesSub = p.subCategory.toLowerCase().includes(q);
        const matchesSummary = p.summary.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesSub && !matchesSummary) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      const aMinPrice = a.variants[0]?.price || 0;
      const bMinPrice = b.variants[0]?.price || 0;
      if (sortBy === 'price-asc') return aMinPrice - bMinPrice;
      if (sortBy === 'price-desc') return bMinPrice - aMinPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [activeCategory, selectedBrand, searchQuery, sortBy]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToContent = () => {
    const el = document.getElementById('main-workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCall = () => {
    window.location.href = `tel:${STORE_INFO.hotline}`;
  };

  const handleSelectCategoryNav = (cat: string) => {
    setActiveMainTab('catalog');
    setActiveCategory(cat as ProductCategory);
    setSelectedBrand('all');
    if (cat === 'all') {
      setCatalogSubTab('showcase');
      setShowcaseCategory('all');
    } else {
      setCatalogSubTab('products');
    }
    scrollToContent();
  };

  const handleSelectShowcaseCategory = (cat: NewProductCategory) => {
    setActiveMainTab('catalog');
    setCatalogSubTab('showcase');
    setShowcaseCategory(cat);
    scrollToContent();
  };

  const isHomeFlagship = activeMainTab === 'catalog' && catalogSubTab === 'showcase';

  return (
    <div
      className={`w-full max-w-full overflow-x-hidden min-h-screen flex flex-col font-sans selection:bg-[#EAD9B7] selection:text-[#161412] pb-20 md:pb-0 ${
        isMobileFrameMode
          ? 'bg-stone-200 md:py-6 md:px-4 items-center'
          : 'bg-[#FAF8F4]'
      }`}
    >
      <div
        className={`w-full flex flex-col min-h-screen bg-[#FAF8F4] ${
          isMobileFrameMode
            ? 'max-w-[430px] rounded-2xl shadow-2xl border border-[#C59B4D] overflow-x-hidden pb-20 relative'
            : 'max-w-full'
        }`}
      >
        {/* Quiet-Luxury Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              className="fixed top-20 right-4 md:right-6 z-50 bg-[#161412] text-[#FAF8F4] px-4 py-3 rounded-lg shadow-xl border border-[#C5A059]/50 flex items-center gap-2.5 text-sm font-medium max-w-[90vw]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#DFC082] shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ultra-Slim Deep Obsidian Utility Bar (Hidden on very small mobile to save vertical height) */}
        <div className="hidden sm:block bg-[#161412] text-[#D2CBC0] text-[11px] py-1.5 px-4 border-b border-[#2A241F]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 truncate tracking-[0.04em]">
              <MapPin className="w-3 h-3 text-[#C8A464] shrink-0" />
              <span className="truncate">
                Showroom 3 Tầng &amp; Nhà Máy May Rèm – Chăn Ga Gối Đệm · Chợ Cháy, Ứng Hòa, Hà Nội
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="hidden lg:inline text-stone-400">
                Miễn phí mang mẫu &amp; khảo sát tận nhà
              </span>
              <span className="hidden lg:inline text-stone-700">|</span>
              <a
                href={`tel:${STORE_INFO.hotline}`}
                className="flex items-center gap-1.5 text-[#FAF8F4] hover:text-[#DFC082] font-medium font-mono tabular-nums transition-colors"
              >
                <PhoneCall className="w-3 h-3 text-[#C8A464]" />
                <span>{STORE_INFO.hotlineDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Single Unified Architectural Header & Mega-Menu */}
        <Navbar
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenInstallModal={() => setIsInstallModalOpen(true)}
          onOpenLogoModal={() => setIsLogoModalOpen(true)}
          onSelectCategory={handleSelectCategoryNav}
          onSelectTab={(tab) => {
            navigateToSection(tab);
            scrollToContent();
          }}
          onSelectShowcaseCategory={handleSelectShowcaseCategory}
          activeTab={activeMainTab}
          activeCategory={activeCategory}
          isMobileFrameMode={isMobileFrameMode}
          onToggleMobileFrameMode={() => setIsMobileFrameMode((prev) => !prev)}
        />

        {/* Mobile Menu Drawer */}
        <MobileMenuDrawer
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          onOpenInstallModal={() => setIsInstallModalOpen(true)}
          onOpenLogoModal={() => setIsLogoModalOpen(true)}
          onSelectCategory={(cat) => {
            handleSelectCategoryNav(cat);
          }}
          onSelectTab={(tab) => {
            navigateToSection(tab);
            scrollToContent();
          }}
          onOpenChat={() => setIsChatOpen(true)}
          activeCategory={activeCategory}
        />

        {/* Full-Bleed Cinematic Editorial Hero (Shown on Home; compact focus when deep in tools) */}
        {isHomeFlagship && (
          <Hero
            onExploreProducts={() => {
              navigateToSection('catalog');
              scrollToContent();
            }}
            onOpenEstimator={() => {
              navigateToSection('curtain-calculator');
              scrollToContent();
            }}
            onOpenVisualizer={() => {
              navigateToSection('room-visualizer');
              scrollToContent();
            }}
            onOpenArticles={() => {
              navigateToSection('curtain-articles');
              scrollToContent();
            }}
            onSelectMainTab={(tab) => {
              navigateToSection(tab);
              scrollToContent();
            }}
            onSelectShowcaseCategory={handleSelectShowcaseCategory}
            onRequestConsultation={() =>
              handleRequestMeasurement(
                'Tư Vấn Khảo Sát & Mang Mẫu Tận Nhà',
                'Đặt lịch từ trang chủ Ngọc Tuyến – Tuyến Hoa'
              )
            }
          />
        )}

        {/* Main Workspace — Zero Redundant Stacked Nav Bars */}
        <main
          id="main-workspace"
          className="w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16"
        >
          <AnimatePresence mode="wait">
            {/* 1. BỘ SƯU TẬP */}
            {activeMainTab === 'catalog' && (
              <motion.div key={`scene-catalog-${catalogSubTab}`} {...SCENE_TRANSITION}>
                {catalogSubTab === 'showcase' ? (
                  <CanopyAndArtisanalShowcase
                    onAddToCart={handleAddToCart}
                    onRequestMeasurement={handleRequestMeasurement}
                    onShowToast={showToast}
                    externalCategory={showcaseCategory}
                    onCategoryChange={setShowcaseCategory}
                    onOpenWarehouse={() => {
                      setCatalogSubTab('products');
                      scrollToContent();
                    }}
                  />
                ) : (
                  <Suspense fallback={<SectionFallback />}>
                    <div className="space-y-8">
                      {/* Editorial Breadcrumb Header */}
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8E0D2] pb-5">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs text-stone-500">
                            <button
                              type="button"
                              onClick={() => setCatalogSubTab('showcase')}
                              className="hover:text-[#8C6224] transition-colors cursor-pointer"
                            >
                              Trang Chủ
                            </button>
                            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                            <span className="text-[#8C6224] font-medium">
                              Kho Sản Phẩm Niêm Yết
                            </span>
                          </div>
                          <h1 className="text-3xl sm:text-4xl font-editorial font-semibold text-[#161412]">
                            Kho Đệm &amp; Nội Thất Chính Hãng
                          </h1>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCatalogSubTab('showcase')}
                          className="text-xs font-medium tracking-[0.04em] uppercase text-[#8C6224] hover:text-[#161412] transition-colors cursor-pointer self-start sm:self-auto"
                        >
                          ← Quay lại 80 Bộ Sưu Tập Thực Tế
                        </button>
                      </div>

                      {/* Minimal Hairline Filter Bar */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#EAE3D5] pb-4">
                        <div className="flex items-center gap-5 overflow-x-auto scrollbar-none pb-1 lg:pb-0">
                          {CATEGORIES.map((cat) => {
                            const active = activeCategory === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  setActiveCategory(cat.id);
                                  setSelectedBrand('all');
                                }}
                                className={`pb-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                                  active
                                    ? 'text-[#161412] border-[#9A7232] font-semibold'
                                    : 'text-stone-500 border-transparent hover:text-[#161412]'
                                }`}
                              >
                                {cat.label}{' '}
                                <span className="font-mono text-xs text-stone-400">
                                  ({cat.count})
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:w-[440px]">
                          <div className="relative flex-1">
                            <Search className="w-4 h-4 text-[#8C6224] absolute left-3 top-2.5" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Tìm đệm, rèm, chiếu trúc..."
                              className="w-full pl-9 pr-8 py-2 text-sm text-[#161412] placeholder:text-stone-400 bg-white rounded-md border border-[#DFD6C3] focus:outline-hidden focus:border-[#8C6224]"
                            />
                            {searchQuery && (
                              <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-2 text-sm text-stone-500 hover:text-[#161412]"
                              >
                                ×
                              </button>
                            )}
                          </div>

                          <select
                            value={selectedBrand}
                            onChange={(e) => setSelectedBrand(e.target.value)}
                            className="text-sm bg-white border border-[#DFD6C3] rounded-md px-3 py-2 text-[#161412] font-medium focus:outline-hidden focus:border-[#8C6224] cursor-pointer"
                          >
                            <option value="all">Tất cả thương hiệu</option>
                            <option value="everhome">Đệm Everhome</option>
                            <option value="vikosan">Đệm Vikosan</option>
                            <option value="song-hong">Đệm Sông Hồng</option>
                            <option value="everon">Đệm Everon</option>
                            <option value="kymdan">Cao su Kymdan</option>
                            <option value="tuyến hoa">Tuyến Hoa Decor</option>
                          </select>
                        </div>
                      </div>

                      {/* Product Cards Grid */}
                      {filteredProducts.length === 0 ? (
                        <div className="bg-white rounded-lg border border-[#EAE3D5] p-12 text-center space-y-3">
                          <p className="text-stone-600 text-base">
                            Không tìm thấy sản phẩm nào khớp với từ khóa tìm kiếm của Quý khách.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveCategory('all');
                              setSelectedBrand('all');
                              setSearchQuery('');
                            }}
                            className="btn-luxury-primary px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer"
                          >
                            Đặt lại bộ lọc
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                          {filteredProducts.map((product) => (
                            <ProductCard
                              key={product.id}
                              product={product}
                              onAddToCart={handleAddToCart}
                              onOpenDetails={(p) => setSelectedProductModal(p)}
                              onQuickBuy={(p, variant) => handleQuickBuy(p, variant, 1)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </Suspense>
                )}
              </motion.div>
            )}

            {/* 2. RÈM CỬA & BẠT CHE */}
            {activeMainTab === 'curtains-shades' && (
              <motion.div key="scene-curtains" {...SCENE_TRANSITION} className="space-y-8">
                <div className="border-b border-[#E8E0D2] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <button
                        type="button"
                        onClick={() => navigateToSection('catalog')}
                        className="hover:text-[#8C6224] cursor-pointer"
                      >
                        Trang Chủ
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                      <span className="text-[#8C6224] font-medium">Rèm &amp; Mành</span>
                    </div>
                    <h1 className="text-3xl font-editorial font-semibold text-[#161412]">
                      Nghệ Thuật May Đo Rèm Cửa &amp; Bạt Xếp
                    </h1>
                  </div>

                  <div className="flex items-center gap-5 overflow-x-auto scrollbar-none">
                    {[
                      { id: 'fabric-600k' as CurtainSubTab, label: 'Rèm Vải 600.000đ/m' },
                      { id: 'motorized-curtains' as CurtainSubTab, label: 'Rèm Tự Động' },
                      { id: 'awning-350k' as CurtainSubTab, label: 'Bạt Xếp 350.000đ/m²' },
                    ].map((sub) => {
                      const active = curtainSubTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setCurtainSubTab(sub.id)}
                          className={`pb-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                            active
                              ? 'text-[#161412] border-[#9A7232] font-semibold'
                              : 'text-stone-500 border-transparent hover:text-[#161412]'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => navigateToSection('bamboo-artworks')}
                      className="pb-2 text-sm font-medium whitespace-nowrap text-stone-500 border-b-2 border-transparent hover:text-[#161412] cursor-pointer"
                    >
                      Mành Tre &amp; Hạt Gỗ →
                    </button>
                  </div>
                </div>

                <Suspense fallback={<SectionFallback />}>
                  {curtainSubTab === 'fabric-600k' && (
                    <FabricCurtainShowcase600k
                      onAddToCart={handleAddToCart}
                      onRequestMeasurement={handleRequestMeasurement}
                      onShowToast={showToast}
                    />
                  )}
                  {curtainSubTab === 'motorized-curtains' && (
                    <MotorizedCurtainShowcase
                      onAddToCart={handleAddToCart}
                      onRequestMeasurement={handleRequestMeasurement}
                      onShowToast={showToast}
                    />
                  )}
                  {curtainSubTab === 'awning-350k' && (
                    <AwningCanopyShowcase350k
                      onAddToCart={handleAddToCart}
                      onRequestMeasurement={handleRequestMeasurement}
                      onShowToast={showToast}
                    />
                  )}
                </Suspense>
              </motion.div>
            )}

            {/* 3. MÀNH TRÚC & HẠT GỖ */}
            {activeMainTab === 'artisanal-bamboo' && (
              <motion.div key="scene-bamboo-hub" {...SCENE_TRANSITION} className="space-y-8">
                <div className="border-b border-[#E8E0D2] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <button
                        type="button"
                        onClick={() => navigateToSection('catalog')}
                        className="hover:text-[#8C6224] cursor-pointer"
                      >
                        Trang Chủ
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                      <span className="text-[#8C6224] font-medium">Mành Trúc &amp; Hạt Gỗ</span>
                    </div>
                    <h1 className="text-3xl font-editorial font-semibold text-[#161412]">
                      Mành Tre Nghệ Thuật &amp; Mành Hạt Phong Thủy
                    </h1>
                  </div>

                  <div className="flex items-center gap-5 overflow-x-auto scrollbar-none">
                    {[
                      { id: 'bamboo-artworks' as BambooSubTab, label: 'Mành Tre Vẽ Tranh' },
                      { id: 'bead-curtains' as BambooSubTab, label: 'Mành Hạt Gỗ & Nhựa' },
                    ].map((sub) => {
                      const active = bambooSubTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setBambooSubTab(sub.id)}
                          className={`pb-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                            active
                              ? 'text-[#161412] border-[#9A7232] font-semibold'
                              : 'text-stone-500 border-transparent hover:text-[#161412]'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => navigateToSection('fabric-600k')}
                      className="pb-2 text-sm font-medium whitespace-nowrap text-stone-500 border-b-2 border-transparent hover:text-[#161412] cursor-pointer"
                    >
                      Rèm Vải &amp; Tự Động →
                    </button>
                  </div>
                </div>

                <Suspense fallback={<SectionFallback />}>
                  {bambooSubTab === 'bamboo-artworks' && (
                    <BambooArtworkShowcase
                      onSelectForOrder={(artwork) => {
                        const numericMatch = artwork.priceEstimate.replace(/\./g, '').match(/\d+/);
                        const parsedPrice = numericMatch ? parseInt(numericMatch[0], 10) : 350000;
                        handleAddToCart({
                          productId: `bamboo-${artwork.id}`,
                          productName: `Mành Tre Vẽ Tranh: ${artwork.title} (${artwork.code})`,
                          variantId: artwork.code,
                          variantName: `Kích thước chuẩn ${artwork.standardSize}`,
                          size: artwork.standardSize,
                          price: parsedPrice,
                          quantity: 1,
                          category: 'manh-chieu',
                          customNote: `Mã tranh ${artwork.code} - Ý nghĩa: ${artwork.meaning}`,
                        });
                      }}
                      onOpenEstimator={() => {
                        setEstimatorInitialType('manh-tre-ban-cong');
                        navigateToSection('curtain-calculator');
                        scrollToContent();
                      }}
                    />
                  )}
                  {bambooSubTab === 'bead-curtains' && (
                    <BeadCurtainGallery
                      onAddToCart={handleAddToCart}
                      onRequestMeasurement={handleRequestMeasurement}
                      onOpenChat={() => setIsChatOpen(true)}
                      onShowToast={showToast}
                    />
                  )}
                </Suspense>
              </motion.div>
            )}

            {/* 4. TƯ VẤN & DỰ TOÁN */}
            {activeMainTab === 'bespoke-services' && (
              <motion.div key="scene-services" {...SCENE_TRANSITION} className="space-y-8">
                <div className="border-b border-[#E8E0D2] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <button
                        type="button"
                        onClick={() => navigateToSection('catalog')}
                        className="hover:text-[#8C6224] cursor-pointer"
                      >
                        Trang Chủ
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                      <span className="text-[#8C6224] font-medium">Tư Vấn &amp; Dự Toán</span>
                    </div>
                    <h1 className="text-3xl font-editorial font-semibold text-[#161412]">
                      Dịch Vụ Tư Vấn &amp; Dự Toán Tại Gia
                    </h1>
                  </div>

                  <div className="flex items-center gap-5 overflow-x-auto scrollbar-none">
                    {[
                      { id: 'curtain-calculator' as ServiceSubTab, label: 'Dự Toán Giá Rèm' },
                      { id: 'room-visualizer' as ServiceSubTab, label: 'Thử Phối Rèm' },
                      { id: 'mattress-comparison' as ServiceSubTab, label: 'So Sánh Đệm' },
                      { id: 'curtain-articles' as ServiceSubTab, label: 'Cẩm Nang' },
                    ].map((sub) => {
                      const active = serviceSubTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setServiceSubTab(sub.id)}
                          className={`pb-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                            active
                              ? 'text-[#161412] border-[#9A7232] font-semibold'
                              : 'text-stone-500 border-transparent hover:text-[#161412]'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Suspense fallback={<SectionFallback />}>
                  {serviceSubTab === 'curtain-calculator' && (
                    <CurtainEstimator
                      onAddToCart={handleAddToCart}
                      onRequestMeasurement={handleRequestMeasurement}
                      initialCurtainTypeId={estimatorInitialType}
                    />
                  )}
                  {serviceSubTab === 'room-visualizer' && <RoomVisualizer />}
                  {serviceSubTab === 'mattress-comparison' && (
                    <MattressComparison
                      onSelectBrand={(brand) => {
                        setSelectedBrand(brand);
                        setActiveCategory('dem');
                        setActiveMainTab('catalog');
                        setCatalogSubTab('products');
                        scrollToContent();
                      }}
                    />
                  )}
                  {serviceSubTab === 'curtain-articles' && (
                    <CurtainGuideArticles
                      onSelectEstimator={(estimatorId) => {
                        setEstimatorInitialType(estimatorId);
                        setServiceSubTab('curtain-calculator');
                        scrollToContent();
                      }}
                      onRequestMeasurement={handleRequestMeasurement}
                      onOpenChat={() => setIsChatOpen(true)}
                      onShowToast={showToast}
                    />
                  )}
                </Suspense>
              </motion.div>
            )}

            {/* 5. CÔNG TRÌNH THỰC TẾ */}
            {activeMainTab === 'real-projects' && (
              <motion.div key="scene-projects" {...SCENE_TRANSITION} className="space-y-6">
                <div className="border-b border-[#E8E0D2] pb-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500">
                    <button
                      type="button"
                      onClick={() => navigateToSection('catalog')}
                      className="hover:text-[#8C6224] cursor-pointer"
                    >
                      Trang Chủ
                    </button>
                    <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                    <span className="text-[#8C6224] font-medium">Công Trình Thực Tế</span>
                  </div>
                  <h1 className="text-3xl font-editorial font-semibold text-[#161412]">
                    Hồ Sơ Công Trình Thi Công Thực Tế
                  </h1>
                </div>
                <Suspense fallback={<SectionFallback />}>
                  <RealProjectsGallery
                    onRequestMeasurement={handleRequestMeasurement}
                    onOpenChat={() => setIsChatOpen(true)}
                  />
                </Suspense>
              </motion.div>
            )}

            {/* 6. SHOWROOM & NHÀ MÁY */}
            {activeMainTab === 'store-consult' && (
              <motion.div key="scene-store" {...SCENE_TRANSITION}>
                <StoreLocationAndTrust embedded />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Unified Desktop Floating Concierge Dock */}
        <div className="hidden md:block">
          <FloatingContact onOpenChat={() => setIsChatOpen(true)} isChatOpen={isChatOpen} />
        </div>

        {/* Mobile Fixed Bottom Navigation Bar */}
        <MobileBottomNav
          activeTab={activeMainTab}
          onSelectTab={(tab) => {
            navigateToSection(tab);
            scrollToContent();
          }}
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenCall={handleOpenCall}
          onOpenChat={() => setIsChatOpen(true)}
          forceVisible={isMobileFrameMode}
        />

        {/* Tuyen Hoa Concierge Chatbox */}
        <TuyenHoaChatbox
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          onOpen={() => setIsChatOpen(true)}
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => setSelectedProductModal(p)}
          onRequestMeasurement={handleRequestMeasurement}
          hideFloatingTrigger
        />

        {/* Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onProceedToCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />

        {/* Lazy-loaded Modals */}
        <Suspense fallback={null}>
          {selectedProductModal && (
            <ProductDetailModal
              product={selectedProductModal}
              onClose={() => setSelectedProductModal(null)}
              onAddToCart={handleAddToCart}
              onQuickBuy={handleQuickBuy}
            />
          )}

          {isCheckoutOpen && (
            <CheckoutModal
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
              items={cartItems}
              onOrderSuccess={handleOrderSuccess}
            />
          )}

          {isInstallModalOpen && (
            <PWAInstallModal
              isOpen={isInstallModalOpen}
              onClose={() => setIsInstallModalOpen(false)}
            />
          )}

          {isLogoModalOpen && (
            <LogoModal
              isOpen={isLogoModalOpen}
              onClose={() => setIsLogoModalOpen(false)}
            />
          )}
        </Suspense>

        {/* Dark Obsidian Showroom & Factory Atelier Band (Full-Width Contrast Rhythm) */}
        {activeMainTab !== 'store-consult' && <StoreLocationAndTrust />}

        {/* Dark Obsidian Luxury Footer */}
        <Footer
          onSelectCategory={handleSelectCategoryNav}
          onSelectTab={(tab) => {
            navigateToSection(tab);
            scrollToContent();
          }}
          onOpenLogoModal={() => setIsLogoModalOpen(true)}
        />
      </div>
    </div>
  );
}
