import React from 'react';
import {
  X,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
  Ruler,
  Camera,
  Smartphone,
  Blinds,
  Palette,
  BookOpen,
  Scale,
  Navigation,
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';
import { ProductCategory } from '../types/store';
import { BrandLogo } from './BrandLogo';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: ProductCategory) => void;
  onSelectTab: (tab: string) => void;
  onOpenChat?: () => void;
  onOpenInstallModal?: () => void;
  onOpenLogoModal?: () => void;
  activeCategory: string;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  onSelectCategory,
  onSelectTab,
  onOpenChat,
  onOpenInstallModal,
  onOpenLogoModal,
  activeCategory,
}) => {
  if (!isOpen) return null;

  const sectionShortcuts = [
    {
      tab: 'curtains-shades',
      title: 'Rèm Cửa & Bạt Xếp',
      subtitle: 'Rèm vải 600.000đ/m · Tự động · Bạt xếp',
      icon: Blinds,
    },
    {
      tab: 'artisanal-bamboo',
      title: 'Mành Trúc & Hạt Gỗ',
      subtitle: 'Tranh phong thủy · Mành hạt gỗ & nhựa',
      icon: Palette,
    },
    {
      tab: 'real-projects',
      title: 'Công Trình Thực Tế',
      subtitle: 'Hình ảnh thi công tại Ứng Hòa & Hà Nội',
      icon: Camera,
    },
    {
      tab: 'curtain-articles',
      title: 'Cẩm Nang Chọn Mẫu',
      subtitle: 'Tư vấn chất liệu, kích cỡ & bảo quản',
      icon: BookOpen,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0B261D]/55 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Quiet-Luxury Drawer */}
      <div className="fixed inset-y-0 left-0 max-w-[85%] w-80 bg-[#FAF7F2] shadow-2xl flex flex-col justify-between overflow-y-auto border-r border-[#E3DDD2]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E3DDD2] bg-white flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (onOpenLogoModal) {
                onClose();
                onOpenLogoModal();
              }
            }}
            className="text-left cursor-pointer hover:opacity-90 transition-opacity"
            title="Xem biểu trưng thương hiệu Ngọc Tuyến – Tuyến Hoa"
          >
            <BrandLogo variant="drawer" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh mục"
            className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-[#E3DDD2] text-[#11382B] flex items-center justify-center hover:bg-[#F1EAE0] transition-colors shrink-0 ml-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Body */}
        <div className="p-4 space-y-5 flex-1">
          {/* Primary Sections */}
          <div className="space-y-1.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#842029] px-1 mb-2">
              Không Gian Trưng Bày
            </h3>
            {sectionShortcuts.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.tab);
                    onClose();
                  }}
                  className="w-full p-3 bg-white hover:bg-[#FAF7F2] rounded-xl text-left flex items-center justify-between border border-[#E3DDD2] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#FAF7F2] border border-[#E3DDD2] text-[#842029] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#11382B] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-stone-500 truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Bespoke Advisory Quick Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSelectTab('curtain-calculator');
                onClose();
              }}
              className="p-3.5 bg-white hover:bg-[#FAF7F2] border border-[#E3DDD2] rounded-xl text-left space-y-1 transition-colors cursor-pointer"
            >
              <Ruler className="w-4 h-4 text-[#842029]" />
              <div className="text-xs font-semibold text-[#11382B]">Dự Toán Rèm</div>
              <div className="text-[11px] text-stone-500">Tính nhanh theo mét</div>
            </button>

            <button
              type="button"
              onClick={() => {
                if (onOpenChat) {
                  onClose();
                  onOpenChat();
                } else {
                  onSelectTab('mattress-comparison');
                  onClose();
                }
              }}
              className="p-3.5 bg-[#11382B] hover:bg-[#194E3C] border border-[#11382B] rounded-xl text-left space-y-1 text-[#FAF7F2] transition-colors cursor-pointer"
            >
              {onOpenChat ? (
                <>
                  <MessageCircle className="w-4 h-4 text-[#DFB96E]" />
                  <div className="text-xs font-semibold text-white">Tư Vấn Trực Tuyến</div>
                  <div className="text-[11px] text-[#C5D8CF]">Hỏi giá đệm &amp; rèm</div>
                </>
              ) : (
                <>
                  <Scale className="w-4 h-4 text-[#DFB96E]" />
                  <div className="text-xs font-semibold text-white">So Sánh Đệm</div>
                  <div className="text-[11px] text-[#C5D8CF]">Chọn dòng phù hợp</div>
                </>
              )}
            </button>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#842029] px-1 mb-2">
              Danh Mục Sản Phẩm
            </h3>
            <div className="space-y-1 bg-white p-1.5 rounded-xl border border-[#E3DDD2]">
              {[
                { id: 'all', label: 'Tất cả bộ sưu tập' },
                { id: 'dem', label: 'Đệm chính hãng' },
                { id: 'rem-cua', label: 'Mành rèm cửa & tổ ong' },
                { id: 'manh-chieu', label: 'Chiếu trúc & mành tre' },
                { id: 'chan-ga-goi', label: 'Chăn ga gối lụa Tencel' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id as ProductCategory);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#11382B] text-[#FAF7F2]'
                      : 'text-[#2D473D] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              ))}
            </div>
          </div>

          {/* Discreet PWA Install Link */}
          {onOpenInstallModal && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInstallModal();
              }}
              className="w-full p-3 bg-white hover:bg-[#FAF7F2] text-[#11382B] rounded-xl text-left flex items-center justify-between border border-[#E3DDD2] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4 text-[#842029] shrink-0" />
                <div>
                  <div className="text-xs font-semibold">Lưu Ứng Dụng Vào Màn Hình</div>
                  <div className="text-[11px] text-stone-500">Truy cập nhanh trên điện thoại</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </button>
          )}

          {/* Direct Link to Linked AI Studio App */}
          <a
            href={STORE_INFO.linkedAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="mobile-drawer-linked-app"
            className="w-full p-3 bg-white hover:bg-[#FAF7F2] text-[#11382B] rounded-xl text-left flex items-center justify-between border border-[#C59643]/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Smartphone className="w-4 h-4 text-[#842029] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">
                  Ứng Dụng Nội Thất Thông Minh Tuyến Hoa
                </div>
                <div className="text-[11px] text-stone-500 truncate">
                  Mở ứng dụng trực tuyến &amp; trợ lý thông minh
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#842029] shrink-0" />
          </a>

          {/* Store Info + Google Maps */}
          <div className="p-3.5 bg-white rounded-xl border border-[#E3DDD2] space-y-2.5 text-xs text-stone-600">
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-[#11382B] hover:text-[#842029] font-medium transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#842029] shrink-0 mt-0.5" />
              <span className="underline underline-offset-2">
                Chợ Cháy, Huyện Ứng Hòa, Hà Nội (Mở Google Maps)
              </span>
            </a>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#842029] shrink-0" />
              <span>06:30 – 21:00 tất cả các ngày</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#842029] shrink-0" />
              <span>Miễn phí mang mẫu &amp; đo đạc tận nhà</span>
            </div>
          </div>
        </div>

        {/* Footer Direct Concierge CTA */}
        <div className="p-4 border-t border-[#E3DDD2] bg-white space-y-2">
          <a
            href={`tel:${STORE_INFO.hotline}`}
            className="btn-luxury-primary w-full flex items-center justify-center gap-2 py-3 rounded-md text-xs font-medium"
          >
            <Phone className="w-4 h-4 text-[#DFB96E]" />
            <span className="font-mono tabular-nums">Hotline: {STORE_INFO.hotlineDisplay}</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-outline flex items-center justify-center gap-1.5 py-2.5 rounded-md text-xs font-medium"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Chỉ Đường</span>
            </a>

            <a
              href={STORE_INFO.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-luxury-outline flex items-center justify-center gap-1.5 py-2.5 rounded-md text-xs font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Zalo Shop</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
