import React from 'react';
import { motion } from 'motion/react';
import { STORE_INFO } from '../data/storeInfo';
import { MapPin, Phone, Clock, MessageCircle, CheckCircle2, Navigation } from 'lucide-react';

interface StoreLocationAndTrustProps {
  embedded?: boolean;
}

const SHOWROOM_PHOTOS = [
  {
    id: 'nha-may-showroom-ngoc-tuyen-dong-xanh',
    src: '/assets/aistudio/Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.webp',
    badge: 'Tổ Hợp Nhà Máy & Showroom · Năng Lượng Xanh',
    title: 'Nhà Máy – Showroom Ngọc Tuyến: May Rèm & Chăn Ga Gối Đệm',
    caption:
      'Tổ hợp sản xuất may gia công rèm cửa, chăn ga gối đệm quy mô công nghiệp kết hợp Showroom mặt kính trưng bày phòng ngủ mẫu và đội xe tải Ngọc Tuyến giao lắp tận nhà.',
  },
  {
    id: 'xuong-san-xuat-tuong-truyen-thong-ngoc-tuyen',
    src: '/assets/aistudio/X__ng_t__ng_Ng_c_Tuy_n_truy_n_th_ng_196aaa5d.webp',
    badge: 'Xưởng Sản Xuất Gia Truyền · Tinh Hoa Ẩm Thực Việt',
    title: 'Xưởng Sản Xuất Tương Truyền Thống Ngọc Tuyến – "Đậm Đà Hương Vị Quê Hương"',
    caption:
      'Không gian ủ chượp hàng trăm chum sành cổ truyền và sân phơi nong đỗ tương vàng tự nhiên theo tôn chỉ "Vì sức khỏe cộng đồng – Vì bữa ăn Việt thêm đậm đà".',
  },
  {
    id: 'showroom-flagship-panorama-3floors',
    src: '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.webp',
    badge: 'Tổ Hợp Showroom Flagship 3 Tầng · Kính Panorama',
    title: 'Showroom 3 Tầng Lô Góc "Chăn Ga Gối Đệm Tuyến Hoa – Chợ Cháy – Ứng Hòa"',
    caption:
      'Tòa nhà 3 tầng kính cường lực Panorama thông tầng rực sáng lúc hoàng hôn, trưng bày hàng chục mẫu giường đệm Luxury và hệ phông rèm hoàng gia tại trung tâm Chợ Cháy.',
  },
  {
    id: 'showroom-architectural-rattan-3floors',
    src: '/assets/aistudio/Gemini_Generated_Image_hul69ihul69ihul6_baf62305.webp',
    badge: 'Kiến Trúc Mặt Dựng Lam Gỗ & Vách Mây Đan 3 Tầng',
    title: 'Tòa Nhà Lô Góc 2 Mặt Tiền "Chăn Ga Gối Đệm Ngọc Tuyến Phông Rèm"',
    caption:
      'Thiết kế mặt dựng lam gỗ kết hợp vách lưới mây đan uốn lượn nghệ thuật, bảng hiệu chữ nổi phát sáng LED vàng ấm cùng ban công xanh mát đỗ ô tô thuận tiện.',
  },
  {
    id: 'showroom-3d-architectural-scale-model',
    src: '/assets/aistudio/Gemini_Generated_Image_clbq1qclbq1qclbq_207ab3ca.webp',
    badge: 'Sa Bàn Mô Hình Kiến Trúc 3D Tỷ Lệ Thu Nhỏ',
    title: 'Quy Hoạch 3 Tầng Trải Nghiệm Nội Thất Chăn Ga Gối Đệm & Phông Rèm',
    caption:
      'Mô hình kiến trúc 3D đặt trên bàn bản vẽ kỹ thuật, phân khu khoa học: Tầng 1 Tổng kho Đệm chính hãng, Tầng 2 Chăn Ga Lụa & Phòng Cưới, Tầng 3 Xưởng Phông Rèm & Mành Trúc.',
  },
  {
    id: 'wedding-hall-drapery-ngoc-tuyen-le-hoa',
    src: '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.webp',
    badge: 'Tuyệt Tác Phông Rèm Sảnh Cưới & Combo Tân Hôn',
    title: 'Sảnh Cưới Hoàng Gia "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc"',
    caption:
      'Thiết kế & thi công trọn gói phông rèm sảnh tiệc cưới voan lụa xếp ly 3D kết hợp đèn LED ấm, khăn trải bàn gấm hoa hồng – nơ ghế đồng bộ và Combo Phòng Cưới Uyên Ương.',
  },
  {
    id: 'showroom-interior-365',
    src: '/assets/aistudio/Showroom_Ch_n_Ga_G_i___m_Tuy_n_Hoa_0311597c.webp',
    badge: 'Không Gian Trưng Bày Bên Trong Showroom',
    title: 'Showroom Chăn Ga Gối Đệm & Rèm Cửa Tuyến Hoa',
    caption:
      'Trưng bày đầy đủ các dòng Chăn Ga Lụa Tencel, Đệm chính hãng và hệ Rèm Vải – Rèm Gỗ – Rèm Tổ Ong mẫu mới.',
  },
  {
    id: 'showroom-facade-2floors',
    src: '/assets/aistudio/Gemini_Generated_Image_v2fukev2fukev2fu_6f3f19ae.webp',
    badge: 'Cơ Sở Mặt Đường Lớn Chợ Cháy',
    title: 'Mặt Tiền 3 Gian Kính Rộng Rãi Thuận Tiện Đỗ Xe',
    caption:
      'Không gian trưng bày thoáng đãng ngay mặt phố Chợ Cháy, Ứng Hòa giúp Quý khách thoải mái trải nghiệm và chọn mẫu trực tiếp.',
  },
];

export const StoreLocationAndTrust: React.FC<StoreLocationAndTrustProps> = ({
  embedded = false,
}) => {
  return (
    <section
      aria-label="Không Gian Showroom và Nhà Máy Ngọc Tuyến – Tuyến Hoa"
      className={
        embedded
          ? 'bg-[#0E2E23] text-[#FAF7F2] rounded-lg border border-[#225543] overflow-hidden py-8 px-4 sm:p-10 lg:p-12'
          : 'section-defer bg-[#0E2E23] text-[#FAF7F2] py-11 sm:py-20 lg:py-24 border-t border-[#1E4C3C]'
      }
    >
      <div className={embedded ? 'space-y-8 sm:space-y-10' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12'}>
        {/* Top Architectural Header & Concierge CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-white/12"
        >
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5 sm:gap-3 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#DFB96E]">
              <span className="w-6 sm:w-8 h-[1px] bg-[#DFB96E] shrink-0" aria-hidden="true" />
              <span>Tổ Hợp Nhà Máy &amp; Showroom 3 Tầng · Ngọc Tuyến – Tuyến Hoa</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-editorial font-semibold text-[#FAF7F2] leading-tight">
              Không Gian Trưng Bày &amp; Xưởng Sản Xuất Trực Tiếp Tại Chợ Cháy
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#C8DBD3] leading-relaxed">
              Chiêm ngưỡng tổ hợp Nhà Máy may rèm &amp; chăn ga, Showroom 3 tầng lô góc 2 mặt tiền,
              Xưởng Tương truyền thống và không gian sảnh tiệc cưới tại Ứng Hòa, Hà Nội.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={`tel:${STORE_INFO.hotline}`}
              className="btn-luxury-champagne col-span-2 sm:col-span-1 px-4 sm:px-5 py-3 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="font-mono tabular-nums">Hotline: {STORE_INFO.hotlineDisplay}</span>
            </a>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-glass px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Navigation className="w-4 h-4 text-[#DFB96E] shrink-0" />
              <span>Chỉ Đường Maps</span>
            </a>
            <a
              href={STORE_INFO.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-luxury-glass px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#DFB96E] shrink-0" />
              <span>Zalo Báo Giá</span>
            </a>
          </div>
        </motion.div>

        <div className="space-y-3 md:space-y-0">
          {/* Mobile Horizontal Swipe Hint */}
          <div className="flex items-center justify-between md:hidden text-[11px] font-medium uppercase tracking-[0.14em] text-[#DFB96E]/90">
            <span>8 Không Gian Thực Tế</span>
            <span>Lướt ngang →</span>
          </div>

          {/* Deep Imperial Emerald Gallery: Snap-Scroll Rail on Mobile -> 2x4 Architectural Grid on Desktop */}
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0 scrollbar-none">
            {SHOWROOM_PHOTOS.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24) }}
                data-testid={`showroom-figure-${photo.id}`}
                className="group w-[82vw] max-w-[330px] md:w-auto md:max-w-none snap-center sm:snap-start shrink-0 rounded-lg overflow-hidden border border-[#225543] hover:border-[#DFB96E] bg-[#143C2F] transition-all duration-400 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="relative aspect-16/10 bg-[#0B261D] overflow-hidden border-b border-[#225543]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B261D]/45 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DFB96E] line-clamp-1">
                      {photo.badge}
                    </div>
                    <h3 className="text-[15px] font-editorial font-semibold text-[#FAF7F2] group-hover:text-[#EAD098] transition-colors leading-snug line-clamp-2">
                      {photo.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#B3C8BF] leading-relaxed line-clamp-3 pt-1">
                    {photo.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        {/* Bottom Architectural 3-Column Hairline Info Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#225543] border border-[#225543] rounded-lg overflow-hidden text-sm">
          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 bg-[#123529] p-5 hover:bg-[#174435] transition-colors group"
          >
            <MapPin className="w-5 h-5 text-[#DFB96E] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#FAF7F2] font-semibold block text-xs uppercase tracking-[0.12em]">
                Địa chỉ Showroom · Google Maps
              </strong>
              <span className="text-[#C8DBD3] group-hover:text-[#DFB96E] text-sm mt-1 block transition-colors underline underline-offset-4">
                Chợ Cháy, Huyện Ứng Hòa, Hà Nội →
              </span>
            </div>
          </a>

          <div className="flex items-start gap-3.5 bg-[#123529] p-5 hover:bg-[#174435] transition-colors">
            <Clock className="w-5 h-5 text-[#DFB96E] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#FAF7F2] font-semibold block text-xs uppercase tracking-[0.12em]">
                Giờ mở cửa
              </strong>
              <span className="text-[#C8DBD3] text-sm mt-1 block">
                06:30 – 21:00 (Tất cả các ngày)
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-[#123529] p-5 hover:bg-[#174435] transition-colors">
            <CheckCircle2 className="w-5 h-5 text-[#DFB96E] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#FAF7F2] font-semibold block text-xs uppercase tracking-[0.12em]">
                Dịch vụ tận nơi
              </strong>
              <span className="text-[#C8DBD3] text-sm mt-1 block">
                Miễn phí mang mẫu, đo đạc &amp; lắp đặt
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
