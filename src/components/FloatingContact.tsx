import React, { useState } from 'react';
import { Phone, MessageCircle, Headphones, X, Navigation } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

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
        <div className="bg-white/98 backdrop-blur-md border border-[#DCD4C6] rounded-lg shadow-[0_24px_48px_-16px_rgba(17,56,43,0.2)] p-2 flex flex-col gap-1 min-w-[232px]">
          <a
            href={`tel:${STORE_INFO.hotline}`}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FAF7F2] text-[#11382B] hover:text-[#842029] transition-colors text-xs sm:text-sm font-medium"
          >
            <Phone className="w-4 h-4 text-[#842029] shrink-0" />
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
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FAF7F2] text-[#11382B] hover:text-[#842029] transition-colors text-xs sm:text-sm font-medium border-t border-[#EFE9DC]"
          >
            <MessageCircle className="w-4 h-4 text-[#842029] shrink-0" />
            <div>
              <div className="text-[11px] text-stone-500">Nhắn Zalo báo giá</div>
              <div className="font-medium">Zalo Ngọc Tuyến – Tuyến Hoa</div>
            </div>
          </a>

          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FAF7F2] text-[#11382B] hover:text-[#842029] transition-colors text-xs sm:text-sm font-medium border-t border-[#EFE9DC]"
          >
            <Navigation className="w-4 h-4 text-[#842029] shrink-0" />
            <div>
              <div className="text-[11px] text-stone-500">Đường đi Showroom</div>
              <div className="font-medium">Mở Google Maps</div>
            </div>
          </a>

          <a
            href={STORE_INFO.linkedAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="floating-contact-linked-app"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FAF7F2] text-[#11382B] hover:text-[#842029] transition-colors text-xs sm:text-sm font-medium border-t border-[#EFE9DC]"
          >
            <Headphones className="w-4 h-4 text-[#842029] shrink-0" />
            <div>
              <div className="text-[11px] text-stone-500">Cổng trực tuyến</div>
              <div className="font-medium">Ứng Dụng Tuyến Hoa</div>
            </div>
          </a>

          {onOpenChat && (
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                onOpenChat();
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md hover:bg-[#FAF7F2] text-[#11382B] hover:text-[#842029] transition-colors text-xs sm:text-sm font-medium text-left border-t border-[#EFE9DC] cursor-pointer"
            >
              <Headphones className="w-4 h-4 text-[#842029] shrink-0" />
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
            <X className="w-4 h-4 text-[#DFB96E]" />
            <span className="text-xs sm:text-sm font-medium text-[#FAF7F2]">Đóng Hỗ Trợ</span>
          </>
        ) : (
          <>
            <Headphones className="w-4 h-4 text-[#DFB96E]" />
            <span className="text-xs sm:text-sm font-medium text-[#FAF7F2]">
              Hỗ Trợ &amp; Báo Giá
            </span>
          </>
        )}
      </button>
    </aside>
  );
};
