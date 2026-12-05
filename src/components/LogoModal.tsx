import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ShieldCheck } from 'lucide-react';
import { NgocTuyenCrest } from './BrandLogo';
import { STORE_INFO } from '../data/storeInfo';

interface LogoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogoModal: React.FC<LogoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadLogo = (variant: 'emerald' | 'ivory') => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isEmerald = variant === 'emerald';

    // Background (Deep Imperial Emerald or Warm Silk Ivory)
    ctx.fillStyle = isEmerald ? '#0E2E23' : '#FAF7F2';
    ctx.fillRect(0, 0, 1200, 1200);

    // Subtle Outer Architectural Hairline Border
    ctx.strokeStyle = isEmerald ? 'rgba(223,185,110,0.35)' : 'rgba(17,56,43,0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, 1072, 1072);

    // Draw Bespoke Emerald-Burgundy-Gold SVG Crest centered cleanly
    const svgString = `
      <svg xmlns="http://www.w3.org/2000/svg" width="460" height="460" viewBox="0 0 64 64">
        <polygon points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20" fill="#11382B" stroke="#DFB96E" stroke-width="1.65"/>
        <polygon points="22,8 42,8 56,22 56,42 42,56 22,56 8,42 8,22" fill="none" stroke="#C59643" stroke-width="0.9" stroke-opacity="0.88"/>
        <path d="M32 12.2C33.4 14.4 33.4 16.5 32 18C30.6 16.5 30.6 14.4 32 12.2Z" fill="#DFB96E"/>
        <path d="M27.2 14.5C29.4 15.2 30.6 16.6 31.1 18.2C29.1 18.1 27.6 16.8 27.2 14.5Z" fill="#DFB96E" fill-opacity="0.9"/>
        <path d="M36.8 14.5C34.6 15.2 33.4 16.6 32.9 18.2C34.9 18.1 36.4 16.8 36.8 14.5Z" fill="#DFB96E" fill-opacity="0.9"/>
        <path d="M17.5 42.5V22.5H20.8L32 37.8V22.5H34.5V42.5H31.5L20 26.8V42.5H17.5Z" fill="#FAF7F2"/>
        <path d="M15.8 22.5H21.4M15.8 42.5H21.8M30.5 22.5H36.2" stroke="#FAF7F2" stroke-width="1.2"/>
        <path d="M31.5 22.5H47.5V25H40.8V42.5H38.2V25H31.5V22.5Z" fill="#DFB96E"/>
        <path d="M35.8 42.5H43.2" stroke="#DFB96E" stroke-width="1.2"/>
        <path d="M20 48.2C24 46.4 28 46.4 32 48.2C36 50 40 50 44 48.2" stroke="#DFB96E" stroke-width="1.15" stroke-linecap="round"/>
        <circle cx="32" cy="52" r="1.9" fill="#842029" stroke="#DFB96E" stroke-width="0.7"/>
      </svg>
    `;

    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 370, 170, 460, 460);
      URL.revokeObjectURL(url);

      // Editorial Serif Brand Wordmark (Lora)
      ctx.textAlign = 'center';
      ctx.fillStyle = isEmerald ? '#FAF7F2' : '#11382B';
      ctx.font = '600 84px "Lora", Georgia, serif';
      ctx.fillText('NGỌC TUYẾN', 600, 745);

      ctx.fillStyle = isEmerald ? '#DFB96E' : '#842029';
      ctx.font = 'italic 500 54px "Lora", Georgia, serif';
      ctx.fillText('Tuyến Hoa', 600, 818);

      // Hairline Divider
      ctx.strokeStyle = isEmerald ? '#DFB96E' : '#C59643';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(420, 868);
      ctx.lineTo(780, 868);
      ctx.stroke();

      // Tagline & Location (Be Vietnam Pro)
      ctx.fillStyle = isEmerald ? '#CFE0D8' : '#3E574D';
      ctx.font = '500 23px "Be Vietnam Pro", sans-serif';
      ctx.fillText('NHÀ MÁY MAY RÈM · CHĂN GA GỐI ĐỆM · SHOWROOM 3 TẦNG', 600, 926);

      ctx.fillStyle = isEmerald ? '#9BB8AC' : '#63786F';
      ctx.font = '500 21px "Be Vietnam Pro", sans-serif';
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
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0B261D]/75 backdrop-blur-xs"
      >
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-t-2xl sm:rounded-lg shadow-2xl border border-[#DFD6C3] overflow-hidden flex flex-col z-10 max-h-[92dvh] sm:max-h-[92vh]"
        >
          {/* Header */}
          <div className="bg-[#0E2E23] text-[#FAF7F2] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between border-b border-[#1E4B3B]">
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#DFB96E]">
                Bộ Nhận Diện Phong Thủy Đinh Mão 1987 · Lư Trung Hỏa
              </div>
              <h3 className="text-base sm:text-lg font-editorial font-semibold tracking-wide mt-0.5">
                Logo Chính Thức Ngọc Tuyến – Tuyến Hoa
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="min-w-[38px] min-h-[38px] rounded-lg bg-white/10 hover:bg-white/20 text-[#D4E2DC] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Showcase Body */}
          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto pb-safe">
            {/* Dual Brand Showcase: Imperial Emerald Edition + Warm Silk Ivory Edition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div className="bg-[#0E2E23] border border-[#225543] rounded-xl p-5 sm:p-7 flex flex-col items-center justify-center text-center space-y-2.5 sm:space-y-3">
                <NgocTuyenCrest className="w-20 h-20 sm:w-24 sm:h-24" tone="gold-on-dark" />
                <div>
                  <div className="text-lg sm:text-xl font-editorial font-semibold tracking-[0.14em] uppercase text-[#FAF7F2]">
                    Ngọc Tuyến
                  </div>
                  <div className="text-sm font-editorial italic text-[#DFB96E] tracking-[0.05em]">
                    Tuyến Hoa
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#B2C9BE]">
                  Bản Xanh Ngọc Lục Bảo · Vàng Kim
                </span>
              </div>

              <div className="bg-white border border-[#E3DDD2] rounded-xl p-5 sm:p-7 flex flex-col items-center justify-center text-center space-y-2.5 sm:space-y-3">
                <NgocTuyenCrest className="w-20 h-20 sm:w-24 sm:h-24" tone="dark-on-light" />
                <div>
                  <div className="text-lg sm:text-xl font-editorial font-semibold tracking-[0.14em] uppercase text-[#11382B]">
                    Ngọc Tuyến
                  </div>
                  <div className="text-sm font-editorial italic text-[#842029] tracking-[0.05em]">
                    Tuyến Hoa
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-stone-500">
                  Bản Ngà Lụa · Đỏ Sơn Mài
                </span>
              </div>
            </div>

            {/* Brand & 1987 Feng Shui Philosophy */}
            <div className="space-y-2.5 text-xs sm:text-sm text-stone-700 bg-white p-5 rounded-xl border border-[#E3DDD2]">
              <div className="font-semibold text-[#11382B] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#842029] shrink-0" />
                <span>Triết Lý Màu Sắc Hợp Mệnh Đinh Mão 1987 (Lư Trung Hỏa)</span>
              </div>
              <ul className="space-y-1.5 pl-5 list-disc text-stone-600 leading-relaxed">
                <li>
                  <strong>Xanh Ngọc Lục Bảo Trầm (#11382B · Hành Mộc):</strong> Mộc sinh Hỏa — màu
                  tương sinh nuôi dưỡng vượng khí, sự bền vững và đẳng cấp tinh tế của nhà máy &amp;
                  showroom 3 tầng, thay thế hoàn toàn nền đen (Hành Thủy khắc Hỏa).
                </li>
                <li>
                  <strong>Đỏ Sơn Mài Hoàng Gia (#842029 · Hành Hỏa bản mệnh):</strong> Điểm nhấn
                  phát tài, ấm áp và sang trọng cho ấn triện thương hiệu, mức giá và nút hành động.
                </li>
                <li>
                  <strong>Vàng Kim Ánh Lụa (#C59643) &amp; Trắng Ngà (#FAF7F2):</strong> Tôn vinh
                  chất liệu lụa Tencel, gấm Jacquard và sự thanh lịch chuẩn mực trên từng sản phẩm.
                </li>
              </ul>
            </div>

            {/* Download High-Res PNG Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleDownloadLogo('emerald')}
                className="btn-luxury-primary py-3 px-4 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#DFB96E]" />
                <span>Tải Logo Nền Ngọc Lục Bảo (1200×1200)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadLogo('ivory')}
                className="btn-luxury-outline py-3 px-4 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Tải Logo Nền Ngà Sáng (1200×1200)</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
