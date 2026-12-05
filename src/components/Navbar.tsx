import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShoppingBag, Menu, ChevronDown, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface DropdownLink {
  label: string;
  description: string;
  targetTab: string;
  showcaseCategory?: 'all' | 'man-khung-1tr' | 'cong-trinh-video' | 'tuong-ngoc-tuyen';
}

interface NavMenuItem {
  id: string;
  label: string;
  targetTab: string;
  dropdown?: {
    kicker: string;
    links: DropdownLink[];
  };
}

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
  onOpenChat?: () => void;
  onOpenInstallModal?: () => void;
  onOpenLogoModal?: () => void;
  onSelectCategory: (category: string) => void;
  onSelectTab?: (tab: string) => void;
  onSelectShowcaseCategory?: (
    cat: 'all' | 'man-khung-1tr' | 'cong-trinh-video' | 'tuong-ngoc-tuyen'
  ) => void;
  activeTab?: string;
  activeCategory: string;
  isMobileFrameMode?: boolean;
  onToggleMobileFrameMode?: () => void;
}

const MENU_ITEMS: NavMenuItem[] = [
  {
    id: 'catalog',
    label: 'Bộ Sưu Tập',
    targetTab: 'catalog',
    dropdown: {
      kicker: 'Không Gian Trưng Bày Chính',
      links: [
        {
          label: '80 Bộ Sưu Tập Thực Tế',
          description: 'Chăn ga lụa Tencel, đệm chính hãng, phông rèm & showroom',
          targetTab: 'catalog',
          showcaseCategory: 'all',
        },
        {
          label: 'Đệm · Chăn Ga · Màn Khung',
          description: 'Lụa Tencel Gấm Jacquard 22 màu, đệm ELAN & màn khung',
          targetTab: 'catalog',
          showcaseCategory: 'man-khung-1tr',
        },
        {
          label: 'Kho Sản Phẩm Niêm Yết',
          description: 'Tra cứu nhanh theo thương hiệu Everhome, Vikosan, Sông Hồng, Kymdan',
          targetTab: 'products-grid',
        },
        {
          label: 'Đặc Sản Tương Ngọc Tuyến',
          description: 'Xưởng tương truyền thống ủ chum sành 100% tự nhiên',
          targetTab: 'catalog',
          showcaseCategory: 'tuong-ngoc-tuyen',
        },
      ],
    },
  },
  {
    id: 'curtains-shades',
    label: 'Rèm & Mành',
    targetTab: 'curtains-shades',
    dropdown: {
      kicker: 'Nghệ Thuật May Đo Rèm & Mành',
      links: [
        {
          label: 'Rèm Vải Cản Sáng Cao Cấp',
          description: 'May đo hoàn thiện chuẩn 2,5 độ nhún từ 600.000đ/m',
          targetTab: 'fabric-600k',
        },
        {
          label: 'Rèm Tự Động Thông Minh',
          description: 'Động cơ êm ái, điều khiển từ xa & tích hợp nhà thông minh',
          targetTab: 'motorized-curtains',
        },
        {
          label: 'Bạt Xếp Di Động Ngoài Trời',
          description: 'Che nắng mưa sân vườn & hiên nhà từ 350.000đ/m²',
          targetTab: 'awning-350k',
        },
        {
          label: 'Mành Tre Vẽ Tranh Phong Thủy',
          description: '50 tác phẩm vẽ sơn dầu thủ công chuẩn Thước Lỗ Ban',
          targetTab: 'bamboo-artworks',
        },
        {
          label: 'Mành Hạt Gỗ & Hạt Nhựa',
          description: 'Mành hạt kết tranh cho phòng thờ & không gian cổ điển',
          targetTab: 'bead-curtains',
        },
      ],
    },
  },
  {
    id: 'bespoke-services',
    label: 'Tư Vấn',
    targetTab: 'bespoke-services',
    dropdown: {
      kicker: 'Dịch Vụ Tư Vấn & Dự Toán Tận Tâm',
      links: [
        {
          label: 'Dự Toán Giá Rèm Theo Mét',
          description: 'Ước tính chi phí chính xác theo kích thước cửa nhà Quý khách',
          targetTab: 'curtain-calculator',
        },
        {
          label: 'Thử Phối Rèm Trong Phòng',
          description: 'Xem trước màu sắc rèm hài hòa với nội thất không gian',
          targetTab: 'room-visualizer',
        },
        {
          label: 'So Sánh Các Dòng Đệm',
          description: 'Đối chiếu độ đàn hồi, cấu tạo & thời hạn bảo hành chính hãng',
          targetTab: 'mattress-comparison',
        },
        {
          label: 'Cẩm Nang Chọn Mẫu',
          description: 'Kinh nghiệm chọn vải rèm, kích thước chuẩn & cách bảo quản',
          targetTab: 'curtain-articles',
        },
      ],
    },
  },
  {
    id: 'real-projects',
    label: 'Công Trình',
    targetTab: 'real-projects',
  },
  {
    id: 'store-consult',
    label: 'Showroom',
    targetTab: 'store-consult',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenMobileMenu,
  onOpenLogoModal,
  onSelectCategory,
  onSelectTab,
  onSelectShowcaseCategory,
  activeTab = 'catalog',
}) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = (id: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdownId(id);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
    }, 160);
  };

  const handleDropdownSelect = (link: DropdownLink) => {
    setOpenDropdownId(null);
    if (link.showcaseCategory && onSelectShowcaseCategory) {
      onSelectShowcaseCategory(link.showcaseCategory);
      return;
    }
    if (onSelectTab) {
      onSelectTab(link.targetTab);
    }
  };

  const isNavItemActive = (item: NavMenuItem) => {
    if (item.id === 'curtains-shades') {
      return activeTab === 'curtains-shades' || activeTab === 'artisanal-bamboo';
    }
    return activeTab === item.id;
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/96 backdrop-blur-xl border-b border-[#E3DDD2] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2.5 md:gap-8 h-[60px] sm:h-20">
          {/* Mobile Left: Hamburger + Bespoke Brand Crest */}
          <div className="flex items-center gap-2.5 sm:gap-3 md:hidden min-w-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="min-w-[40px] min-h-[40px] -ml-1 flex items-center justify-center rounded-md text-[#11382B] bg-[#FAF7F2] border border-[#E3DDD2] hover:bg-[#F1EAE0] transition-colors shrink-0 cursor-pointer"
              aria-label="Mở menu điều hướng"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenLogoModal ? onOpenLogoModal : undefined}
              className="hover:opacity-90 transition-opacity text-left cursor-pointer min-w-0"
              title="Xem & tải biểu trưng thương hiệu Ngọc Tuyến – Tuyến Hoa"
            >
              <BrandLogo variant="nav-mobile" />
            </button>
          </div>

          {/* Desktop Zone 1: Bespoke Monogram Crest + Editorial Wordmark */}
          <button
            type="button"
            onClick={onOpenLogoModal ? onOpenLogoModal : undefined}
            className="hidden md:inline-flex items-center shrink-0 hover:opacity-90 transition-opacity text-left cursor-pointer whitespace-nowrap"
            title="Xem & tải biểu trưng thương hiệu Ngọc Tuyến – Tuyến Hoa"
          >
            <BrandLogo variant="nav" />
          </button>

          {/* Desktop Zone 2: 5 Clean Single-Line Architectural Links with Editorial Mega-Dropdowns */}
          <nav
            aria-label="Menu chính"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13.5px] font-medium text-[#4A5E56]"
          >
            {MENU_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const hasDropdown = Boolean(item.dropdown);
              const isOpen = openDropdownId === item.id;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasDropdown && handleMouseEnter(item.id)}
                  onMouseLeave={() => hasDropdown && handleMouseLeave()}
                >
                  <button
                    type="button"
                    aria-expanded={hasDropdown ? isOpen : undefined}
                    data-active={active || isOpen ? 'true' : undefined}
                    onClick={() => {
                      if (item.id === 'catalog' && !isOpen) {
                        onSelectCategory('all');
                        setOpenDropdownId(null);
                      } else if (onSelectTab) {
                        onSelectTab(item.targetTab);
                        setOpenDropdownId(null);
                      }
                    }}
                    className={`luxury-underline group flex items-center gap-1.5 py-2.5 tracking-[0.015em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active || isOpen
                        ? 'text-[#11382B] font-semibold'
                        : 'text-[#4A5E56] hover:text-[#11382B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#842029] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>

                  {/* Architectural Mega-Dropdown Panel */}
                  <AnimatePresence>
                    {hasDropdown && isOpen && item.dropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 w-[340px] lg:w-[370px]"
                      >
                        <div className="bg-white border border-[#E3DDD2] rounded-lg shadow-[0_24px_48px_-16px_rgba(17,56,43,0.16)] overflow-hidden">
                          <div className="px-5 py-3 bg-[#FAF7F2] border-b border-[#EDE6DA] text-[10px] uppercase tracking-[0.18em] font-semibold text-[#842029]">
                            {item.dropdown.kicker}
                          </div>
                          <div className="divide-y divide-[#F2ECE2]">
                            {item.dropdown.links.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => handleDropdownSelect(sub)}
                                className="w-full px-5 py-3.5 text-left hover:bg-[#FAF7F2] transition-colors flex items-start justify-between gap-3 group/sub cursor-pointer"
                              >
                                <div className="space-y-0.5">
                                  <div className="text-[13.5px] font-semibold text-[#11382B] group-hover/sub:text-[#842029] transition-colors">
                                    {sub.label}
                                  </div>
                                  <div className="text-[11.5px] text-stone-500 leading-snug">
                                    {sub.description}
                                  </div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-[#842029] opacity-0 -translate-x-1 group-hover/sub:opacity-100 group-hover/sub:translate-x-0 transition-all shrink-0 mt-1" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Single Authoritative Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-luxury-primary relative flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] px-3 sm:px-5 py-2 text-xs sm:text-[13px] font-medium tracking-[0.02em] rounded-md active:scale-98 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Xem giỏ hàng"
            >
              <ShoppingBag className="w-4 h-4 text-[#DFB96E]" />
              <span>Giỏ Hàng</span>
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#842029] text-white text-[11px] font-semibold font-mono tabular-nums flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
