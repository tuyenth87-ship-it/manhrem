import React from 'react';
import { ShoppingBag, Menu } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
  onOpenChat?: () => void;
  onOpenInstallModal?: () => void;
  onOpenLogoModal?: () => void;
  onSelectCategory: (category: string) => void;
  onSelectTab?: (tab: string) => void;
  activeCategory: string;
  isMobileFrameMode?: boolean;
  onToggleMobileFrameMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenMobileMenu,
  onOpenLogoModal,
  onSelectCategory,
  onSelectTab,
  activeCategory,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-[#E8E0D2] shadow-[0_4px_24px_-14px_rgba(24,22,21,0.06)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16 sm:h-20">
          {/* Mobile Left: Hamburger Menu Button & Mobile Brand Logo */}
          <div className="flex items-center gap-2.5 md:hidden min-w-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="min-w-[40px] min-h-[40px] -ml-1 flex items-center justify-center rounded-xl text-[#181615] bg-[#FAF8F5] border border-[#E5DEC9] hover:bg-[#F3EDE2] transition-colors shrink-0 cursor-pointer"
              aria-label="Mở menu danh mục"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenLogoModal ? onOpenLogoModal : undefined}
              className="hover:opacity-90 transition-opacity text-left cursor-pointer shrink-0"
              title="Bấm để xem logo thương hiệu Tuyến Hoa"
            >
              <BrandLogo variant="nav-mobile" showSubtitle={false} />
            </button>
          </div>

          {/* Desktop Zone 1: Clean Brand Lockup */}
          <button
            type="button"
            onClick={onOpenLogoModal ? onOpenLogoModal : undefined}
            className="hidden md:inline-block shrink-0 hover:opacity-90 transition-opacity text-left cursor-pointer whitespace-nowrap"
            title="Bấm để xem & tải logo thương hiệu Ngọc Tuyến – Tuyến Hoa"
          >
            <BrandLogo variant="nav" showSubtitle={false} />
          </button>

          {/* Desktop Zone 2: 5 Concise Single-Line Architectural Navigation Links */}
          <nav
            aria-label="Danh mục chính"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-stone-600"
          >
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeCategory === 'all'
                  ? 'text-[#181615] font-semibold border-[#9A7232]'
                  : 'border-transparent hover:text-[#181615] hover:border-[#D8CBB5]'
              }`}
            >
              Bộ Sưu Tập
            </button>
            {onSelectTab && (
              <>
                <button
                  type="button"
                  onClick={() => onSelectTab('man-khung-1tr')}
                  className="py-2 text-stone-600 hover:text-[#181615] border-b-2 border-transparent hover:border-[#D8CBB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Chăn Lụa · Đệm
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('fabric-600k')}
                  className="py-2 text-stone-600 hover:text-[#181615] border-b-2 border-transparent hover:border-[#D8CBB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Rèm Cửa
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('bamboo-artworks')}
                  className="py-2 text-stone-600 hover:text-[#181615] border-b-2 border-transparent hover:border-[#D8CBB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Mành Trúc
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('real-projects')}
                  className="hidden lg:inline-block py-2 text-stone-600 hover:text-[#181615] border-b-2 border-transparent hover:border-[#D8CBB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Công Trình
                </button>
              </>
            )}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-luxury-primary relative flex items-center justify-center gap-2 min-h-[42px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-xl active:scale-98 whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Xem giỏ hàng"
            >
              <ShoppingBag className="w-4 h-4 text-[#DFC082]" />
              <span>Giỏ Hàng</span>
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#9A7232] text-white text-xs font-semibold font-mono tabular-nums flex items-center justify-center">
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
