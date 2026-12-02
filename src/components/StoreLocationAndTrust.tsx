import React from 'react';
import { motion } from 'motion/react';
import { STORE_INFO } from '../data/products';
import { MapPin, Phone, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';

const SHOWROOM_PHOTOS = [
  {
    id: 'showroom-flagship-panorama-3floors',
    src: '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.png',
    badge: 'Tổ Hợp Showroom Flagship 3 Tầng · Kính Panorama',
    title: 'Showroom 3 Tầng Lô Góc "Chăn Ga Gối Đệm Tuyến Hoa – Chợ Cháy – Ứng Hòa"',
    caption:
      'Tòa nhà 3 tầng kính cường lực Panorama thông tầng rực sáng lúc hoàng hôn, trưng bày hàng chục mẫu giường đệm Luxury và hệ phông rèm hoàng gia tại trung tâm Chợ Cháy.',
  },
  {
    id: 'showroom-architectural-rattan-3floors',
    src: '/assets/aistudio/Gemini_Generated_Image_hul69ihul69ihul6_baf62305.png',
    badge: 'Kiến Trúc Mặt Dựng Lam Gỗ & Vách Mây Đan 3 Tầng',
    title: 'Tòa Nhà Lô Góc 2 Mặt Tiền "Chăn Ga Gối Đệm Ngọc Tuyến Phông Rèm"',
    caption:
      'Thiết kế mặt dựng lam gỗ kết hợp vách lưới mây đan uốn lượn nghệ thuật, bảng hiệu chữ nổi phát sáng LED vàng ấm cùng ban công xanh mát đỗ ô tô thuận tiện.',
  },
  {
    id: 'showroom-3d-architectural-scale-model',
    src: '/assets/aistudio/Gemini_Generated_Image_clbq1qclbq1qclbq_207ab3ca.png',
    badge: 'Sa Bàn Mô Hình Kiến Trúc 3D Tỷ Lệ Thu Nhỏ',
    title: 'Quy Hoạch 3 Tầng Trải Nghiệm Nội Thất Chăn Ga Gối Đệm & Phông Rèm',
    caption:
      'Mô hình kiến trúc 3D đặt trên bàn bản vẽ kỹ thuật, phân khu khoa học: Tầng 1 Tổng kho Đệm chính hãng, Tầng 2 Chăn Ga Lụa & Phòng Cưới, Tầng 3 Xưởng Phông Rèm & Mành Trúc.',
  },
  {
    id: 'wedding-hall-drapery-ngoc-tuyen-le-hoa',
    src: '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.png',
    badge: 'Tuyệt Tác Phông Rèm Sảnh Cưới & Combo Tân Hôn',
    title: 'Sảnh Cưới Hoàng Gia "Lễ Thành Hôn Ngọc Tuyến ❤ Lê Hoa – Trăm Năm Hạnh Phúc"',
    caption:
      'Thiết kế & thi công trọn gói phông rèm sảnh tiệc cưới voan lụa xếp ly 3D kết hợp đèn LED ấm, khăn trải bàn gấm hoa hồng – nơ ghế đồng bộ và Combo Phòng Cưới Uyên Ương.',
  },
  {
    id: 'showroom-interior-365',
    src: '/assets/aistudio/Showroom_Ch_n_Ga_G_i___m_Tuy_n_Hoa_0311597c.png',
    badge: 'Không Gian Trưng Bày Bên Trong Showroom',
    title: 'Showroom Chăn Ga Gối Đệm & Rèm Cửa Tuyến Hoa',
    caption:
      'Trưng bày đầy đủ các dòng Chăn Ga Lụa Tencel, Đệm chính hãng và hệ Rèm Vải – Rèm Gỗ – Rèm Tổ Ong mẫu mới.',
  },
  {
    id: 'showroom-facade-2floors',
    src: '/assets/aistudio/Gemini_Generated_Image_v2fukev2fukev2fu_6f3f19ae.png',
    badge: 'Cơ Sở Mặt Đường Lớn Chợ Cháy',
    title: 'Mặt Tiền 3 Gian Kính Rộng Rãi Thuận Tiện Đỗ Xe',
    caption:
      'Không gian trưng bày thoáng đãng ngay mặt phố Chợ Cháy, Ứng Hòa giúp Quý khách thoải mái trải nghiệm và chọn mẫu trực tiếp.',
  },
];

export const StoreLocationAndTrust: React.FC = () => {
  return (
    <section
      aria-label="Hình ảnh Showroom Tuyến Hoa và Địa chỉ liên hệ"
      className="py-9 md:py-12 bg-[#FAF5EA]/70 border-t border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-3xl border-2 border-[#E2D4B8] shadow-[0_12px_36px_-12px_rgba(140,98,36,0.08)] p-5 sm:p-7 space-y-6"
        >
          {/* Top Header & Contact Info Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EAE0CE]">
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-[#8C6224]">
                <span className="w-8 h-[1px] bg-[#9A7232] shrink-0" aria-hidden="true" />
                <span>Tổ Hợp Showroom Flagship 3 Tầng · Ngọc Tuyến – Tuyến Hoa</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#181615]">
                Không Gian Trưng Bày Chăn Ga Gối Đệm &amp; Phông Rèm Ngọc Tuyến – Tuyến Hoa
              </h2>
              <p className="text-sm sm:text-base text-stone-600 font-normal">
                Chiêm ngưỡng phối cảnh kiến trúc Showroom 3 tầng lô góc 2 mặt tiền, sa bàn 3D và sảnh tiệc cưới hoàng gia tại Chợ Cháy – Ứng Hòa – Hà Nội.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:${STORE_INFO.hotline}`}
                className="btn-luxury-primary px-5 py-3 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#DFC082]" />
                <span className="font-mono tabular-nums">Hotline: {STORE_INFO.hotlineDisplay}</span>
              </a>
              <a
                href={STORE_INFO.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 bg-[#FAF8F5] hover:bg-[#F2ECE1] text-[#181615] border border-[#D8CBB5] rounded-xl text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#8C6224]" />
                <span>Nhắn Zalo Báo Giá</span>
              </a>
            </div>
          </div>

          {/* 6 Showroom & Wedding Hall Photos Grid with Clean Unboxed Captions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SHOWROOM_PHOTOS.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                data-testid={`showroom-figure-${photo.id}`}
                className="luxury-card rounded-2xl overflow-hidden border border-[#E8E0D2] bg-white flex flex-col justify-between"
              >
                <div className="relative aspect-16/10 bg-[#FAF8F5] overflow-hidden border-b border-[#EFE9DC]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-700"
                  />
                </div>
                <figcaption className="p-5 space-y-1.5 bg-white flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#8C6224]">
                      {photo.badge}
                    </div>
                    <h3 className="text-lg font-display font-semibold text-[#181615]">
                      {photo.title}
                    </h3>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed font-normal pt-1">
                    {photo.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* Bottom Large Store Info Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-sm sm:text-base text-stone-800">
            <div className="flex items-start gap-3 bg-[#FCF9F3] p-4 rounded-2xl border border-[#E2D4B8]">
              <MapPin className="w-5 h-5 text-[#8A5A14] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1C1917] font-extrabold block">Địa chỉ Showroom:</strong>
                <span>Chợ Cháy, Huyện Ứng Hòa, Hà Nội</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#FCF9F3] p-4 rounded-2xl border border-[#E2D4B8]">
              <Clock className="w-5 h-5 text-[#8A5A14] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1C1917] font-extrabold block">Giờ mở cửa:</strong>
                <span>06:30 – 21:00 (Tất cả các ngày)</span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#FDF6E7] p-4 rounded-2xl border border-[#D8B670]">
              <CheckCircle2 className="w-5 h-5 text-[#7A4E0E] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#1C1917] font-extrabold block">Dịch vụ tận nơi:</strong>
                <span>Miễn phí mang mẫu, đo đạc &amp; lắp đặt</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
