import React, { useState } from 'react';
import { Phone, MessageCircle, Headphones, X } from 'lucide-react';
import { STORE_INFO } from '../data/products';

interface FloatingContactProps {
  onOpenChat?: () => void;
  isChatOpen?: boolean;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({
  onOpenChat,
  isChatOpen = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (isChatOpen) return null;

  return (
    <aside
      aria-label="Hỗ trợ khách hàng Ngọc Tuyến – Tuyến Hoa"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2"
    >
      {isExpanded && (
        <div className="bg-white/98 backdrop-blur-md border border-[#DFD6C3] rounded-lg shadow-[0_24px_48px_-16px_rgba(19,17,15,0.2)] p-2 flex flex-col gap-1 min-w-[224px]">
          <a
            href={`tel:${STORE_INFO.hotline}`}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FBF9F5] text-[#13110F] hover:text-[#8B672E] transition-colors text-xs sm:text-sm font-medium"
          >
            <Phone className="w-4 h-4 text-[#8B672E] shrink-0" />
            <div>
              <div className="text-[11px] text-stone-500">Gọi trực tiếp</div>
              <div className="font-mono font-semibold tabular-nums">
                {STORE_INFO.hotlineDisplay}
              </div>
            </div>
          </a>

          <a
            href={STORE_INFO.zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FBF9F5] text-[#13110F] hover:text-[#8B672E] transition-colors text-xs sm:text-sm font-medium border-t border-[#EFE9DC]"
          >
            <MessageCircle className="w-4 h-4 text-[#8B672E] shrink-0" />
            <div>
              <div className="text-[11px] text-stone-500">Nhắn Zalo báo giá</div>
              <div className="font-medium">Zalo Ngọc Tuyến – Tuyến Hoa</div>
            </div>
          </a>

          {onOpenChat && (
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                onOpenChat();
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FBF9F5] text-[#13110F] hover:text-[#8B672E] transition-colors text-xs sm:text-sm font-medium text-left border-t border-[#EFE9DC] cursor-pointer"
            >
              <Headphones className="w-4 h-4 text-[#8B672E] shrink-0" />
              <div>
                <div className="text-[11px] text-stone-500">Hỏi đáp nhanh</div>
                <div className="font-medium">Tư Vấn Trực Tuyến</div>
              </div>
            </button>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="btn-luxury-primary px-4 py-2.5 rounded-md flex items-center gap-2 cursor-pointer shadow-lg"
      >
        {isExpanded ? (
          <>
            <X className="w-4 h-4 text-[#D9BA7C]" />
            <span className="text-xs sm:text-sm font-medium text-[#FBF9F5]">Đóng Hỗ Trợ</span>
          </>
        ) : (
          <>
            <Headphones className="w-4 h-4 text-[#D9BA7C]" />
            <span className="text-xs sm:text-sm font-medium text-[#FBF9F5]">
              Hỗ Trợ &amp; Báo Giá
            </span>
          </>
        )}
      </button>
    </aside>
  );
};
