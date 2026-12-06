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
    brand: 'Sông Hồng',
    badge: 'Thương hiệu quốc dân · Giảm 30%–40%',
    coreMaterial:
      'Bông tinh khiết kháng khuẩn Ion Bạc ép lượn sóng chữ S + Memory Foam đàn hồi chuẩn Mỹ (Back Essential Thế Hệ 4 & Siêu Nảy Fiber)',
    firmnessScore: 'Vừa êm vừa phẳng (9/10)',
    orthopedicRating: 'Nâng đỡ 5 vùng cơ thể, giải phóng áp lực thắt lưng & bả vai, không dùng keo hóa chất',
    breathability: 'Rất thoáng mát, công nghệ ép lượn sóng thoát ẩm vượt trội 4 mùa',
    warranty: '5 Năm chính hãng (Tem SMS)',
    durability: '10 – 15 năm sử dụng',
    priceRange: '2.380.000đ – 7.950.000đ',
    bestFor: 'Gia đình chuộng đệm bông tinh khiết siêu nảy hoặc đệm nguyên tấm khách sạn 5 sao, an toàn cho trẻ nhỏ & người già',
    image: '/assets/aistudio/DSH_NT_2027_01_bang_gia_dem_song_hong_back_essential_sieu_nay_hd.webp',
  },
  {
    brand: 'Everon Hàn Quốc',
    badge: 'Công nghệ Hàn Quốc · Giảm 25%–30%',
    coreMaterial:
      'Xơ bông Advansa nhập khẩu CHLB Đức kháng khuẩn (Everon Artemis), Sợi Ceramic phát tia hồng ngoại & Bông ép nhiệt Hàn Quốc',
    firmnessScore: 'Phẳng chuẩn cột sống (9.2/10)',
    orthopedicRating:
      'Thúc đẩy tuần hoàn máu khi ngủ, giữ phẳng cột sống lưng, chống võng lún và ngăn mạt bụi',
    breathability:
      'Cấu trúc sợi bông 4 lỗ thông khí siêu nhỏ nhập khẩu Đức, khử mùi ẩm mốc mùa nồm',
    warranty: '5 Năm chính hãng Everpia',
    durability: '12 – 15 năm không võng lưng',
    priceRange: '2.890.000đ – 7.150.000đ',
    bestFor: 'Phòng cưới tân hôn, người thích nằm đệm phẳng đanh chắc chuẩn Hàn Quốc và người cao tuổi cần giữ ấm lưng',
    image: '/assets/aistudio/DEV_NT_2027_01_bang_gia_dem_everon_artemis_ceramic_hd.webp',
  },
  {
    brand: 'Kymdan',
    badge: '100% Cao su tự nhiên · BH 15 Năm',
    coreMaterial:
      '100% Mủ cao su thiên nhiên nguyên khối cấu trúc chân lỗ vuông tổ ong độc quyền & hàng nghìn núm gai bấm huyệt (Kymdan Deluxe & Massage)',
    firmnessScore: 'Đàn hồi chuẩn y khoa (9.8/10)',
    orthopedicRating:
      'Tỷ trọng bọt cao su 175–200 kg/m³ nâng đỡ cột sống theo đường cong sinh lý, hỗ trợ người thoát vị đĩa đệm',
    breathability:
      'Đối lưu không khí kép qua hàng nghìn lỗ thông hơi tròn mặt trên và chân vuông tổ ong mặt dưới',
    warranty: '15 Năm chính hãng Kymdan',
    durability: '20 – 25 năm không xẹp lún',
    priceRange: '11.260.000đ – 26.850.000đ',
    bestFor: 'Khách hàng đầu tư nệm cao su thiên nhiên đỉnh cao cho phòng ngủ Master, người đau thắt lưng, thoát vị đĩa đệm & mất ngủ',
    image: '/assets/aistudio/DKD_NT_2027_01_bang_gia_nem_cao_su_kymdan_deluxe_hd.webp',
  },
  {
    brand: 'Vikosan',
    badge: 'Bán chạy nhất Chợ Cháy · Giảm 35%',
    coreMaterial:
      "Đệm Bông Ép Kháng Khuẩn Nano Ag+ Gấp 3, Vikosan M2 Ecolife 2 mặt cứng–mềm & Đệm Lò Xo Túi Độc Lập 3 Sao · 5 Sao · VIP D'luxe 30cm",
    firmnessScore: 'Đủ Phẳng cứng & Êm lò xo (9/10)',
    orthopedicRating: 'Đáp ứng cả người thích nằm phẳng bảo vệ cột sống lẫn người thích nằm lò xo túi độc lập không truyền động',
    breathability: 'Vỏ gấm Jacquard & gấm dệt kim kháng khuẩn Nano Ag+ thoáng khí',
    warranty: '5 – 10 Năm chính hãng Vikosan',
    durability: '10 – 15 năm bền bỉ',
    priceRange: '1.650.000đ – 8.990.000đ',
    bestFor: 'Gia đình tìm đệm bông ép gấp 3 bền rẻ (1,65Tr–1,85Tr) hoặc đệm lò xo túi khách sạn 5 sao giá xuất xưởng (3,48Tr–8,99Tr)',
    image: '/assets/aistudio/DVK_NT_2027_01_bang_gia_dem_vikosan_bong_ep_nano_lo_xo_hd.webp',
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
            <span>Cẩm Nang Tư Vấn Đệm Chuyên Sâu · Đã Cập Nhật Bảng Giá HD</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#11382B]">
            So Sánh 4 Thương Hiệu Đệm Lớn: Sông Hồng · Everon · Kymdan · Vikosan
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-3xl leading-relaxed">
            Đối chiếu trực tiếp cấu tạo lõi, độ đàn hồi y khoa, thời hạn bảo hành và bảng giá ưu đãi đã chỉnh sửa HD tại Đại lý Cấp 1 Ngọc Tuyến – Tuyến Hoa.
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
