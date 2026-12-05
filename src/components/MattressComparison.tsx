import React from 'react';
import { ShieldCheck, Award, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface MattressBrandComparison {
  brand: string;
  badge: string;
  coreMaterial: string;
  firmnessScore: string;
  orthopedicRating: string;
  breathability: string;
  warranty: string;
  durability: string;
  priceRange: string;
  bestFor: string;
  image: string;
}

const MATTRESS_COMPARISONS: MattressBrandComparison[] = [
  {
    brand: 'ELAN (Since 1990)',
    badge: 'Mới cập nhật · Giảm 30%',
    coreMaterial:
      'Lò xo túi độc lập ELAN VIP III Pillow Top 30cm · Lò xo túi ELANNOVA & VIMATT 1 Mặt · Nano Foam Massage & Bông ép vỏ chần SEE01/SEE05',
    firmnessScore: 'Êm 5 sao & Phẳng (9.5/10)',
    orthopedicRating:
      'Phân vùng nâng đỡ 5 điểm cơ thể, núm gai massage huyệt đạo chống đau mỏi thắt lưng',
    breathability:
      'Vải gấm dệt kim Jacquard kháng khuẩn & thành thổ cẩm bo viền gân thoáng khí 4 mùa',
    warranty: '5 – 10 Năm chính hãng ELAN',
    durability: '15 – 20 năm sử dụng',
    priceRange: '1.450.000đ – 7.850.000đ',
    bestFor:
      'Phòng ngủ Master, phòng cưới sang trọng (ELAN VIP III / ELANNOVA) & người đau lưng thích nằm phẳng êm (Nano Foam / SEE Vỏ Chần)',
    image: '/assets/aistudio/IMG_9328_elan_vip_iii_phong_ngu_hd.webp',
  },
  {
    brand: 'Vikosan',
    badge: 'Bán chạy nhất Chợ Cháy',
    coreMaterial:
      "Lò xo túi độc lập Standard 3 Sao · 5 Sao · VIP D'luxe 30cm & Bông xơ polyester ép cách nhiệt Hàn Quốc",
    firmnessScore: 'Phẳng vững chắc (9/10)',
    orthopedicRating: 'Tối ưu cho người già, người thoái hóa cột sống, trẻ em tuổi phát triển',
    breathability: 'Khá tốt, vỏ gấm Valize & gấm dệt kim thoáng khí',
    warranty: '5 – 7 Năm chính hãng',
    durability: '10 – 15 năm không xẹp lún',
    priceRange: '1.350.000đ – 8.990.000đ',
    bestFor: 'Khách hàng tìm đệm lò xo túi cao cấp hoặc đệm bông ép bền bỉ, tiết kiệm chi phí',
    image: '/assets/aistudio/DLX_VK_01_bang_gia_dem_lo_xo_vikosan_hd.webp',
  },
  {
    brand: 'Sông Hồng',
    badge: 'Thương hiệu quốc dân',
    coreMaterial:
      'Bông tinh khiết kháng khuẩn dập lượn sóng + Lớp Memory Foam đàn hồi nâng đỡ đa vùng (Back Essential Gen 4)',
    firmnessScore: 'Vừa êm vừa phẳng (8.5/10)',
    orthopedicRating: 'Nâng đỡ 5 vùng cơ thể, giải phóng áp lực thắt lưng & bả vai',
    breathability: 'Rất thoáng mát, công nghệ dập sóng thoát ẩm vượt trội',
    warranty: '5 Năm chính hãng (tem SMS)',
    durability: '10 – 12 năm',
    priceRange: '2.380.000đ – 8.850.000đ',
    bestFor: 'Gia đình chuộng đệm có độ nảy êm nhẹ, an toàn cho da nhạy cảm và trẻ nhỏ',
    image: '/assets/aistudio/dem_song_hong_back_essential_1.webp',
  },
  {
    brand: 'Everon & Everhome',
    badge: 'Đẳng cấp Hàn Quốc',
    coreMaterial:
      'Cao su 100% thiên nhiên Everhome, Lò xo Gold 3 Viền & Bông Ceramic phát tia hồng ngoại Everon Artemis',
    firmnessScore: 'Đàn hồi vững chãi (8.5/10)',
    orthopedicRating:
      'Thúc đẩy tuần hoàn máu khi ngủ, giảm tê bì chân tay, nâng đỡ cột sống chuẩn y khoa',
    breathability:
      'Thoáng khí vượt trội, khử mùi ẩm mốc mùa nồm nhờ cấu trúc lỗ thoáng',
    warranty: '5 – 10 Năm chính hãng',
    durability: '12 – 20 năm',
    priceRange: '2.850.000đ – 6.450.000đ',
    bestFor: 'Phòng tân hôn cưới hỏi, gia đình thích hàng thương hiệu Hàn Quốc cao cấp, bền đẹp',
    image: '/assets/aistudio/DLX_EH_01_dem_lo_xo_everhome_typography_hd.webp',
  },
];

interface MattressComparisonProps {
  onSelectBrand: (brand: string) => void;
}

export const MattressComparison: React.FC<MattressComparisonProps> = ({ onSelectBrand }) => {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-5 border-b border-[#DFD6C7] gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#842029]">
            <span className="w-6 h-[1px] bg-[#C59643]" aria-hidden="true" />
            <Award className="w-4 h-4 text-[#8F6824]" />
            <span>Cẩm Nang Tư Vấn Đệm Chuyên Sâu</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#11382B]">
            So Sánh 4 Thương Hiệu Đệm Lớn Tại Tuyến Hoa
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-3xl leading-relaxed">
            Đối chiếu chất liệu lõi, độ êm/cứng, thời hạn bảo hành và tầm giá thực tế để chọn chiếc đệm phù hợp nhất với thể trạng gia đình.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={`tel:${STORE_INFO.hotline}`}
            className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 bg-white hover:bg-[#FAF7F2] text-[#11382B] border border-[#DFD6C7] rounded-lg text-xs font-semibold transition-colors shadow-xs"
          >
            <Phone className="w-4 h-4 text-[#842029]" />
            <span className="tabular-nums">Tư vấn theo số đo: {STORE_INFO.hotlineDisplay}</span>
          </a>
        </div>
      </div>

      {/* Comparison Elevated Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {MATTRESS_COMPARISONS.map((m, idx) => (
          <article
            key={idx}
            className="luxury-card overflow-hidden flex flex-col justify-between group"
          >
            {/* Top Image Preview */}
            <div className="relative h-44 overflow-hidden bg-[#EFE9DE] border-b border-[#EFE9DC]">
              <img
                src={m.image}
                alt={m.brand}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2018]/80 via-[#0A2018]/15 to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5">
                <span className="text-[11px] text-[#DFB96E] font-semibold block">
                  {m.badge}
                </span>
                <h3 className="text-lg font-display font-bold text-white leading-snug">
                  Đệm {m.brand}
                </h3>
              </div>
            </div>

            {/* Spec Rows */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 text-xs bg-white">
              <div className="space-y-3">
                {/* Price */}
                <div className="p-2.5 bg-[#FAF7F2] rounded-lg border border-[#E6DFD2]">
                  <span className="text-[11px] text-stone-500 block">Khoảng giá tại Chợ Cháy</span>
                  <span className="text-sm font-bold text-[#842029] tabular-nums">
                    {m.priceRange}
                  </span>
                </div>

                {/* Core Material */}
                <div>
                  <strong className="text-[#11382B] font-semibold block mb-0.5">
                    Chất liệu lõi đệm
                  </strong>
                  <p className="text-stone-600 leading-relaxed text-[11.5px]">{m.coreMaterial}</p>
                </div>

                {/* Firmness & Warranty */}
                <div className="space-y-1.5 pt-2 border-t border-[#EFE9DC] text-[11.5px]">
                  <div className="flex justify-between gap-2">
                    <span className="text-stone-500 shrink-0">Cảm giác nằm:</span>
                    <span className="font-semibold text-[#11382B] text-right">
                      {m.firmnessScore}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-stone-500 shrink-0">Bảo hành:</span>
                    <span className="font-bold text-[#11382B] text-right">{m.warranty}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-stone-500 shrink-0">Tuổi thọ:</span>
                    <span className="font-medium text-stone-700 text-right tabular-nums">
                      {m.durability}
                    </span>
                  </div>
                </div>

                {/* Best for */}
                <div className="pt-2 border-t border-[#EFE9DC]">
                  <strong className="text-[#11382B] font-semibold block mb-0.5">
                    Khuyên dùng cho
                  </strong>
                  <p className="text-stone-600 leading-relaxed text-[11.5px]">{m.bestFor}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onSelectBrand(m.brand.toLowerCase())}
                  className="w-full py-2.5 px-3 bg-[#11382B] hover:bg-[#1B513E] text-[#FAF7F2] rounded-lg text-xs font-semibold transition-colors text-center cursor-pointer"
                >
                  Xem Mẫu Đệm {m.brand.split(' ')[0]} &amp; Báo Giá
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Tuyến Hoa Guarantee Banner */}
      <div className="p-5 sm:p-6 bg-[#0E2E23] text-[#FAF7F2] rounded-xl border border-[#C59643]/25 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="space-y-1 text-center md:text-left">
          <div className="text-xs text-[#DFB96E] font-semibold flex items-center justify-center md:justify-start gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Cam Kết Độc Quyền Tại Showroom Tuyến Hoa Chợ Cháy</span>
          </div>
          <h3 className="text-lg md:text-xl font-display font-bold text-white">
            100% Đệm Nguyên Đai Nguyên Kiện · Đền Gấp 10 Lần Nếu Hàng Nhái
          </h3>
          <p className="text-xs text-[#FAF7F2]/80 max-w-2xl leading-relaxed">
            Mỗi tấm đệm đều có phiếu bảo hành chính hãng và tem mã cào SMS xác thực. Miễn phí giao đệm và khiêng đặt tận giường tại Ứng Hòa.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={`tel:${STORE_INFO.hotline}`}
            className="inline-flex items-center justify-center px-5 py-3 bg-[#DFB96E] hover:bg-[#C59643] text-[#0E2E23] rounded-lg text-xs font-bold transition-colors whitespace-nowrap tabular-nums"
          >
            Gọi Đặt Đệm: {STORE_INFO.hotlineDisplay}
          </a>
        </div>
      </div>
    </div>
  );
};
