import React from 'react';
import { LayoutGrid, Blinds, Palette, Ruler, PhoneCall } from 'lucide-react';
import { STORE_INFO } from '../data/products';

interface MobileBottomNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCall: () => void;
  onOpenChat: () => void;
  forceVisible?: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenCall,
  forceVisible = false,
}) => {
  const navItems = [
    { id: 'catalog', label: 'Bộ Sưu Tập', icon: LayoutGrid },
    { id: 'curtains-shades', label: 'Rèm & Bạt', icon: Blinds },
    { id: 'artisanal-bamboo', label: 'Mành Trúc', icon: Palette },
    { id: 'bespoke-services', label: 'Dự Toán', icon: Ruler },
  ];

  return (
    <nav
      aria-label="Thanh điều hướng di động Ngọc Tuyến – Tuyến Hoa"
      className={`fixed bottom-0 left-0 right-0 z-40 bg-[#FBF9F5]/96 backdrop-blur-xl border-t border-[#E6DFD2] shadow-[0_-8px_28px_-14px_rgba(19,17,15,0.12)] pb-safe ${
        forceVisible ? 'max-w-[430px] mx-auto rounded-b-2xl' : 'md:hidden'
      }`}
    >
      <div className="grid grid-cols-5 items-center h-[60px] px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center min-h-[48px] transition-colors active:scale-95 cursor-pointer ${
                isActive ? 'text-[#13110F] font-semibold' : 'text-stone-500 font-medium hover:text-[#13110F]'
              }`}
            >
              <div className="relative flex flex-col items-center">
                <Icon
                  className={`w-5 h-5 transition-colors ${isActive ? 'text-[#8B672E]' : 'text-stone-500'}`}
                />
                {isActive && (
                  <span className="w-4 h-[2px] rounded-full bg-[#B69152] mt-1" />
                )}
              </div>
              <span className={`text-[11px] whitespace-nowrap ${isActive ? 'mt-0.5' : 'mt-1'}`}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Direct Hotline Call */}
        <button
          type="button"
          onClick={onOpenCall}
          title={`Gọi ngay ${STORE_INFO.hotlineDisplay}`}
          className="flex flex-col items-center justify-center min-h-[48px] transition-colors active:scale-95 text-[#13110F] cursor-pointer"
        >
          <div className="w-8 h-8 rounded-md bg-[#13110F] text-[#D9BA7C] flex items-center justify-center shadow-xs">
            <PhoneCall className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-medium mt-0.5 whitespace-nowrap text-[#8B672E]">
            Gọi Ngay
          </span>
        </button>
      </div>
    </nav>
  );
};
