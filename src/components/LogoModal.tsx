import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ShieldCheck } from 'lucide-react';
import { NgocTuyenCrest } from './BrandLogo';
import { STORE_INFO } from '../data/products';

interface LogoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogoModal: React.FC<LogoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadLogo = (variant: 'dark' | 'light') => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = variant === 'dark';

    // Background
    ctx.fillStyle = isDark ? '#141210' : '#FAF8F4';
    ctx.fillRect(0, 0, 1200, 1200);

    // Subtle Outer Architectural Hairline Border
    ctx.strokeStyle = isDark ? 'rgba(223,192,130,0.28)' : 'rgba(140,98,36,0.25)';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, 1072, 1072);

    // Draw Bespoke SVG Crest centered cleanly
    const svgString = `
      <svg xmlns="http://www.w3.org/2000/svg" width="460" height="460" viewBox="0 0 64 64">
        <polygon points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20" fill="#161412" stroke="#DFC082" stroke-width="1.6"/>
        <polygon points="22,8 42,8 56,22 56,42 42,56 22,56 8,42 8,22" fill="none" stroke="#A88444" stroke-width="0.9" stroke-opacity="0.85"/>
        <path d="M32 12.2C33.4 14.4 33.4 16.5 32 18C30.6 16.5 30.6 14.4 32 12.2Z" fill="#DFC082"/>
        <path d="M27.2 14.5C29.4 15.2 30.6 16.6 31.1 18.2C29.1 18.1 27.6 16.8 27.2 14.5Z" fill="#DFC082" fill-opacity="0.88"/>
        <path d="M36.8 14.5C34.6 15.2 33.4 16.6 32.9 18.2C34.9 18.1 36.4 16.8 36.8 14.5Z" fill="#DFC082" fill-opacity="0.88"/>
        <path d="M17.5 42.5V22.5H20.8L32 37.8V22.5H34.5V42.5H31.5L20 26.8V42.5H17.5Z" fill="#FAF6EE"/>
        <path d="M15.8 22.5H21.4M15.8 42.5H21.8M30.5 22.5H36.2" stroke="#FAF6EE" stroke-width="1.2"/>
        <path d="M31.5 22.5H47.5V25H40.8V42.5H38.2V25H31.5V22.5Z" fill="#DFC082"/>
        <path d="M35.8 42.5H43.2" stroke="#DFC082" stroke-width="1.2"/>
        <path d="M20 48.2C24 46.4 28 46.4 32 48.2C36 50 40 50 44 48.2" stroke="#DFC082" stroke-width="1.15" stroke-linecap="round"/>
        <circle cx="32" cy="51.8" r="1.2" fill="#DFC082"/>
      </svg>
    `;

    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 370, 170, 460, 460);
      URL.revokeObjectURL(url);

      // Editorial Serif Brand Wordmark
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#FBF9F5' : '#13110F';
      ctx.font = '600 84px "Playfair Display", Georgia, serif';
      ctx.fillText('NGỌC TUYẾN', 600, 745);

      ctx.fillStyle = isDark ? '#D9BA7C' : '#8B672E';
      ctx.font = 'italic 500 54px "Playfair Display", Georgia, serif';
      ctx.fillText('Tuyến Hoa', 600, 818);

      // Hairline Divider
      ctx.strokeStyle = isDark ? '#C5A059' : '#B59254';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(420, 868);
      ctx.lineTo(780, 868);
      ctx.stroke();

      // Tagline & Location
      ctx.fillStyle = isDark ? '#C7C1B8' : '#57534E';
      ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('NHÀ MÁY MAY RÈM · CHĂN GA GỐI ĐỆM · SHOWROOM 3 TẦNG', 600, 926);

      ctx.fillStyle = isDark ? '#9A9288' : '#78716C';
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(
        `CHỢ CHÁY · ỨNG HÒA · HÀ NỘI   |   ${STORE_INFO.hotlineDisplay}`,
        600,
        975
      );

      const link = document.createElement('a');
      link.download = `logo-ngoc-tuyen-tuyen-hoa-${variant}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = url;
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Logo Chính Thức Ngọc Tuyến – Tuyến Hoa"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#13110F]/75 backdrop-blur-xs"
      >
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl bg-[#FBF9F5] rounded-lg shadow-2xl border border-[#DFD6C3] overflow-hidden flex flex-col z-10 max-h-[92vh]"
        >
          {/* Header */}
          <div className="bg-[#141210] text-[#FAF8F4] px-6 py-4 flex items-center justify-between border-b border-[#2D2722]">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#DFC082]">
                Bộ Nhận Diện Thương Hiệu Độc Bản
              </div>
              <h3 className="text-lg font-editorial font-semibold tracking-wide mt-0.5">
                Logo Chính Thức Ngọc Tuyến – Tuyến Hoa
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Showcase Body */}
          <div className="p-6 space-y-6 overflow-y-auto">
            {/* Dual Brand Showcase: Obsidian Dark Edition + Ivory Light Edition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#141210] border border-[#2D2722] rounded-xl p-7 flex flex-col items-center justify-center text-center space-y-3">
                <NgocTuyenCrest className="w-24 h-24" tone="gold-on-dark" />
                <div>
                  <div className="text-xl font-editorial font-semibold tracking-[0.18em] uppercase text-[#FAF8F4]">
                    Ngọc Tuyến
                  </div>
                  <div className="text-sm font-editorial italic text-[#DFC082] tracking-[0.06em]">
                    Tuyến Hoa
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-stone-400">
                  Phiên Bản Nền Đen Vàng Kim
                </span>
              </div>

              <div className="bg-white border border-[#E5DEC9] rounded-xl p-7 flex flex-col items-center justify-center text-center space-y-3">
                <NgocTuyenCrest className="w-24 h-24" tone="dark-on-light" />
                <div>
                  <div className="text-xl font-editorial font-semibold tracking-[0.18em] uppercase text-[#181615]">
                    Ngọc Tuyến
                  </div>
                  <div className="text-sm font-editorial italic text-[#8C6224] tracking-[0.06em]">
                    Tuyến Hoa
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-stone-500">
                  Phiên Bản Nền Ngà Sáng
                </span>
              </div>
            </div>

            {/* Brand Meaning */}
            <div className="space-y-2 text-xs sm:text-sm text-stone-700 bg-white p-5 rounded-xl border border-[#E8E0D2]">
              <div className="font-semibold text-[#181615] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#8C6224] shrink-0" />
                <span>Triết Lý Thiết Kế Biểu Trưng NT · Tuyến Hoa</span>
              </div>
              <ul className="space-y-1.5 pl-5 list-disc text-stone-600 leading-relaxed">
                <li>
                  <strong>Khung Bát Giác Kiến Trúc:</strong> Tượng trưng cho sự vững chãi, chuẩn mực và phát đạt của tổ hợp Nhà Máy &amp; Showroom 3 tầng.
                </li>
                <li>
                  <strong>Monogram N &amp; T Đan Lồng:</strong> Kết hợp chữ viết tắt <em>Ngọc Tuyến</em> và <em>Tuyến Hoa</em> theo tỷ lệ serif sang trọng, dễ dàng in ấn trên biển hiệu, bao bì, tem mác chăn ga và danh thiếp.
                </li>
                <li>
                  <strong>Đóa Hoa Lụa &amp; Nếp Rèm Mềm Mại:</strong> Biểu trưng cho chữ <em>Hoa</em> tinh khôi và đường sóng vải rèm uyển chuyển của nghệ thuật may đo thủ công.
                </li>
              </ul>
            </div>

            {/* Download High-Res PNG Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleDownloadLogo('dark')}
                className="btn-luxury-primary py-3 px-4 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#D9BA7C]" />
                <span>Tải Logo Nền Đen (1200×1200)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadLogo('light')}
                className="btn-luxury-outline py-3 px-4 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Tải Logo Nền Sáng (1200×1200)</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
