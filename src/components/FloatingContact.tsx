import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export const FloatingContact: React.FC = () => {
  return (
    <aside
      aria-label="Kênh liên hệ nhanh Tuyến Hoa"
      className="fixed bottom-18 right-5 z-40 flex flex-col items-end gap-2"
    >
      {/* Zalo Button */}
      <a
        href={STORE_INFO.zaloUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 px-3.5 py-2 bg-white/95 backdrop-blur-md hover:bg-[#FAF6EE] text-[#181615] border border-[#D8CBB5] rounded-xl shadow-sm transition-colors text-xs sm:text-sm font-medium"
        title="Chat Zalo với cửa hàng Tuyến Hoa"
      >
        <MessageCircle className="w-3.5 h-3.5 text-[#8C6224]" />
        <span>Zalo Báo Giá</span>
      </a>

      {/* Direct Call Button */}
      <a
        href={`tel:${STORE_INFO.hotline}`}
        className="flex items-center gap-1.5 px-3.5 py-2 bg-white/95 backdrop-blur-md hover:bg-[#FAF6EE] text-[#181615] border border-[#D8CBB5] rounded-xl shadow-sm transition-colors text-xs sm:text-sm font-medium"
        title="Gọi hotline cửa hàng Tuyến Hoa"
      >
        <Phone className="w-3.5 h-3.5 text-[#8C6224]" />
        <span className="font-mono tabular-nums">{STORE_INFO.hotlineDisplay}</span>
      </a>
    </aside>
  );
};
